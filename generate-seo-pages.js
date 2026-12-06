#!/usr/bin/env node
/*
 * MockPortalSSC SEO page generator (v3 - premium design, relative links)
 *
 * Run from the ROOT of your GitHub Pages repository:
 *   node generate-seo-pages.js --dry-run
 *   node generate-seo-pages.js
 *   node generate-seo-pages.js --sample=10      (how many sample questions per page)
 *   node generate-seo-pages.js --local          (links end in index.html, for opening files from disk)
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
  sandbox.window = sandbox;   /* portalData.js also sets window.BOOKS_DATA / window.BOOKS_FOLDER */
  sandbox.self = sandbox;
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

/*
 * Links between generated pages and the "Start practice" buttons are RELATIVE
 * (../../ style), so they work on mockportalssc.in, on a github.io preview and
 * when you open the files from your computer. Canonical URLs, schema and the
 * sitemap stay absolute.
 *
 * Opening generated files directly from disk (file://)? Run with --local so
 * links end in index.html:   node generate-seo-pages.js --local
 */
const LOCAL_MODE = process.argv.includes('--local');
let CURRENT_DEPTH = 1; // how many folders deep the page being rendered is

function upPath() { return '../'.repeat(CURRENT_DEPTH); }
function homeHref() { return upPath() + (LOCAL_MODE ? 'index.html' : ''); }
function routeHref(route) { return upPath() + route.slice(1) + (LOCAL_MODE ? 'index.html' : ''); }

