#!/usr/bin/env node
/*
 * MockPortalSSC SEO page generator (v2)
 *
 * Run from the ROOT of your GitHub Pages repository:
 *   node generate-seo-pages.js --dry-run
 *   node generate-seo-pages.js
 *   node generate-seo-pages.js --sample=10      (how many sample questions per page)
 *
 * It reads portalData.js and scripts/<chapter>.js and creates:
 *   - one static page per chapter, with REAL sample questions, answers and explanations
 *   - a hub page per subject and per topic (so breadcrumbs and internal links work)
 *   - sitemap.xml (lastmod only changes when a page's content actually changes)
 *   - robots.txt
 *   - .seo-cache.json (remembers page hashes for lastmod; commit it)
 *
 * Optional: seo-content.json lets you add a hand-written intro per page:
 *   { "/general-awareness/static-gk/gharanas/": { "intro": "Paragraph one.\n\nParagraph two." } }
 *
 * It does NOT modify your existing index.html, portalData.js, or chapter JS files.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = process.cwd();
const SITE_URL = 'https://mockportalssc.in/';
const SITE_NAME = 'MockPortalSSC';
const OG_IMAGE = ''; // e.g. 'https://mockportalssc.in/images/og.png' (1200x630). Leave '' to skip.
const DATA_FILE = path.join(ROOT, 'portalData.js');
const SCRIPTS_DIR = path.join(ROOT, 'scripts');
const CACHE_FILE = path.join(ROOT, '.seo-cache.json');
const CONTENT_FILE = path.join(ROOT, 'seo-content.json');
const DRY_RUN = process.argv.includes('--dry-run');
const SAMPLE_ARG = process.argv.find(a => a.startsWith('--sample='));
const SAMPLE_SIZE = SAMPLE_ARG ? Math.max(0, parseInt(SAMPLE_ARG.split('=')[1], 10) || 0) : 8;
const MAX_SIBLINGS = 40;

const SUBJECT_SLUGS = {
  'General Awareness': 'general-awareness',
  'English Comprehension': 'english',
  'Computer Awareness': 'computer-awareness'
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function htmlEscape(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

function xmlEscape(value) {
  return String(value).replace(/[<>&'"]/g, ch => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'
  })[ch]);
}

function cleanLabel(value) {
  return String(value || '').replace(/^\s*\d+(?:-[A-Za-z])?\s*[\.\)]?\s*/, '').trim();
}

