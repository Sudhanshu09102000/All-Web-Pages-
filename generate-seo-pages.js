#!/usr/bin/env node
/*
 * MockPortalSSC SEO page generator
 *
 * Run this file from the ROOT of your GitHub Pages repository:
 *   node generate-seo-pages.js --dry-run
 *   node generate-seo-pages.js
 *
 * It reads portalData.js and creates:
 *   - one static index.html page per chapter
 *   - sitemap.xml
 *   - robots.txt
 *
 * It does NOT modify your existing index.html, portalData.js, or chapter JS files.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = process.cwd();
const SITE_URL = 'https://mockportalssc.in/';
const DATA_FILE = path.join(ROOT, 'portalData.js');
const SCRIPTS_DIR = path.join(ROOT, 'scripts');
const DRY_RUN = process.argv.includes('--dry-run');

const SUBJECT_SLUGS = {
  'General Awareness': 'general-awareness',
  'English Comprehension': 'english',
  'Computer Awareness': 'computer-awareness'
};

function htmlEscape(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

function xmlEscape(value) {
  return String(value).replace(/[<>&'"]/g, ch => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;'
  })[ch]);
}

function cleanLabel(value) {
  return String(value || '')
    .replace(/^\s*\d+(?:-[A-Za-z])?\s*[\.\)]?\s*/, '')
    .trim();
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
      const includeTopicInUrl = topicSlug && topicSlug !== subjectSlug;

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
          chapterName: cleanLabel(chapter.name),
          chapterSlug,
          fileKey,
          segments,
          route: '/' + segments.join('/') + '/'
        });
      }
    }
  }

  const seen = new Map();
  for (const chapter of chapters) {
    if (seen.has(chapter.route)) {
      throw new Error(
        'Duplicate chapter URL detected: ' + chapter.route +
        '\nBoth "' + seen.get(chapter.route) + '" and "' + chapter.chapterName + '" use this URL.'
      );
    }
    seen.set(chapter.route, chapter.chapterName);
  }

  return chapters;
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