const CSS = `
    :root{color-scheme:dark;--ink:#090e1c;--surface:#111933;--raised:#172042;--line:#27335a;--text:#eef1fa;--soft:#c3cbe3;--muted:#8f9bbf;--saffron:#f4b740;--saffron-ink:#2a1a00;--right:#58d6a0;--wrong:#ff7b86;--serif:"Fraunces",Georgia,"Times New Roman",serif;--sans:"Instrument Sans",system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans","Noto Sans Devanagari",Arial,sans-serif}
    *{box-sizing:border-box}
    html{-webkit-text-size-adjust:100%}
    body{margin:0;min-height:100vh;background:var(--ink);color:var(--text);font:400 1rem/1.7 var(--sans);-webkit-font-smoothing:antialiased}
    a{color:var(--saffron);text-underline-offset:3px}
    a:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--saffron);outline-offset:3px;border-radius:8px}
    .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
    .wrap{width:min(960px,calc(100% - 40px));margin:0 auto}

    .top{position:sticky;top:0;z-index:5;background:rgba(9,14,28,.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
    .top .wrap{display:flex;align-items:center;justify-content:space-between;height:60px}
    .brand{display:inline-flex;align-items:center;gap:10px;font-family:var(--serif);font-weight:700;font-size:1.18rem;letter-spacing:-.01em;color:var(--text);text-decoration:none}
    .mark{width:22px;height:22px;border-radius:50%;border:2px solid var(--saffron);display:grid;place-items:center}
    .mark::after{content:"";width:9px;height:9px;border-radius:50%;background:var(--saffron)}
    .toplink{color:var(--soft);text-decoration:none;font-size:.92rem;font-weight:500;padding:8px 14px;border:1px solid var(--line);border-radius:999px;transition:border-color .15s,color .15s}
    .toplink:hover{border-color:var(--saffron);color:var(--saffron)}

    main{padding:0 0 72px}
    .crumbs{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;color:var(--muted);font-size:.88rem}
    .crumbs a{color:var(--muted);text-decoration:none}
    .crumbs a:hover{color:var(--saffron)}
    .crumbs [aria-current]{color:var(--soft)}

    .hero{position:relative;isolation:isolate;padding:34px 0 8px}
    .hero::before{content:"";position:absolute;inset:0 0 0 42%;z-index:-1;pointer-events:none;background-image:radial-gradient(circle,transparent 6px,rgba(143,155,191,.2) 6.5px,rgba(143,155,191,.2) 7.5px,transparent 8px);background-size:30px 30px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 70%);mask-image:linear-gradient(90deg,transparent,#000 70%)}
    h1{font-family:var(--serif);font-weight:700;font-size:clamp(2.1rem,5.4vw,3.5rem);line-height:1.08;letter-spacing:-.022em;margin:26px 0 0;max-width:820px}
    h1 small{display:block;font-family:var(--sans);font-weight:500;font-size:clamp(1rem,2.2vw,1.18rem);letter-spacing:0;line-height:1.4;color:var(--muted);margin-top:12px}
    .lead{font-size:1.1rem;color:var(--soft);max-width:660px;margin:20px 0 0}
    .facts{display:flex;flex-wrap:wrap;gap:8px 26px;margin:26px 0 0;padding:0;list-style:none;color:var(--soft);font-size:.95rem}
    .facts li{display:flex;align-items:center;gap:9px}
    .facts li::before{content:"";width:9px;height:9px;border-radius:50%;border:2px solid var(--saffron);flex:none}
    .actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
    .button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 26px;border-radius:14px;background:var(--saffron);color:var(--saffron-ink);font-weight:600;font-size:1rem;text-decoration:none;box-shadow:0 10px 28px -10px rgba(244,183,64,.6);transition:transform .15s,box-shadow .15s}
    .button:hover{transform:translateY(-1px);box-shadow:0 14px 30px -10px rgba(244,183,64,.7)}
    .button.secondary{background:transparent;color:var(--text);border:1px solid var(--line);box-shadow:none}
    .button.secondary:hover{border-color:var(--saffron);color:var(--saffron)}

    .sec{margin-top:60px}
    h2{font-family:var(--serif);font-weight:700;font-size:1.65rem;line-height:1.2;letter-spacing:-.012em;margin:0 0 8px}
    h2 a{color:inherit;text-decoration:none}
    h2 a:hover{color:var(--saffron)}
    .sub{color:var(--muted);margin:0 0 24px}
    .sec p{max-width:70ch}
    .muted{color:var(--muted)}

    .qs{list-style:none;margin:0;padding:0}
    .q{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:24px;margin:0 0 16px}
    .qt{font-family:var(--serif);font-weight:500;font-size:1.16rem;line-height:1.55;margin:0 0 18px}
    .qn{display:inline-block;margin-right:10px;padding:1px 10px;border-radius:999px;background:var(--saffron);color:var(--saffron-ink);font-family:var(--sans);font-size:.78rem;font-weight:600;vertical-align:2px}
    .opts{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:8px}
    .opt{display:flex;align-items:flex-start;gap:12px;width:100%;padding:11px 14px;text-align:left;font:inherit;color:var(--soft);background:transparent;border:1px solid var(--line);border-radius:12px;cursor:pointer;transition:border-color .15s,background .15s}
    .opt:hover:not(:disabled){border-color:var(--saffron);background:var(--raised)}
    .opt:disabled{cursor:default;color:var(--soft)}
    .bub{flex:none;width:28px;height:28px;margin-top:-1px;border-radius:50%;border:1.5px solid var(--muted);display:grid;place-items:center;font-size:.78rem;font-weight:600;color:var(--muted);transition:background .15s,border-color .15s,color .15s}
    .opt.right{border-color:var(--right);background:rgba(88,214,160,.09)}
    .opt.right .bub{background:var(--right);border-color:var(--right);color:#052418}
    .opt.wrong{border-color:var(--wrong);background:rgba(255,123,134,.09)}
    .opt.wrong .bub{background:var(--wrong);border-color:var(--wrong);color:#2e060b}
    .q details{border-top:1px dashed var(--line);padding-top:14px}
    .q summary{cursor:pointer;color:var(--saffron);font-weight:600;list-style:none}
    .q summary::-webkit-details-marker{display:none}
    .q summary::before{content:"+";display:inline-block;width:1.1em}
    .q details[open] summary::before{content:"\\2013"}
    .ans{margin-top:12px}
    .ans-line{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-weight:600;color:var(--right)}
    .ans-line .bub{border-color:var(--right);background:var(--right);color:#052418}
    .ans p{margin:0 0 6px;color:var(--soft)}

    .cta{margin-top:60px;padding:34px;border-radius:24px;background:var(--raised);border:1px solid rgba(244,183,64,.5)}
    .cta h2{margin-bottom:14px}
    .points{list-style:none;margin:0;padding:0;display:grid;gap:8px;color:var(--soft)}
    .points li{display:flex;gap:12px;align-items:baseline}
    .points li::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--saffron);transform:translateY(-1px)}
    .cta .actions{margin-top:26px}

    .links{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}
    .links a{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:13px 16px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--text);text-decoration:none;transition:border-color .15s,background .15s}
    .links a:hover{border-color:var(--saffron);background:var(--raised)}
    .links .n{flex:none;font-size:.8rem;color:var(--muted)}
    .pn{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px}
    .pn a{display:block;padding:16px 18px;border-radius:16px;border:1px solid var(--line);background:var(--surface);color:var(--text);text-decoration:none;transition:border-color .15s}
    .pn a:hover{border-color:var(--saffron)}
    .pn small{display:block;color:var(--muted);font-size:.82rem}
    .pn .next{text-align:right}
    .group + .group{margin-top:44px}

    footer{border-top:1px solid var(--line);padding:24px 0 36px;color:var(--muted);font-size:.88rem}
    @media(max-width:640px){.hero{padding-top:24px}.hero::before{inset:0 0 0 20%;opacity:.6}.q{padding:18px}.cta{padding:24px}.actions .button{width:100%}.pn{grid-template-columns:1fr}.pn .next{text-align:left}.toplink{display:none}}
    @media(prefers-reduced-motion:reduce){*{transition:none!important}}
`;

