// Vereist Playwright en Chromium (CHROMIUM_PATH optioneel).
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const url='file://'+path.resolve(__dirname,'../index.html');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try{
 for(const width of [1280,768,390,320]){
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));page.on('dialog',d=>d.accept());
  await page.goto(url);assert.equal(await page.locator('.menu-card').count(),5);
  await page.getByRole('button',{name:/Vragendatabase Stel/}).click();
  assert.ok(await page.getByRole('heading',{name:'Vragendatabase',exact:true}).isVisible());
  assert.equal(await page.locator('.db-generate').isDisabled(),true);
  await page.locator('#db-tree > details').filter({has:page.locator('input[data-db-node="domains"]')}).locator('summary').first().click({position:{x:4,y:12}});
  await page.locator('input[data-db-node="domain-C"]').check();
  assert.ok(await page.locator('input[data-db-node="domain-C"]').isChecked());
  assert.equal(await page.evaluate(()=>document.querySelector('[data-db-node="domains"]').indeterminate),true);
  await page.locator('input[data-db-node="research"]').check();
  await page.locator('input[data-db-node="paradigms"]').check();
  assert.equal(await page.locator('input[data-db-level="Examenniveau"]').isDisabled(),true);
  await page.locator('#db-amount').selectOption('custom');await page.locator('#db-custom').fill('99999');
  assert.match(await page.locator('#db-summary').innerText(),/maar er zijn er \d+ beschikbaar/);
  assert.equal(await page.locator('.db-generate').isDisabled(),true);
  await page.getByRole('button',{name:/Gebruik alle .* vragen/}).click();
  assert.equal(await page.locator('#db-amount').inputValue(),'all');
  await page.locator('#db-amount').selectOption('30');await page.locator('input[name="db-mode"][value="test"]').check();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'config overflow '+width);
  await page.screenshot({path:'/tmp/mawlab-quiz-config-'+width+'.png',fullPage:true});
  await page.locator('.db-generate').click();
  assert.equal(await page.locator('.db-number').count(),30);
  const counts=await page.evaluate(()=>Object.values(quizSession.questions.reduce((a,x)=>(a[x.groupId]=(a[x.groupId]||0)+1,a),{})).sort((a,b)=>a-b));
  assert.deepEqual(counts,[10,10,10]);
  assert.equal(await page.locator('#db-feedback').count(),0);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'quiz overflow '+width);
  await page.screenshot({path:'/tmp/mawlab-quiz-question-'+width+'.png',fullPage:true});
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS responsive '+width+'px, selectieboom, gelijke verdeling, tekort, mobiele navigatie');
 }
 const page=await browser.newPage({viewport:{width:1100,height:850}}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));page.on('dialog',d=>d.accept());
 await page.goto(url);await page.getByRole('button',{name:/Vragendatabase Stel/}).click();
 // Vaste gemengde ronde met alle vijf antwoordvormen plus open kernconceptvraag.
 const ids=await page.evaluate(()=>{
  const es=[...dbCatalog.entries.values()],types=['mc','text','blanks','definition','open'];
  const chosen=types.map(t=>es.find(e=>dbView(e).type===t&&(t!=='open'||e.kind==='research')).id);
  chosen.push(es.find(e=>dbView(e).core).id);
  const groups=[{id:'concepts',label:'Kernconcepten'},{id:'research',label:'Onderzoek'},{id:'domains',label:'Examendomeinen'}];
  quizNewSession(chosen.map((id,i)=>({id,groupId:i<4?'concepts':i===4?'research':'domains'})),groups,{...quizDefault,groups:['concepts','research','domains'],mode:'test',levels:dbLevelNames,amount:'custom',custom:6});
  return chosen;
 });
 assert.equal(await page.locator('.db-number').count(),6);
 const correct=await page.evaluate(()=>quizCurrent().view.correct);
 await page.locator('input[name="db-answer"][value="'+correct+'"]').check();
 assert.equal(await page.locator('#db-feedback').count(),0);
 await page.getByRole('button',{name:'Volgende →'}).click();
 const expected=await page.evaluate(()=>quizCurrent().view.expected);
 await page.locator('#quiz-answer').fill(expected+' fout');
 await page.getByRole('button',{name:'Volgende →'}).click();
 const blank=await page.evaluate(()=>quizCurrent().view.expected[0]);
 await page.locator('[data-db-blank="0"]').fill(blank);
 await page.getByRole('button',{name:'Volgende →'}).click();
 await page.getByRole('button',{name:'Overslaan',exact:true}).click();
 await page.locator('#quiz-answer').fill('Mijn onderbouwing bij de onderzoeksbron.');
 assert.equal(await page.locator('.para-help').count(),0);
 await page.getByRole('button',{name:'Volgende →'}).click();
 await page.locator('#quiz-answer').fill('Dit is een kernconcept in een redenering.');
 await page.locator('#quiz-answer').evaluate(e=>e.setSelectionRange(13,24));
 await page.locator('#quiz-underline').click();
 assert.ok(await page.locator('#quiz-answer-preview u').count()>0);
 // Alle antwoorden en positie moeten na verversen beschikbaar zijn.
 await page.reload();await page.getByRole('button',{name:/Vragendatabase Stel/}).click();await page.getByRole('button',{name:'Verdergaan',exact:true}).click();
 assert.match(await page.locator('#quiz-answer').inputValue(),/\[\[/);
 await page.getByRole('button',{name:'Vraag 2: Beantwoord',exact:true}).click();
 assert.equal(await page.locator('#quiz-answer').inputValue(),expected+' fout');
 await page.getByRole('button',{name:'Vraag 1: Beantwoord',exact:true}).click();
 assert.equal(await page.locator('input[name="db-answer"]:checked').inputValue(),correct);
 assert.equal(await page.locator('#db-feedback').count(),0);
 await page.getByRole('button',{name:'Toets inleveren',exact:true}).click();
 assert.match(await page.locator('main').innerText(),/Voorlopig resultaat/);
 await page.getByRole('button',{name:'Beoordeel open vragen',exact:true}).click();
 assert.ok(await page.locator('#db-feedback').isVisible());
 await page.locator('[data-db-criterion="0"]').check();
 await page.getByRole('button',{name:'Sla mijn beoordeling op',exact:true}).click();
 await page.getByRole('button',{name:'Naar resultaten',exact:true}).click();
 assert.match(await page.locator('main').innerText(),/Voorlopig resultaat/);
 await page.getByRole('button',{name:'Beoordeel open vragen',exact:true}).click();
 for(const checkbox of await page.locator('[data-db-criterion]').all())await checkbox.check();
 await page.getByRole('button',{name:'Sla mijn beoordeling op',exact:true}).click();
 await page.getByRole('button',{name:'Naar resultaten',exact:true}).click();
 assert.match(await page.locator('main').innerText(),/Definitief resultaat/);
 const summary=await page.evaluate(()=>quizSession.summary);
 assert.equal(summary.total.total,6);assert.equal(summary.total.pending,0);assert.equal(summary.total.unanswered,1);assert.equal(summary.total.wrong,1);assert.equal(summary.total.partial,2);assert.equal(summary.total.good,2);
 assert.equal(summary.groups.reduce((n,g)=>n+g.total,0),6);assert.equal(summary.levels.reduce((n,g)=>n+g.total,0),6);
 assert.ok(await page.evaluate(()=>JSON.parse(localStorage.mawResearch2027)));
 assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('mawQuizV1.history')).length===1));
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('mawQuizV1.draft'))===null),true);
 await page.screenshot({path:'/tmp/mawlab-quiz-results.png',fullPage:true});
 await page.getByRole('button',{name:/Herhaal gedeeltelijk goede vragen/}).click();
 assert.equal(await page.locator('.db-number').count(),2);
 assert.match(await page.locator('main').innerText(),/Oefenmodus/);
 const type=await page.evaluate(()=>quizCurrent().view.type);
 if(type==='blanks'){await page.locator('[data-db-blank="0"]').fill('antwoord');await page.getByRole('button',{name:'Controleer antwoord',exact:true}).click()}
 else {await page.locator('#quiz-answer').fill('eigen antwoord');await page.getByRole('button',{name:'Vergelijk met het voorbeeldantwoord',exact:true}).click()}
 assert.ok(await page.locator('#db-feedback').isVisible());
 await page.getByRole('button',{name:'Vragendatabase',exact:true}).click();
 assert.ok(await page.getByRole('heading',{name:'Toetsgeschiedenis'}).isVisible());
 await page.getByRole('button',{name:'Bekijk',exact:true}).click();
 assert.match(await page.locator('main').innerText(),/Definitief resultaat/);
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('mawQuizV1.history')).length===1),true);
 assert.deepEqual(errors,[]);
 await page.close();
 console.log('PASS all question types, direct/delayed feedback, navigation, reload, partial and open scoring, underline, history, retry, legacy progress');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