function slugify(value) {
  return cleanLabel(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
}

function abs(route) {
  return new URL(route.slice(1), SITE_URL).toString();
}

function plainText(value) {
  // Strip tags first, then decode a few common entities, so the result is safe to escape once.
  return String(value == null ? '' : value)
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(text, max) {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}

/* ------------------------------------------------------------------ */
/* portalData.js -> chapter list                                       */
/* ------------------------------------------------------------------ */

function loadPortalData() {
  if (!fs.existsSync(DATA_FILE)) {
    throw new Error(
      'portalData.js was not found. Put generate-seo-pages.js in the same folder as index.html and portalData.js, then run the command from that folder.'
    );
  }
  const source = fs.readFileSync(DATA_FILE, 'utf8');
  const sandbox = {};
  vm.runInNewContext(
    source + '\n;globalThis.__MOCKPORTAL_DATA = PORTAL_DATA;',
    sandbox,
    { filename: 'portalData.js', timeout: 5000 }
  );
  const data = sandbox.__MOCKPORTAL_DATA;
  if (!Array.isArray(data) || !data.length) {
    throw new Error('PORTAL_DATA could not be read from portalData.js.');
  }
  return data;
}

function buildChapterList(portalData) {
  const chapters = [];

  for (const subject of portalData) {
    if (!subject || !subject.title || !Array.isArray(subject.topics)) continue;
    const subjectSlug = SUBJECT_SLUGS[subject.title] || slugify(subject.title);

    for (const topic of subject.topics) {
      if (!topic || !topic.name || !Array.isArray(topic.subtopics)) continue;
      const topicSlug = slugify(topic.name);
      const includeTopicInUrl = !!topicSlug && topicSlug !== subjectSlug;

      for (const chapter of topic.subtopics) {
        if (!chapter || !chapter.name || !chapter.file) continue;
        const chapterSlug = slugify(chapter.name);
        if (!chapterSlug) {
          throw new Error('Could not create a URL slug for chapter: ' + chapter.name);
        }

        const segments = [subjectSlug];
        if (includeTopicInUrl) segments.push(topicSlug);
        segments.push(chapterSlug);

        const fileKey = String(chapter.file).replace(/\\/g, '/');
        if (
          fileKey.startsWith('/') ||
          fileKey.split('/').some(part => part === '..') ||
          !/^[A-Za-z0-9_/-]+$/.test(fileKey)
        ) {
          throw new Error('Unsafe chapter file path in portalData.js: ' + chapter.file);
        }

        chapters.push({
          subjectTitle: subject.title,
          subjectSlug,
          topicName: cleanLabel(topic.name),
          topicSlug,
          hasTopicUrl: includeTopicInUrl,
          chapterName: cleanLabel(chapter.name),
          chapterSlug,
          fileKey,
          segments,
          route: '/' + segments.join('/') + '/',
          questions: []
        });
      }
    }
  }
  return chapters;
}

/* Group chapters into subject -> topic hubs and attach hub routes to each chapter. */
function buildHubs(chapters) {
  const subjects = new Map();
  for (const c of chapters) {
    let s = subjects.get(c.subjectSlug);
    if (!s) {
      s = { title: c.subjectTitle, slug: c.subjectSlug, route: '/' + c.subjectSlug + '/', groups: new Map() };
      subjects.set(c.subjectSlug, s);
    }
    const key = c.hasTopicUrl ? c.topicSlug : '';
    let g = s.groups.get(key);
    if (!g) {
      g = {
        name: c.hasTopicUrl ? c.topicName : '',
        route: c.hasTopicUrl ? '/' + c.subjectSlug + '/' + c.topicSlug + '/' : null,
        subject: s,
        chapters: []
      };
      s.groups.set(key, g);
    }
    g.chapters.push(c);
    c.subject = s;
    c.group = g;
  }
  return subjects;
}

/* ------------------------------------------------------------------ */
/* Reading real questions out of scripts/<chapter>.js                  */
/* ------------------------------------------------------------------ */

const Q_KEYS = ['question', 'q', 'text', 'prompt', 'statement', 'title'];
const OPT_KEYS = ['options', 'opts', 'choices', 'answers', 'option'];
const ANS_KEYS = ['answer', 'ans', 'correct', 'correctAnswer', 'correct_answer', 'correctOption', 'right', 'key'];
const EXP_KEYS = ['explanation', 'exp', 'explain', 'solution', 'rationale', 'reason'];

function pickRaw(obj, keys) {
  for (const k of keys) {
    let v;
    try { v = obj[k]; } catch (e) { v = undefined; }
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return undefined;
}

function pickText(obj, keys) {
  const v = pickRaw(obj, keys);
  return typeof v === 'string' || typeof v === 'number' ? plainText(v) : '';
}

function getOptions(obj) {
  const raw = pickRaw(obj, OPT_KEYS);
  let list = null;
  if (Array.isArray(raw)) {
    list = raw;
  } else if (raw && typeof raw === 'object') {
    list = Object.keys(raw).map(k => raw[k]);
  } else {
    // a/b/c/d, A/B/C/D, option1..4, opt1..4
    const sets = [
      ['a', 'b', 'c', 'd', 'e'],
      ['A', 'B', 'C', 'D', 'E'],
      ['option1', 'option2', 'option3', 'option4', 'option5'],
      ['opt1', 'opt2', 'opt3', 'opt4', 'opt5']
    ];
    for (const set of sets) {
      const found = set.map(k => pickRaw(obj, [k])).filter(v => v !== undefined);
      if (found.length >= 2) { list = found; break; }
    }
  }
  if (!list) return [];
  return list
    .map(o => (o && typeof o === 'object' ? pickText(o, ['text', 'label', 'value', 'option']) : plainText(o)))
    .filter(Boolean);
}

function looksLikeQuestion(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return false;
  return pickText(o, Q_KEYS).length > 5 && getOptions(o).length >= 2;
}

function collectQuestionArrays(value, out, seen, depth) {
  if (depth > 5 || value == null || typeof value !== 'object' || seen.has(value)) return;
  seen.add(value);
  if (Array.isArray(value)) {
    if (value.length && value.slice(0, 3).every(looksLikeQuestion)) { out.push(value); return; }
    for (const v of value.slice(0, 300)) collectQuestionArrays(v, out, seen, depth + 1);
    return;
  }
  let keys = [];
  try { keys = Object.keys(value).slice(0, 300); } catch (e) { return; }
  for (const k of keys) {
    let v;
    try { v = value[k]; } catch (e) { continue; }
    collectQuestionArrays(v, out, seen, depth + 1);
  }
}

function makeSandbox() {
  const noop = function () {};
  const el = () => ({ addEventListener: noop, appendChild: noop, style: {}, classList: { add: noop, remove: noop } });
  const sandbox = {
    console: { log: noop, warn: noop, error: noop, info: noop },
    setTimeout: noop, setInterval: noop, clearTimeout: noop, clearInterval: noop,
    document: {
      addEventListener: noop,
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: el,
      head: el(), body: el()
    },
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    navigator: { userAgent: '' },
    location: { search: '', href: '', hash: '' },
    addEventListener: noop
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  return sandbox;
}

const SANDBOX_STUB_KEYS = new Set([
  'console', 'setTimeout', 'setInterval', 'clearTimeout', 'clearInterval', 'document',
  'localStorage', 'sessionStorage', 'navigator', 'location', 'addEventListener', 'window', 'self'
]);

function normalizeAnswer(raw, options) {
  // returns { text, index, numeric }
  if (raw === undefined || raw === null || raw === '') return { text: '', index: -1, numeric: null };
  if (typeof raw === 'number') return { text: '', index: -1, numeric: raw };
  const s = plainText(raw);
  if (/^[A-Ea-e]$/.test(s)) {
    const idx = s.toUpperCase().charCodeAt(0) - 65;
    return { text: options[idx] || '', index: idx, numeric: null };
  }
  if (/^\d+$/.test(s)) return { text: '', index: -1, numeric: parseInt(s, 10) };
  const idx = options.findIndex(o => o.toLowerCase() === s.toLowerCase());
  return { text: s, index: idx, numeric: null };
}

function extractQuestions(candidates) {
  const arrays = [];
  const seen = new Set();
  for (const c of candidates) collectQuestionArrays(c, arrays, seen, 0);
  if (!arrays.length) return [];

  // Use the largest question array found in the file.
  arrays.sort((a, b) => b.length - a.length);
  const items = arrays[0];

  const parsed = items.filter(looksLikeQuestion).map(o => {
    const options = getOptions(o);
    return {
      question: pickText(o, Q_KEYS),
      options,
      answer: normalizeAnswer(pickRaw(o, ANS_KEYS), options),
      explanation: pickText(o, EXP_KEYS)
    };
  });

  // Numeric answers: decide whether they are 0-based or 1-based for this chapter.
  const nums = parsed.filter(p => p.answer.numeric !== null);
  const oneBased = nums.length > 0 &&
    nums.some(p => p.answer.numeric === p.options.length) &&
    !nums.some(p => p.answer.numeric === 0);

  const result = [];
  for (const p of parsed) {
    let answerText = p.answer.text;
    if (p.answer.numeric !== null) {
      const idx = oneBased ? p.answer.numeric - 1 : p.answer.numeric;
      answerText = p.options[idx] || '';
      p.answer.index = idx;
    }
    if (!answerText) continue; // never show a question whose answer we could not resolve
    result.push({
      question: p.question,
      options: p.options,
      answerIndex: p.answer.index,
      answerText,
      explanation: p.explanation
    });
  }
  return result;
}

function loadChapterQuestions(chapter) {
  const file = path.join(SCRIPTS_DIR, chapter.fileKey + '.js');
  if (!fs.existsSync(file)) return [];
  let source;
  try { source = fs.readFileSync(file, 'utf8'); } catch (e) { return []; }

  const sandbox = makeSandbox();
  const ctx = vm.createContext(sandbox);
  try {
    vm.runInContext(source, ctx, { filename: file, timeout: 3000 });
  } catch (e) {
    // Partially-run files may still have defined their data; keep going.
  }

  const candidates = [];
  for (const k of Object.keys(sandbox)) {
    if (!SANDBOX_STUB_KEYS.has(k)) candidates.push(sandbox[k]);
  }
  // Top-level const/let are not properties of the global object, so look them up by name.
  const names = new Set();
  const re = /(?:^|[;\n\r{}])\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/g;
  let m;
  while ((m = re.exec(source)) !== null) names.add(m[1]);
  for (const name of names) {
    try {
      candidates.push(vm.runInContext('typeof ' + name + " === 'undefined' ? undefined : " + name, ctx, { timeout: 500 }));
    } catch (e) { /* ignore */ }
  }

  try {
    return extractQuestions(candidates);
  } catch (e) {
    return [];
  }
}

/* ------------------------------------------------------------------ */
/* Page rendering                                                      */
/* ------------------------------------------------------------------ */

const CSS = `
    :root{color-scheme:dark;--bg:#0d1117;--panel:#111827;--text:#f1f5f9;--muted:#aab5c5;--blue:#3b82f6;--line:rgba(255,255,255,.13)}
    *{box-sizing:border-box}
    body{margin:0;min-height:100vh;background:var(--bg);color:var(--text);font:16px/1.65 Inter,Arial,sans-serif}
    a{color:#93c5fd}
    .wrap{width:min(920px,calc(100% - 36px));margin:0 auto}
    header{border-bottom:1px solid var(--line);padding:19px 0}
    .brand{font-weight:800;letter-spacing:.3px;color:#fff;text-decoration:none;font-size:1.12rem}
    main{padding:36px 0 60px}
    .crumbs{display:flex;flex-wrap:wrap;gap:9px;align-items:center;color:var(--muted);font-size:.88rem;margin-bottom:24px}
    .crumbs a{color:#93c5fd;text-decoration:none}
    .eyebrow{color:#93c5fd;text-transform:uppercase;letter-spacing:.12em;font-size:.76rem;font-weight:800}
    h1{font-size:clamp(2rem,5vw,3.15rem);line-height:1.12;letter-spacing:-.035em;margin:10px 0 18px}
    .lead{font-size:1.08rem;color:#cbd5e1;max-width:760px}
    .panel{margin-top:28px;padding:25px;border:1px solid var(--line);border-radius:18px;background:linear-gradient(135deg,rgba(255,255,255,.065),rgba(255,255,255,.025));box-shadow:0 12px 35px rgba(0,0,0,.2)}
    h2{font-size:1.22rem;margin:0 0 10px}
    h3{font-size:1.02rem;margin:0 0 8px}
    .muted{color:var(--muted)}
    .points{padding-left:20px;color:#dbe4ef}
    .points li{margin:5px 0}
    .actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
    .button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 20px;border-radius:12px;background:var(--blue);color:#fff;font-weight:800;text-decoration:none;border:1px solid rgba(147,197,253,.35)}
    .button:hover{filter:brightness(1.1)}
    .secondary{background:rgba(255,255,255,.07);border-color:var(--line)}
    .qs{list-style:none;margin:0;padding:0;counter-reset:q}
    .qs>li{counter-increment:q;padding:18px 0;border-top:1px solid var(--line)}
    .qs>li:first-child{border-top:0;padding-top:4px}
    .qs .qt::before{content:"Q" counter(q) ". ";color:#93c5fd;font-weight:800}
    .qt{font-weight:700;margin:0 0 8px}
    .opts{margin:0 0 8px;padding-left:24px;list-style:upper-alpha;color:#dbe4ef}
    details{margin-top:6px;color:#dbe4ef}
    summary{cursor:pointer;color:#93c5fd;font-weight:700}
    .links{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:6px 18px}
    .links a{text-decoration:none}
    .links a:hover{text-decoration:underline}
    .pn{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;margin-bottom:14px}
    footer{border-top:1px solid var(--line);padding:22px 0 32px;color:var(--muted);font-size:.88rem}
    @media(max-width:560px){main{padding-top:25px}.panel{padding:19px}.actions a{width:100%}}
`;

function renderCrumbs(crumbs) {
  const parts = crumbs.map((c, i) => {
    if (i === crumbs.length - 1) return '<span aria-current="page">' + htmlEscape(c.name) + '</span>';
    return '<a href="' + htmlEscape(c.url) + '">' + htmlEscape(c.name) + '</a>';
  });
  return '<nav class="crumbs" aria-label="Breadcrumb">\n      ' +
    parts.join('\n      <span aria-hidden="true">›</span>\n      ') + '\n    </nav>';
}

function pageShell({ title, description, canonical, crumbs, extraSchema, body }) {
  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: i === crumbs.length - 1 ? canonical : c.url
    }))
  };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': canonical + '#webpage',
        url: canonical,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL }
      },
      breadcrumbSchema,
      ...(extraSchema || [])
    ]
  };
  const schemaText = JSON.stringify(schema).replace(/</g, '\\u003c');
  const ogImage = OG_IMAGE
    ? '\n  <meta property="og:image" content="' + htmlEscape(OG_IMAGE) + '">'
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${htmlEscape(title)}</title>
  <meta name="description" content="${htmlEscape(description)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${htmlEscape(canonical)}">
  <meta name="theme-color" content="#0d1117">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${htmlEscape(title)}">
  <meta property="og:description" content="${htmlEscape(description)}">
  <meta property="og:url" content="${htmlEscape(canonical)}">${ogImage}
  <meta name="twitter:card" content="${OG_IMAGE ? 'summary_large_image' : 'summary'}">
  <script type="application/ld+json">${schemaText}</script>
  <style>${CSS}  </style>
