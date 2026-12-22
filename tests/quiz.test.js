// Uitvoeren vanaf elke werkmap: node tests/quiz.test.js
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),store=new Map();
const dummy=()=>({innerHTML:'',value:'',classList:{},querySelector(){return null}});
const context=vm.createContext({document:{querySelector:dummy,querySelectorAll:()=>[]},window:{scrollTo(){}},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},console,confirm:()=>true});
const scripts=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)].map(m=>m[1]);
for(const filename of scripts)vm.runInContext(fs.readFileSync(path.join(root,filename),'utf8'),context,{filename});
const run=code=>vm.runInContext(code,context);
const result=code=>JSON.parse(run('JSON.stringify('+code+')'));
assert.equal(run('dbCatalog.entries.size'),887);
assert.equal(run('new Set(dbCatalog.entries.keys()).size'),887);
assert.equal(run('[...dbCatalog.entries.values()].filter(e=>e.kind==="research"||e.kind==="domain").length'),664);
assert.ok(run('[...dbCatalog.entries.values()].filter(e=>e.kind==="research"||e.kind==="domain").every(e=>activeStudyQuestion(e.q))'));
assert.ok(run('rqBank.find(q=>q.id==="a32-0-2-0").model.includes("politiek nieuws")'));
assert.ok(!run('rqBank.find(q=>q.id==="a32-0-2-0").model.includes("buurtverbondenheid")'));
assert.equal(run('dbCatalog.nodes.get("domain-D").ids.length'),0);
assert.equal(run('dbCatalog.nodes.get("domain-E").ids.length'),0);
assert.equal(run('dbCatalog.nodes.get("domain-C4").ids.length'),97);
assert.equal(run('dbCatalog.nodes.get("domain-C5").ids.length'),89);
const allLevels=run('dbLevelNames');
context.selected=['concepts','paradigms','research','domains'];context.levelSelection=allLevels;
assert.equal(run('dbAvailable(dbGroups(selected,levelSelection)).length'),887);
for(const distribution of ['equal','random'])for(let i=0;i<20;i++){
 context.distribution=distribution;
 assert.equal(run('dbGenerate(dbGroups(selected,levelSelection),900,distribution).length'),887);
 assert.equal(run('new Set(dbGenerate(dbGroups(selected,levelSelection),90,distribution).map(q=>q.id)).size'),90);
}
context.selected=['domain-C1','research','paradigms'];
assert.deepEqual(result('Object.values(dbGenerate(dbGroups(selected,levelSelection),30,"equal").reduce((r,x)=>(r[x.groupId]=(r[x.groupId]||0)+1,r),{})).sort((a,b)=>a-b)'),[10,10,10]);
context.selected=['domain-B3','par-context-b3','domains'];
assert.equal(run('dbAvailable(dbGroups(selected,levelSelection)).length'),634);
assert.equal(run('dbGenerate(dbGroups(selected,levelSelection),1000,"equal").length'),634);
assert.equal(run('new Set(dbGenerate(dbGroups(selected,levelSelection),1000,"random").map(x=>x.id)).size'),634);
assert.deepEqual(result('dbChangeGroups(["domain-C"],"domain-C1",false).sort()'),['domain-C2','domain-C3','domain-C4','domain-C5']);
assert.deepEqual(result('dbChangeGroups(["domain-C1","domain-C2"],"domain-C",true)'),['domain-C']);
assert.equal(run('dbGroups(["domain-C"],["Examenniveau"])[0].ids.length'),0);
assert.ok(run('dbGroups(["research"],["Zelf formuleren"])[0].ids.every(id=>dbCatalog.entries.get(id).originalLevel===2)'));
assert.ok(run('dbGroups(["par-general"],["Vergelijken"])[0].ids.length===40'));
assert.ok(run('dbGroups(["concepts"],["Aanvullen"])[0].ids.length===27'));
assert.equal(run('dbGenerate([{id:"a",ids:["x"]},{id:"b",ids:["a","b","c","d","e","f","g"]}],7,"equal").length'),7);
assert.equal(run('dbGenerate([{id:"a",ids:["x"]},{id:"b",ids:["a","b","c","d","e","f","g"]}],7,"equal").filter(q=>q.groupId==="a").length'),1);
const views=result('[...dbCatalog.entries.values()].map(e=>{const v=dbView(e,"test");return {id:e.id,kind:e.kind,originalLevel:e.originalLevel,label:v.label,type:v.type,prompt:v.prompt,source:v.source,options:v.options,correct:v.correct,expected:v.expected,model:v.model,criteria:v.criteria,help:v.help}})');
const counts={};
for(const v of views){
 counts[v.type]=(counts[v.type]||0)+1;assert.ok(v.prompt&&v.model,v.id);assert.ok(!v.prompt.includes('undefined')&&!v.model.includes('undefined'),v.id);
 const id=JSON.stringify(v.id),expr='dbView(dbCatalog.entries.get('+id+'),"test")';
 assert.equal(run('dbScore('+expr+',null).status'),'unanswered');
 if(v.type==='open'){
  assert.ok(v.help&&v.criteria.length>=2,v.id);
  assert.equal(run('dbScore('+expr+',"eigen antwoord",null).status'),'pending');
  assert.equal(run('dbScore('+expr+',"eigen antwoord",Array('+v.criteria.length+').fill(true)).status'),'good');
  assert.equal(run('dbScore('+expr+',"eigen antwoord",[true]).status'),'partial');
  assert.equal(run('dbScore('+expr+',"eigen antwoord",[]).status'),'wrong');
 }else{
  const right=v.type==='mc'?v.correct:v.expected;
  assert.equal(run('dbScore('+expr+','+JSON.stringify(right)+').status'),'good',v.id);
  assert.equal(run('dbScore('+expr+','+JSON.stringify(v.type==='blanks'?v.expected.map(()=>'?'):'?')+').status'),'wrong',v.id);
  if(v.type==='mc')assert.ok(v.options.find(o=>o.key===v.correct)&&new Set(v.options.map(o=>o.key)).size===v.options.length,v.id);
  if(v.type==='blanks'&&v.expected.length>1){let partial=v.expected.map((x,i)=>i===0?x:'?');assert.equal(run('dbScore('+expr+','+JSON.stringify(partial)+').status'),'partial',v.id)}
 }
 if(v.kind==='concept'&&v.originalLevel<2)assert.equal(v.label.split(' · ').length,2,'Conceptnaam mag niet in het vraaglabel staan');
 if(v.kind==='paradigm')assert.equal(v.label.split(' · ').length,2,'Naam paradigma mag het antwoord niet verraden');
}
assert.deepEqual(counts,{mc:488,text:27,blanks:32,definition:27,open:313});
assert.equal(run('quizSummarize({groups:[{id:"g",label:"G"}],questions:[{id:"concept:0-0",groupId:"g"},{id:"concept:1-0",groupId:"g"}],records:{"concept:0-0":{score:{status:"good",points:1,max:1,method:"auto"}},"concept:1-0":{score:{status:"wrong",points:0,max:1,method:"auto"}}}}).levels[1].total'),1);
assert.ok(run('QuizStore.put("settings",{groups:["domain-C1"]})'));
assert.equal(run('QuizStore.get("settings",{}).groups[0]'),'domain-C1');
console.log('PASS: 887 actieve unieke items, bronverwijzingen, alle 5 vraagtypen, niveaus, 2 verdelingen, overlap, tekorten, scoring, open criteria, geschiedenisopslag en vraagmetadata.');
