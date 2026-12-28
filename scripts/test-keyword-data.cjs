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
  for(const name of ['domains.json','certifications.json','domain-chapters.json','glossary-term-ids.json','journey-plan.json'])fs.copyFileSync('src/data/'+name,path.join(dir,name));
  fs.cpSync('public/images/keyword',path.join(root,'public/images/keyword'),{recursive:true});
  for (const {parent} of Object.values(require('../src/data/term-promotions.json'))) {
    const article = 'content' + parent.split('#')[0] + '.mdx';
    fs.cpSync(article, path.join(root, article));
  }
  const initial=fs.readdirSync(path.join(dir,'guides')).length;
  const readings = require('../src/data/glossary-readings.json');
  const sample={id:'fixture-001',title:'検証用語1',category:'production',domainId:'production',registeredOn:'2026-01-01',summary:'追加例を既存教材に接続する。',href:'/guides/engineer/fixture-001',index:{tier:'extended',level:'基礎',themeTags:['planning'],processTags:['ship'],aliases:[]},body:'工程を記録して比較します。',related:[{id:'term-013',role:'companion',reason:'設備の記録を読み比べます。'}]};
  for(let n=0;n<Math.max(1,500-initial);n++){
    const id='fixture-'+String(n+1).padStart(3,'0');save({...sample,id,title:'検証用語'+(n+1),href:'/guides/engineer/'+id});
    readings[id]='けんしょうようご';
  }
  fs.writeFileSync(path.join(dir,'glossary-readings.json'),JSON.stringify(readings));
  const invalidDomains = [['production'],['unknown'],['data','data'],['data','logistics','csr']];
  for(const secondaryDomains of invalidDomains){
    save({...sample,secondaryDomains});run(/invalid secondaryDomains/);
  }
  save(sample);
  const quiz={question:'Which measure?',choices:['A','B','C'],answerIndex:0,explanation:'A measures operating time.'};
  const platform={
    term:'Fixture',english:'Availability',formalDefinition:'Fraction of time available.',plainSummary:'Can it run?',
    certifications:[],diagram:{kind:'timeline',lead:'Operating record',segments:[{label:'Up',kind:'run',value:5}]},
    simulator:{formulaId:'availability',guide:'Compare both settings.',note:'Same time unit.',
      parameters:[{id:'mtbf',label:'Run',min:1,max:2,step:0.1,initial:1.3,unit:'h'},
        {id:'mttr',label:'Repair',min:0,max:1,step:0.1,initial:0.2,unit:'h'}],
      presets:[{label:'Baseline',mtbf:1,mttr:0}]},
    dialogueLead:'What does this measure tell us?',
    dialogue:[{cueQuestion:'What changed?',aiAnswer:'Repair time.'},{cueQuestion:'What stayed fixed?',aiAnswer:'Operating time.'}],quizzes:[quiz,{...quiz,question:'Which changed?'}],
    related:{prerequisites:['term-011'],extensions:['term-010']},
  };
  const note={title:'Study',description:'Examples',url:'/n/n0123456789ab',badge:'note'};
  const platformOnly={...sample,body:undefined,index:{...sample.index,tier:'core100'},platform,relatedNotes:[note]};
  const studyGuide=path.join(root,'content/guides/engineer/fixture-study.mdx');
  fs.mkdirSync(path.dirname(studyGuide),{recursive:true});
  const writeStudyNotes=notes=>fs.writeFileSync(studyGuide,'---\ntitle: Study\nrelatedNotes: '+JSON.stringify(notes)+'\n---\n');
  writeStudyNotes([note]);
  // The same future key is inert before registration, then follows the catalog URL.
  const future={termId:'phase1-future',label:'Future'};
  platform.atlas=[{label:'Next',nodes:[future]}];
  platform.skillTree={routes:[{sources:[sample.id],relation:'Next',targets:[future]}]};
  const planFile=path.join(dir,'journey-plan.json'), plans=JSON.parse(fs.readFileSync(planFile));
  const plan=plans.find(q=>q.detail?.stages?.some(s=>s.terms));
  plan.detail.prereqs.push(future);
  fs.writeFileSync(planFile,JSON.stringify(plans));
  save(platformOnly);
  run();
  const summaries=JSON.parse(fs.readFileSync(path.join(dir,'.catalog','summaries.json')));
  assert.equal(summaries.length,Math.max(500,initial+1));
  const projection=name=>JSON.parse(fs.readFileSync(path.join(dir,'.catalog',name+'.json')));
  assert.ok(summaries.every(row=>!['quiz','body','related','relatedNotes','index','platform'].some(key=>key in row)));
  assert.ok(projection('index-rows').every(row=>!('platform' in row) && !('relatedNotes' in row)));
  const {NOTE_PROFILE_URL}=require('../src/data/social.ts');
  const {resolveRelatedNotes}=require('../src/lib/related-notes.ts');
  assert.deepEqual(resolveRelatedNotes([note],NOTE_PROFILE_URL,'fixture'),[{...note,url:NOTE_PROFILE_URL+note.url}]);
  const invalidNotes=[{},[{...note,title:' '}],[{...note,description:''}],[{...note,badge:5}],
    [{...note,url:'https://note.com.evil.test/name/n/n0123456789ab'}],[{...note,url:'javascript:alert(1)'}],
    [note,{...note,url:NOTE_PROFILE_URL+note.url}]];
  for(const relatedNotes of invalidNotes) {
    save({...platformOnly,relatedNotes});run(/relatedNotes/);
  }
  save(platformOnly);
  writeStudyNotes([{...note,url:'//example.org/article'}]);run(/fixture-study\.mdx\.relatedNotes/);
  writeStudyNotes([note]);
  assert.ok(projection('standalone').includes(sample.href),'platform-only core100 has a standalone path');
  const {resolveFutureTerm}=require('../src/lib/keyword-reference.ts');
  const checkFuture=expected=>{
    const prereq=projection('journeys').find(q=>q.id===plan.id).prerequisites.at(-1);
    assert.equal(prereq.href,expected);
    const catalog=new Map(projection('summaries').map(r=>[r.id,r]));
    assert.equal(resolveFutureTerm(future,catalog).href,expected);
  };
  checkFuture(null);
  const canonical='/guides/qc/future-guide#section';
  save({...sample,id:future.termId,title:'Future',href:canonical,body:undefined});
  run();checkFuture(canonical);
  fs.unlinkSync(file(future.termId));
  const basic={...platform,simulator:undefined,
    diagram:{kind:'mean-bars',lead:'Time to failure',unit:'h',meanLabel:'MTTF',axisLabel:'Time',segments:[{label:'A',value:1.5},{label:'B',value:1.5}]}};
  const attached={...platformOnly,href:'/guides/qc/fixture-lesson',platform:basic};
  save(attached);run();
  assert.ok(!projection('standalone').includes(attached.href),'existing page is not registered twice');
  assert.ok(!projection('standalone').includes(sample.href),'stale standalone path removed');
  save({...attached,platform:{...basic,diagram:{kind:'flow',lead:'Steps',segments:[{label:'Observe'}]},
    simulator:platform.simulator}});run();
  save(sample);run();
  assert.ok(projection('standalone').includes(sample.href),'legacy body still generates a standalone path');
  save({...attached,href:attached.href+'#term'});run(/no hash/);
  save({...platformOnly,quiz:{}});run(/invalid quiz/);
  save({...platformOnly,platform:undefined});run(/invalid quiz/);
  const compact={...basic,format:'compact',practice:['A：==a==','B：==b==','C：==c=='],
    atlas:['A','B','C','D'].map(label=>({label,nodes:[{label}]}))};
  for(const lesson of [basic,compact]){
    const minimum=lesson.format==='compact'?1:2;
    for(let count=minimum-1;count<=4;count++){
      const quizzes=Array.from({length:count},(_,i)=>({...quiz,question:'Question '+i}));
      save({...platformOnly,platform:{...lesson,quizzes}});
      run(count<minimum||count>3 ? /quizzes: expected/ : undefined);
    }
    save({...platformOnly,platform:{...lesson,quizzes:[...lesson.quizzes,quiz]}});
    run(/quizzes.question: duplicate/);
  }
  const invalidPlatform=[
    [p=>{p.chapterId='missing';},/chapterId/],
    [p=>{p.skillTree={routes:[{sources:[sample.id],relation:'example',targets:['missing']}]};},/unknown node/],
    [p=>{p.domainId='data';},/unexpected field domainId/],
    [p=>{delete p.formalDefinition;},/formalDefinition/],
    [p=>{p.reading=' ';},/reading/],
    [p=>{p.alias=['Alias','Alias'];},/alias: duplicate/],
    [p=>{p.certifications=null;},/certifications/],
    [p=>{p.certifications=[{certId:'missing'}];},/unknown certId/],
    [p=>{p.diagram.kind='unsupported';},/diagram.kind/],
    [p=>{p.diagram.segments=[];},/diagram.segments/],
    [p=>{p.diagram.segments[0].value=0;},/segments.value/],
    [p=>{p.diagram.segments[0].kind='unknown';},/segments.kind/],
    [p=>{p.simulator.formulaId='unknown';},/formulaId/],
    [p=>{p.simulator.parameters[0].id='mttr';},/one mtbf and one mttr/],
    [p=>{p.simulator.parameters[0].min=3;},/invalid range/],
    [p=>{p.simulator.parameters[0].min=0;},/positive denominator/],
    [p=>{p.simulator.parameters[0].step=0;},/invalid range/],
    [p=>{p.simulator.parameters[0].initial=1.25;},/invalid range/],
    [p=>{p.simulator.presets[0].mttr=1.1;},/outside parameter scale/],
    [p=>{p.simulator.presets[0].mtbf=1.25;},/outside parameter scale/],
    [p=>{p.definitionSource=' ';},/definitionSource/],
    [p=>{p.dialogue[0].answerFigure={asset:'../missing',alt:'Example'};},/unknown illustration/],
    [p=>{p.dialogue[0].questionFigure={asset:'mttf-observation',alt:''};},/figure.alt/],
    [p=>{p.dialogue.pop();},/dialogue: expected 2/],
    [p=>{p.dialogue[0].aiAnswer=' ';},/dialogue.aiAnswer/],
    [p=>{p.quizzes.pop();},/quizzes: expected 2/],
    [p=>{p.quizzes[1].choices[0]='B';},/choices: duplicate/],
    [p=>{p.quizzes[0].answerIndex=3;},/answerIndex/],
    [p=>{p.related.extensions=[sample.id];},/invalid target/],
    [p=>{p.related.prerequisites=['missing'];},/invalid target/],
    [p=>{p.related.extensions=['term-011'];},/related: duplicate/],
    [p=>{p.related.extensions=['term-010','term-010'];},/extensions: duplicate/],
    [p=>{p.related.extensions=Array(5).fill('term-010');},/extensions: expected/],
  ];
  for(const [change,error] of invalidPlatform) {
    const invalid=structuredClone(platform);
    change(invalid);save({...platformOnly,platform:invalid});run(error);
  }
  const invalidBasic=[
    [p=>{delete p.dialogueLead;},/dialogueLead/],
    [p=>{p.diagram.segments.pop();},/diagram.segments: expected 2/],
    [p=>{p.diagram.segments[1].label=' A ';},/segments.label: duplicate/],
    [p=>{delete p.diagram.unit;},/diagram.unit/],
    [p=>{p.diagram.unit=' ';},/diagram.unit/],
    [p=>{delete p.diagram.segments[0].value;},/segments.value/],
    ...[0,-1,'2',JSON.rawJSON('1e400')].map(value=>[p=>{p.diagram.segments[0].value=value;},/segments.value/]),
    [p=>{p.dialogueLead=' ';},/dialogueLead/],
    [p=>{p.diagram.axisLabel=' ';},/diagram.axisLabel/],
    [p=>{p.dialogue[1].cueQuestion=p.dialogue[0].cueQuestion;},/dialogue.cueQuestion: duplicate/],
    [p=>{p.diagram.meanLabel=' ';},/diagram.meanLabel/],
  ];
  for(const [change,error] of invalidBasic) {
    const invalid=structuredClone(basic);
    change(invalid);save({...attached,platform:invalid});run(error);
  }
  for(const [change,error] of [[{category:null},/category\/domainId/],[{domainId:'unmapped'},/category\/domainId/],[{title:'アベイラビリティ'},/duplicate title/],[{id:'term-013'},/ID mismatch/],[{related:[{id:'missing',role:'next',reason:'理由'}]},/invalid related term/]]){
    fs.writeFileSync(file(sample.id),'export default '+JSON.stringify({...sample,...change})+';\n');run(error);
  }
  console.log('Catalog fixtures OK: '+summaries.length+' rows; legacy and platform projections; '+(invalidPlatform.length+invalidBasic.length+8+invalidNotes.length+1+invalidDomains.length)+' invalid records rejected.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
