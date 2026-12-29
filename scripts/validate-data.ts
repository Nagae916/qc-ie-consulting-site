import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import type { RelatedNote } from "../src/lib/related-notes";
import type {KeywordBrief, KeywordPlatform, KeywordSupplement} from "../src/data/keyword-platform";
import type {KeywordJourney} from "../src/data/keyword-journey";
import type {KeywordSummary} from "../src/data/keywords-summary";
import type {TermRow, TermQuiz, RelationKind} from "../src/data/term-hierarchy";

type Source = KeywordSummary & {number?:number; unified_group?:string; index:Omit<TermRow,"termId"|"label"|"category"|"href"|"domainId">; body?:string | KeywordBrief; supplement?:KeywordSupplement;featuredOnMap?:boolean;
  relatedNotes?:RelatedNote[];
  related:{id:string;role:RelationKind;reason:string}[];quiz?:TermQuiz;platform?:KeywordPlatform;externalLinks?:{note?:string;sns?:string}};
const dir="src/data/guides", out="src/data/.catalog";
const load = createRequire(import.meta.url);
const { certificationIds } = load("../src/data/term-certifications.ts") as typeof import("../src/data/term-certifications");
const { resolveRelatedNotes } = load("../src/lib/related-notes.ts") as typeof import("../src/lib/related-notes");
const { NOTE_PROFILE_URL } = load("../src/data/social.ts") as typeof import("../src/data/social");
const { walk, checkFile } = load("./check-frontmatter.js") as {
  walk: (dir: string) => string[]; checkFile: (file: string) => {data: {relatedNotes?: unknown}};
};
for (const file of walk("content/guides")) {
  resolveRelatedNotes(checkFile(file).data.relatedNotes, NOTE_PROFILE_URL, file);
}
const domains=JSON.parse(fs.readFileSync("src/data/domains.json","utf8"));
const readings: Record<string,string> = JSON.parse(fs.readFileSync("src/data/glossary-readings.json","utf8"));
const certifications=JSON.parse(fs.readFileSync("src/data/certifications.json","utf8"));
const chapters:Record<string,{id:string;label:string}[]>=JSON.parse(fs.readFileSync("src/data/domain-chapters.json","utf8"));
for(const [domain,steps] of Object.entries(chapters)){
  assert.ok(Object.hasOwn(domains,domain),"unknown chapter domain "+domain);
  texts(steps.map(s=>s.id),1,30,"chapter ids");
  texts(steps.map(s=>s.label),1,30,"chapter labels");
}
const promotions: Record<string, {parent:string; href:string}> = load("../src/data/term-promotions.json");
const parentAnchors = new Set(Object.values(promotions).map(entry => entry.parent));
const legacy:Record<string,string>=JSON.parse(fs.readFileSync("src/data/glossary-term-ids.json","utf8"));
function checkText(x:unknown){return typeof x==="string" && x.trim().length>0;}
function shape(value: unknown, fields: string, at: string) {
  assert.ok(value && typeof value==="object" && !Array.isArray(value), at+": expected object");
  for(const key of Object.keys(value)) assert.ok(fields.split(" ").includes(key), at+": unexpected field "+key);
}
function list(value: unknown, min: number, max: number, at: string) {
  assert.ok(Array.isArray(value) && value.length>=min && value.length<=max, at+": expected "+min+".."+max+" entries");
}
function textValue(value: unknown, at: string) {
  assert.ok(typeof value==="string" && checkText(value) && value.length<=4096, at+": expected nonblank text (max 4096)");
}
function texts(values: string[], min: number, max: number, at: string, unique=true) {
  list(values,min,max,at);
  values.forEach((v,i)=>textValue(v,at+"["+i+"]"));
  if(unique) assert.equal(new Set(values.map(v=>v.trim())).size,values.length,at+": duplicate entry");
}
function platformQuiz(q: TermQuiz, at: string) {
  shape(q,"question choices answerIndex explanation choiceFeedback",at);
  textValue(q.question,at+".question");
  textValue(q.explanation,at+".explanation");
  texts(q.choices,3,3,at+".choices");
  assert.ok(Number.isInteger(q.answerIndex) && q.answerIndex>=0 && q.answerIndex<3,at+".answerIndex");
  if (q.choiceFeedback !== undefined) {
    list(q.choiceFeedback,3,3,at+".choiceFeedback");
    q.choiceFeedback.forEach((value,index) => {
      if (index === q.answerIndex) assert.equal(value,null,at+": use explanation for the correct answer");
      else textValue(value,at+".choiceFeedback["+index+"]");
    });
  }
}
function simulator(s: NonNullable<KeywordPlatform["simulator"]>, at: string) {
  shape(s,"formulaId parameters presets guide note",at);
  assert.equal(s.formulaId,"availability",at+".formulaId");
  textValue(s.guide,at+".guide");
  textValue(s.note,at+".note");
  list(s.parameters,2,2,at+".parameters");
  const byId=new Map<string,typeof s.parameters[number]>();
  function onScale(value: number, p: typeof s.parameters[number]) {
    const ticks=(value-p.min)/p.step;
    return Number.isFinite(value) && value>=p.min && value<=p.max &&
      Number.isSafeInteger(Math.round(ticks)) && Math.abs(ticks-Math.round(ticks))<=1e-8;
  }
  for(const p of s.parameters) {
    shape(p,"id label min max step initial unit",at+".parameters");
    assert.ok(["mtbf","mttr"].includes(p.id) && !byId.has(p.id),at+".parameters: expected one mtbf and one mttr");
    const key=at+".parameters."+p.id;
    textValue(p.label,key+".label");
    textValue(p.unit,key+".unit");
    assert.ok([p.min,p.max,p.step].every(Number.isFinite) && p.min>=0 && p.min<p.max &&
      p.step>0 && p.step<=p.max-p.min && onScale(p.max,p) && onScale(p.initial,p),key+": invalid range, step or initial");
    byId.set(p.id,p);
  }
  const mtbf=byId.get("mtbf")!, mttr=byId.get("mttr")!;
  assert.ok(mtbf.unit===mttr.unit && mtbf.min+mttr.min>0 && Number.isFinite(mtbf.max+mttr.max),
    at+".parameters: availability requires matching units and a finite positive denominator");
  list(s.presets,1,8,at+".presets");
  for(const p of s.presets) {
    shape(p,"label mtbf mttr",at+".presets");
    assert.ok(onScale(p.mtbf,mtbf) && onScale(p.mttr,mttr),at+".presets: value outside parameter scale");
  }
  texts(s.presets.map(p=>p.label),1,8,at+".presets.label");
}
function validateFutureId(id:unknown, at:string) {
  assert.ok(typeof id==="string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id),at+": invalid termId");
}
function validatePlatform(p: KeywordPlatform, id: string, recordsById: ReadonlyMap<string,Source>) {
  const at=id+".platform";
  shape(p,"format chapterId skillTree term english reading alias formalDefinition definitionSource definitionComparisons plainSummary certifications comparison diagram simulator dialogueLead dialogue quizzes related inventory workbench tableHeadings atlas practice practiceAnchors",at);
  const compact = p.format === "compact";
  assert.ok(p.format === undefined || compact, at+".format");
  if (compact) assert.ok(p.practice && p.atlas?.length === 4, at+": compact lesson requires practice and four stages");
  if (p.definitionComparisons !== undefined) {
    list(p.definitionComparisons,compact ? 1 : 2,6,at+".definitionComparisons");
    for (const row of p.definitionComparisons) texts(row,2,2,at+".definitionComparisons");
  }
  if (p.practiceAnchors !== undefined) {
    list(p.practiceAnchors,1,p.practice?.length ?? 0,at+".practiceAnchors");
    const anchors = p.practiceAnchors.filter(anchor => anchor !== null);
    texts(anchors,1,p.practiceAnchors.length,at+".practiceAnchors");
    const page = recordsById.get(id)!.href;
    for (const anchor of anchors) {
      assert.ok(parentAnchors.has(page+"#"+anchor), at+".practiceAnchors: unknown fragment "+anchor);
    }
  }
  if (p.practice !== undefined) {
    const count = compact ? 3 : 4;
    texts(p.practice,count,count,at+".practice");
    for (const point of p.practice) assert.match(point,/^[^：=]+：[^=]*==[^=]+==[^=]*$/u,at+".practice");
  }
  const compactMotion = { "inventory-optimization": "term-024", smed: "term-016", "bullwhip-effect": "term-101", "process-capability": "term-054", oee: "term-047", mtbf: "term-011", "control-chart": "term-008", "cost-of-quality": "cost-of-quality" };
  if(p.workbench && Object.hasOwn(compactMotion, p.workbench)){
    const expected = compactMotion[p.workbench as keyof typeof compactMotion];
    assert.ok(id===expected && compact && p.diagram.kind==="motion" && !p.inventory && !p.simulator,at+".workbench");
  }else if(p.workbench==="mttr"){
    assert.ok(id==="term-010" && !p.inventory && !p.simulator && p.practice,at+".workbench");
  }else if(p.workbench!==undefined){
    assert.ok(["safety-stock","xyz-analysis","mean-median-mode","kanban","variance-std-dev","coefficient-of-variation","boxplot-five-number","safety-risk-assessment","frequency-severity-rate","histogram","pareto-chart"].includes(p.workbench) && p.workbench===id && !p.simulator && !p.inventory && p.comparison,at+".workbench");
    texts(p.tableHeadings!,4,4,at+".tableHeadings");
  }
  if(p.inventory){
    shape(p.inventory,"kind guide",at+".inventory");
    assert.ok(["eoq","reorder-point","periodic-review"].includes(p.inventory.kind) && !p.simulator && p.comparison,at+".inventory");
    textValue(p.inventory.guide,at+".inventory.guide");
    texts(p.tableHeadings!,4,4,at+".tableHeadings");
  }
  if(p.atlas){
    list(p.atlas,1,5,at+".atlas");
    const hrefs=new Set([...recordsById.values()].map(r=>r.href));
    for(const group of p.atlas){
      textValue(group.label,at+".atlas.label");list(group.nodes,1,10,at+".atlas.nodes");
      for(const node of group.nodes){
        textValue(node.label,at+".atlas.node");
        shape(node,"label href termId",at+".atlas.node");
        if(node.termId!==undefined){
          validateFutureId(node.termId,at+".atlas.node");
          assert.ok(node.href===undefined,at+".atlas: choose termId or href");
        }
        if(node.href!==undefined) assert.ok(hrefs.has(node.href),at+".atlas: unknown destination "+node.href);
      }
    }
  }
  for(const k of ["term","english","formalDefinition","plainSummary"] as const) textValue(p[k],at+"."+k);
  if(p.chapterId!==undefined) assert.ok(chapters[recordsById.get(id)!.domainId]?.some(s=>s.id===p.chapterId),at+".chapterId");
  if(p.skillTree!==undefined) {
    shape(p.skillTree,"routes note",at+".skillTree");
    list(p.skillTree.routes,1,8,at+".skillTree.routes");
    if(p.skillTree.note!==undefined) textValue(p.skillTree.note,at+".skillTree.note");
    let includesCurrent=false;
    const edges=p.skillTree.routes.map(r=>{
      shape(r,"sources relation targets",at+".skillTree.route");
      textValue(r.relation,at+".skillTree.relation");
      const ids=(nodes:typeof r.sources)=>{
        list(nodes,1,4,at+".skillTree.nodes");
        const keys=nodes.map(node=>{
          if(typeof node==="string"){
            assert.ok(recordsById.has(node),at+".skillTree: unknown node "+node);
            return node;
          }
          shape(node,"label termId",at+".skillTree.node");
          textValue(node.label,at+".skillTree.label");
          validateFutureId(node.termId,at+".skillTree");
          return node.termId;
        });
        texts(keys,1,4,at+".skillTree.nodes");
        includesCurrent ||= keys.includes(id);
        return keys;
      };
      const sources=ids(r.sources),targets=ids(r.targets);
      assert.ok(!targets.some(t=>sources.includes(t)),at+".skillTree: self edge");
      return {sources,targets};
    });
    const pending = new Set(edges.flatMap(r=>r.targets));
    while(pending.size) {
      const ready=[...pending].filter(id=>edges.filter(r=>r.targets.includes(id)).every(r=>r.sources.every(s=>!pending.has(s))));
      assert.ok(ready.length,at+".skillTree: cycle");
      ready.forEach(id=>pending.delete(id));
    }
    assert.ok(includesCurrent,at+".skillTree: no current node");
  }
  if(p.definitionSource!==undefined) textValue(p.definitionSource,at+".definitionSource");
  if(p.reading!==undefined) textValue(p.reading,at+".reading");
  if(p.alias!==undefined) texts(p.alias,0,16,at+".alias");
  list(p.certifications,0,16,at+".certifications");
  texts(p.certifications.map(c=>{
    shape(c,"certId",at+".certifications");
    assert.ok(Object.hasOwn(certifications,c.certId),at+": unknown certId "+c.certId);
    return c.certId;
  }),0,16,at+".certifications");

  if(p.comparison!==undefined) {
    list(p.comparison,2,12,at+".comparison");
    const destinations=new Set([...recordsById.values()].map(term=>term.href));
    for(const row of p.comparison) {
      list(row,5,5,at+".comparison.row");
      texts(row.slice(0,4) as string[],4,4,at+".comparison.row",false);
      assert.ok((row[4]===null && p.workbench!==undefined) || (row[4]!==null && destinations.has(row[4])),at+".comparison: unknown destination "+row[4]);
    }
    texts(p.comparison.map(row=>row[0]),2,12,at+".comparison.indicator");
  }
  const d=p.diagram, diagramAt=at+".diagram";
  if(d.kind==="motion"){
    shape(d,"kind lead",diagramAt);
    assert.ok(p.workbench && Object.hasOwn(compactMotion,p.workbench),diagramAt+".workbench");
    textValue(d.lead,diagramAt+".lead");
  }else if(d.kind==="illustration"){
    shape(d,"kind lead asset alt formula",diagramAt);
    if (d.alt !== undefined) textValue(d.alt,diagramAt+".alt");
    if (d.formula !== undefined) textValue(d.formula,diagramAt+".formula");
    textValue(d.lead,diagramAt+".lead");
    assert.ok(/^[a-z0-9-]+$/.test(d.asset) && fs.existsSync(path.join("public/images/keyword",d.asset+".svg")),diagramAt+".asset");
  }else{
  shape(d,d.kind==="mean-bars" ? "kind lead segments unit formula meanLabel axisLabel" : "kind lead segments unit formula",diagramAt);
  assert.ok(d.kind==="flow" || d.kind==="timeline" || d.kind==="mean-bars",diagramAt+".kind");
  textValue(d.lead,diagramAt+".lead");
  if(d.kind==="mean-bars" || d.unit!==undefined) textValue(d.unit,diagramAt+".unit");
  if(d.formula!==undefined) textValue(d.formula,diagramAt+".formula");
  list(d.segments,d.kind==="mean-bars" ? 2 : 1,24,diagramAt+".segments");
  for(const segment of d.segments) {
    shape(segment,"label value kind",diagramAt+".segments");
    textValue(segment.label,diagramAt+".segments.label");
    if(d.kind!=="flow" || segment.value!==undefined)
      assert.ok(typeof segment.value==="number" && Number.isFinite(segment.value) && segment.value>0,diagramAt+".segments.value");
    if(segment.kind!==undefined) assert.ok(["run","repair"].includes(segment.kind),diagramAt+".segments.kind");
  }
  if(d.kind==="mean-bars") {
    textValue(d.axisLabel,diagramAt+".axisLabel");
    if(d.meanLabel!==undefined) textValue(d.meanLabel,diagramAt+".meanLabel");
    const labels=d.segments.map(s=>s.label.trim());
    assert.equal(new Set(labels).size,labels.length,diagramAt+".segments.label: duplicate entry");
  }
  }
  if(p.simulator!==undefined) simulator(p.simulator,at+".simulator");
  if(p.dialogueLead!==undefined || !p.dialogue?.every(pair=>checkText(pair.perspective))) textValue(p.dialogueLead,at+".dialogueLead");
  const exchanges = 2;
  list(p.dialogue,exchanges,exchanges,at+".dialogue");
  if (p.inventory?.kind === "eoq") {
    assert.ok(p.practice, at+".practice");
    for (const pair of p.dialogue) {
      textValue(pair.perspective, at+".dialogue.perspective");
      texts(pair.points!,2,2,at+".dialogue.points");
    }
  }
  for(const pair of p.dialogue) {
    if(pair.perspective!==undefined) textValue(pair.perspective,at+".dialogue.perspective");
    shape(pair,"perspective cueQuestion aiAnswer answerLink questionFigure answerFigure points questionConclusion",at+".dialogue");
    if(pair.questionConclusion!==undefined) textValue(pair.questionConclusion,at+".dialogue.questionConclusion");
    if (pair.points !== undefined) texts(pair.points,1,8,at+".dialogue.points");
    for(const figure of [pair.questionFigure,pair.answerFigure]) {
      if(figure===undefined) continue;
      shape(figure,"asset alt caption",at+".dialogue.figure");
      if (figure.caption !== undefined) textValue(figure.caption,at+".dialogue.figure.caption");
      textValue(figure.alt,at+".dialogue.figure.alt");
      assert.ok(typeof figure.asset==="string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(figure.asset) && fs.existsSync(path.join("public/images/keyword",figure.asset+".svg")),at+".dialogue.figure.asset: unknown illustration");
    }
    textValue(pair.aiAnswer,at+".dialogue.aiAnswer");
    if (pair.answerLink !== undefined) {
      shape(pair.answerLink,"label href",at+".dialogue.answerLink");
      const {label,href} = pair.answerLink;
      textValue(label,at+".dialogue.answerLink.label");
      assert.equal(pair.aiAnswer.split(label).length,2,at+".dialogue.answerLink: expected one matching phrase");
      assert.match(href,/^\/guides\/(qc|engineer|stat)\/[a-z0-9-]+$/,at+".dialogue.answerLink.href");
    }
  }
  texts(p.dialogue.map(pair=>pair.cueQuestion),exchanges,exchanges,at+".dialogue.cueQuestion");
  const minQuizzes = compact ? 1 : 2;
  list(p.quizzes,minQuizzes,3,at+".quizzes");
  p.quizzes.forEach((q,i)=>platformQuiz(q,at+".quizzes["+i+"]"));
  texts(p.quizzes.map(q=>q.question),minQuizzes,3,at+".quizzes.question");

  shape(p.related,"prerequisites extensions",at+".related");
  for(const k of ["prerequisites","extensions"] as const) texts(p.related[k],0,4,at+".related."+k);
  const targets=[...p.related.prerequisites,...p.related.extensions];
  texts(targets,1,8,at+".related");
  for(const target of targets) assert.ok(target!==id && recordsById.has(target),at+".related: invalid target "+target);
}
const allowed=(arr:string[],options:string[],min:number,max:number)=>Array.isArray(arr)&&arr.length>=min&&arr.length<=max&&new Set(arr).size===arr.length&&arr.every(x=>options.includes(x));
function validateSupplement(b: KeywordSupplement, file: string) {
  texts(b.practicalPoints, 3, 3, file + ".practicalPoints");
  shape(b.dialogue, "kyu ai", file + ".dialogue");
  texts([b.dialogue.kyu, b.dialogue.ai, b.birdEyeTakeaway], 3, 3, file);
}

const records:Source[]=fs.readdirSync(dir).filter(p=>p.endsWith(".ts")).sort().map(file=>{
  // Treat agent contributions as data, never execute imports or expressions during validation.
  const m=/^export default ([\s\S]+);\s*$/.exec(fs.readFileSync(path.join(dir,file),"utf8"));
  assert.ok(m,file+": expected export default <JSON>;");
  const r:Source=JSON.parse(m[1]!);
  assert.ok(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id)&&file===r.id+".ts",file+": ID mismatch");
  assert.ok(checkText(r.title)&&checkText(r.summary)&&!/[\r\n]/.test(r.summary),file+": missing title or one-line summary");
  assert.ok(["quality","production","data","csr"].includes(r.category)&&Object.hasOwn(domains,r.domainId),file+": invalid category/domainId");
  if (r.secondaryDomains !== undefined) {
    assert.ok(allowed(r.secondaryDomains, Object.keys(domains).filter(d=>d!==r.domainId), 0, 2), file+": invalid secondaryDomains");
  }
  const reading = readings[r.id];
  if (reading !== undefined || !/^[A-Za-z]/.test(r.title.normalize("NFKC"))) {
    assert.ok(reading && /^[ぁ-ゖ][ぁ-ゖー]*$/u.test(reading), file+": missing or invalid glossary reading");
  }
  assert.ok(r.registeredOn===null?legacy[r.title]===r.id:typeof r.registeredOn==="string"&&/^\d{4}-\d\d-\d\d$/.test(r.registeredOn)&&new Date(r.registeredOn).toISOString().slice(0,10)===r.registeredOn,file+": registration date");
  assert.ok(/^\/guides\/(qc|engineer|stat)\/[a-z0-9-]+(?:#[^\s?#/]+)?$/u.test(r.href),file+": invalid destination");
  assert.ok(allowed(r.index.themeTags,["qms","methods","planning","logistics","economics","digital","risk","sustainability"],1,3)&&allowed(r.index.processTags,["plan","design","ship","service"],1,4),file+": invalid tags");
  assert.ok(["core100","extended"].includes(r.index.tier)&&["入門","基礎","応用"].includes(r.index.level)&&Array.isArray(r.index.aliases)&&r.index.aliases.every(checkText),file+": invalid index metadata");
  if (r.supplement !== undefined) {
    assert.ok(!r.platform && r.body === undefined && r.quiz, file + ": supplement requires an MDX term with a quiz");
    shape(r.supplement, "practicalPoints dialogue birdEyeTakeaway", file + ".supplement");
    validateSupplement(r.supplement, file + ".supplement");
  }
  if (r.body !== undefined) {
    const promoted = promotions[r.id];
    if (promoted) assert.equal(r.href, promoted.href, file + ": promoted keyword URL");
    else assert.ok(r.href === "/guides/engineer/" + r.id || r.href === "/guides/qc/" + r.id, file + ": independent guide needs matching slug");
    if (typeof r.body === "string") assert.ok(checkText(r.body), file + ": missing body");
    else {
      const b = r.body;
      assert.ok(!r.platform && r.quiz, file + ": brief requires its own quiz");
      shape(b, "practicalPoints dialogue birdEyeTakeaway certifications skillTree", file);
      validateSupplement(b, file);
      for (const ref of b.certifications) assert.ok(Object.hasOwn(certifications, ref.certId), file + ": unknown certification");
      platformQuiz(r.quiz, file + ".quiz");
    }
  }
  if(r.platform!==undefined) assert.ok(!r.href.includes("#"),file+": platform needs an independent page (no hash)");
  if(r.quiz!==undefined || (r.platform===undefined && (r.index.tier==="core100" || legacy[r.title]===r.id))){
    const q=r.quiz;assert.ok(q&&checkText(q.question)&&checkText(q.explanation)&&q.choices?.length===3&&q.choices.every(checkText)&&new Set(q.choices).size===3&&Number.isInteger(q.answerIndex)&&q.answerIndex>=0&&q.answerIndex<=2,file+": invalid quiz");
  }
  for(const url of Object.values(r.externalLinks??{})) assert.equal(new URL(url).protocol,"https:");
  resolveRelatedNotes(r.relatedNotes, NOTE_PROFILE_URL, file);
  return r;
});
for(const key of ["id","href","title"] as const) assert.equal(new Set(records.map(r=>r[key])).size,records.length,"duplicate "+key);
const byId=new Map(records.map(r=>[r.id,r]));
assert.equal(parentAnchors.size, Object.keys(promotions).length, "duplicate parent anchor");
for (const [id, {parent, href}] of Object.entries(promotions)) {
  const record = byId.get(id);
  assert.ok(record && record.href === href && legacy[record.title] === id && !href.includes("#"), id);
  assert.ok(parent.includes("#") && fs.existsSync("content" + parent.split("#")[0] + ".mdx"), parent);
  assert.ok(typeof record.body === "object" && record.body.skillTree, id + ": missing brief tree");
}
for(const [title,id] of Object.entries(legacy)) assert.equal(byId.get(id)?.title,title,"lost legacy ID "+id);
for(const r of records) {
  if (typeof r.body === "object" && r.body.skillTree) {
    const tree = r.body.skillTree;
    texts(tree.map(node => node.id), 4, 4, r.id + ".skillTree");
    assert.deepEqual(tree.map(node => node.role), ["prerequisite","companion","companion","next"]);
    for (const node of tree) assert.ok(node.id !== r.id && byId.has(node.id), r.id + ": invalid skill tree node");
  }
  if(r.platform!==undefined) validatePlatform(r.platform,r.id,byId);
  assert.ok(Array.isArray(r.related)&&r.related.length>=1&&r.related.length<=4&&new Set(r.related.map(e=>e.id)).size===r.related.length,r.id+": related terms");
  for(const e of r.related) assert.ok(byId.has(e.id)&&r.id!==e.id&&checkText(e.reason)&&["prerequisite","companion","next"].includes(e.role),r.id+": invalid related term "+e.id);
}
const summaries=records.map(({id,title,category,summary,domainId,secondaryDomains,registeredOn,href})=>
  ({id,title,reading:readings[id],category,summary,domainId,secondaryDomains,registeredOn,href}));
const rows=records.map(({id:termId,title:label,category,domainId,secondaryDomains,href,index})=>
  ({...index,termId,label,href,category,domainId,secondaryDomains}));
const save=(name:string,data:unknown)=>{
  fs.mkdirSync(out,{recursive:true});
  const file=path.join(out,name+".json"), json=JSON.stringify(data)+"\n";
  if(!fs.existsSync(file)||fs.readFileSync(file,"utf8")!==json) fs.writeFileSync(file,json);
};
type Ref = {id?:string|null;label:string;guide?:string;termId?:string};
type Plan = {id:string;domain:Source["domainId"];group:string;goal:string;takeaway:string;legacy:string[];
  detail?:{title:string;lead:string;input:string;output:string;first:string;hazards:string[];stages:(Ref&{description?:string;hazard:string|null;level:string;rank?:string;sub?:string;terms?:Ref[]})[];prereqs:(Ref & {companion?:Ref})[];skills?:Ref[]}};
const plans:Plan[]=JSON.parse(fs.readFileSync("src/data/journey-plan.json","utf8"));
assert.equal(plans.length,32);
assert.equal(new Set(plans.map(p=>p.id)).size,plans.length);
const assigned=new Set<string>(), numbers=new Set<number>();
// A term has one learning path, even when it is listed in several domains.
const belongsTo = (r:Source, plan:Plan) => r.unified_group === plan.group &&
  (r.domainId === plan.domain || r.secondaryDomains?.includes(plan.domain));
for(const r of records.filter(r=>r.number!==undefined || r.unified_group!==undefined)){
  assert.ok(typeof r.number==="number" && Number.isSafeInteger(r.number) && r.number>0 && !numbers.has(r.number),r.id+": invalid or duplicate number");
  numbers.add(r.number);
  assert.equal(plans.filter(p=>belongsTo(r,p)).length,1,r.id+": unknown or ambiguous unified_group");
}
const link=(r:Source)=>({label:r.title,href:r.href});
const resolve=(ref:Ref)=>{
  if(ref.termId!==undefined){
    validateFutureId(ref.termId,"journey");
    assert.ok(ref.id==null && ref.guide===undefined,"journey: choose termId or legacy reference");
    return {label:ref.label,href:byId.get(ref.termId)?.href??null};
  }
  assert.notEqual(ref.id,undefined,"missing journey reference");
  const r=ref.id==null?null:byId.get(ref.id);
  assert.ok(ref.id===null || r,"unknown journey term "+ref.id);
  if(ref.guide)assert.ok(ref.id===null && /^\/guides\/(engineer|qc|stat)\/[a-z0-9-]+$/.test(ref.guide),"invalid journey guide");
  return {label:ref.label,href:r?.href??ref.guide??null};
};
const journeys:KeywordJourney[]=plans.map(plan=>{
  assert.ok(Object.hasOwn(domains,plan.domain) && /^d[1-7]-[1-5]$/.test(plan.id));
  assert.ok(typeof plan.takeaway === "string" && plan.takeaway.trim(), plan.id + ": missing journey takeaway");
  const members=[...plan.legacy.map(id=>{const r=byId.get(id);assert.ok(r && r.domainId===plan.domain,"invalid journey assignment "+id);return r;}),
    ...records.filter(r=>belongsTo(r,plan)).sort((a,b)=>a.number!-b.number!)];
  for(const r of members){assert.ok(!assigned.has(r.id),"duplicate journey assignment "+r.id);assigned.add(r.id);}
  const d=plan.detail;
  const core:KeywordJourney["steps"]=d?.stages.map(s=>({
    ...resolve(s),hazard:s.hazard,level:s.level,...(s.description && {description:s.description}),
    ...(s.rank && {rank:s.rank}),...(s.sub && {sub:s.sub}),...(s.terms && {terms:s.terms.map(resolve)}),
  }))??members.map(link);
  const units=core.some(s=>"terms" in s);
  if(units) {
    const used=new Set<string>();
    for(const [index,s] of core.entries()){
      assert.ok("terms" in s && s.terms?.length && (s.href || (d?.stages[index]?.termId && d.stages[index]?.terms?.[0]?.termId===d.stages[index]?.termId)) && s.terms[0]?.href===s.href,"missing primary unit term "+s.label);
      for(const term of s.terms) if(term.href){
        assert.ok(!used.has(term.href),"duplicate unit term "+term.href);
        used.add(term.href);
      }
    }
  }
  const skills=units?core.map(({label,href})=>({label,href})):d?.skills?.map(resolve)??[];
  const missing=members.map(link).filter(m=>!skills.some(s=>s.href===m.href) && !core.some(s=>"terms" in s && s.terms?.some(t=>t.href===m.href)));
  const req=members[0]?.related.filter(e=>e.role==="prerequisite").map(e=>link(byId.get(e.id)!))??[];
  return {id:plan.id,domain:plan.domain,group:plan.group,title:d?.title??plan.group+"までの道のり",goal:plan.goal,
    input:d?.input??(req.map(s=>s.label).join("・")||members[0]?.title||"準備中"),output:d?.output??plan.goal,
    first:d?.first??members[0]?.summary??"準備中",takeaway:plan.takeaway,
    lead:d?.lead??plan.goal,skillCount:d?skills.length:missing.length,
    steps:core.length?core:[{label:plan.group,href:null}],skills:[...skills,...missing],prerequisites:d?.prereqs.map(ref=>{
      const item=resolve(ref),parts=/^(Lv\.\d+)\s+(.+)$/u.exec(item.label);
      const companion=ref.companion?{companion:resolve(ref.companion)}:{};
      return parts?{...item,...companion,level:parts[1]!,label:parts[2]!}:item;
    })??req,
    members:members.map(r=>r.href)};
});
for(const id of Object.values(legacy))assert.ok(assigned.has(id),"missing journey assignment "+id);
save("journeys",journeys);
save("term-certifications",Object.fromEntries(records.map(r=>[r.id,certificationIds(r.href, typeof r.body === "object" ? r.body.certifications : r.platform?.certifications)])));
save("map-links",Object.fromEntries(records.filter(r=>r.featuredOnMap).map(r=>[r.id,{title:r.title,href:r.href}])));
save("summaries",summaries);save("index-rows",rows);
save("standalone",records.filter(r=>r.body!==undefined || (
  r.platform!==undefined && (r.href==="/guides/engineer/"+r.id || r.href==="/guides/qc/"+r.id)
  && !fs.existsSync(path.join("content",r.href+".mdx"))
)).map(r=>r.href));
console.log(`validate-data OK: ${records.length} keywords, ${new Set(records.map(r=>r.domainId)).size} domains; ${Buffer.byteLength(JSON.stringify(summaries))} summary bytes (server only)`);
