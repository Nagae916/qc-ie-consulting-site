'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), os=require('node:os'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'torinome-catalog-')),dir=path.join(root,'src/data');
const file=(id)=>path.join(dir,'guides',id+'.ts');
const save=r=>fs.writeFileSync(file(r.id),'export default '+JSON.stringify(r)+';\n');
function run(error){
  const command=spawnSync(process.execPath,[path.resolve('scripts/validate-data.ts')],{cwd:root,encoding:'utf8'});
  if(error){assert.notEqual(command.status,0);assert.match(command.stderr,error);}
  else assert.equal(command.status,0,command.stderr);
}
try{
  fs.mkdirSync(dir,{recursive:true});fs.cpSync('src/data/guides',path.join(dir,'guides'),{recursive:true});
  for(const name of ['domains.json','glossary-term-ids.json'])fs.copyFileSync('src/data/'+name,path.join(dir,name));
  const initial=fs.readdirSync(path.join(dir,'guides')).length;
  const sample={id:'fixture-001',title:'検証用語1',category:'production',domainId:'production',registeredOn:'2026-01-01',summary:'追加例を既存教材に接続する。',href:'/guides/engineer/fixture-001',index:{tier:'extended',level:'基礎',themeTags:['planning'],processTags:['ship'],aliases:[]},body:'工程を記録して比較します。',related:[{id:'term-013',role:'companion',reason:'設備の記録を読み比べます。'}]};
  for(let n=0;n<Math.max(1,500-initial);n++){
    const id='fixture-'+String(n+1).padStart(3,'0');save({...sample,id,title:'検証用語'+(n+1),href:'/guides/engineer/'+id});
  }
  run();
  const summaries=JSON.parse(fs.readFileSync(path.join(dir,'.catalog','summaries.json')));
  assert.equal(summaries.length,Math.max(500,initial+1));
  assert.ok(summaries.every(row=>!['quiz','body','related','index'].some(key=>key in row)));
  const paths=JSON.parse(fs.readFileSync(path.join(dir,'.catalog','standalone.json')));
  assert.ok(paths.includes(sample.href));
  for(const [change,error] of [[{category:null},/category\/domainId/],[{domainId:'unmapped'},/category\/domainId/],[{title:'アベイラビリティ'},/duplicate title/],[{id:'term-013'},/ID mismatch/],[{related:[{id:'missing',role:'next',reason:'理由'}]},/invalid related term/]]){
    fs.writeFileSync(file(sample.id),'export default '+JSON.stringify({...sample,...change})+';\n');run(error);
  }
  console.log('Catalog fixtures OK: '+summaries.length+' rows; standalone registration; lightweight projection; 5 invalid records rejected.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
