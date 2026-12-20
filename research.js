// A3.2 fase 1 – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const rqEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rqColors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const rqInk=['#6740d6','#128365','#aa640d','#c14177'];
let rqLevel=1,rqTopic=-1,rqRound=10,rqStats={},rqQueue=[],rqPos=0,rqCurrent=null,rqDone=false,rqRevealed=false,rqEarned=0,rqPossible=0,rqMiss=[];
try{rqStats=JSON.parse(localStorage.mawResearch2027||'{}')||{}}catch{}
function rqPool(){return rqBank.filter(q=>activeStudyQuestion(q)&&q.level===rqLevel&&(rqTopic<0||q.topic===rqTopic))}
function researchQuestionsHome(){header(5);renderResearchHome()}
function renderResearchHome(){
 if(!activeStudyLevel(rqLevel))rqLevel=1;
 const total=rqPool().length,count=rqRound?Math.min(rqRound,total):total;
 main.innerHTML=`${backLink('Onderzoeksvaardigheden','researchHome()')}<section class="hero"><div><span class="tag">${icon(5,21)} A3.2 · Fase 1</span><h1>Onderzoeksvragen en hypothesen</h1><p>Onderzoek maatschappelijke vraagstukken: beoordeel en formuleer onderzoeksvragen, variabelen en toetsbare hypothesen.</p></div></section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===rqLevel?'chosen':''}" aria-pressed="${i===rqLevel}" onclick="rqLevel=${i};renderResearchHome()"><span class="circle">${i===rqLevel?icon(8,16):''}</span><span class="tile" style="background:${rqColors[i]};color:${rqInk[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${rqLevels[i]}</strong><p>${rqDescriptions[i]}</p></button>`).join('')}</section>
 <h2>Kies je onderwerp</h2><div class="row wrap para-filters">${['Alle onderwerpen',...rqTopics].map((n,i)=>`<button class="pill ${rqTopic===i-1?'chosen':''}" aria-pressed="${rqTopic===i-1}" onclick="rqTopic=${i-1};renderResearchHome()">${i===0?icon(10,17):''}${n}</button>`).join('')}</div>
 <div class="para-setting"><label for="rq-round">Aantal vragen per ronde</label><select id="rq-round" onchange="rqRound=Number(this.value);renderResearchHome()"><option value="5" ${rqRound===5?'selected':''}>5 vragen</option><option value="10" ${rqRound===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${rqRound===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} vragen · Niveau ${rqLevel} · ${rqLevels[rqLevel]}</div><button class="start" onclick="startResearch()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 <details class="para-detail"><summary>Onderzoeksvragen</summary><p>Een goede onderzoeksvraag is open, duidelijk afgebakend en met gegevens te onderzoeken. Benoem de relevante variabelen en de onderzoekspopulatie. Formuleer neutraal, zonder het antwoord of de oorzaak al te veronderstellen.</p><div class="para-assumptions"><h3>Beschrijvende vraag</h3><p>Beschrijft kenmerken, verschillen of samenhang. Een vraag naar samenhang is dus beschrijvend: een verband is nog geen oorzaak.</p><p><strong>Voorbeeld:</strong> In hoeverre bestaat er een samenhang tussen het volgen van politiek nieuws en het politieke vertrouwen van jongeren van 16 tot en met 18 jaar?</p><h3>Verklarende vraag</h3><p>Zoekt naar een verklaring voor een verschijnsel. Een verklarende vraag onderzoekt een mogelijke oorzaak; een gevonden samenhang alleen bewijst geen causaliteit.</p><p><strong>Voorbeeld:</strong> In hoeverre kan het politieke vertrouwen van jongeren van 16 tot en met 18 jaar worden verklaard door de mate waarin zij politiek nieuws volgen?</p></div><div class="para-assumptions"><h3>Stappenplan</h3><ol><li>Bepaal wat je wilt weten: beschrijven of verklaren.</li><li>Selecteer de relevante variabelen en baken de onderzoekspopulatie af.</li><li>Formuleer een open, specifieke en neutrale vraag die met gegevens te beantwoorden is.</li><li>Controleer of je vraag aansluit bij het onderzoeksdoel: samenhang vaststellen of een mogelijke verklaring onderzoeken.</li><li>Moet je het type uitleggen? Begin met een korte uitleg van dat type en pas die toe op je eigen vraag.</li></ol></div></details>
 <details class="para-detail"><summary>Hypothesen</summary><p>Een hypothese is een voorlopige, toetsbare verwachting die aansluit bij de onderzoeksvraag. Bij een hypothese over een verband benoem je de variabelen en formuleer je het verwachte verband, bijvoorbeeld met hoe … des te … of als … dan … .</p><p><strong>Voorbeeld:</strong> Hoe vaker 16- tot 18-jarige jongeren politiek nieuws volgen, des te groter is naar verwachting hun politieke vertrouwen.</p><p>Deze hypothese voorspelt een positieve samenhang tussen nieuwsgebruik en politiek vertrouwen, geen bewezen oorzaak. Bij een verklarende vraag is de onafhankelijke variabele de veronderstelde verklarende factor en de afhankelijke variabele de uitkomst. Een causale hypothese moet nog empirisch worden getoetst.</p><div class="para-assumptions"><h3>Stappenplan</h3><ol><li>Lees de onderzoeksvraag en benoem de variabelen.</li><li>Bepaal de verwachte richting van het verband op basis van de theorie of een expliciet gegeven verwachting.</li><li>Formuleer een toetsbare verwachting met de relevante variabelen en populatie, geen vraag of normatief standpunt.</li><li>Controleer of je verwachting aansluit bij de vraag, of de variabelen meetbaar gemaakt kunnen worden en of je geen oorzaak veronderstelt bij een beschrijvende vraag.</li></ol></div></details>
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=13" target="_blank" rel="noopener">syllabus MAW vwo 2027, A3.2, fase 1</a>. De oefencasussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function startResearch(items=null){
 if(!activeStudyLevel(rqLevel)){researchQuestionsHome();return}
 rqQueue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===rqLevel):shuffle(rqPool()).slice(0,rqRound||rqPool().length);
 if(!rqQueue.length){researchQuestionsHome();return}
 rqPos=0;rqMiss=[];rqEarned=0;rqPossible=0;header(5);researchQuestion();
}
function researchQuestion(){
 window.scrollTo(0,0);
 if(rqPos>=rqQueue.length){researchResults();return}
 rqCurrent=rqQueue[rqPos];if(!activeStudyQuestion(rqCurrent)){researchQuestionsHome();return}rqDone=false;rqRevealed=false;
 const q=rqCurrent;
 const help=q.level===2?`<details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol>${q.steps.map(s=>`<li>${rqEscape(s)}</li>`).join('')}</ol></details>`:'';
 const body=q.options?`<div id="rq-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="researchChoose(this)">${rqEscape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();researchShowExample(false)"><label class="para-label" for="rq-answer">Jouw antwoord</label><textarea id="rq-answer" maxlength="3000" required placeholder="Schrijf hier je antwoord…"></textarea><button type="submit" id="rq-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${rqLevels[q.level]}</b><button class="plain" onclick="researchQuestionsHome()">Stoppen</button></div><progress value="${rqPos}" max="${rqQueue.length}"></progress><div class="row between muted"><span>Vraag ${rqPos+1} van ${rqQueue.length}</span><span id="rq-score">${rqScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${rqTopics[q.topic]}${q.theme?' · '+rqEscape(q.theme):''}${q.source?' · Fictieve casus':''}</span>${q.level===3?`<span class="muted">${q.criteria.length} punten</span>`:''}</div>${q.source?`<div class="para-source">${rqEscape(q.source)}</div>`:''}<h2>${rqEscape(q.prompt)}</h2>${body}<div id="rq-response" aria-live="polite"></div><button type="button" class="plain" id="rq-skip" onclick="researchSkip()">Ik weet het niet</button></section></div>`;
}
function rqScoreText(){return rqLevel===3?`${rqEarned}/${rqPossible} punten (zelf)`:`${rqPos+(rqDone?1:0)-rqMiss.length} ${rqLevel===2?'volledig (zelf)':'goed'}`}
function researchChoose(button){
 if(rqDone||rqRevealed)return;
 const ok=Number(button.dataset.key)===rqCurrent.correct;
 document.querySelectorAll('#rq-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===rqCurrent.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 researchClosedFeedback(ok);
}
function researchClosedFeedback(ok){
 const q=rqCurrent;
 $('#rq-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${rqEscape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${rqEscape(q.explanation)}</p></div>`;
 researchRecord(ok?1:0,1);
}
function researchSkip(){
 if(rqDone||rqRevealed)return;
 if(!rqCurrent.options){researchShowExample(true);return}
 document.querySelectorAll('#rq-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===rqCurrent.correct)b.classList.add('good')});
 researchClosedFeedback(false);
}
function researchShowExample(skipped){
 if(rqDone||rqRevealed)return;
 const answer=$('#rq-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=rqCurrent;rqRevealed=true;answer.disabled=true;$('#rq-compare').hidden=true;$('#rq-skip').hidden=true;
 $('#rq-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${rqEscape(q.model)}</p><h3>Korte uitleg</h3><p>${rqEscape(q.explanation)}</p></div>${skipped?'':`<div id="rq-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. ${q.level===3?'Elk aangevinkt criterium is 1 oefenpunt. ':''}Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="rq-criterion-${i}"> ${rqEscape(c)}</label>`).join('')}<button class="start" onclick="researchAssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)researchRecord(0,q.criteria.length);
 else $('#rq-selfcheck input').focus();
}
function researchAssessOpen(){
 if(rqDone||!rqRevealed)return;
 const checks=[...document.querySelectorAll('#rq-selfcheck input')],points=checks.filter(c=>c.checked).length,max=rqCurrent.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#rq-selfcheck button').hidden=true;
 $('#rq-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 researchRecord(points,max);
}
function researchRecord(points,max){
 if(rqDone)return;rqDone=true;rqEarned+=points;rqPossible+=max;if(points!==max)rqMiss.push(rqCurrent);
 rqStats[rqCurrent.id]={points,max};try{localStorage.mawResearch2027=JSON.stringify(rqStats)}catch{}
 $('#rq-skip').hidden=true;$('#rq-score').textContent=rqScoreText();$('.para-quiz progress').value=rqPos+1;
 $('#rq-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="rqPos++;researchQuestion()">${rqPos+1===rqQueue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function researchResults(){
 const missed=rqMiss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${rqLevel} · ${rqLevels[rqLevel]}</span><h1>Ronde afgerond!</h1><p>${rqQueue.length-missed} van de ${rqQueue.length} vragen ${rqLevel>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${rqLevel===3?`<p><strong>${rqEarned} / ${rqPossible} oefenpunten</strong> (zelfbeoordeling)</p>`:''}${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startResearch(rqMiss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="researchQuestionsHome()">Nieuwe ronde kiezen</button><button onclick="researchHome()">Onderzoeksvaardigheden</button></div></section>`;
}
function researchProgressMarkup(){
 return `<h2>Onderzoeksvragen en hypothesen</h2><p>A3.2 · Fase 1. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=rqLevels[i],bank=rqBank.filter(q=>q.level===i);const scored=bank.filter(q=>rqStats[q.id]);const good=scored.filter(q=>rqStats[q.id].points===rqStats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${rqTopics.map((t,j)=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>rqStats[q.id]&&rqStats[q.id].points===rqStats[q.id].max).length;return `<li>${t}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryResearch(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryResearch(i){if(!activeStudyLevel(i)){researchQuestionsHome();return}rqLevel=i;rqTopic=-1;startResearch(rqBank.filter(q=>q.level===i&&rqStats[q.id]&&rqStats[q.id].points!==rqStats[q.id].max))}
