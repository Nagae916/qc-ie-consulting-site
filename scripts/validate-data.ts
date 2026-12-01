import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import type {KeywordSummary} from "../src/data/keywords-summary";
import type {TermRow, TermQuiz, RelationKind} from "../src/data/term-hierarchy";

type Source = KeywordSummary & {index:Omit<TermRow,"termId"|"label"|"category"|"href"|"domainId">; body?:string;featuredOnMap?:boolean;
  related:{id:string;role:RelationKind;reason:string}[];quiz?:TermQuiz;externalLinks?:{note?:string;sns?:string}};
const dir="src/data/guides", out="src/data/.catalog";
const domains=JSON.parse(fs.readFileSync("src/data/domains.json","utf8"));
const legacy:Record<string,string>=JSON.parse(fs.readFileSync("src/data/glossary-term-ids.json","utf8"));
const checkText=(x:unknown)=>typeof x==="string" && x.trim().length>0;
const allowed=(arr:string[],options:string[],min:number,max:number)=>Array.isArray(arr)&&arr.length>=min&&arr.length<=max&&new Set(arr).size===arr.length&&arr.every(x=>options.includes(x));
const records:Source[]=fs.readdirSync(dir).filter(p=>p.endsWith(".ts")).sort().map(file=>{
  // Treat agent contributions as data, never execute imports or expressions during validation.
  const m=/^export default ([\s\S]+);\s*$/.exec(fs.readFileSync(path.join(dir,file),"utf8"));
  assert.ok(m,file+": expected export default <JSON>;");
  const r:Source=JSON.parse(m[1]!);
  assert.ok(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id)&&file===r.id+".ts",file+": ID mismatch");
  assert.ok(checkText(r.title)&&checkText(r.summary)&&!/[\r\n]/.test(r.summary),file+": missing title or one-line summary");
  assert.ok(["quality","production","data","csr"].includes(r.category)&&Object.hasOwn(domains,r.domainId),file+": invalid category/domainId");
  assert.ok(r.registeredOn===null?legacy[r.title]===r.id:typeof r.registeredOn==="string"&&/^\d{4}-\d\d-\d\d$/.test(r.registeredOn)&&new Date(r.registeredOn).toISOString().slice(0,10)===r.registeredOn,file+": registration date");
  assert.ok(/^\/guides\/(qc|engineer|stat)\/[a-z0-9-]+(?:#[^\s?#/]+)?$/u.test(r.href),file+": invalid destination");
  assert.ok(allowed(r.index.themeTags,["qms","methods","planning","logistics","economics","digital","risk","sustainability"],1,3)&&allowed(r.index.processTags,["plan","design","ship","service"],1,4),file+": invalid tags");
  assert.ok(["core100","extended"].includes(r.index.tier)&&["入門","基礎","応用"].includes(r.index.level)&&Array.isArray(r.index.aliases)&&r.index.aliases.every(checkText),file+": invalid index metadata");
  if(r.body!==undefined) assert.ok(r.href==="/guides/engineer/"+r.id&&checkText(r.body),file+": independent guide needs matching slug and body");
  if(r.quiz || r.index.tier==="core100" || legacy[r.title]===r.id){
    const q=r.quiz;assert.ok(q&&checkText(q.question)&&checkText(q.explanation)&&q.choices?.length===3&&q.choices.every(checkText)&&new Set(q.choices).size===3&&Number.isInteger(q.answerIndex)&&q.answerIndex>=0&&q.answerIndex<=2,file+": invalid quiz");
  }
  for(const url of Object.values(r.externalLinks??{})) assert.equal(new URL(url).protocol,"https:");
  return r;
});
for(const key of ["id","href","title"] as const) assert.equal(new Set(records.map(r=>r[key])).size,records.length,"duplicate "+key);
const byId=new Map(records.map(r=>[r.id,r]));
for(const [title,id] of Object.entries(legacy)) assert.equal(byId.get(id)?.title,title,"lost legacy ID "+id);
for(const r of records) {
  assert.ok(Array.isArray(r.related)&&r.related.length>=1&&r.related.length<=4&&new Set(r.related.map(e=>e.id)).size===r.related.length,r.id+": related terms");
  for(const e of r.related) assert.ok(byId.has(e.id)&&r.id!==e.id&&checkText(e.reason)&&["prerequisite","companion","next"].includes(e.role),r.id+": invalid related term "+e.id);
}
const summaries=records.map(({id,title,category,summary,domainId,registeredOn,href})=>({id,title,category,summary,domainId,registeredOn,href}));
const rows=records.map(({id:termId,title:label,category,domainId,href,index})=>({...index,termId,label,href,category,domainId}));
const save=(name:string,data:unknown)=>{
  fs.mkdirSync(out,{recursive:true});
  const file=path.join(out,name+".json"), json=JSON.stringify(data)+"\n";
  if(!fs.existsSync(file)||fs.readFileSync(file,"utf8")!==json) fs.writeFileSync(file,json);
};
// Only links displayed on the map go into its browser bundle.
save("map-links",Object.fromEntries(records.filter(r=>r.featuredOnMap).map(r=>[r.id,{title:r.title,href:r.href}])));
save("summaries",summaries);save("index-rows",rows);save("standalone",records.filter(r=>r.body!==undefined).map(r=>r.href));
console.log(`validate-data OK: ${records.length} keywords, ${new Set(records.map(r=>r.domainId)).size} domains; ${Buffer.byteLength(JSON.stringify(summaries))} summary bytes (server only)`);
