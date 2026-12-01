'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ids = require('../src/data/glossary-term-ids.json');

const root = path.join('.next', 'server', 'pages');
const pathFor = (href, extension) => path.join(root, href.split('#')[0].slice(1) + extension);
const indexUrl = '/guides/engineer/keywords';
const priorityUrl = '/guides/engineer/keyword-priority-100';

async function main() {
  const indexData = fs.readFileSync(pathFor(indexUrl, '.json'));
  assert.ok(indexData.length < 128000, 'Glossary index Page Data must be below 128,000 bytes');
  if (indexData.length > 120000) console.warn('Glossary index exceeds planning threshold of 120,000 bytes.');
  const { termIndex } = JSON.parse(indexData).pageProps;
  const legacyIds = new Set(Object.values(ids));
  const entries = new Map(termIndex.map(row => [row[0], row]));
  assert.equal(entries.size, termIndex.length, 'Duplicate glossary IDs');

  const html = new Map(), props = new Map();
  function checkHref(href) {
    assert.ok(href.startsWith('/guides/'), href);
    const [pathname, fragment] = href.split('#');
    if (!html.has(pathname)) html.set(pathname, fs.readFileSync(pathFor(pathname, '.html'), 'utf8'));
    const contents = html.get(pathname);
    assert.ok(contents.includes('rel="canonical" href="https://n-ie-qclab.com' + pathname + '"'), href);
    if (fragment) assert.ok(contents.includes('id="' + decodeURIComponent(fragment) + '"'), href);
  }

  const coverage = { classifications:0, themeTags:0, processTags:0, levels:0, maps:0, quizzes:0 };
  const categories = { quality:0, production:0, data:0, csr:0 };
  const details = new Map(), byHref = new Map();
  for (const id of legacyIds) assert.ok(entries.has(id), id + ' missing from index');
  for (const id of entries.keys()) {
    const href = entries.get(id)[2], pathname = href.split('#')[0];
    checkHref(href);
    assert.ok(!byHref.has(href), 'Multiple selectable terms at ' + href);
    byHref.set(href, id);
    if (!props.has(pathname)) props.set(pathname, JSON.parse(fs.readFileSync(pathFor(pathname, '.json'), 'utf8')).pageProps);
    const term = props.get(pathname).pageTerms.find(row => row.termId === id);
    assert.equal(term?.href, href, id);
    assert.ok(Object.hasOwn(categories, term.category), id); categories[term.category]++; coverage.classifications++;
    assert.ok(term.themeTags.length >= 1 && term.themeTags.length <= 3, id); coverage.themeTags++;
    assert.ok(term.processTags.length >= 1 && term.processTags.length <= 4, id); coverage.processTags++;
    assert.ok(['入門','基礎','応用'].includes(term.level), id); coverage.levels++;
    if (legacyIds.has(id) || term.tier==='core100' || term.quiz) {
      assert.ok(term.quiz?.choices.length === 3 && term.quiz.choices[term.quiz.answerIndex] && term.quiz.explanation.trim(), id);
      coverage.quizzes++;
    }
    assert.ok(term.related.length >= (legacyIds.has(id)?3:1) && term.related.length <= 4, id);
    assert.equal(new Set(term.related.map(edge => edge.href)).size, term.related.length, id);
    assert.ok(term.related.every(edge => edge.reason.trim()), id);
    coverage.maps++;
    details.set(id, term);
  }
  for (const term of details.values()) {
    for (const edge of term.related) {
      checkHref(edge.href);
      const target = details.get(byHref.get(edge.href));
      assert.ok(target && target.termId !== term.termId, term.href + ' -> ' + edge.href);
      if(legacyIds.has(term.termId) && legacyIds.has(target.termId)) assert.ok(target.related.some(back=>back.href===term.href), term.href+' <-> '+edge.href);
    }
  }

  const [{ unified }, { default: parse }, { default: gfm }, { toString }] = await Promise.all([
    import('unified'), import('remark-parse'), import('remark-gfm'), import('mdast-util-to-string'),
  ]);
  const ast = unified().use(parse).use(gfm).parse(fs.readFileSync('content' + priorityUrl + '.mdx','utf8'));
  const ranks = [];
  for (const node of ast.children) {
    if (node.type !== 'table') continue;
    for (const row of node.children) {
      const rank = toString(row.children[0]);
      if (!/^\d+$/.test(rank) || !row.children[1]) continue;
      const label = toString(row.children[1]), link = row.children[1].children.find(c => c.type === 'link');
      if (link) checkHref(link.url);
      ranks.push({ rank:Number(rank), label, href:link?.url ?? null,
        indexed: Boolean(link && byHref.has(link.url) && ids[label] === byHref.get(link.url)) });
    }
  }
  assert.deepEqual(ranks.map(row => row.rank), Array.from({length:100}, (_,i) => i+1));
  const indexed = ranks.filter(row => row.indexed).length;
  const linkedOutsideIndex = ranks.filter(row => row.href && !row.indexed).length;
  console.log(JSON.stringify({
    indexPageDataBytes:indexData.length, seedTerms:legacyIds.size, categories, coverage,
    directionalLinks:[...details.values()].reduce((n,t)=>n+t.related.length,0),
    priority100:{ indexed, linkedOutsideIndex, unlinked:100-indexed-linkedOutsideIndex, pending:ranks.filter(row=>!row.indexed) },
  },null,2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
