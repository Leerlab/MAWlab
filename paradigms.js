// Paradigma-oefeningen. Voortgang staat los van kernconcepten; open antwoorden
// worden niet automatisch goedgekeurd maar door de leerling zelf beoordeeld.
const parLevels=['Onderscheiden','Herkennen','Onderbouwen','Toepassen'];
const parDesc=['Oefen de aannames uit de syllabus.','Kies het paradigma dat bij een bron of visie hoort.','Leg uit waarom een visie bij een paradigma past.','Redeneer vanuit verschillende paradigma’s over dezelfde casus.'];
const parColors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const parInk=['#6740d6','#128365','#aa640d','#c14177'];
const parEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const parCaseBank=paradigmCases.flatMap((c,index)=>paradigms.map((p,paradigm)=>({id:`c${index}-${paradigm}`,index,paradigm,...c})));
const parBanks=[paradigmAssumptionBank,paradigmRecognitionBank,paradigmArgumentBank,parCaseBank];
// Niveau 4: dezelfde specifieke opdracht, instructie en criteria in beide oefenroutes.
const parCaseInstruction='Begin met een korte uitleg van een relevante aanname. Gebruik concrete gegevens uit de bron en leg het verband met de vraag uit.';
const parCaseSteps=['Begin met een korte uitleg van een relevante aanname van het gevraagde paradigma.','Selecteer concrete gegevens uit de bron die passen bij het verschijnsel in de vraag.','Leg uit hoe de aanname en de brongegevens samen het gevraagde verschijnsel helpen verklaren.'];
const parCaseQuestion=q=>q.questions[q.paradigm].prompt;
const parCasePrompt=q=>parCaseQuestion(q)+' '+parCaseInstruction;
const parCaseCriteria=q=>['Ik heb eerst een relevante aanname van het gevraagde paradigma kort en correct uitgelegd.','Ik heb concrete brongegevens geselecteerd die passen bij de vraag.',q.questions[q.paradigm].criterion];

let parLevel=0,parFilter=-1,parRound=10,parCase=0,parStats={},parQueue=[],parMiss=[],parPos=0,parCurrent=null,parDone=false,parReveal=false;
try{parStats=JSON.parse(localStorage.mawParadigms2027||'{}')||{}}catch{}

