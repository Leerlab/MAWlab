// Niveau 4: dezelfde casus en bijpassende feedback in beide oefenroutes.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),elements=new Map();
const el=()=>({innerHTML:'',value:'',textContent:'',disabled:false,hidden:false,checked:true,firstChild:{innerHTML:''},style:{},classList:{add(){},toggle(){}},setAttribute(){},focus(){},insertAdjacentHTML(position,s){this.innerHTML+=s}});
const get=s=>{if(!elements.has(s))elements.set(s,el());return elements.get(s)};
const storage={getItem(k){return this[k]??null},setItem(k,v){this[k]=v},mawParadigms2027:'{"3-c0-0":true}'};
const ctx=vm.createContext({document:{querySelector:get,querySelectorAll:s=>s==='#par-selfcheck input'?[el(),el(),el()]:[]},window:{scrollTo(){}},localStorage:storage,console});
const scripts=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)].map(m=>m[1]);
for(const file of scripts)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const run=s=>vm.runInContext(s,ctx),json=s=>JSON.parse(run('JSON.stringify('+s+')'));
assert.equal(run('paradigmCases.length'),10);
assert.equal(run('parCaseBank.length'),40);
assert.deepEqual(json('parBanks.map(b=>b.length)'),[15,40,20,40]);
assert.equal(run('parStats["3-c0-0"]'),true,'bestaande voortgang blijft leesbaar');
for(let i=0;i<10;i++){
 ctx.i=i;
 const c=json('paradigmCases[i]');
 assert.ok(c.source.trim().split(/\s+/).length>=130,c.title+' bronlengte');
 assert.equal(c.source.split('\n\n').length,3,c.title+' alinea’s');
 assert.equal(c.models.length,4);
 run('parLevel=3;parCase=i;parFilter=-1;startParadigms()');
 assert.equal(run('parQueue.length'),4);
 for(let j=0;j<4;j++){
  ctx.j=j;
  const id=`c${i}-${j}`;
  assert.equal(run('parQueue[j].id'),id);
  assert.equal(run('parQueue[j].source'),c.source);
  assert.ok(c.models[j].startsWith('Volgens het '));
  assert.ok(c.models[j].split(/\s+/).length>=45,c.title+' '+j+' model');
  run('parPos=j;parQuestion()');
  assert.ok(run('main.innerHTML.includes(parEscape(parCurrent.source))'),id+' gewone oefening bron');
  assert.ok(!run('main.innerHTML.includes(parEscape(parCurrent.models[j]))'),id+' antwoord niet vooraf zichtbaar');
  get('#par-answer').value='Mijn eigen redenering';
  run('parShowExample(false)');
  assert.ok(get('#par-response').innerHTML.includes(run('parEscape(parCurrent.models[j])')),id+' gewone oefening voorbeeldantwoord');
  assert.ok(get('#par-response').innerHTML.includes('Controleer je eigen antwoord'));
  const entry=json('dbView(dbCatalog.entries.get("paradigm:3-c"+i+"-"+j),"test")');
  assert.equal(entry.source,c.source,id+' database bron');
  assert.ok(entry.model.includes(c.models[j]),id+' database antwoord');
  assert.equal(entry.type,'open');assert.equal(entry.criteria.length,3);assert.ok(entry.help);
 }
}
assert.equal(run('dbGroups(["par-general"],["Vergelijken"])[0].ids.length'),40);
assert.equal(run('dbCatalog.entries.size'),701);
console.log('PASS: 10 uitgebreide casussen, 40 perspectieven, 40 feedbackmodellen, stabiele ID’s, voortgang, alinea’s en gedeelde vragendatabase; niveau 1–3 aantallen ongewijzigd.');
