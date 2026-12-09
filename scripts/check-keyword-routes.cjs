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
    const hubs=['/','/learn','/guides/engineer','/guides/production','/guides/qc','/guides/qc/learning-map','/guides/stat',index];
    for(const href of hubs){
      const doc=await document(href);
      for(const a of elements(doc,'a')){
        if(!a.href||!/^\/(?!\/)/.test(a.href))continue;
        const u=new URL(a.href,base); if(u.pathname.startsWith('/guides/')||u.pathname==='/learn'||(href==='/'&&u.pathname.startsWith('/journeys/')))targets.add(u.pathname+u.hash);
      }
    }
    for(const href of targets){
      const u=new URL(href,base), doc=await document(u.pathname);
      if(u.hash)assert.ok(doc.childNodes&&hasId(doc,decodeURIComponent(u.hash.slice(1))), 'missing anchor '+href);
    }
    const homeBytes=fs.statSync(pages+'/index.json').size;assert.ok(homeBytes<2699,'Home Page Data must be below 2699 bytes: '+homeBytes);
    console.log(`HTTP/canonical OK: ${summaries.length} catalog entries, ${targets.size} destinations, ${cache.size} pages; home ${homeBytes} bytes`);
  }finally{server.closeAllConnections();await new Promise(ok=>server.close(ok));await app.close();}
}
function hasId(n,id){return n.attrs?.some(a=>a.name==='id'&&a.value===id)||n.childNodes?.some(c=>hasId(c,id));}
verify().catch(e=>{console.error(e);process.exitCode=1});
