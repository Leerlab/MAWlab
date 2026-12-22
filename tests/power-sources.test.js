// Test syllabusindeling bij iedere directe Macht-toepassing en in de gezamenlijke vragenbank.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),elements=new Map();let checks=[];
const localStorage={getItem(k){return this[k]??null},setItem(k,v){this[k]=v}};
const get=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',value:'',classList:{add(){},toggle(){}},focus(){},setAttribute(){},insertAdjacentHTML(_,html){this.innerHTML+=html}});return elements.get(s)};
const ctx=vm.createContext({document:{querySelector:get,querySelectorAll:s=>s==='#c5-selfcheck input'||s==='[data-db-criterion]'?checks:[]},window:{scrollTo(){}},localStorage,console,confirm:()=>true});
for(const [,file] of fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g))vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const run=s=>vm.runInContext(s,ctx),json=s=>JSON.parse(run('JSON.stringify('+s+')')),html=()=>get('main').innerHTML;
const categories=['economische machtsbronnen','cognitieve machtsbronnen','politieke machtsbronnen','affectieve machtsbronnen'];
const expected={'c2-0-2-0':['politieke'],'c2-1-2-0':['economische'],'c2-1-2-2':['politieke','economische'],'c2-2-2-0':['politieke'],'c3-3-2-1':['economische'],'c3-5-2-3':['economische'],'c4-1-2-0':['economische'],'c4-4-2-0':['economische'],'c5-1-2-1':['politieke'],'c5-2-2-0':['economische'],'c5-5-2-2':['politieke'],'c5-8-2-1':['economische','cognitieve']};
const items=json('dbExamModules.flatMap(m=>m.bank).filter(q=>q.application?.concepts?.includes("Macht"))');
assert.equal(items.length,Object.keys(expected).length);
for(const q of items){
 assert.ok(expected[q.id],q.id);
 for(const type of expected[q.id])assert.match(q.model,new RegExp(type+' machtsbron','i'),q.id);
 assert.ok(q.powerSourceReview,q.id);assert.ok(q.model.includes('[['),q.id);assert.ok(q.criteria.some(c=>/machtsbron/i.test(c)),q.id);
 ctx.qid=q.id;
 const view=json('dbView(dbCatalog.entries.get("study:"+qid),"power-test")');
 for(const c of categories){assert.ok(view.explanation.toLowerCase().includes(c),q.id);assert.ok(view.help.toLowerCase().includes(c),q.id)}
 assert.match(view.help,/Kies alleen|kies alleen/);assert.match(view.help,/Benoem bij die concrete hulpbron/);
 assert.equal(view.explanation,q.explanation);assert.match(view.modelMarkup,/<u>/);assert.equal(view.criteria.length,q.criteria.length);
}
assert.equal(run('dbCatalog.entries.size'),887);
assert.equal(run('c1Bank.filter(q=>q.topic===1&&q.powerSourceReview).length'),0);
for(const q of json('c2Bank.filter(q=>q.topic===1&&activeStudyQuestion(q))')){
 assert.ok(q.powerSourceReview,q.id);for(const c of categories)assert.ok(q.explanation.toLowerCase().includes(c));
}
run('c5Level=2;startC5([c5Bank.find(q=>q.id==="c5-1-2-1")])');
assert.match(html(),/De vier soorten machtsbronnen/);
get('#c5-answer').value='Mijn antwoord';run('c5ShowExample(false)');
assert.match(get('#c5-response').innerHTML,/politieke machtsbron/);
assert.match(get('#c5-response').innerHTML,/<u>hulpbronnen in te zetten<\/u>/);
for(const c of categories)assert.ok(get('#c5-response').innerHTML.toLowerCase().includes(c));
checks=Array.from({length:run('c5Current.criteria.length')},()=>({checked:true}));run('c5AssessOpen()');
assert.equal(JSON.parse(localStorage.mawC5_2027)['c5-1-2-1'].max,5);
run('quizNewSession([{id:"study:c5-1-2-1",groupId:"domain-C5"}],[{id:"domain-C5",label:"C5"}],{...quizDefault,mode:"test",groups:["domain-C5"],levels:["Toepassen"]})');
assert.ok(!html().includes('De vier soorten machtsbronnen'));run('quizSaveValue("Mijn eigen antwoord");quizSubmit();quizPending()');
assert.match(html(),/De vier soorten machtsbronnen/);for(const c of categories)assert.ok(html().toLowerCase().includes(c));
run('list();lookup("Macht")');assert.match(get('#concept-list').innerHTML,/De vier soorten machtsbronnen/);
assert.ok(run('dbView([...dbCatalog.entries.values()].find(e=>e.kind==="concept"&&e.q.name==="Macht"),"test").explanation.includes("De vier soorten machtsbronnen")'));
console.log('PASS: alle 12 Macht-toepassingen, syllabussoorten in model, overzicht in stappenplan en feedback, toetsmodus pas na inlevering, behoud criteria/aantallen en aparte C1-indeling.');