const PAGE_SCRIPT = `
(function(){
  var qs=document.querySelectorAll('.q');
  Array.prototype.forEach.call(qs,function(q){
    var ans=parseInt(q.getAttribute('data-ans'),10);
    var opts=q.querySelectorAll('.opt');
    var det=q.querySelector('details');
    Array.prototype.forEach.call(opts,function(b){
      b.addEventListener('click',function(){
        if(q.classList.contains('done'))return;
        q.classList.add('done');
        var i=parseInt(b.getAttribute('data-i'),10);
        Array.prototype.forEach.call(opts,function(o){
          o.disabled=true;
          if(parseInt(o.getAttribute('data-i'),10)===ans)o.classList.add('right');
        });
        if(ans>=0&&i!==ans)b.classList.add('wrong');
        if(det)det.open=true;
      });
    });
  });
})();
`;

function renderCrumbs(crumbs) {
  const parts = crumbs.map((c, i) => {
    if (i === crumbs.length - 1) return '<span aria-current="page">' + htmlEscape(c.name) + '</span>';
    return '<a href="' + htmlEscape(routeHref(c.route)) + '">' + htmlEscape(c.name) + '</a>';
  });
  return '<nav class="crumbs" aria-label="Breadcrumb">\n      ' +
    parts.join('\n      <span aria-hidden="true">/</span>\n      ') + '\n    </nav>';
}