</head>
<body>
  <header>
    <div class="wrap"><a class="brand" href="${SITE_URL}">${SITE_NAME}</a></div>
  </header>
  <main class="wrap">
    ${renderCrumbs(crumbs)}

${body}
  </main>
  <footer><div class="wrap">© ${new Date().getFullYear()} Sudhanshu Sharma · ${SITE_NAME}</div></footer>
</body>
</html>
`;
}

function makeLaunchUrl(chapter) {
  const params = new URLSearchParams();
  params.set('launch', '1');
  params.set('file', chapter.fileKey);
  params.set('subject', chapter.subjectTitle);
  params.set('topic', chapter.topicName);
  params.set('subtopic', chapter.chapterName);
  return SITE_URL + '?' + params.toString();
}

function linkList(items) {
  return '<ul class="links">' + items
    .map(c => '<li><a href="' + htmlEscape(abs(c.route)) + '">' + htmlEscape(c.chapterName) + '</a></li>')
    .join('') + '</ul>';
}

function renderQuestions(questions) {
  return '<ol class="qs">' + questions.map(q => {
    const opts = '<ol class="opts">' + q.options.map(o => '<li>' + htmlEscape(o) + '</li>').join('') + '</ol>';
    const letter = q.answerIndex >= 0 ? String.fromCharCode(65 + q.answerIndex) + '. ' : '';
    const exp = q.explanation ? '<p>' + htmlEscape(q.explanation) + '</p>' : '';
    return '<li><p class="qt">' + htmlEscape(q.question) + '</p>' + opts +
      '<details><summary>Show answer</summary><p><strong>Answer: ' + htmlEscape(letter + q.answerText) +
      '</strong></p>' + exp + '</details></li>';
  }).join('') + '</ol>';
}

function makeChapterPage(chapter, extraContent) {
  const canonical = abs(chapter.route);
  const topicForDisplay = chapter.hasTopicUrl ? chapter.topicName : '';
  const categoryLabel = topicForDisplay
    ? topicForDisplay + ', ' + chapter.subjectTitle
    : chapter.subjectTitle;
  const shortCategory = topicForDisplay || chapter.subjectTitle;

  const title = chapter.chapterName + ' MCQs for SSC CGL - ' + shortCategory + ' | ' + SITE_NAME;
  const total = chapter.questions.length;
  const description = truncate(
    'Practise ' + chapter.chapterName + ' MCQs in ' + categoryLabel + ' for SSC CGL and other exams' +
    (total ? ' (' + total + ' questions)' : '') + ', with answers and explanations.',
    158
  );
  const h1 = chapter.chapterName + ' MCQs - ' + categoryLabel;
  const launchUrl = makeLaunchUrl(chapter);
  const sample = chapter.questions.slice(0, SAMPLE_SIZE);

  const crumbs = [{ name: 'Home', url: SITE_URL }, { name: chapter.subjectTitle, url: abs(chapter.subject.route) }];
  if (chapter.group.route) crumbs.push({ name: chapter.group.name, url: abs(chapter.group.route) });
  crumbs.push({ name: chapter.chapterName, url: canonical });

  // Intro
  let aboutHtml = '';
  if (extraContent && extraContent.intro) {
    const paras = String(extraContent.intro).split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    aboutHtml = `
    <section class="panel" aria-labelledby="about-heading">
      <h2 id="about-heading">About ${htmlEscape(chapter.chapterName)}</h2>
      ${paras.map(p => '<p>' + htmlEscape(p) + '</p>').join('\n      ')}
    </section>`;
  }

  // Practice call to action
  const points = [
    total
      ? total + ' multiple-choice questions on ' + chapter.chapterName
      : 'Chapter-wise multiple-choice question practice',
    'Instant answer checking with explanations',
    'Part of ' + categoryLabel + ' for SSC CGL and other competitive exams'
  ];
  const practiceHtml = `
    <section class="panel" aria-labelledby="practice-heading">
      <h2 id="practice-heading">Practise ${htmlEscape(chapter.chapterName)}</h2>
      <ul class="points">
        ${points.map(p => '<li>' + htmlEscape(p) + '</li>').join('\n        ')}
      </ul>
      <div class="actions">
        <a class="button" href="${htmlEscape(launchUrl)}">Start ${htmlEscape(chapter.chapterName)} Practice →</a>
        <a class="button secondary" href="${SITE_URL}">Back to ${SITE_NAME}</a>
      </div>
    </section>`;

  // Sample questions
  let sampleHtml = '';
  const extraSchema = [];
  if (sample.length) {
    sampleHtml = `
    <section class="panel" aria-labelledby="sample-heading">
      <h2 id="sample-heading">Sample ${htmlEscape(chapter.chapterName)} questions with answers</h2>
      ${renderQuestions(sample)}
      <div class="actions">
        <a class="button" href="${htmlEscape(launchUrl)}">Practise all ${total} questions →</a>
      </div>
    </section>`;
    extraSchema.push({
      '@type': 'Quiz',
      '@id': canonical + '#quiz',
      name: chapter.chapterName + ' MCQs',
      about: { '@type': 'Thing', name: chapter.chapterName },
      educationalUse: 'Practice',
      hasPart: sample.map(q => ({
        '@type': 'Question',
        name: q.question,
        text: q.question,
        suggestedAnswer: q.options.map(o => ({ '@type': 'Answer', text: o })),
        acceptedAnswer: { '@type': 'Answer', text: q.answerText }
      }))
    });
  }

  // Related chapters (prev/next + siblings in the same topic)
  const siblings = chapter.group.chapters;
  const idx = siblings.indexOf(chapter);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const others = siblings.filter(c => c !== chapter).slice(0, MAX_SIBLINGS);
  let relatedHtml = '';
  if (others.length) {
    const pn = (prev || next)
      ? '<div class="pn">' +
        (prev ? '<a href="' + htmlEscape(abs(prev.route)) + '">← ' + htmlEscape(prev.chapterName) + '</a>' : '<span></span>') +
        (next ? '<a href="' + htmlEscape(abs(next.route)) + '">' + htmlEscape(next.chapterName) + ' →</a>' : '<span></span>') +
        '</div>'
      : '';
    const hubLink = chapter.group.route
      ? '<a href="' + htmlEscape(abs(chapter.group.route)) + '">' + htmlEscape(chapter.group.name) + '</a>'
      : '<a href="' + htmlEscape(abs(chapter.subject.route)) + '">' + htmlEscape(chapter.subjectTitle) + '</a>';
    relatedHtml = `
    <section class="panel" aria-labelledby="related-heading">
      <h2 id="related-heading">More ${htmlEscape(shortCategory)} chapters</h2>
      ${pn}
      ${linkList(others)}
      <p class="muted" style="margin-top:14px">See all chapters in ${hubLink}.</p>
    </section>`;
  }

  const body = `    <div class="eyebrow">${htmlEscape(categoryLabel)}</div>
    <h1>${htmlEscape(h1)}</h1>
    <p class="lead">Practise ${htmlEscape(chapter.chapterName)} with chapter-wise multiple-choice questions on ${SITE_NAME}.${sample.length ? ' Try the sample questions below, then open the full practice set.' : ' Open the practice set to attempt questions and review answers and explanations.'}</p>