function makePage(chapter) {
  const canonical = new URL(chapter.route.slice(1), SITE_URL).toString();
  const topicForDisplay = chapter.topicSlug === chapter.subjectSlug ? '' : chapter.topicName;
  const categoryLabel = topicForDisplay
    ? topicForDisplay + ', ' + chapter.subjectTitle
    : chapter.subjectTitle;
  const title = chapter.chapterName + ' MCQ - ' + categoryLabel + ' | MockPortalSSC';
  const description =
    'Practise ' + chapter.chapterName + ' MCQs in ' + categoryLabel +
    ' for SSC CGL and other exams, with chapter-wise questions, answers and explanations.';
  const h1 = chapter.chapterName + ' MCQ Practice - ' + categoryLabel;
  const launchUrl = makeLaunchUrl(chapter);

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
        isPartOf: {
          '@type': 'WebSite',
          name: 'MockPortalSSC',
          url: SITE_URL
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: chapter.chapterName,
            item: canonical
          }
        ]
      }
    ]
  };

  const schemaText = JSON.stringify(schema).replace(/</g, '\\u003c');
  const breadcrumbTopic = topicForDisplay
    ? '<span aria-hidden="true">›</span><span>' + htmlEscape(topicForDisplay) + '</span>'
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
  <meta property="og:site_name" content="MockPortalSSC">
  <meta property="og:title" content="${htmlEscape(title)}">
  <meta property="og:description" content="${htmlEscape(description)}">
  <meta property="og:url" content="${htmlEscape(canonical)}">
  <script type="application/ld+json">${schemaText}</script>
  <style>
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
    .muted{color:var(--muted)}
    .points{padding-left:20px;color:#dbe4ef}
    .points li{margin:5px 0}
    .actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
    .button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 20px;border-radius:12px;background:var(--blue);color:#fff;font-weight:800;text-decoration:none;border:1px solid rgba(147,197,253,.35)}
    .button:hover{filter:brightness(1.1)}
    .secondary{background:rgba(255,255,255,.07);border-color:var(--line)}
    footer{border-top:1px solid var(--line);padding:22px 0 32px;color:var(--muted);font-size:.88rem}
    @media(max-width:560px){main{padding-top:25px}.panel{padding:19px}.actions a{width:100%}}
  </style>
</head>
<body>
  <header>
    <div class="wrap"><a class="brand" href="${SITE_URL}">MockPortalSSC</a></div>
  </header>
  <main class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="${SITE_URL}">Home</a>
      <span aria-hidden="true">›</span>
      <span>${htmlEscape(chapter.subjectTitle)}</span>
      ${breadcrumbTopic}
      <span aria-hidden="true">›</span>
      <span aria-current="page">${htmlEscape(chapter.chapterName)}</span>
    </nav>

    <div class="eyebrow">${htmlEscape(categoryLabel)}</div>
    <h1>${htmlEscape(h1)}</h1>
    <p class="lead">Practise ${htmlEscape(chapter.chapterName)} with chapter-wise multiple-choice questions on MockPortalSSC. Open the existing practice engine to attempt questions and review their answers and explanations.</p>

    <section class="panel" aria-labelledby="practice-heading">
      <h2 id="practice-heading">Practise ${htmlEscape(chapter.chapterName)}</h2>
      <p class="muted">This chapter is part of ${htmlEscape(categoryLabel)}.</p>
      <ul class="points">
        <li>Chapter-wise multiple-choice question practice</li>
        <li>Answer checking and detailed explanations in the existing app</li>
        <li>Existing account and progress features remain in the original application</li>
      </ul>
      <div class="actions">
        <a class="button" href="${htmlEscape(launchUrl)}">Start ${htmlEscape(chapter.chapterName)} Practice →</a>
        <a class="button secondary" href="${SITE_URL}">Back to MockPortalSSC</a>
      </div>
    </section>
  </main>
  <footer><div class="wrap">© 2026 Sudhanshu Sharma · MockPortalSSC</div></footer>
</body>
</html>
`;
}

function main() {
  const portalData = loadPortalData();
  const chapters = buildChapterList(portalData);

  if (!chapters.length) {
    throw new Error('No chapters were found in portalData.js.');
  }

  const missing = chapters.filter(chapter =>
    !fs.existsSync(path.join(SCRIPTS_DIR, chapter.fileKey + '.js'))
  );

  console.log('MockPortalSSC SEO generator');
  console.log('Subjects found: ' + portalData.length);
  console.log('Chapter pages found: ' + chapters.length);
  console.log('Unique chapter URLs: ' + new Set(chapters.map(c => c.route)).size);
  console.log('Missing chapter JS files: ' + missing.length);

  if (missing.length) {
    console.error('\nThese chapter files were not found under scripts/:');
    for (const chapter of missing) console.error('  scripts/' + chapter.fileKey + '.js');
    if (!DRY_RUN) {
      throw new Error('Generation stopped to avoid creating links to missing chapter files.');
    }
  }

  const sample = chapters.find(c => c.chapterName.toLowerCase().includes('preamble')) || chapters[0];
  console.log('\nSample chapter URL: ' + new URL(sample.route.slice(1), SITE_URL).toString());
  console.log('Sample app launch URL: ' + makeLaunchUrl(sample));

  if (DRY_RUN) {
    console.log('\nDRY RUN: no files or folders were created or changed.');
    return;
  }

  const sitemapEntries = [
    {
      loc: SITE_URL,
      priority: '1.0'
    },
    ...chapters.map(chapter => ({
      loc: new URL(chapter.route.slice(1), SITE_URL).toString(),
      priority: '0.8'
    }))
  ];

  for (const chapter of chapters) {
    const outputFile = path.join(ROOT, ...chapter.segments, 'index.html');
    fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    fs.writeFileSync(outputFile, makePage(chapter), 'utf8');
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(entry => `  <url>
    <loc>${xmlEscape(entry.loc)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${entry.priority}</priority>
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
  console.log('Created/updated ' + chapters.length + ' chapter pages.');
  console.log('Created/updated sitemap.xml.');
  console.log('Created/updated robots.txt.');
  console.log('\nExisting index.html, portalData.js and scripts/*.js were not modified.');
}

try {
  main();
} catch (error) {
  console.error('\nERROR: ' + error.message);
  process.exitCode = 1;
}
