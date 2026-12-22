// Test alle C5-items, beide niveaus, centrale index en lokale voortgang.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),elements=new Map();let checks=[];
const localStorage={mawC4_2027:JSON.stringify({'c4-0-1-0':{points:1,max:1}}),getItem(k){return this[k]??null},setItem(k,v){this[k]=v}};
const get=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',value:'',classList:{add(){},toggle(){}},focus(){},setAttribute(){},insertAdjacentHTML(_,html){this.innerHTML+=html}});return elements.get(s)};
const ctx=vm.createContext({document:{querySelector:get,querySelectorAll:s=>s==='#c5-selfcheck input'||s==='[data-db-criterion]'?checks:[]},window:{scrollTo(){}},localStorage,console,confirm:()=>true});
for(const [,file] of fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g))vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const run=s=>vm.runInContext(s,ctx),json=s=>JSON.parse(run('JSON.stringify('+s+')')),html=()=>get('main').innerHTML;
assert.equal(run('c5Bank.length'),89);assert.equal(run('new Set(c5Bank.map(q=>q.id)).size'),89);
assert.equal(run('c5Bank.filter(q=>q.level===1).length'),57);assert.equal(run('c5Bank.filter(q=>q.level===2).length'),32);
assert.ok(run('c5TopicOrder.every(t=>[1,2].every(l=>c5Bank.some(q=>q.topic===t&&q.level===l)))'));
assert.equal(run('dbCatalog.nodes.get("domain-C5").ids.length'),89);
assert.equal(run('dbGroups(["domain-C5"],["Examenniveau"])[0].ids.length'),0);
assert.equal(run('dbAvailable(dbGroups(["domain-C5","domain-C5-0","domain-C5-6"],["Herkennen","Toepassen"])).length'),89);
run('domainHome("C")');assert.match(html(),/onclick="c5Home\(\)"/);assert.match(html(),/13\.1–13\.3 · 89 oefeningen/);assert.match(html(),/Alle vijf de subdomeinen van C zijn beschikbaar voor herkennen en toepassen/);
run('c5Home()');assert.match(html(),/C5 – Buitenlands beleid/);assert.match(html(),/13\.3/);assert.match(html(),/Examenniveau/);assert.match(html(),/syllabus MAW vwo 2027/);
assert.equal(run('dbCatalog.nodes.get("domain-C5").children.length'),9);
assert.equal(run('dbGroups(["domain-C5"],["Herkennen"])[0].ids.length'),57);
assert.equal(run('dbGroups(["domain-C5"],["Toepassen"])[0].ids.length'),32);
for(const distribution of ['equal','random']){
 ctx.distribution=distribution;
 assert.equal(run('new Set(dbGenerate(dbGroups(["domain-C5","domain-C4","research"],["Herkennen","Toepassen","Zelf formuleren"]),40,distribution).map(q=>q.id)).size'),40);
}
let core=0;
for(const q of json('c5Bank')){
 ctx.qid=q.id;
 assert.ok(q.source&&q.prompt&&q.explanation,q.id);
 assert.ok(run('dbCatalog.entries.get("study:"+qid).q===c5Bank.find(q=>q.id===qid)'),q.id);
 const view=json('dbView(dbCatalog.entries.get("study:"+qid),"c5-test")');
 run('c5Level=c5Bank.find(q=>q.id===qid).level;startC5([c5Bank.find(q=>q.id===qid)])');
 assert.ok(html().includes(run('c5Escape(c5Current.prompt)')),q.id);assert.ok(html().includes(run('c5Escape(c5Current.source)')),q.id);
 if(q.level===1){
  assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(q.options[q.correct]);assert.equal(view.type,'mc');
  run('c5Choose({dataset:{key:String(c5Current.correct)},classList:{add(){}}})');
  assert.match(get('#c5-response').innerHTML,/Juiste antwoord/);
 }else{
  assert.equal(view.type,'open');assert.ok(q.criteria.length>=3&&q.model&&view.help,q.id);
  assert.match(html(),/Stappenplan voor je antwoord/);
  if(q.application.kind!=='lesson'){core++;assert.match(html(),/Onderstreep geselecteerde tekst/);assert.ok((q.model.match(/\[\[/g)||[]).length>=2);}
  else assert.ok(q.model.startsWith(q.application.intro+'\n\n'));
  get('#c5-answer').value='Mijn eigen antwoord';run('c5ShowExample(false)');
  assert.match(get('#c5-response').innerHTML,/Voorbeeldantwoord/);assert.match(get('#c5-response').innerHTML,/Korte uitleg/);assert.match(get('#c5-response').innerHTML,/Controleer je eigen antwoord/);
  if(q.application.kind!=='lesson')assert.match(get('#c5-response').innerHTML,/<u>/);
  checks=q.criteria.map(()=>({checked:true}));run('c5AssessOpen()');
 }
 assert.ok(get('#c5-response').innerHTML.includes(run('c5Escape(c5Current.explanation)')),q.id);
 const saved=JSON.parse(localStorage.mawC5_2027)[q.id];assert.equal(saved.points,saved.max,q.id);
 assert.ok(!html().includes('undefined'),q.id);
}
assert.equal(core,8);assert.equal(Object.keys(JSON.parse(localStorage.mawC5_2027)).length,89);
assert.equal(JSON.parse(localStorage.mawC4_2027)['c4-0-1-0'].points,1);
run('progressPage()');assert.match(html(),/57 van 57 goed/);assert.match(html(),/32 van 32 volledig/);
run('c5Level=1;startC5([c5Bank[0]]);c5Skip();c5Pos++;c5Question()');assert.match(html(),/Herhaal deze vragen/);
run('retryC5(1)');assert.equal(run('c5Queue.length'),1);
// De toetsmodus geeft pas na inlevering feedback; dezelfde voortgangssleutel wordt bijgewerkt.
run('quizNewSession([{id:"study:c5-0-1-0",groupId:"domain-C5"},{id:"study:c5-0-2-1",groupId:"domain-C5"}],[{id:"domain-C5",label:"C5"}],{...quizDefault,mode:"test",groups:["domain-C5"],levels:["Herkennen","Toepassen"]})');
assert.ok(!html().includes('Voorbeeldantwoord'));
run('quizSaveValue(quizCurrent().view.correct);quizMove(1);quizSaveValue("Mijn eigen antwoord")');
assert.ok(!html().includes('Voorbeeldantwoord'));
run('quizSubmit();quizPending()');assert.match(html(),/Voorbeeldantwoord/);
checks=Array.from({length:run('quizCurrent().view.criteria.length')},()=>({checked:true}));
run('quizAssess();quizResults()');assert.match(html(),/Definitief resultaat/);
assert.equal(JSON.parse(localStorage.mawC5_2027)['c5-0-1-0'].points,1);
assert.equal(run('quizSession.summary.total.good'),2);
console.log('PASS: alle 89 C5-vragen, bron en feedback, stappenplannen/onderstreping, zelfbeoordeling, voortgang, herhalen, navigatie en gedeelde index zonder dubbels.');