function pageShell({ title, description, canonical, crumbs, extraSchema, body, hasScript }) {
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
  <meta name="theme-color" content="#090e1c">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${htmlEscape(title)}">
  <meta property="og:description" content="${htmlEscape(description)}">
  <meta property="og:url" content="${htmlEscape(canonical)}">${ogImage}
  <meta name="twitter:card" content="${OG_IMAGE ? 'summary_large_image' : 'summary'}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Instrument+Sans:wght@400;500;600&display=swap">
  <script type="application/ld+json">${schemaText}</script>
  <style>${CSS}  </style>
</head>
<body>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="${htmlEscape(homeHref())}"><span class="mark" aria-hidden="true"></span>${SITE_NAME}</a>
      <a class="toplink" href="${htmlEscape(homeHref())}">Open practice portal</a>
    </div>
  </header>
  <main class="wrap">
${body}
  </main>
  <footer><div class="wrap">© ${new Date().getFullYear()} Sudhanshu Sharma · ${SITE_NAME}</div></footer>${hasScript ? '\n  <script>' + PAGE_SCRIPT + '</script>' : ''}
</body>
</html>
`;
}

/* Absolute launch URL (used for logging only). */
function launchParams(chapter) {
  const params = new URLSearchParams();
  params.set('launch', '1');
  params.set('file', chapter.fileKey);
  params.set('subject', chapter.subjectTitle);
  params.set('topic', chapter.topicName);
  params.set('subtopic', chapter.chapterName);
  return params.toString();
}

function makeLaunchUrl(chapter) {
  return SITE_URL + '?' + launchParams(chapter);
}

/* Relative launch link used inside generated pages. */
function launchHref(chapter) {
  return homeHref() + '?' + launchParams(chapter);
}

function linkList(items) {
  return '<ul class="links">' + items.map(c => {
    const n = c.questions && c.questions.length
      ? '<span class="n">' + c.questions.length + ' Qs</span>'
      : '';
    return '<li><a href="' + htmlEscape(routeHref(c.route)) + '"><span>' + htmlEscape(c.chapterName) + '</span>' + n + '</a></li>';
  }).join('') + '</ul>';
}

function renderHero({ crumbs, title, sub, lead, facts, actions }) {
  const factsHtml = facts && facts.length
    ? '\n      <ul class="facts">' + facts.map(f => '<li>' + htmlEscape(f) + '</li>').join('') + '</ul>'
    : '';
  const actionsHtml = actions ? '\n      <div class="actions">' + actions + '</div>' : '';
  return `    <section class="hero">
      ${renderCrumbs(crumbs)}
      <h1>${title}${sub ? '<span class="sr-only"> - </span><small>' + htmlEscape(sub) + '</small>' : ''}</h1>
      <p class="lead">${lead}</p>${factsHtml}${actionsHtml}
    </section>`;
}

function renderQuestions(questions) {
  return '<ol class="qs">' + questions.map((q, i) => {
    const opts = '<ul class="opts">' + q.options.map((o, j) =>
      '<li><button type="button" class="opt" data-i="' + j + '"><span class="bub" aria-hidden="true">' +
      String.fromCharCode(65 + j) + '</span><span>' + htmlEscape(o) + '</span></button></li>'
    ).join('') + '</ul>';
    const bubble = q.answerIndex >= 0 ? '<span class="bub" aria-hidden="true">' + String.fromCharCode(65 + q.answerIndex) + '</span>' : '';
    const letter = q.answerIndex >= 0 ? String.fromCharCode(65 + q.answerIndex) + '. ' : '';
    const exp = q.explanation ? '<p>' + htmlEscape(q.explanation) + '</p>' : '';
    return '<li class="q" data-ans="' + q.answerIndex + '">' +
      '<p class="qt"><span class="qn">Q' + (i + 1) + '</span>' + htmlEscape(q.question) + '</p>' +
      opts +
      '<details><summary>Show answer</summary><div class="ans"><p class="ans-line">' + bubble +
      '<span>Answer: ' + htmlEscape(letter + q.answerText) + '</span></p>' + exp + '</div></details></li>';
  }).join('') + '</ol>';
}

function makeChapterPage(chapter, extraContent) {
  CURRENT_DEPTH = chapter.segments.length;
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
  const launchUrl = launchHref(chapter);
  const sample = chapter.questions.slice(0, SAMPLE_SIZE);

  const crumbs = [
    { name: 'Home', url: SITE_URL, route: '/' },
    { name: chapter.subjectTitle, url: abs(chapter.subject.route), route: chapter.subject.route }
  ];
  if (chapter.group.route) crumbs.push({ name: chapter.group.name, url: abs(chapter.group.route), route: chapter.group.route });
  crumbs.push({ name: chapter.chapterName, url: canonical, route: chapter.route });

  const hero = renderHero({
    crumbs,
    title: htmlEscape(chapter.chapterName) + ' MCQs',
    sub: categoryLabel,
    lead: 'Practise ' + htmlEscape(chapter.chapterName) + ' with chapter-wise multiple-choice questions on ' + SITE_NAME + '.' +
      (sample.length ? ' Try the sample questions below, then open the full practice set.' : ' Open the practice set to attempt questions and review answers and explanations.'),
    facts: [
      total ? total + ' multiple-choice questions' : 'Chapter-wise multiple-choice practice',
      'Instant answer checking with explanations',
      'For SSC CGL and other exams'
    ],
    actions:
      '<a class="button" rel="nofollow" href="' + htmlEscape(launchUrl) + '">Start ' + htmlEscape(chapter.chapterName) + ' practice</a>' +
      (sample.length ? '<a class="button secondary" href="#samples">See sample questions</a>' : '')
  });

  // Optional hand-written intro
  let aboutHtml = '';
  if (extraContent && extraContent.intro) {
    const paras = String(extraContent.intro).split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    aboutHtml = `
    <section class="sec" aria-labelledby="about-heading">
      <h2 id="about-heading">About ${htmlEscape(chapter.chapterName)}</h2>
      ${paras.map(p => '<p>' + htmlEscape(p) + '</p>').join('\n      ')}
    </section>`;
  }

  // Sample questions
  let sampleHtml = '';
  const extraSchema = [];
  if (sample.length) {
    sampleHtml = `
    <section class="sec" id="samples" aria-labelledby="sample-heading">
      <h2 id="sample-heading">Sample ${htmlEscape(chapter.chapterName)} questions with answers</h2>
      <p class="sub">Tap an option to check your answer. The explanation opens automatically.</p>
      ${renderQuestions(sample)}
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

  // Practice call to action
  const practiceHtml = `
    <section class="cta" aria-labelledby="practice-heading">
      <h2 id="practice-heading">Practise ${htmlEscape(chapter.chapterName)}</h2>
      <ul class="points">
        <li>${htmlEscape(total ? total + ' multiple-choice questions on ' + chapter.chapterName : 'Chapter-wise multiple-choice question practice')}</li>
        <li>Instant answer checking with explanations</li>
        <li>${htmlEscape('Part of ' + categoryLabel + ' for SSC CGL and other competitive exams')}</li>
      </ul>
      <div class="actions">
        <a class="button" rel="nofollow" href="${htmlEscape(launchUrl)}">${total ? 'Practise all ' + total + ' questions' : 'Start practice'}</a>
        <a class="button secondary" href="${htmlEscape(homeHref())}">Back to ${SITE_NAME}</a>
      </div>
    </section>`;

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
        (prev ? '<a href="' + htmlEscape(routeHref(prev.route)) + '"><small>Previous chapter</small>' + htmlEscape(prev.chapterName) + '</a>' : '<span></span>') +
        (next ? '<a class="next" href="' + htmlEscape(routeHref(next.route)) + '"><small>Next chapter</small>' + htmlEscape(next.chapterName) + '</a>' : '<span></span>') +
        '</div>'
      : '';
    const hubLink = chapter.group.route
      ? '<a href="' + htmlEscape(routeHref(chapter.group.route)) + '">' + htmlEscape(chapter.group.name) + '</a>'
      : '<a href="' + htmlEscape(routeHref(chapter.subject.route)) + '">' + htmlEscape(chapter.subjectTitle) + '</a>';
    relatedHtml = `
    <section class="sec" aria-labelledby="related-heading">
      <h2 id="related-heading">More ${htmlEscape(shortCategory)} chapters</h2>
      <p class="sub">See all chapters in ${hubLink}.</p>
      ${pn}
      ${linkList(others)}
    </section>`;
  }

  const body = `${hero}
${aboutHtml}${sampleHtml}${practiceHtml}${relatedHtml}`;

  return pageShell({ title, description, canonical, crumbs, extraSchema, body, hasScript: sample.length > 0 });
}

