'use strict';
const assert=require('node:assert/strict'), http=require('node:http'), fs=require('node:fs');
const {parse}=require('parse5');
const pages='.next/server/pages', summaries=require('../src/data/.catalog/summaries.json');
const index='/guides/engineer/keywords', canonical='https://n-ie-qclab.com';

function elements(node,tag,out=[]){
  if(node.tagName===tag)out.push(Object.fromEntries(node.attrs.map(a=>[a.name,a.value])));
  for(const child of node.childNodes??[])elements(child,tag,out);
  return out;
}
async function verify(){
  const app=require('next')({dev:false,hostname:'127.0.0.1'});
  await app.prepare();
  const server=http.createServer(app.getRequestHandler());
  try{
    await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
    const base='http://127.0.0.1:'+server.address().port, cache=new Map();
    async function document(pathname){
      if(!cache.has(pathname)){
        const res=await fetch(base+pathname,{redirect:'manual',signal:AbortSignal.timeout(30000)});
        assert.equal(res.status,200,'HTTP '+pathname);
        const doc=parse(await res.text());
        assert.deepEqual(elements(doc,'link').filter(a=>a.rel==='canonical').map(a=>a.href),[canonical+pathname], 'canonical '+pathname);
        cache.set(pathname,doc);
      }
      return cache.get(pathname);
    }
    const targets=new Set(summaries.map(s=>s.href));
    const glossary=await document('/glossary');
    const {groups}=JSON.parse(fs.readFileSync(pages+'/glossary.json','utf8')).pageProps;
    assert.deepEqual(groups.flatMap(g=>g.entries.map(t=>t.href)).sort(),[...targets].sort(),'one glossary row per term');
    for(const {href} of elements(glossary,'a')){
      if(href?.startsWith('#'))assert.ok(hasId(glossary,decodeURIComponent(href.slice(1))),href);
    }
    for(const domain of Object.keys(require('../src/data/domains.json'))){
      const url='/journeys/'+domain;
      const doc=await document(url);
      assert.ok(hasId(doc,'keywords'),url);
      const expected=summaries.filter(t=>t.domainId===domain||t.secondaryDomains?.includes(domain));
      const actual=elements(doc,'a').map(a=>a.href).filter(href=>targets.has(href));
      assert.deepEqual(actual.sort(),expected.map(t=>t.href).sort(),url+' domain membership');
    }
    for (const legacy of ['/learn','/roadmaps']) {
      const res=await fetch(base+legacy,{redirect:'manual'});
      assert.equal(res.status,301,legacy);
      assert.equal(new URL(res.headers.get('location'),base).href,base+'/#exam-quest');
    }
    const sitemap=await fetch(base+'/sitemap.xml');
    assert.equal(sitemap.status,200);
    const locations=[...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
    const practice='/guides/stat/grade2-original-practice';
    const worksheet=findMain(await document(practice));
    assert.ok(worksheet,'statistics practice content');
    assert.ok(locations.includes(canonical+practice),'statistics practice in sitemap');
    assert.ok(elements(await document('/roadmaps/statistics'),'a').some(a=>a.href===practice));
    const practiceLinks=elements(worksheet,'a').map(a=>a.href);
    for(const href of ['/roadmaps/statistics','/#exam-quest']) assert.ok(practiceLinks.includes(href),href);
    const questions=Array.from({length:13},(_,i)=>'q'+(i+1));
    assert.deepEqual(elements(worksheet,'article').map(a=>a.id),questions);
    for(const id of ['chapter-1','chapter-2','chapter-3',...questions]){
      assert.ok(hasId(worksheet,id) && practiceLinks.includes('#'+id),practice+'#'+id);
    }
    assert.equal(elements(worksheet,'details').filter(d=>!('open' in d)).length,13);
    assert.equal(elements(worksheet,'table').length,2);
    assert.equal(elements(worksheet,'math').length,215,'practice formulas');
    for(const [href,q] of [['/guides/stat/mean-median-mode',1],['/guides/stat/variance-standard-deviation',3],['/guides/engineer/coefficient-of-variation',4]]){
      assert.ok(targets.has(href) && practiceLinks.includes(href),href);
      assert.ok(elements(await document(href),'a').some(a=>a.href===practice+'#q'+q),href+' practice link');
    }
    const roadmaps=['/roadmaps/pe-ie','/roadmaps/qc','/roadmaps/statistics','/roadmaps/production'];
    assert.deepEqual(locations.filter(url=>url.startsWith(canonical+'/roadmaps')).sort(),roadmaps.map(r=>canonical+r).sort());
    const hubs=['/',...roadmaps,'/guides/engineer','/guides/production','/guides/qc','/guides/qc/learning-map','/guides/stat',index];
    for(const href of hubs){
      const doc=await document(href);
      for(const a of elements(doc,'a')){
        if(!a.href||!/^\/(?!\/)/.test(a.href))continue;
        const u=new URL(a.href,base);
        assert.notEqual(u.pathname,"/roadmaps",href+" links to retired hub");
        if(href.startsWith('/roadmaps')||u.pathname.startsWith('/guides/')||u.pathname==='/learn'||(href==='/'&&u.pathname.startsWith('/journeys/')))targets.add(u.pathname+u.hash);
      }
    }
    for(const href of targets){
      const u=new URL(href,base), doc=await document(u.pathname);
      if(u.hash)assert.ok(doc.childNodes&&hasId(doc,decodeURIComponent(u.hash.slice(1))), 'missing anchor '+href);
    }
    for (const q of require('../src/data/.catalog/journeys.json')) {
      const url='/journeys/'+q.domain+'/'+q.id, doc=await document(url);
      const stages=[...q.steps,...q.skills.filter(s=>s.href && !q.steps.some(t=>t.href===s.href))];
      const links=elements(doc,'a');
      assert.ok(hasId(doc,'map-title') && hasId(doc,'stage-title'),url);
      assert.ok(hasId(doc,'flow-title'),url);
      assert.deepEqual(links.filter(a=>a['aria-current']==='step').map(a=>a.href),Array(2).fill(url+'?step=1'),url);
      for (const [i,stage] of stages.entries()) {
        assert.ok(links.filter(a=>a.href===url+'?step='+(i+1)).length>=2,url+' stage '+(i+1));
        if (stage.href) assert.ok(links.some(a=>a['aria-label']===stage.label+'を学ぶ' && new URL(a.href,base).href===new URL(stage.href,base).href),stage.href);
        for (const term of [stage,...(stage.terms ?? [])]) {
          if (!term.href) continue;
          const dest=new URL(term.href,base), target=await document(dest.pathname);
          if (dest.hash) assert.ok(hasId(target,decodeURIComponent(dest.hash.slice(1))),term.href);
        }
      }
    }
    const homeBytes=fs.statSync(pages+'/index.json').size;assert.ok(homeBytes<2699,'Home Page Data must be below 2699 bytes: '+homeBytes);
    const byId=new Map(summaries.map(t=>[t.id,t.href]));
    const homeDoc=await document('/');
    assert.ok(hasId(homeDoc,'exam-quest'));
    const jobIcons=doc=>elements(doc,'img').filter(img=>img.src?.startsWith('/images/jobs/'));
    assert.deepEqual(jobIcons(homeDoc).map(img=>img.src), ['pe','qc','production','stat','ds'].map(job=>'/images/jobs/torinome_job_kyu_'+job+'_v3.png'));
    assert.equal(elements(homeDoc,'a').filter(a=>a.href?.startsWith('/roadmaps/')).length,4);
    const pe = await document('/roadmaps/pe-ie');
    for (const slug of ['pe-ie','qc','statistics','production']) {
      const route='/roadmaps/'+slug;
      const detail=await document(route);
      assert.equal(jobIcons(detail).length,0);
      assert.equal(elements(homeDoc,'a').filter(a=>a.href===route).length,1,'home job '+route);
      assert.ok(elements(detail,'a').some(a=>a.href==='/#exam-quest'),route+' map return');
      assert.equal(elements(detail,'h1').length,1);
      if (slug !== 'pe-ie') {
        const anchors = elements(detail,'a').filter(a => /^#step-\d+$/.test(a.href));
        assert.equal(anchors.length,slug === 'production' ? 4 : 3,route);
        anchors.forEach((a,i) => {
          assert.equal(a.href,'#step-'+(i+1));
          assert.ok(hasId(detail,a.href.slice(1)),route+a.href);
        });
      }
    }
    assert.ok(hasId(pe,'written'),'preserve previous written-exam anchor');
    for(const id of ['foundation','experience','essay','interview']){
      assert.ok(hasId(pe,id) && elements(pe,'a').some(a=>a.href==='#'+id),'PE timeline '+id);
    }
    const keywordLinks = new Set(summaries.map(term => term.href));
    for(const [exam,certId] of Object.entries({qc:'qc-kentei',stat:'toukei-2',engineer:'pe-ie',production:'biz-career-production'})){
      const route='/guides/'+exam;
      const json=fs.readFileSync(pages+route+'.json');
      assert.ok(json.length<128000,'Page Data too large: '+route);
      const axis=JSON.parse(json).pageProps.roadmap;
      assert.equal(axis.certId,certId);
      assert.ok(hasId(await document(route),certId),'Missing roadmap: '+route);
      console.log(route+' Page Data: '+json.length+' bytes');
      const detail=await document(axis.detailHref);
      const data=fs.readFileSync(pages+axis.detailHref+'.json');
      assert.ok(data.length<50000,axis.detailHref+' Page Data');
      const {steps}=JSON.parse(data).pageProps;
      for (const step of steps) {
        assert.ok(step.links.length && step.links.every(link => link.href.startsWith('/journeys/')));
        assert.ok(step.terms.every(t => t.href===null || keywordLinks.has(t.href)));
      }
      const links=new Set(elements(detail,'a').map(a=>a.href));
      assert.equal(axis.levels.length,exam==='production'?2:3);
      assert.ok(!("dsGuide" in axis));
      for(const step of axis.levels){
        for(const term of step.terms)assert.equal(term.href,byId.get(term.termId)??null);
        assert.ok(step.terms.length>=3&&step.terms.length<=4&&step.paths.length>0);
        for (const ref of [...step.terms, ...step.paths]) {
          if (ref.href) assert.ok(links.has(ref.href),axis.detailHref+' missing '+ref.href);
          else assert.ok(steps.some(s=>s.terms.some(t=>t.label===ref.label && t.href===null)),ref.label);
        }
        assert.ok(!("related" in step));
      }
    }
    console.log(`HTTP/canonical OK: ${summaries.length} catalog entries, ${targets.size} destinations, ${cache.size} pages; home ${homeBytes} bytes`);
  }finally{server.closeAllConnections();await new Promise(ok=>server.close(ok));await app.close();}
}
function findMain(node){
  if(node.tagName==='main')return node;
  for(const child of node.childNodes??[]){
    const main=findMain(child);
    if(main)return main;
  }
}
function hasId(n,id){return n.attrs?.some(a=>a.name==='id'&&a.value===id)||n.childNodes?.some(c=>hasId(c,id));}
verify().catch(e=>{console.error(e);process.exitCode=1});