function paradigmOverview(){return `<div class="para-overview">${paradigms.map((p,i)=>`<details class="para-detail"><summary>${parEscape(p.name)}</summary><p class="para-focus" style="color:${parInk[i]}">${parEscape(p.focus)}</p><p>${parEscape(p.summary)}</p><div class="para-assumptions"><h3>Letterlijke aannames uit de syllabus</h3><ul>${p.assumptions.map(a=>`<li>${parEscape(a[0])}</li>`).join('')}</ul><p><strong>Denkvraag:</strong> ${parEscape(p.question)}</p></div></details>`).join('')}</div>`}
// Voeg hier bij nieuwe examendomeinen met paradigma-oefeningen een context toe.
const paradigmContextLinks=[
 {id:'b3',subdomain:'B3',title:'(Politieke) socialisatie',code:'B3',description:'Verklaringen vanuit drie paradigma’s',open:()=>{b3Topic=-1;b3Home()}},
 {id:'c2',subdomain:'C2',topics:[4],title:'Macht en gezag',code:'C2 · 10.2',description:'Vier paradigma’s en toetsbare hypothesen',open:()=>{c2Topic=4;c2Home()}},
 {id:'c3',subdomain:'C3',topics:[1],title:'Conflicten en samenwerking',code:'C3 · 11.1',description:'Verklaringen vanuit de vier paradigma’s',open:()=>{c3Topic=1;c3Home()}},
 {id:'c4-fragiel',subdomain:'C4',topics:[3],title:'Fragiele staten en interventie',code:'C4 · 12.2.2',description:'Sociaalconstructivisme en beeldvorming',open:()=>{c4Topic=3;c4Home()}},
 {id:'c4-ontwikkeling',subdomain:'C4',topics:[9],title:'Economische ontwikkeling en afhankelijkheid',code:'C4 · 12.6',description:'Evolutionistische en afhankelijkheidstheorieën',open:()=>{c4Topic=9;c4Home()}}
];
function openParadigmContext(id){
 const target=paradigmContextLinks.find(item=>item.id===id);
 if(target)target.open();
}
function paradigmContextMarkup(){
 return `<h2>Paradigma’s per context</h2><section class="curriculum-list" aria-label="Contextgebonden paradigma-oefeningen">${paradigmContextLinks.map(item=>`<button class="curriculum-row research-link" onclick="openParadigmContext('${item.id}')"><span><strong>${parEscape(item.title)}</strong><small>${parEscape(item.code)} · ${parEscape(item.description)}</small></span><span aria-hidden="true">→</span></button>`).join('')}</section>`;
}
function paradigmHome(){header(3);renderParadigmHome()}
function renderParadigmHome(){
  const bank=parBanks[parLevel];
  const total=parFilter<0?bank.length:bank.filter(x=>x.paradigm===parFilter).length;
  const count=parLevel===3?(parFilter<0?4:1):parLevel===1?(parRound===0?(parFilter<0?40:15):Math.min(parRound,parFilter<0?40:15)):parLevel===2?(parRound===0?total:Math.min(parRound,total)):total;
  main.innerHTML=`<section class="hero"><div><span class="tag">${icon(3,21)} Maatschappijwetenschappen</span><h1>Paradigma’s oefenen</h1><p>Bekijk maatschappelijke verschijnselen vanuit vier perspectieven.</p></div></section>
  <h2>Algemene oefeningen: kies je niveau</h2><section class="grid para-grid">${parLevels.map((n,i)=>`<button class="level ${i===parLevel?'chosen':''}" aria-pressed="${i===parLevel}" onclick="parLevel=${i};renderParadigmHome()"><span class="circle">${i===parLevel?icon(8,16):''}</span><span class="tile" style="background:${parColors[i]};color:${parInk[i]}">${icon(4+i,27)}</span><small>Niveau ${i+1}</small><strong>${n}</strong><p>${parDesc[i]}</p></button>`).join('')}</section>
  <h2>Kies je onderwerp</h2><div class="row wrap para-filters"><button class="pill ${parFilter<0?'chosen':''}" aria-pressed="${parFilter<0}" onclick="parFilter=-1;renderParadigmHome()">${icon(10,17)} Alle paradigma’s</button>${paradigms.map((p,i)=>`<button class="pill ${i===parFilter?'chosen':''}" aria-pressed="${i===parFilter}" onclick="parFilter=${i};renderParadigmHome()">${parEscape(p.short)}</button>`).join('')}</div>
  ${parLevel===3?`<div class="para-setting"><label for="par-case">Kies een maatschappelijke casus</label><select id="par-case" onchange="parCase=Number(this.value)">${paradigmCases.map((c,i)=>`<option value="${i}" ${i===parCase?'selected':''}>${parEscape(c.title)}</option>`).join('')}</select><p class="muted">${parFilter<0?'Je bekijkt dezelfde casus achtereenvolgens vanuit alle vier de paradigma’s.':'Je redeneert vanuit het gekozen paradigma.'}</p></div>`:parLevel===1||parLevel===2?`<div class="para-setting"><label for="par-round">Aantal vragen per ronde</label><select id="par-round" onchange="parRound=Number(this.value);renderParadigmHome()"><option value="5" ${parRound===5?'selected':''}>5 vragen</option><option value="10" ${parRound===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${parRound===0?'selected':''}>Alle beschikbare vragen</option></select>${parLevel===1&&parFilter>=0?'<p class="muted">Je oefent extra met dit paradigma, afgewisseld met de andere paradigma’s.</p>':''}</div>`:''}
  <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${parLevel+1} · ${parLevels[parLevel]}</div><button class="start" onclick="startParadigms()">${icon(9,17)} Start met oefenen</button></div>
  ${paradigmContextMarkup()}
  <h2>De vier paradigma’s</h2>${paradigmOverview()}<p class="para-note">Aannames uit de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=8" target="_blank" rel="noopener">syllabus MAW vwo 2027, subdomein A2, 2.5</a>. Alle oefenbronnen en casussen zijn fictief.</p>`;
}
function startParadigms(items=null){
  let selected;
  if(items){selected=[...items]}
  else if(parLevel===0){selected=shuffle(paradigmAssumptionBank.filter(x=>parFilter<0||x.paradigm===parFilter)).map((x,i)=>({...x,mode:parFilter<0?i%3:1+i%2}));}
  else if(parLevel===1){
    if(parFilter<0)selected=shuffle(paradigmRecognitionBank).slice(0,parRound||40);
    else {const wanted=shuffle(paradigmRecognitionBank.filter(x=>x.paradigm===parFilter));const other=shuffle(paradigmRecognitionBank.filter(x=>x.paradigm!==parFilter));const n=parRound||15;const target=Math.min(wanted.length,Math.ceil(n*2/3));selected=shuffle([...wanted.slice(0,target),...other.slice(0,n-target)]);}
  }else if(parLevel===2){selected=shuffle(paradigmArgumentBank.filter(x=>parFilter<0||x.paradigm===parFilter));if(parRound)selected=selected.slice(0,parRound)}
  else selected=parCaseBank.filter(x=>x.index===parCase&&(parFilter<0||x.paradigm===parFilter));
  if(!selected.length){paradigmHome();return}
  parQueue=selected.map((x,i)=>parLevel===0&&x.mode===undefined?({...x,mode:i%3}):x);parPos=0;parMiss=[];header(3);parQuestion();
}
function parQuestion(){
  window.scrollTo(0,0);
  if(parPos>=parQueue.length){parResults();return}
  parCurrent=parQueue[parPos];parDone=false;parReveal=false;
  const d=parCurrent,p=paradigms[d.paradigm];let title='',body='';
  if(parLevel===0){
    if(d.mode===0){title='Bij welk paradigma hoort deze aanname?';body=`<div class="para-source">${parEscape(d.text)}</div>${parOptions(shuffle(paradigms.map((x,i)=>({name:x.name,key:i}))))}`;d.correct=d.paradigm;}
    else if(d.mode===1){title=`Welke aanname hoort bij het ${p.name}?`;const distractors=paradigms.flatMap((x,i)=>i===d.paradigm?[]:[shuffle(paradigmAssumptionBank.filter(a=>a.paradigm===i))[0]]);body=parOptions(shuffle([d,...distractors]).map(a=>({name:a.text,key:a.id})));d.correct=d.id;}
    else {title='Vul de ontbrekende woorden in de aanname aan.';const at=d.text.toLowerCase().indexOf(d.blank.toLowerCase());const displayed=parEscape(d.text.slice(0,at))+'<span class="para-blank">_____</span>'+parEscape(d.text.slice(at+d.blank.length));body=`<p class="para-focus">${parEscape(p.name)}</p><div class="para-source">${displayed}</div><form onsubmit="event.preventDefault();parCheckBlank()"><label class="para-label" for="par-blank">Ontbrekend woord of woordgroep</label><input id="par-blank" autocomplete="off" required placeholder="Typ je antwoord…"><button type="submit" class="start">Controleer je antwoord</button></form>`;}
  }else if(parLevel===1){title='Welk paradigma herken je in deze bron?';body=`<p class="para-focus">${parEscape(d.title)} · Fictieve bron</p><div class="para-source">${parEscape(d.source)}</div>${parOptions(shuffle(paradigms.map((x,i)=>({name:x.name,key:i}))))}`;d.correct=d.paradigm;}
  else if(parLevel===2){title='Vanuit welk paradigma wordt hier geredeneerd?';body=`<p class="para-focus">${parEscape(d.title)} · Fictieve bron</p><div class="para-source">${parEscape(d.source)}</div><p>Leg uit vanuit welk paradigma in deze bron wordt geredeneerd. Gebruik een relevante aanname en een concreet gegeven uit de bron.</p><details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol><li>Benoem het paradigma en leg kort het relevante uitgangspunt of de aanname uit.</li><li>Haal een concreet gegeven uit de bron aan.</li><li>Leg het verband tussen de aanname en de bron uit.</li></ol></details>${parOpenForm('Schrijf hier je redenering…')}`;}
  else {title=d.title;body=`<p class="para-focus">Fictieve casus · ${parEscape(p.name)}</p><div class="para-source">${parEscape(d.source)}</div><h2>${parEscape(parCaseQuestion(d))}</h2><p>${parEscape(parCaseInstruction)}</p><details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol>${parCaseSteps.map(step=>`<li>${parEscape(step)}</li>`).join('')}</ol></details>${parOpenForm('Formuleer je eigen verklaring…')}`;}
  main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${parLevel+1} · ${parLevels[parLevel]}</b><button class="plain" onclick="paradigmHome()">Stoppen</button></div><progress value="${parPos}" max="${parQueue.length}"></progress><div class="row between muted"><span>${parLevel===3?'Perspectief':'Vraag'} ${parPos+1} van ${parQueue.length}</span><span id="par-score">${parPos-parMiss.length} ${parLevel>=2?'voldoende (zelf)':'goed'}</span></div><section class="panel"><h2>${parEscape(title)}</h2>${body}<div id="par-response" aria-live="polite"></div><button class="plain" id="par-skip" onclick="parSkip()">Ik weet het niet</button></section></div>`;
}
function parOptions(options){return `<div id="par-options">${options.map(o=>`<button type="button" class="option" data-key="${parEscape(o.key)}" onclick="parChoose(this)">${parEscape(o.name)}</button>`).join('')}</div>`}
function parOpenForm(placeholder){return `<form onsubmit="event.preventDefault();parShowExample(false)"><label class="para-label" for="par-answer">Jouw antwoord</label><textarea id="par-answer" maxlength="2500" required placeholder="${parEscape(placeholder)}"></textarea><button type="submit" id="par-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`}
function parChoose(button){if(parDone)return;const ok=String(parCurrent.correct)===button.dataset.key;document.querySelectorAll('#par-options button').forEach(b=>{b.disabled=true;if(b.dataset.key===String(parCurrent.correct))b.classList.add('good')});if(!ok)button.classList.add('bad');parClosedFeedback(ok)}
function parCheckBlank(){if(parDone)return;const field=$('#par-blank');if(!field.value.trim()){field.focus();return}const ok=norm(field.value)===norm(parCurrent.blank);field.disabled=true;field.classList.add(ok?'good':'bad');const submit=$('.para-quiz form button');if(submit)submit.hidden=true;parClosedFeedback(ok)}
function parClosedFeedback(ok){
  const d=parCurrent,p=paradigms[d.paradigm];
  const reason=parLevel===0?`<p>${parEscape(d.text)}</p><p>${parEscape(p.focus)}: ${parEscape(p.summary)}</p>`:`<p>${parEscape(d.why)}</p>`;
  $('#par-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'} · ${parEscape(p.name)}</b>${parLevel===0&&d.mode===2?`<p>Ontbrekende woorden: <strong>${parEscape(d.blank)}</strong></p>`:''}${reason}</div>`;
  parRecord(ok);
}
function parSkip(){if(parDone)return;if(parLevel>=2){parShowExample(true);return}document.querySelectorAll('#par-options button').forEach(b=>{b.disabled=true;if(b.dataset.key===String(parCurrent.correct))b.classList.add('good')});const blank=$('#par-blank');if(blank)blank.disabled=true;const submit=$('.para-quiz form button');if(submit)submit.hidden=true;parClosedFeedback(false)}
function parShowExample(skipped){
  if(parDone||parReveal)return;const answer=$('#par-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}parReveal=true;answer.disabled=true;$('#par-compare').hidden=true;$('#par-skip').hidden=true;
  const d=parCurrent,p=paradigms[d.paradigm];
  const model=parLevel===2?`<p><b>${parEscape(p.name)}</b> — ${parEscape(p.summary)}</p><p><mark>De aanname: ${parEscape(p.assumptions[d.assumption][0])}</mark></p><p class="para-evidence"><b>Gegeven uit de bron:</b> ${parEscape(d.evidence)}</p><p><b>Verband:</b> ${parEscape(d.reason)}</p>`:`<p><b>${parEscape(p.name)}</b> — ${parEscape(p.summary)}</p><p>${parEscape(d.models[d.paradigm])}</p>`;
  const checks=parLevel===2?['Ik heb het juiste paradigma genoemd.','Ik heb eerst een relevante aanname of het uitgangspunt kort en correct uitgelegd.','Ik heb een concreet gegeven uit de bron gebruikt.','Ik heb uitgelegd hoe de aanname bij dit gegeven past.']:parCaseCriteria(d);
  $('#par-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3>${model}</div>${skipped?'':`<div id="par-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. Je beoordeling wordt lokaal opgeslagen; er is geen automatische beoordeling van open antwoorden.</p>${checks.map((c,i)=>`<label class="para-check"><input type="checkbox" id="par-criterion-${i}"> ${parEscape(c)}</label>`).join('')}<button class="start" onclick="parAssessOpen()">Sla mijn beoordeling op</button></div>`}`;
  if(skipped)parRecord(false);else $('#par-selfcheck input').focus();
}
function parAssessOpen(){if(parDone||!parReveal)return;const list=[...document.querySelectorAll('#par-selfcheck input')];const ok=list.length>0&&list.every(x=>x.checked);list.forEach(x=>x.disabled=true);$('#par-selfcheck button').hidden=true;$('#par-response').insertAdjacentHTML('beforeend',`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Volgens je zelfbeoordeling voldoende.':'Herhaal deze vraag om je redenering te verbeteren.'}</b></div>`);parRecord(ok)}
function parRecord(ok){if(parDone)return;parDone=true;if(!ok)parMiss.push(parCurrent);parStats[`${parLevel}-${parCurrent.id}`]=ok;try{localStorage.mawParadigms2027=JSON.stringify(parStats)}catch{};$('#par-skip').hidden=true;$('#par-score').textContent=`${parPos+1-parMiss.length} ${parLevel>=2?'voldoende (zelf)':'goed'}`;$('.para-quiz progress').value=parPos+1;$('#par-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="parPos++;parQuestion()">${parPos+1===parQueue.length?'Bekijk resultaat':'Volgende '+(parLevel===3?'perspectief':'vraag')}</button>`);$('.para-next').focus()}
function parResults(){
  const misses=parMiss.length;
  main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${parLevel+1} · ${parLevels[parLevel]}</span><h1>Ronde afgerond!</h1><p>${parQueue.length-misses} van de ${parQueue.length} ${parLevel>=2?'volgens je eigen beoordeling voldoende':'goed'}.</p>${misses?`<p>${misses} ${misses===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startParadigms(parMiss)">Herhaal deze vragen</button>`:''}<br><button onclick="paradigmHome()">Nieuwe ronde kiezen</button></section>`;
}
function paradigmProgressMarkup(){return `<h2>Paradigma’s</h2><p>Per vraag, paradigma en niveau. Open antwoorden zijn door jezelf beoordeeld.</p>${parBanks.map((bank,i)=>{const good=bank.filter(x=>parStats[`${i}-${x.id}`]===true).length;const bad=bank.filter(x=>parStats[`${i}-${x.id}`]===false).length;return `<section class="panel"><h3>${i+1}. ${parLevels[i]}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'voldoende (zelf)':'goed'} · ${bad} herhalen · ${bank.length-good-bad} nog te oefenen</p><details class="para-progress-detail"><summary>Per paradigma</summary><ul>${paradigms.map((p,j)=>{const sub=bank.filter(x=>x.paradigm===j),ok=sub.filter(x=>parStats[`${i}-${x.id}`]===true).length;return `<li>${parEscape(p.short)}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryParadigms(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}`}
function retryParadigms(i){parLevel=i;const bad=parBanks[i].filter(x=>parStats[`${i}-${x.id}`]===false);startParadigms(bad)}