function makeGroupHubPage(group) {
  CURRENT_DEPTH = 2;
  const subject = group.subject;
  const canonical = abs(group.route);
  const title = group.name + ' MCQs for SSC CGL - ' + subject.title + ' | ' + SITE_NAME;
  const description = truncate(
    'Chapter-wise ' + group.name + ' MCQ practice for SSC CGL and other exams: ' +
    group.chapters.length + ' chapters in ' + subject.title + ', with answers and explanations.',
    158
  );
  const crumbs = [
    { name: 'Home', url: SITE_URL, route: '/' },
    { name: subject.title, url: abs(subject.route), route: subject.route },
    { name: group.name, url: canonical, route: group.route }
  ];
  const hero = renderHero({
    crumbs,
    title: htmlEscape(group.name) + ' MCQs',
    sub: subject.title,
    lead: group.chapters.length + ' chapter' + (group.chapters.length === 1 ? '' : 's') + ' of ' + htmlEscape(group.name) +
      ' multiple-choice practice for SSC CGL and other competitive exams. Pick a chapter to see sample questions with answers and start practising.'
  });
  const body = `${hero}
    <section class="sec" aria-labelledby="chapters-heading">
      <h2 id="chapters-heading">${htmlEscape(group.name)} chapters</h2>
      <p class="sub">Choose a chapter to begin.</p>
      ${linkList(group.chapters)}
    </section>`;
  return pageShell({ title, description, canonical, crumbs, body });
}

