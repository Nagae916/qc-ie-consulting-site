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
  const {parse:parseHtml} = require('parse5');
  const home = parseHtml(fs.readFileSync(path.join(root,'index.html'),'utf8'));
  const fieldTabs = [], homeAnchors=new Set();
  function collectTabs(node) {
    const attrs = Object.fromEntries((node.attrs || []).map(a=>[a.name,a.value]));
    if(attrs.id) homeAnchors.add(attrs.id);
    if(attrs.role==='tab' && attrs.id?.startsWith('tab-')) fieldTabs.push(attrs);
    for(const child of node.childNodes || []) collectTabs(child);
  }
  collectTabs(home);
  const stations = require('../public/images/fields/stations.json');
  for(const domain of Object.keys(require('../src/data/domains.json'))) {
    const field = stations[domain];
    assert.ok(field && fieldTabs[Number(field.number)-1]?.id==='tab-'+field.id,domain+': field/map mismatch');
    assert.ok(fieldTabs[Number(field.number)-1]['aria-label'].includes(field.name),domain+': outdated field name');
    for(const ext of ['webp','png']) assert.ok(fs.statSync('public/images/fields/'+domain+'.'+ext).size>0);
  }
  assert.ok(indexData.length < 128000, 'Glossary index Page Data must be below 128,000 bytes');
  if (indexData.length > 120000) console.warn('Glossary index exceeds planning threshold of 120,000 bytes.');
  const { termIndex } = JSON.parse(indexData).pageProps;
  assert.ok(!('lessonPage' in JSON.parse(indexData).pageProps), 'Index must not ship individual lesson data');
  const legacyIds = new Set(Object.values(ids));
  const entries = new Map(termIndex.map(row => [row[0], row]));
  const catalogByTitle = new Map(require('../src/data/.catalog/summaries.json').map(t=>[t.title,t.href]));
  assert.equal(entries.size, termIndex.length, 'Duplicate glossary IDs');
  for (const domain of Object.keys(stations)) {
    const hub = JSON.parse(fs.readFileSync(pathFor('/journeys/' + domain, '.json'), 'utf8')).pageProps;
    const links = termIndex.filter(row => row[9] === domain).map(row => row[2]);
    assert.deepEqual(links, hub.primary.map(term => term.href), domain + ': search and hub order differ');
  }

  const html = new Map(), props = new Map();
  function checkHref(href, certId) {
    if (certId) {
      const slug = {'pe-ie':'pe-ie','qc-kentei':'qc','biz-career-production':'production','toukei-2':'statistics'}[certId];
      assert.equal(href,'/roadmaps/'+slug,certId);
    }
    else assert.ok(href.startsWith('/guides/'), href);
    const [pathname, fragment] = href.split('#');
    if (!html.has(pathname)) html.set(pathname, fs.readFileSync(pathFor(pathname, '.html'), 'utf8'));
    const contents = html.get(pathname);
    assert.ok(contents.includes('rel="canonical" href="https://n-ie-qclab.com' + pathname + '"'), href);
    if (fragment) assert.ok(contents.includes('id="' + decodeURIComponent(fragment) + '"'), href);
  }

  // Legacy fragments are article bookmarks, never canonical dictionary entries.
  const promotions = require('../src/data/term-promotions.json');
  for (const [id, {parent, href}] of Object.entries(promotions)) {
    const [page, anchor] = parent.split('#');
    assert.equal(entries.get(id)[2], href, id);
    checkHref(parent);
    checkHref(href);
    const rendered = html.get(page);
    assert.equal(rendered.split('id="' + anchor + '"').length, 2, parent + ': unique bookmark');
    assert.ok(rendered.includes('href="' + href + '"'), parent + ': missing standalone link');
    assert.ok([...html.get(href).matchAll(/href="([^"]+)"/g)].some(m => decodeURI(m[1]) === parent),
      href + ': missing guide context');
  }
  const coverage = { classifications:0, themeTags:0, processTags:0, levels:0, maps:0, quizzes:0 };
  for(const q of require('../src/data/.catalog/journeys.json')){
    for(const entry of [...q.steps,...q.steps.flatMap(s=>s.terms??[]),...q.prerequisites,...q.skills])if(entry.href)checkHref(entry.href);
    for(const url of ['/journeys/'+q.domain,'/journeys/'+q.domain+'/'+q.id]){
      assert.ok(fs.readFileSync(pathFor(url,'.html'),'utf8').includes('rel="canonical" href="https://n-ie-qclab.com'+url+'"'),url);
    }
  }
  const categories = { quality:0, production:0, data:0, csr:0 };
  const peNav = 'aria-label="技術士の次の学習ステップ"';
  for (const pilot of [
    '/guides/engineer/psi-management', '/guides/stat/anova', '/guides/qc/mttf',
    '/guides/qc/mtbf', '/guides/engineer/group-technology',
  ]) {
    assert.ok(!fs.readFileSync(pathFor(pilot, '.html'), 'utf8').includes(peNav), pilot + ': frozen SEO pilot');
  }

  const details = new Map(), byHref = new Map();
  for (const id of legacyIds) assert.ok(entries.has(id), id + ' missing from index');
  for (const id of entries.keys()) {
    const href = entries.get(id)[2], pathname = href.split('#')[0];
    assert.equal(href, pathname, id + ": catalog URL contains a fragment");
    checkHref(href);
    assert.ok(!byHref.has(href), 'Multiple selectable terms at ' + href);
    byHref.set(href, id);
    if (!props.has(pathname)) props.set(pathname, JSON.parse(fs.readFileSync(pathFor(pathname, '.json'), 'utf8')).pageProps);
    const term = props.get(pathname).pageTerms.find(row => row.termId === id);
    assert.equal(term?.href, href, id);
    const { supplement, mdxCode } = props.get(pathname);
    if (supplement) {
      assert.ok(mdxCode && term.quiz, id + ': MDX and quiz required alongside supplement');
      const article = html.get(pathname).match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
      assert.ok(article, id + ': missing MDX article');
      const rendered = parseHtml(article);
      const textOf = node => node.value ?? (node.childNodes ?? []).map(textOf).join('');
      const content = textOf(rendered);
      const { dialogue, birdEyeTakeaway, practicalPoints } = supplement;
      for (const text of [dialogue.kyu, dialogue.ai, birdEyeTakeaway, ...practicalPoints]) {
        assert.ok(content.includes(text), id + ': missing supplement text');
      }
    }
    const lesson=props.get(pathname).lessonPage?.lesson;
    const journey=props.get(pathname).lessonPage?.journey;
    if (id === 'term-086') assert.ok(lesson && journey, 'resilience lesson must be on the learning path');
    if (href===pathname && (lesson?.simulator || lesson?.inventory || lesson?.workbench)) {
      const rendered=html.get(pathname);
      const heading = '数値シミュレーション例';
      assert.ok(rendered.includes(heading+'</h2>'),id+': rich heading');
      assert.equal((rendered.match(/data-motion-story="/g)||[]).length,1,id+': one motion figure');
      assert.ok(rendered.includes('data-state="finished"') && rendered.includes('↺ もう一度'),id+': accessible final frame');
      assert.ok(!rendered.includes('type="range"'),id+': no obsolete slider');
      if (lesson.workbench === 'mtbf') {
        assert.equal(id, 'term-011');
        assert.ok(rendered.includes('96.0%') && rendered.includes('48時間') && rendered.includes(lesson.diagram.lead));
      } else if (lesson.workbench === 'inventory-optimization') {
        assert.equal(id, 'term-024');
        for (const marker of ['95.0%', '100個', '総コスト', '総和最小', lesson.diagram.lead])
          assert.ok(rendered.includes(marker), id+': missing '+marker);
      } else if (lesson.workbench === 'smed') {
        assert.equal(id, 'term-016');
        for (const marker of ['8分', 'シングル達成！', lesson.diagram.lead])
          assert.ok(rendered.includes(marker), id+': missing '+marker);
      } else if (lesson.workbench === 'bullwhip-effect') {
        assert.equal(id, 'term-101');
        for (const marker of ['±5%', '±8%', '小売', '卸', '工場・部品', lesson.diagram.lead])
          assert.ok(rendered.includes(marker), id+': missing '+marker);
      } else if (lesson.workbench === 'process-capability') {
        assert.equal(id, 'term-054');
        for (const marker of ['Cp', 'Cpk', 'LSL', 'USL', '1.33', lesson.diagram.lead])
          assert.ok(rendered.includes(marker), id+': missing '+marker);
        assert.equal((rendered.match(/<dd>1\.50<\/dd>/g) || []).length, 2, 'Final Cp and Cpk');
      } else if (lesson.workbench === 'oee') {
        assert.equal(id, 'term-047');
        for (const marker of ['時間稼働率', '性能稼働率', '良品率', '85.7%', lesson.diagram.lead])
          assert.ok(rendered.includes(marker), id+': missing '+marker);
      } else if (lesson.workbench === 'cost-of-quality') {
        assert.equal(id, 'cost-of-quality');
        for (const marker of ['予防','評価','内部失敗','外部失敗','総品質コスト','（最小）',lesson.diagram.lead])
          assert.ok(rendered.includes(marker), id+': missing '+marker);
      } else if (lesson.workbench === 'control-chart') {
        assert.equal(id, 'term-008');
        for (const marker of ['連の異常', 'UCL超過', lesson.diagram.lead])
          assert.ok(rendered.includes(marker), id+': missing '+marker);
      } else if (lesson.inventory?.kind !== 'eoq') {
        const comparison = rendered.match(/<section [^>]*aria-labelledby="comparison-title"[^>]*>([\s\S]*?)<\/section>/)?.[1];
        assert.ok(comparison, id+': missing comparison');
        assert.ok(!comparison.includes('aria-current=') && !comparison.includes('href="'+href+'"'), id+': self comparison');
        const repair = lesson.workbench === 'mttr';
        const title = repair || lesson.simulator?.formulaId === 'availability'
          ? '指標の成り立ちと混同しやすい用語' : '比べやすい・混同しやすい用語';
        assert.ok(comparison.includes(title+'</h3>'), id+': comparison heading');
        if (repair) {
          assert.equal(props.get(pathname).mdxCode, null);
          assert.equal((rendered.match(/QUEST CLEAR チャレンジ/g) || []).length, 1);
          assert.ok(!rendered.includes('guide-quiz') && !rendered.includes('type="number"'));
          assert.equal(journey.id, 'd2-5');
          assert.equal(term.termId, 'term-010');
          for (const label of ['97.83%', '20.0 h', '80時間削減', '学習記録', '実務での使いどころ'])
            assert.ok(rendered.includes(label), id+': missing '+label);
          for (const slug of ['mtbf','mttf','availability'])
            assert.ok(comparison.includes('href="/guides/qc/'+slug+'"'), id+': missing '+slug);
          for (const pair of lesson.dialogue) {
            for (const figure of [pair.questionFigure,pair.answerFigure])
              assert.ok(figure.caption && rendered.includes(figure.caption),id+': missing figure caption');
          }
          assert.ok(lesson.quizzes.every(q=>q.choiceFeedback?.length===3),id+': choice explanations');
        } else for (const row of lesson.comparison) {
          if (row[4] && row[4] !== href) assert.ok(comparison.includes('href="'+row[4]+'"'), id+': missing comparison '+row[4]);
        }
      }
    }
    if(journey && href===pathname){
      assert.ok([term.domainId,...(term.secondaryDomains??[])].includes(journey.domain),id+': journey outside assigned domains');
      assert.ok(journey.steps[journey.current]?.href===href,id+': journey missing current step');
      for(const step of journey.steps) if(step.href) checkHref(step.href);
    }
    if(lesson && term.href===pathname){
      assert.ok(lesson.atlas, id+': common lesson tree');
      const minimum = lesson.format === 'compact' ? 1 : 2;
      assert.ok(lesson.quizzes.length >= minimum && lesson.quizzes.length <= 3, id+': quiz count');
      const rendered=html.get(pathname);
      const eoq = pathname === '/guides/engineer/eoq';
      if (lesson.format === 'compact' || ['term-015','term-096','term-097','term-019','term-020','term-094','term-101','term-052','term-054','term-017','term-074','term-075','term-047','term-011','term-087','term-004','term-008','term-255','fool-proof','fail-safe','five-whys','term-006','term-018','feedforward','cost-of-quality'].includes(id)) {
        assert.equal(lesson.format, 'compact');
        assert.equal(props.get(pathname).mdxCode, null);
        assert.ok(journey, id+': missing journey');
        assert.equal(lesson.practice.length, 3);
        assert.equal(lesson.atlas.length, 4);
        const markers = ['id="definition-formula"', lesson.diagram.kind === 'motion' ? 'data-motion-story=' : lesson.diagram.asset+'.svg',
          'id="使用シーン"', 'id="practice"', 'QUEST CLEAR チャレンジ', 'id="glossary-related"'];
        let previous = -1;
        for (const marker of markers) {
          const index = rendered.indexOf(marker);
          assert.ok(index > previous, id+': section order '+marker);
          previous = index;
        }
      }
      if (id === 'term-045') assert.ok(rendered.includes('id="related-notes-title"'), id+': related note');
      if (id === 'term-064') {
        for (const anchor of ['ロジックモデルで因果を確認する', '11-参考資料'])
          assert.equal(rendered.split('id="' + anchor + '"').length, 2, id+': '+anchor);
      }
      if (id === 'term-015') {
        const review = entries.get('term-044')[2];
        assert.ok(lesson.atlas.some(group => group.nodes.some(node => node.href === review)));
        assert.ok(rendered.includes('href="' + review + '"'), 'CAPA tree must link to the standalone term');
      }
      if (id === 'term-011' || id === 'term-087') {
        const interval = id === 'term-011';
        assert.equal(journey.id, interval ? 'd1-2' : 'd7-3');
        if (!interval) assert.equal(lesson.diagram.asset, 'bcp-recovery');
        const peer = interval ? '/guides/qc/mttr' : '/guides/engineer/resilience';
        assert.ok(lesson.atlas.some(group => group.nodes.some(node => node.href === peer)));
        assert.ok(fs.readFileSync(pathFor(peer,'.html'),'utf8').includes('href="'+href+'"'));
      }
      if (id === 'term-086') {
        assert.equal(pathname, '/guides/engineer/resilience');
        assert.equal(journey.id, 'd7-3');
        assert.equal(props.get(pathname).mdxCode, null);
        assert.equal(lesson.definitionComparisons.length, 3);
        for (const [i, fragment] of ['scm-risk', 'supply-resilience'].entries()) {
          const anchor = 'id="'+fragment+'"';
          assert.ok(rendered.replaceAll('<!-- -->','').includes('<h3 '+anchor+'><span>0'+(i+1)+'</span>'), fragment+' practice heading');
        }
      }
      {
        const tree = rendered.match(/<nav aria-label="用語のつながり">[\s\S]*?<\/nav>/)?.[0];
        const steps = rendered.match(/<nav [^>]*aria-label="学習ステップの前後移動">[\s\S]*?<\/nav>/)?.[0];
        assert.ok(tree && rendered.includes('関連キーワード（スキルツリー）'));
        assert.equal((tree.match(/aria-current="page"/g) || []).length, 1, id+': one current term');
        assert.ok(!tree.includes('href="/journeys/') && !tree.includes('DomainBadges'), id+': no tree badges');
        assert.ok(tree.includes('<small>現在地</small>') && !tree.includes('href="'+href+'"'));
        const labels = [...tree.matchAll(/<h3>([^<]+)<\/h3>/g)].map(m=>m[1]);
        const stages = ['前提・基礎','あわせて覚える','応用・統合','発展'];
        assert.deepEqual(labels, stages.filter(label=>labels.includes(label)), id+': stage order');
        if (['term-010','term-012','term-013'].includes(id)) {
          assert.deepEqual(labels, stages);
          assert.equal(journey.id, 'd2-5');
          assert.deepEqual(lesson.atlas.map(group=>group.nodes.map(node=>node.href)), [
            [journey.steps[0].href, ...(id==='term-012' ? ['/guides/qc/reliability'] : [])],
            [journey.steps[1].href, '/guides/qc/mtbf', journey.steps[2].href],
            [journey.steps[3].href], [journey.steps[4].href],
          ]);
          assert.ok(tree.split('<h3>')[id==='term-013'?3:2].includes('aria-current="page"'));
        }
        assert.ok(steps && rendered.indexOf(tree) < rendered.indexOf(steps));
        // Next Link encodes Japanese fragments in rendered hrefs.
        const targets = new Set([...tree.matchAll(/href="([^"]+)"/g)].map(m => decodeURI(m[1])));
        assert.ok(!/<summary>[^<]*スタディガイド<\/summary>/.test(rendered));
        const {current, domain, id:journeyId} = journey;
        for (const url of [`/journeys/${domain}/${journeyId}?step=${current+1}`,
          journey.steps[current-1]?.href, current+1<journey.coreCount && journey.steps[current+1]?.href].filter(Boolean)) {
          assert.ok(steps.includes('href="'+url+'"'),id+': missing journey link '+url);
        }
        for (const {nodes} of lesson.atlas) for (const {href,label} of nodes) {
          if (!href) {
            assert.ok(label.endsWith('（準備中）') && tree.includes(label));
            continue;
          }
          if (href !== term.href) assert.ok(targets.has(decodeURI(href)),id+': missing quest '+href);
          assert.ok(byHref.has(href) || [...entries.values()].some(entry=>entry[2]===href),id+': catalog link '+href);
        }
      }
      if (eoq) {
        const text = rendered.replace(/<[^>]+>/g, '');
        for (const label of ['02 生産・工場','03 物流・SCM','04 経営',
          '定義・公式を確認する','ここが最適発注量 Q* ＝ 1,000個！',
          '① 年間発注費 ＝ 年間在庫保管費 ＝ 5.0万円','② 年間総費用（最小）＝ 10.0万円',
          'ここが“トリノメ”！','実務での使いどころ','QUEST CLEAR チャレンジ']) {
          assert.ok(text.includes(label),id+': missing '+label);
        }
        assert.ok(!rendered.match(/<header\b[^>]*>[^]*?<\/header>/g).some(header => header.includes('生産・出荷')));
        assert.ok(text.indexOf(lesson.plainSummary) < text.indexOf('定義・公式を確認する'));
        assert.ok(!text.includes('キューの疑問：'));
        assert.ok(text.indexOf('定義・公式を確認する') < text.indexOf('数値シミュレーション例'));
        const chapters = [...rendered.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/gs)]
          .map(match => match[1].replace(/<[^>]+>/g, '').trim()).filter(label => label.startsWith('◆'));
        assert.deepEqual(chapters, ['◆ 数値シミュレーション例','◆ ここが“トリノメ”！','◆ 実務での使いどころ',
          '◆ QUEST CLEAR チャレンジ','◆ 関連キーワード（スキルツリー）']);
        assert.equal(lesson.dialogue.length,2);
        for (const pair of lesson.dialogue) {
          for (const line of [pair.perspective, pair.cueQuestion, pair.aiAnswer, ...pair.points])
            assert.ok(text.includes(line), id+': missing '+line);
        }
        assert.ok(text.includes('キュ？') && text.includes('ピヨ！') && text.includes('ピヨ。'));
      }
      for(const group of lesson.atlas) for(const node of group.nodes) {
        const known = catalogByTitle.get(node.label.replace(/（準備中）$/u,''));
        if(known) assert.equal(node.href,known,id+': unresolved existing term '+node.label);
        if(node.href) { checkHref(node.href); assert.ok(!node.label.includes('準備中'),id+': resolved station'); }
        else assert.ok(node.label.endsWith('（準備中）'),id+': pending station');
      }
      if(eoq) assert.ok(rendered.includes('href="/guides/engineer/safety-stock"'));
      for(const row of lesson.comparison??[]) if(row[4]!==null) checkHref(row[4]);
      const samePlot = lesson.diagram.kind!=='illustration' || lesson.inventory?.kind==='eoq' || ['safety-stock','coefficient-of-variation','boxplot-five-number','safety-risk-assessment','histogram','pareto-chart'].includes(lesson.workbench);
      if(samePlot) assert.ok(!rendered.includes('/images/keyword/'+lesson.diagram.asset+'.svg'),id+': no duplicated concept plot');
      const figures = lesson.dialogue.flatMap(pair=>[pair.questionFigure, pair.answerFigure]).filter(Boolean);
      for(const asset of [...(samePlot?[]:[lesson.diagram.asset]),...figures.map(figure=>figure.asset)])
        assert.ok(rendered.includes('/images/keyword/'+asset+'.svg'), id+': missing '+asset);
      assert.equal((rendered.match(/<h1\b/g)||[]).length,1,id+': page title');
      for(const point of lesson.practice ?? []) {
        const separator = point.indexOf('：');
        const title = point.slice(0, separator);
        const [before,focus,after] = point.slice(separator + 1).split('==');
        assert.ok(rendered.includes(title.replaceAll('&','&amp;')) && rendered.includes(before+'<strong>'+focus+'</strong>'+after),id+': missing practice text or highlight');
      }
      assert.equal((rendered.match(/<h4>ここがポイント！<\/h4>/g)||[]).length,lesson.dialogue.filter(pair=>pair.points).length,id+': discussion summaries');
      assert.ok(!rendered.includes('href="https://www.google.com/search'),id+': noncanonical link');
    }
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
    assert.ok(term.certifications?.every(c=>c.certId && c.label),id+': structured certifications');
    for(const cert of term.certifications) if(cert.href) checkHref(cert.href,cert.certId);
    const peTarget = !props.get(pathname).review && term.certifications.some(c => c.certId === 'pe-ie');
    const sections = html.get(pathname).split(peNav);
    assert.equal(sections.length, peTarget ? 2 : 1, id + ': PE study navigation');
    if (peTarget) {
      const nav = sections[1].split('</nav>')[0];
      assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m => m[1]),
        ['/roadmaps/pe-ie', '/guides/engineer/past-exam-trend-map'], id + ': PE study links');
    }
    if(lesson && href===pathname) {
      const rendered=html.get(pathname);
      assert.ok(rendered.includes('QUEST CLEAR チャレンジ') && rendered.includes('学習ステップの前後移動'), id+': quest UI');
      assert.equal((rendered.match(/type="radio"/g)||[]).length,lesson.quizzes.flatMap(q=>q.choices).length,id+': all choices');
      assert.ok(!rendered.includes('<summary>結論</summary>'),id+': conclusions are visible without interaction');
      const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
      for(const pair of lesson.dialogue) if(pair.questionConclusion)
        assert.ok(rendered.includes('<strong>'+esc(pair.questionConclusion)+'</strong>'),id+': visible question conclusion');
      const sprites = ['mascots/v4/kyu_worry',lesson.format==='compact'?'mascots/v4/ai_idea':'cast/ai_facing_left/ai_04_magnifying_glass'];
      const summaries = (rendered.match(/<h[34]>ここがポイント！<\/h[34]>/g) || []).length;
      assert.ok(summaries > 0, id+': teacher summary');
      assert.equal((rendered.match(/<details id="definition-formula"[^>]*><summary>定義・公式を確認する<\/summary>/g)||[]).length,1,id+': definition toggle');
      assert.equal(rendered.split('src="/images/cast/ai_facing_left/ai_02_pointing.png"').length-1,summaries,id+': pointing teacher');
      for(const asset of sprites) assert.equal(rendered.split('src="/images/'+asset+'.png"').length-1,lesson.dialogue.length,id+': dialogue sprites');
      const hero = rendered.match(/<header\b[^>]*>\s*<div><h1\b[\s\S]*?<\/header>/)?.[0];
      assert.ok(hero && !hero.includes('工程・関連資格') && !hero.includes('data-cert-id'), id+': lesson header');
      assert.deepEqual([...hero.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),
        [term.domainId, ...(term.secondaryDomains ?? [])].map(domain=>'/journeys/'+domain+'#keywords'),
        id+': domain badges only');
    }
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

  for (const [pathname,rich] of [['/guides/qc/availability',true],['/guides/qc/mttf',false]]) {
    const page = props.get(pathname).lessonPage;
    assert.ok(page, pathname + ': missing platform lesson');
    assert.equal(Boolean(page.lesson.simulator), rich);
    for (const link of [...page.links.prerequisites,...page.links.extensions]) checkHref(link.href);
    {
      assert.ok(!page.unit, 'column template uses breadcrumbs alone');
      assert.ok(page.inlineSupplement && !page.tree && !page.lesson.skillTree, pathname+': inline supplement and common tree');
      assert.ok(homeAnchors.has('process-board'),'missing world map heading');
    }
    const rendered = html.get(pathname);
    assert.equal((rendered.match(/<h1\b/g)||[]).length,1);
    assert.equal(rendered.includes('>学習記録</h2>'),false,pathname+': record UI');
    for(const letter of ['A','B','C']) assert.equal(rendered.replaceAll('<!-- -->','').split('<span>'+letter+'.</span>').length-1,page.lesson.quizzes.length,pathname+': quiz letters');
    if(rich) {
      assert.equal(page.lesson.comparison.length,4);
      for(const row of page.lesson.comparison) checkHref(row[4]);
      for (const label of ['アベイラビリティを構成する2つの指標','MTBF ÷ (MTBF + MTTR)','混同しやすい似た用語']) {
        assert.ok(rendered.includes(label),pathname+': '+label);
      }
    }
    const headings=[...rendered.matchAll(/<h2 id="(?:chapter-\d+|glossary-related)"[^>]*>([\s\S]*?)<\/h2>/g)].map(match=>match[1].replace(/<[^>]+>/g,""));
    assert.ok(rendered.includes('aria-label="用語のつながり"><ol'),pathname+': shared learning flow');
    assert.equal(headings.filter(h=>h.startsWith('◆')).length,rich?4:3,pathname+': section emblems');
    const checkIcons = [...rendered.matchAll(/<li>(<svg\b[^>]*viewBox="0 0 16 16"[^>]*>[\s\S]*?<\/svg>)<span>/g)];
    assert.equal(checkIcons.length,rich?4:3,pathname+': review icons');
    assert.equal((rendered.match(/<\/dl><div[^>]*><h4>ここがポイント！<\/h4>/g)||[]).length,rich?2:1,pathname+': summaries follow the dialogue');
    for (const [,svg] of checkIcons) {
      for (const attr of ['aria-hidden="true"','shape-rendering="crispEdges"','fill="#1C3B2B"','fill="#E2C15A"']) assert.ok(svg.includes(attr),pathname+': '+attr);
    }
    if(rich) {
      assert.deepEqual(page.lesson.quizzes[0].choices,['80%','90%','95%']);
      assert.deepEqual(page.lesson.simulator.presets.map(({mtbf,mttr})=>[mtbf,mttr]),[[90,10],[180,10],[90,5]]);
      assert.ok(rendered.includes('href="/guides/qc/oee"') && rendered.includes('設備総合効率（OEE）</a>'));
    }
    assert.ok(rendered.includes('ここが“トリノメ”！') && rendered.includes('要点と図解'));
    if(page.lesson.dialogueLead) assert.ok(rendered.includes(page.lesson.dialogueLead));
    else for(const pair of page.lesson.dialogue) assert.ok(rendered.replace(/<[^>]+>/g,"").includes(pair.perspective));
    assert.equal(page.lesson.dialogue.length,2);
    assert.deepEqual(headings.map(h=>h.replace(/^◆\s*/,'')),[...(rich?['数値シミュレーション例']:[]),'ここが“トリノメ”！','QUEST CLEAR チャレンジ','関連キーワード（スキルツリー）'],pathname+': unnumbered lesson chapters');
    for(const name of ['キュー','アイ']) assert.equal((rendered.match(new RegExp(name+'</dt>','g'))||[]).length,2);
    assert.equal((rendered.match(/type="radio"/g)||[]).length,3*page.lesson.quizzes.length,pathname+': SSR quizzes');
    assert.equal((rendered.match(/type="range"/g)||[]).length,0);
    const anchors=['使用シーン','図で理解する','計算と結果の読み方','関連用語','glossary-related'];
    if(rich) anchors.push('availability-concept-title','availability-practice','次に見るページ');
    for(const anchor of anchors) checkHref(pathname+'#'+anchor);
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
