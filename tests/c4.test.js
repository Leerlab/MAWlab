// Test alle C4-items, beide niveaus, contextlinks, centrale index en lokale voortgang.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),elements=new Map();let checks=[];
const localStorage={mawC3_2027:JSON.stringify({'c3-0-1-0':{points:1,max:1}}),getItem(k){return this[k]??null},setItem(k,v){this[k]=v}};
const get=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',value:'',classList:{add(){},toggle(){}},focus(){},setAttribute(){},insertAdjacentHTML(_,html){this.innerHTML+=html}});return elements.get(s)};
const ctx=vm.createContext({document:{querySelector:get,querySelectorAll:s=>s==='#c4-selfcheck input'||s==='[data-db-criterion]'?checks:[]},window:{scrollTo(){}},localStorage,console,confirm:()=>true});
for(const [,file] of fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g))vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const run=s=>vm.runInContext(s,ctx),json=s=>JSON.parse(run('JSON.stringify('+s+')')),html=()=>get('main').innerHTML;
assert.equal(run('c4Bank.length'),97);assert.equal(run('new Set(c4Bank.map(q=>q.id)).size'),97);
assert.equal(run('c4Bank.filter(q=>q.level===1).length'),63);assert.equal(run('c4Bank.filter(q=>q.level===2).length'),34);
assert.ok(run('c4TopicOrder.every(t=>[1,2].every(l=>c4Bank.some(q=>q.topic===t&&q.level===l)))'));
assert.equal(run('dbCatalog.nodes.get("domain-C4").ids.length'),97);
assert.equal(run('dbGroups(["domain-C4"],["Examenniveau"])[0].ids.length'),0);
assert.equal(run('dbAvailable(dbGroups(["domain-C4","par-context-c4-fragiel","par-context-c4-ontwikkeling"],["Herkennen","Toepassen"])).length'),97);
run('domainHome("C")');assert.match(html(),/onclick="c4Home\(\)"/);assert.match(html(),/12\.1–12\.6 · 97 oefeningen/);assert.match(html(),/Alle vijf de subdomeinen van C zijn beschikbaar voor herkennen en toepassen/);
run('c4Home()');assert.match(html(),/C4 – Machtsverhoudingen/);assert.match(html(),/12\.6/);assert.match(html(),/Examenniveau/);assert.match(html(),/syllabus MAW vwo 2027/);
for(const [id,topic] of [['c4-fragiel',3],['c4-ontwikkeling',9]]){
 ctx.linkId=id;run('paradigmContextLinks.find(x=>x.id===linkId).open()');assert.equal(run('c4Topic'),topic);
 assert.equal(run('dbCatalog.nodes.get("par-context-"+linkId).ids.length'),run('c4Bank.filter(q=>q.topic===c4Topic).length'));
}
let core=0;
for(const q of json('c4Bank')){
 ctx.qid=q.id;
 assert.ok(q.source&&q.prompt&&q.explanation,q.id);
 assert.ok(run('dbCatalog.entries.get("study:"+qid).q===c4Bank.find(q=>q.id===qid)'),q.id);
 const view=json('dbView(dbCatalog.entries.get("study:"+qid),"c4-test")');
 run('c4Level=c4Bank.find(q=>q.id===qid).level;startC4([c4Bank.find(q=>q.id===qid)])');
 assert.ok(html().includes(run('c4Escape(c4Current.prompt)')),q.id);assert.ok(html().includes(run('c4Escape(c4Current.source)')),q.id);
 if(q.level===1){
  assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(q.options[q.correct]);assert.equal(view.type,'mc');
  run('c4Choose({dataset:{key:String(c4Current.correct)},classList:{add(){}}})');
  assert.match(get('#c4-response').innerHTML,/Juiste antwoord/);
 }else{
  assert.equal(view.type,'open');assert.ok(q.criteria.length>=3&&q.model&&view.help,q.id);
  assert.match(html(),/Stappenplan voor je antwoord/);
  if(q.application.kind!=='lesson'){core++;assert.match(html(),/Onderstreep geselecteerde tekst/);assert.ok((q.model.match(/\[\[/g)||[]).length>=2);}
  else assert.ok(q.model.startsWith(q.application.intro+'\n\n'));
  get('#c4-answer').value='Mijn eigen antwoord';run('c4ShowExample(false)');
  assert.match(get('#c4-response').innerHTML,/Voorbeeldantwoord/);assert.match(get('#c4-response').innerHTML,/Korte uitleg/);assert.match(get('#c4-response').innerHTML,/Controleer je eigen antwoord/);
  if(q.application.kind!=='lesson')assert.match(get('#c4-response').innerHTML,/<u>/);
  checks=q.criteria.map(()=>({checked:true}));run('c4AssessOpen()');
 }
 assert.ok(get('#c4-response').innerHTML.includes(run('c4Escape(c4Current.explanation)')),q.id);
 const saved=JSON.parse(localStorage.mawC4_2027)[q.id];assert.equal(saved.points,saved.max,q.id);
 assert.ok(!html().includes('undefined'),q.id);
}
assert.equal(core,5);assert.equal(Object.keys(JSON.parse(localStorage.mawC4_2027)).length,97);
assert.equal(JSON.parse(localStorage.mawC3_2027)['c3-0-1-0'].points,1);
run('progressPage()');assert.match(html(),/63 van 63 goed/);assert.match(html(),/34 van 34 volledig/);
run('c4Level=1;startC4([c4Bank[0]]);c4Skip();c4Pos++;c4Question()');assert.match(html(),/Herhaal deze vragen/);
run('retryC4(1)');assert.equal(run('c4Queue.length'),1);
console.log('PASS: alle 97 C4-vragen, bron en feedback, stappenplannen/onderstreping, zelfbeoordeling, voortgang, herhalen, navigatie, contextlinks en gedeelde index zonder dubbels.');