function makeSubjectHubPage(subject) {
  CURRENT_DEPTH = 1;
  const canonical = abs(subject.route);
  const groups = [...subject.groups.values()];
  const chapterCount = groups.reduce((n, g) => n + g.chapters.length, 0);
  const title = subject.title + ' MCQs for SSC CGL - Chapter-wise Practice | ' + SITE_NAME;
  const description = truncate(
    'Free ' + subject.title + ' MCQ practice for SSC CGL and other exams: ' + chapterCount +
    ' chapters with answers and explanations.',
    158
  );
  const crumbs = [
    { name: 'Home', url: SITE_URL, route: '/' },
    { name: subject.title, url: canonical, route: subject.route }
  ];

  const sections = groups.map((g, i) => {
    const heading = g.route
      ? '<a href="' + htmlEscape(routeHref(g.route)) + '">' + htmlEscape(g.name) + '</a>'
      : htmlEscape(groups.length > 1 ? 'Other chapters' : subject.title + ' chapters');
    return `
      <div class="group">
        <h2 id="g${i}-heading">${heading}</h2>
        <p class="sub">${g.chapters.length} chapter${g.chapters.length === 1 ? '' : 's'}</p>
        ${linkList(g.chapters)}
      </div>`;
  }).join('');

  const hero = renderHero({
    crumbs,
    title: htmlEscape(subject.title) + ' MCQs for SSC CGL',
    sub: 'Chapter-wise practice',
    lead: chapterCount + ' chapters of ' + htmlEscape(subject.title) + ' multiple-choice practice, each with sample questions, answers and explanations.'
  });
  const body = `${hero}
    <section class="sec" aria-label="${htmlEscape(subject.title)} chapters">${sections}
    </section>`;
  return pageShell({ title, description, canonical, crumbs, body });
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

function readJsonSafe(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return null; }
}


/* Looks for code that reads the ?launch=...&file=... parameters, so a dead "Start practice" button is explained. */
function checkLaunchHandler() {
  const files = [];
  try {
    for (const f of fs.readdirSync(ROOT)) {
      if (/\.(html|js)$/i.test(f) && f !== 'generate-seo-pages.js') files.push(path.join(ROOT, f));
    }
  } catch (e) { /* ignore */ }
  let text = '';
  for (const f of files) {
    try { text += '\n' + fs.readFileSync(f, 'utf8'); } catch (e) { /* ignore */ }
  }
  const reads = name => new RegExp('[\'"]' + name + '[\'"]').test(text);
  const wanted = ['launch', 'file', 'subject', 'topic', 'subtopic'];
  const missingParams = wanted.filter(n => !reads(n));
  if (!text) return;
  if (!reads('launch')) {
    console.warn('\nWARNING: no code reading the "launch" URL parameter was found in index.html or the root .js files.');
    console.warn('The "Start practice" buttons open  ' + SITE_URL + '?launch=1&file=...  and the app must read that to open the test.');
    console.warn('If your app uses a different URL format, change launchParams() / launchHref() near the top of the Page rendering section.');
  } else if (missingParams.length) {
    console.warn('\nNOTE: the app reads "launch" but these parameters were not found in its code: ' + missingParams.join(', '));
    console.warn('If tests still do not open, the app may expect different parameter names than launchParams() sends.');
  }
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

  console.log('MockPortalSSC SEO generator v3');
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

  checkLaunchHandler();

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