${aboutHtml}${sampleHtml}${practiceHtml}${relatedHtml}`;

  return pageShell({ title, description, canonical, crumbs, extraSchema, body });
}

function makeGroupHubPage(group) {
  const subject = group.subject;
  const canonical = abs(group.route);
  const title = group.name + ' MCQs for SSC CGL - ' + subject.title + ' | ' + SITE_NAME;
  const description = truncate(
    'Chapter-wise ' + group.name + ' MCQ practice for SSC CGL and other exams: ' +
    group.chapters.length + ' chapters in ' + subject.title + ', with answers and explanations.',
    158
  );
  const crumbs = [
    { name: 'Home', url: SITE_URL },
    { name: subject.title, url: abs(subject.route) },
    { name: group.name, url: canonical }
  ];
  const body = `    <div class="eyebrow">${htmlEscape(subject.title)}</div>
    <h1>${htmlEscape(group.name)} MCQs - ${htmlEscape(subject.title)}</h1>
    <p class="lead">${group.chapters.length} chapter${group.chapters.length === 1 ? '' : 's'} of ${htmlEscape(group.name)} multiple-choice practice for SSC CGL and other competitive exams. Pick a chapter to see sample questions with answers and start practising.</p>
    <section class="panel" aria-labelledby="chapters-heading">
      <h2 id="chapters-heading">${htmlEscape(group.name)} chapters</h2>
      ${linkList(group.chapters)}
    </section>`;
  return pageShell({ title, description, canonical, crumbs, body });
}

function makeSubjectHubPage(subject) {
  const canonical = abs(subject.route);
  const groups = [...subject.groups.values()];
  const chapterCount = groups.reduce((n, g) => n + g.chapters.length, 0);
  const title = subject.title + ' MCQs for SSC CGL - Chapter-wise Practice | ' + SITE_NAME;
  const description = truncate(
    'Free ' + subject.title + ' MCQ practice for SSC CGL and other exams: ' + chapterCount +
    ' chapters with answers and explanations.',
    158
  );
  const crumbs = [{ name: 'Home', url: SITE_URL }, { name: subject.title, url: canonical }];

  const sections = groups.map((g, i) => {
    const heading = g.route
      ? '<a href="' + htmlEscape(abs(g.route)) + '">' + htmlEscape(g.name) + '</a>'
      : htmlEscape(groups.length > 1 ? 'Other chapters' : subject.title + ' chapters');
    return `
    <section class="panel" aria-labelledby="g${i}-heading">
      <h2 id="g${i}-heading">${heading}</h2>
      ${linkList(g.chapters)}
    </section>`;
  }).join('');

  const body = `    <div class="eyebrow">Chapter-wise practice</div>
    <h1>${htmlEscape(subject.title)} MCQs for SSC CGL</h1>
    <p class="lead">${chapterCount} chapters of ${htmlEscape(subject.title)} multiple-choice practice, each with sample questions, answers and explanations.</p>${sections}`;
  return pageShell({ title, description, canonical, crumbs, body });
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

function readJsonSafe(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return null; }
}

function main() {
  const portalData = loadPortalData();
  const chapters = buildChapterList(portalData);
  if (!chapters.length) throw new Error('No chapters were found in portalData.js.');

  const subjects = buildHubs(chapters);

  const missing = chapters.filter(c => !fs.existsSync(path.join(SCRIPTS_DIR, c.fileKey + '.js')));

  // Pull real questions from each chapter file.
  for (const c of chapters) c.questions = loadChapterQuestions(c);
  const withQuestions = chapters.filter(c => c.questions.length);
  const withoutQuestions = chapters.filter(c => !c.questions.length);

  // Build every page and make sure no two pages share a URL.
  const customContent = readJsonSafe(CONTENT_FILE) || {};
  const pages = new Map();
  const addPage = (route, segments, html, label) => {
    if (pages.has(route)) {
      throw new Error('Duplicate URL detected: ' + route + '\nBoth "' + pages.get(route).label + '" and "' + label + '" use it.');
    }
    pages.set(route, { route, segments, html, label });
  };

  for (const s of subjects.values()) {
    addPage(s.route, [s.slug], makeSubjectHubPage(s), 'Subject hub: ' + s.title);
    for (const g of s.groups.values()) {
      if (g.route) addPage(g.route, [s.slug, slugify(g.name)], makeGroupHubPage(g), 'Topic hub: ' + g.name);
    }
  }
  for (const c of chapters) {
    addPage(c.route, c.segments, makeChapterPage(c, customContent[c.route]), 'Chapter: ' + c.chapterName);
  }

  console.log('MockPortalSSC SEO generator v2');
  console.log('Subjects found: ' + subjects.size);
  console.log('Chapter pages: ' + chapters.length);
  console.log('Hub pages: ' + (pages.size - chapters.length));
  console.log('Missing chapter JS files: ' + missing.length);
  console.log('Chapters with questions extracted: ' + withQuestions.length + ' / ' + chapters.length);
  if (withoutQuestions.length) {
    console.warn('\nNo questions could be read for ' + withoutQuestions.length + ' chapter(s). First few:');
    for (const c of withoutQuestions.slice(0, 8)) console.warn('  scripts/' + c.fileKey + '.js');
    console.warn('These pages are still generated, but without sample questions (thin content).');
    console.warn('If this is most of your chapters, send one chapter file so the extractor can be adjusted.');
  }

  if (missing.length) {
    console.error('\nThese chapter files were not found under scripts/:');
    for (const c of missing) console.error('  scripts/' + c.fileKey + '.js');
    if (!DRY_RUN) {
      throw new Error('Generation stopped to avoid creating links to missing chapter files.');
    }
  }

  // Homepage canonical check (we never edit index.html, we only warn).
  const homeFile = path.join(ROOT, 'index.html');
  let homeLastmod = new Date().toISOString().slice(0, 10);
  if (fs.existsSync(homeFile)) {
    homeLastmod = fs.statSync(homeFile).mtime.toISOString().slice(0, 10);
    const homeHtml = fs.readFileSync(homeFile, 'utf8');
    if (!/rel=["']canonical["']/i.test(homeHtml)) {
      console.warn('\nWARNING: index.html has no <link rel="canonical">. Add this inside <head> so ?launch=... URLs are not indexed as duplicates:');
      console.warn('  <link rel="canonical" href="' + SITE_URL + '">');
    }
  }

  const sample = withQuestions[0] || chapters[0];
  console.log('\nSample chapter URL: ' + abs(sample.route));
  console.log('Sample app launch URL: ' + makeLaunchUrl(sample));
  if (sample.questions.length) {
    console.log('Sample extracted question: ' + truncate(sample.questions[0].question, 90));
    console.log('  -> answer: ' + truncate(sample.questions[0].answerText, 60));
  }

  if (DRY_RUN) {
    console.log('\nDRY RUN: no files or folders were created or changed.');
    return;
  }

  // lastmod only changes when a page's HTML actually changes.
  const cache = readJsonSafe(CACHE_FILE) || {};
  const newCache = {};
  const today = new Date().toISOString().slice(0, 10);
  const sitemapEntries = [{ loc: SITE_URL, lastmod: homeLastmod }];

  for (const page of pages.values()) {
    const outputFile = path.join(ROOT, ...page.segments, 'index.html');
    fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    fs.writeFileSync(outputFile, page.html, 'utf8');

    const hash = crypto.createHash('sha1').update(page.html).digest('hex');
    const prev = cache[page.route];
    const lastmod = prev && prev.hash === hash ? prev.lastmod : today;
    newCache[page.route] = { hash, lastmod };
    sitemapEntries.push({ loc: abs(page.route), lastmod });
  }
  fs.writeFileSync(CACHE_FILE, JSON.stringify(newCache, null, 1) + '\n', 'utf8');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(e => `  <url>
    <loc>${xmlEscape(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}sitemap.xml
`;
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots, 'utf8');

  console.log('\nSUCCESS');
  console.log('Created/updated ' + chapters.length + ' chapter pages and ' + (pages.size - chapters.length) + ' hub pages.');
  console.log('Created/updated sitemap.xml (' + sitemapEntries.length + ' URLs), robots.txt and .seo-cache.json.');
  console.log('\nExisting index.html, portalData.js and scripts/*.js were not modified.');
}

try {
  main();
} catch (error) {
  console.error('\nERROR: ' + error.message);
  process.exitCode = 1;
}