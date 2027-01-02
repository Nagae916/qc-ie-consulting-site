'use strict';

const fs = require('fs');
const { isDeepStrictEqual } = require('node:util');
const path = require('path');
const { parse } = require('parse5');

const standalonePaths = require('../src/data/.catalog/standalone.json');
const journeyPaths = require('../src/data/.catalog/journeys.json');
const journeyCount = journeyPaths.length + new Set(journeyPaths.map(q=>q.domain)).size;
// /services now uses getStaticProps to publish the current glossary count.
const EXPECTED_PRERENDER_ROUTES = 262 + require('./guide-baseline.cjs').routes.length + standalonePaths.length + journeyCount;
const PAGE_DATA_LIMIT = 128000;
const REVIEW_SLUGS = [
  '2026-required-i-2-answer-review',
  '2026-ii-1-4-answer-review',
  '2026-ii-2-2-answer-review',
  '2026-iii-1-answer-review',
];
const DRAFT_ROUTE = '/guides/engineer/production-modes';

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), file), 'utf8'));
}

function checkGuideMarkup(routes, failures) {
  const destinations = new Set(routes);
  for (const { source, destination } of readJson('.next/routes-manifest.json').redirects) {
    if (destinations.has(destination)) destinations.add(source);
  }
  for (const route of routes.filter(url => url.startsWith('/guides/'))) {
    const html = fs.readFileSync(`.next/server/pages${route}.html`, 'utf8');
    const doc = parse(html, { sourceCodeLocationInfo: true });
    function visit(node) {
      // MDX emits explicit closing tags. An implied paragraph breaks React hydration.
      if (node.tagName === 'p' && !node.sourceCodeLocation?.endTag) {
        failures.push(`unexpected paragraph repair: ${route}`);
      }
      if (node.tagName === 'a') {
        // A link inside an auto-linked MDX heading implicitly closes the outer anchor.
        if (!node.sourceCodeLocation?.endTag) failures.push(`unexpected anchor repair: ${route}`);
        const href = node.attrs.find(a => a.name === 'href')?.value;
        if (href?.startsWith('/guides/') && !destinations.has(href.split(/[?#]/)[0])) {
          failures.push(`missing guide: ${route} -> ${href}`);
        }
      }
      for (const child of node.childNodes ?? []) visit(child);
    }
    visit(doc);
  }
}

function main() {
  const prerender = readJson('.next/prerender-manifest.json');
  const routes = Object.keys(prerender.routes);
  const failures = [];
  const pageData = {};

  if (routes.includes('/roadmaps')) failures.push('retired qualification hub should redirect');
  if (!routes.includes('/glossary')) failures.push('missing glossary');
  if (!routes.includes('/services') ||
      readJson('.next/server/pages/services.json').pageProps.termCount !== readJson('src/data/.catalog/summaries.json').length) {
    failures.push('missing services page or stale glossary count');
  }
  if (!routes.includes('/notes')) failures.push('missing field notes');
  const home = readJson('src/data/.catalog/home-updates.json');
  const archive = readJson('.next/server/pages/notes.json').pageProps;
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date());
  const published = readJson('data/field-notes.json').filter(note => note.publishDate <= today)
    .sort((a, b) => b.publishDate.localeCompare(a.publishDate));
  if (routes.length !== EXPECTED_PRERENDER_ROUTES + published.length) failures.push(`prerenderRoutes=${routes.length}`);
  for (const [i, { id, title, publishDate, tags, body, relatedLinks = [] }] of published.entries()) {
    const route = '/notes/' + id;
    if (!routes.includes(route)) {
      failures.push('missing diary entry: ' + id);
      continue;
    }
    const note = readJson('.next/server/pages' + route + '.json').pageProps.note;
    if (note.body !== body || note.title !== title || note.publishDate !== publishDate ||
        !isDeepStrictEqual(note.tags, tags) || !isDeepStrictEqual(note.relatedLinks, relatedLinks) ||
        !isDeepStrictEqual(archive.notes[i], { id, title, publishDate, tags })) {
      failures.push('incorrect diary entry: ' + id);
    }
    for (const { href } of [...note.terms, ...note.relatedLinks]) {
      if (!routes.includes(href)) failures.push(`missing diary link: ${route} -> ${href}`);
    }
  }
  const noteIds = entries => entries.map(note => note.id).join(',');
  if (noteIds(archive.notes) !== noteIds(published) ||
      noteIds(home.notes) !== noteIds(published.slice(0, 3))) failures.push('field note order or visibility');
  if (home.news.length !== Math.min(readJson('data/news-config.json').homeItems, archive.news.length)) {
    failures.push('home news count');
  }
  for (const slug of ['pe-ie','qc','statistics','production']) {
    if (!routes.includes('/roadmaps/'+slug)) failures.push('missing roadmap: '+slug);
  }
  for (const slug of ['mttr', 'mtbf', 'mttf', 'availability']) {
    if (!routes.includes('/guides/qc/' + slug)) failures.push('missing reliability guide: ' + slug);
  }
  if (routes.includes(DRAFT_ROUTE)) failures.push(`draft route generated=${DRAFT_ROUTE}`);
  if (routes.includes('/guides/stat/xxx')) failures.push('stat template published');
  checkGuideMarkup(routes, failures);

  for (const slug of [...REVIEW_SLUGS, 'study-strategy', 'keyword-priority-100']) {
    const route = `/guides/engineer/${slug}`;
    const file = path.join(process.cwd(), '.next', 'server', 'pages', 'guides', 'engineer', `${slug}.json`);
    if (!routes.includes(route)) failures.push(`missing route=${route}`);
    if (!fs.existsSync(file)) {
      failures.push(`missing page data=${route}`);
      continue;
    }
    const props = JSON.parse(fs.readFileSync(file, 'utf8')).pageProps;
    if ('body' in props.guide || !props.mdxCode) failures.push(`unexpected MDX payload=${route}`);
    const bytes = fs.statSync(file).size;
    pageData[route] = bytes;
    if (bytes >= PAGE_DATA_LIMIT) failures.push(`page data ${route}=${bytes}`);
  }

  const sitemapSource = fs.readFileSync(path.join(process.cwd(), 'pages', 'sitemap.xml.tsx'), 'utf8');
  if (sitemapSource.includes('/prototypes/engineer-answer-review')) {
    failures.push('prototype is hard-coded into sitemap source');
  }

  if (failures.length) {
    console.error(`Build output validation failed: ${failures.join(', ')}`);
    process.exit(1);
  }

  console.log(JSON.stringify({
    prerenderRoutes: routes.length,
    staticPageBaseline: require('./guide-baseline.cjs').staticBase + standalonePaths.length + journeyCount + published.length,
    pageData,
    draftGenerated: false,
    prototypeInSitemapSource: false,
  }, null, 2));
}

main();
