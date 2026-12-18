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
    const legacy=await fetch(base+'/learn',{redirect:'manual'});
    assert.equal(legacy.status,301);
    assert.equal(new URL(legacy.headers.get('location'),base).href,base+'/roadmaps');
    const hubs=['/','/roadmaps','/roadmaps/pe-ie','/roadmaps/qc','/roadmaps/statistics','/roadmaps/production','/guides/engineer','/guides/production','/guides/qc','/guides/qc/learning-map','/guides/stat',index];
    for(const href of hubs){
      const doc=await document(href);
      for(const a of elements(doc,'a')){
        if(!a.href||!/^\/(?!\/)/.test(a.href))continue;
        const u=new URL(a.href,base); if(href.startsWith('/roadmaps')||u.pathname.startsWith('/guides/')||u.pathname==='/learn'||(href==='/'&&u.pathname.startsWith('/journeys/')))targets.add(u.pathname+u.hash);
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
    const roadmapBytes=fs.statSync(pages+'/roadmaps.json').size;
    const hub=JSON.parse(fs.readFileSync(pages+'/roadmaps.json','utf8')).pageProps;
    const byId=new Map(summaries.map(t=>[t.id,t.href]));
    const hubDoc=await document('/roadmaps');
    const homeDoc=await document('/');
    assert.ok(hasId(hubDoc,'skill-tree'));
    const jobIcons=doc=>elements(doc,'img').filter(img=>img.src?.startsWith('/images/jobs/'));
    assert.deepEqual(jobIcons(homeDoc).map(img=>img.src), ['pe','qc','production','stat','ds'].map(job=>'/images/jobs/torinome_job_kyu_'+job+'_v3.png'));
    assert.equal(jobIcons(hubDoc).length,0,'job map belongs only on the home page');
    const pe = await document('/roadmaps/pe-ie');
    for (const slug of ['pe-ie','qc','statistics','production']) {
      const route='/roadmaps/'+slug;
      const {certId}=hub.axes.find(axis=>axis.detailHref===route);
      assert.equal(elements(homeDoc,'a').filter(a=>a.href==='/roadmaps#'+certId).length,1,'home job '+certId);
      assert.equal(elements(hubDoc,'details').filter(d=>d.id===certId && d.open===undefined).length,1,'closed chapter '+certId);
      assert.equal(elements(hubDoc,'a').filter(a=>a.href===route).length,1,'unique detail link '+route);
      if (slug !== 'pe-ie') {
        const detail = await document(route);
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
    assert.deepEqual(hub.axes.map(a=>a.certId),['pe-ie','qc-kentei','toukei-2','biz-career-production']);
    assert.deepEqual(hub.axes.map(a=>a.number),[1,2,3,4]);
    assert.deepEqual(hub.axes.map(a=>a.levels.length),[3,3,3,2]);
    assert.ok(hasId(hubDoc,'ds-preview'));
    const keywordLinks = new Set(summaries.map(term => term.href));
    for (const {href} of elements(hubDoc,'a')) {
      if (href?.startsWith('/guides')) assert.ok(href === index+'#term-index' || keywordLinks.has(href), 'Unexpected roadmap guide: '+href);
    }
    for (const slug of ['pe-ie','qc','statistics','production']) {
      const {steps} = JSON.parse(fs.readFileSync(pages+'/roadmaps/'+slug+'.json')).pageProps;
      for (const {links} of steps) assert.ok(links.length && links.every(link => link.href.startsWith('/journeys/')), slug+' learning steps');
    }
    for(const [exam,certId] of Object.entries({qc:'qc-kentei',stat:'toukei-2',engineer:'pe-ie',production:'biz-career-production'})){
      const route='/guides/'+exam;
      const json=fs.readFileSync(pages+route+'.json');
      assert.ok(json.length<128000,'Page Data too large: '+route);
      const axis=JSON.parse(json).pageProps.roadmap;
      assert.equal(axis.certId,certId);
      assert.deepEqual(axis,hub.axes.find(a=>a.certId===certId));
      assert.ok(hasId(await document(route),certId),'Missing roadmap: '+route);
      console.log(route+' Page Data: '+json.length+' bytes');
    }
    for(const axis of hub.axes){
      assert.ok(hasId(hubDoc,axis.certId),'missing certification anchor '+axis.certId);
      assert.ok(!("dsGuide" in axis));
      for(const step of axis.levels){
        for(const term of step.terms)assert.equal(term.href,byId.get(term.termId)??null);
        assert.ok(step.terms.length>=3&&step.terms.length<=4&&step.paths.length>0);
        assert.ok(!("related" in step));
      }
    }
    assert.ok(roadmapBytes<50000,'Roadmap Page Data must be below 50 kB: '+roadmapBytes);
    console.log('Roadmap Page Data: '+roadmapBytes+' bytes');
    console.log(`HTTP/canonical OK: ${summaries.length} catalog entries, ${targets.size} destinations, ${cache.size} pages; home ${homeBytes} bytes`);
  }finally{server.closeAllConnections();await new Promise(ok=>server.close(ok));await app.close();}
}
function hasId(n,id){return n.attrs?.some(a=>a.name==='id'&&a.value===id)||n.childNodes?.some(c=>hasId(c,id));}
verify().catch(e=>{console.error(e);process.exitCode=1});
