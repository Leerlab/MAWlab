// B2 – Politieke socialisatie – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const b2Escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const b2Colors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const b2Ink=['#6740d6','#128365','#aa640d','#c14177'];
let b2Level=1,b2Topic=-1,b2Round=10,b2Stats={},b2Queue=[],b2Pos=0,b2Current=null,b2Done=false,b2Revealed=false,b2Earned=0,b2Possible=0,b2Miss=[];
try{b2Stats=JSON.parse(localStorage.mawB2_2027||'{}')||{}}catch{}
function b2Pool(){return b2Bank.filter(q=>activeStudyQuestion(q)&&q.level===b2Level&&(b2Topic<0||q.topic===b2Topic))}
function b2Home(){header(6);renderB2Home()}
function renderB2Home(){
 if(!activeStudyLevel(b2Level))b2Level=1;
 const total=b2Pool().length,count=b2Round?Math.min(b2Round,total):total;
 main.innerHTML=`${backLink('Domein B – Vorming',"domainHome('B')")}<section class="hero"><div><span class="tag">${icon(3,21)} Examendomeinen · B – Vorming</span><h1>B2 – Politieke socialisatie</h1><p>Oefen met de begrippen, theorieën en denkvaardigheden uit de VWO-syllabus 2027.</p></div></section>
 <h2>Kies je onderwerp</h2><button class="pill ${b2Topic<0?'chosen':''}" aria-pressed="${b2Topic<0}" onclick="b2Topic=-1;renderB2Home()">${icon(10,17)} Alle onderwerpen</button>
 <section class="b1-topics" aria-label="Oefenonderwerpen uit de syllabus">${b2Topics.map((n,i)=>`<button class="b1-topic ${i===b2Topic?'chosen':''}" aria-pressed="${i===b2Topic}" onclick="b2Topic=${i};renderB2Home()"><span class="b1-code">${b2Codes[i]}</span><span class="b1-topic-copy"><strong>${n}</strong><small>${b2TopicDescriptions[i]}</small></span><span class="circle">${i===b2Topic?icon(8,16):''}</span></button>`).join('')}</section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===b2Level?'chosen':''}" aria-pressed="${i===b2Level}" onclick="b2Level=${i};renderB2Home()"><span class="circle">${i===b2Level?icon(8,16):''}</span><span class="tile" style="background:${b2Colors[i]};color:${b2Ink[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${b2Levels[i]}</strong><p>${b2Descriptions[i]}</p></button>`).join('')}</section>
 <div class="para-setting"><label for="b2-round">Aantal vragen per ronde</label><select id="b2-round" onchange="b2Round=Number(this.value);renderB2Home()"><option value="5" ${b2Round===5?'selected':''}>5 vragen</option><option value="10" ${b2Round===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${b2Round===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${b2Level} · ${b2Levels[b2Level]}</div><button class="start" onclick="startB2()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 ${b2Theory()}
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=21" target="_blank" rel="noopener">syllabus MAW vwo 2027, B2 (5.1–5.2, p. 21–22)</a>. Onderdeel 5.2 is voor het oefenen in drie thema’s verdeeld. De casussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function b2Theory(){
 const official=(name)=>b2Escape(data.find(d=>d.name===name).def);
 return `<div class="b1-theory">
 <details class="para-detail"><summary>5.1 · Het proces van politieke socialisatie</summary>
 <p><strong>Politieke socialisatie (syllabusdefinitie):</strong> ${official('Politieke socialisatie')}</p>
 <p><strong>Politieke cultuur:</strong> politiek relevante tradities, kennis, opvattingen en oordelen die kenmerkend zijn voor een land of voor groepen. Ook grensoverschrijdende groepen kunnen een politieke cultuur hebben.</p>
 <p><strong>Factoren:</strong> sociale omgeving (zoals gezin en vrienden), onderwijs, media, sociaaleconomische klasse en het politieke systeem zelf. Via deze invloeden kunnen mensen politieke waarden, kennis en gedragspatronen verwerven en internaliseren.</p>
 <p><strong>Functies en gevolgen:</strong> politieke voorkeuren vormen, participatiebereidheid ontwikkelen, politieke gedragspatronen aanleren en bijdragen aan het voortbestaan van het politieke systeem. Verschillende verworven opvattingen kunnen ook botsen en tot maatschappelijke conflicten leiden.</p>
 <p><strong>Voorbeeld:</strong> bij een schooldebat dragen docenten democratische kennis, belangenafweging en compromisbereidheid over. Wanneer leerlingen later uit zichzelf overleggen en alternatieven afwegen, kan dit wijzen op internalisering.</p></details>
 <details class="para-detail"><summary>5.2 · Ideologieën en politieke stromingen</summary>
 <p><strong>Ideologie (syllabusdefinitie):</strong> ${official('Ideologie')}</p>
 <p>Ideologieën bevatten samenhangende beginselen en visies over politieke (machtsverdeling), economische (productie en verdeling) en sociaal-culturele vraagstukken (individuele vrijheid en maatschappelijke verhoudingen). Een beginselprogramma beschrijft de onderliggende visie van een partij en geeft richting aan concrete standpunten.</p>
 <h3>De drie traditionele hoofdstromingen</h3>
 <dl class="b1-dimensions"><dt>Confessionalisme</dt><dd>Van oorsprong christelijk geïnspireerde waarden en samenwerking in maatschappelijke verbanden, zoals scholen, verenigingen en kerken.</dd><dt>Liberalisme</dt><dd>Individuele rechten en individuele vrijheden.</dd><dt>Socialisme / sociaaldemocratie</dt><dd>Gelijkwaardigheid en een sturende rol van de overheid om die te bereiken.</dd></dl>
 <p>Let bij het classificeren vooral op de achterliggende motivatie. Dezelfde maatregel kan vanuit verschillende beginselen worden verdedigd.</p></details>
 <details class="para-detail"><summary>5.2 · Politieke dimensies</summary>
 <p>Een politieke dimensie is een ordeningsas waarop je een standpunt kunt plaatsen. De dimensies beschrijven verschillende soorten opvattingen en hoeven niet samen te vallen.</p>
 <dl class="b1-dimensions"><dt>Links / midden / rechts (sociaaleconomisch)</dt><dd>Links: relatief meer nadruk op het verminderen van economische ongelijkheid, herverdeling en collectieve voorzieningen. Rechts: relatief meer nadruk op marktwerking en individuele economische verantwoordelijkheid. Midden: een positie tussen de twee, bijvoorbeeld marktwerking gecombineerd met regulering en sociale bescherming.</dd><dt>Progressief / conservatief (sociaal-cultureel)</dt><dd>Progressief: verandering en aanpassing van bestaande maatschappelijke normen. Conservatief: behoud van bestaande waarden, normen en tradities.</dd><dt>Materialisme / postmaterialisme (prioritaire waarden)</dt><dd>Materialisme: voorrang voor materiële bestaanszekerheid, economische veiligheid en orde. Postmaterialisme: voorrang voor kwaliteit van leven, milieu, inspraak en zelfontplooiing.</dd></dl>
 <p><strong>Let op:</strong> links is niet automatisch progressief; rechts is niet automatisch conservatief. Ook materialisme en postmaterialisme zijn afzonderlijke prioriteiten. Classificeer alleen op een dimensie wanneer de bron daarvoor voldoende informatie geeft.</p></details>
 <details class="para-detail"><summary>5.2 · Internationalisme en nationalisme</summary>
 <p>Onder invloed van globalisering is een tegenstelling ontstaan die traditionele stromingen doorkruist.</p>
 <dl class="b1-dimensions"><dt>Internationalisme / kosmopolitisme</dt><dd>Open grenzen en verregaande samenwerking met andere landen.</dd><dt>Nationalisme</dt><dd>Bescherming van de natiestaat als basis van de samenleving.</dd></dl>
 <p>Door meer grensoverschrijdende contacten en afhankelijkheden ontstaat discussie over internationale samenwerking en de bescherming van nationale beslissingsruimte. Iemand kan bijvoorbeeld vanuit gelijkwaardigheid redeneren en internationale afspraken steunen, terwijl iemand met hetzelfde uitgangspunt nationale bevoegdheden wil beschermen. Een traditionele ideologie of links-rechtspositie voorspelt dus niet automatisch de positie op deze tegenstelling.</p></details>
 </div>`;
}
function startB2(items=null){
 if(!activeStudyLevel(b2Level)){b2Home();return}
 b2Queue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===b2Level):shuffle(b2Pool()).slice(0,b2Round||b2Pool().length);
 if(!b2Queue.length){b2Home();return}
 b2Pos=0;b2Miss=[];b2Earned=0;b2Possible=0;header(6);b2Question();
}
function b2Question(){
 window.scrollTo(0,0);
 if(b2Pos>=b2Queue.length){b2Results();return}
 b2Current=b2Queue[b2Pos];if(!activeStudyQuestion(b2Current)){b2Home();return}b2Done=false;b2Revealed=false;
 const q=b2Current;
 const help=q.level===2?`<details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol><li>Benoem het gevraagde begrip en de relevante kenmerken.</li><li>Haal een concreet gegeven uit de bron.</li><li>Leg uit hoe dat gegeven bij het begrip past. Benoem bij een vergelijking beide begrippen.</li></ol></details>`:'';
 const body=q.options?`<div id="b2-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="b2Choose(this)">${b2Escape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();b2ShowExample(false)"><label class="para-label" for="b2-answer">Jouw antwoord</label><textarea id="b2-answer" maxlength="3000" required placeholder="Schrijf hier je antwoord…"></textarea><button type="submit" id="b2-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${b2Levels[q.level]}</b><button class="plain" onclick="b2Home()">Stoppen</button></div><progress value="${b2Pos}" max="${b2Queue.length}"></progress><div class="row between muted"><span>Vraag ${b2Pos+1} van ${b2Queue.length}</span><span id="b2-score">${b2ScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${b2Codes[q.topic]} · ${b2Topics[q.topic]}${q.source?' · Fictieve casus':''}</span>${q.level===3?`<span class="muted">${q.criteria.length} punten</span>`:''}</div>${q.source?`<div class="para-source">${b2Escape(q.source)}</div>`:''}<h2>${b2Escape(q.prompt)}</h2>${body}<div id="b2-response" aria-live="polite"></div><button type="button" class="plain" id="b2-skip" onclick="b2Skip()">Ik weet het niet</button></section></div>`;
}
function b2ScoreText(){return b2Level===3?`${b2Earned}/${b2Possible} punten (zelf)`:`${b2Pos+(b2Done?1:0)-b2Miss.length} ${b2Level===2?'volledig (zelf)':'goed'}`}
function b2Choose(button){
 if(b2Done||b2Revealed)return;
 const ok=Number(button.dataset.key)===b2Current.correct;
 document.querySelectorAll('#b2-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===b2Current.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 b2ClosedFeedback(ok);
}
function b2ClosedFeedback(ok){
 const q=b2Current;
 $('#b2-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${b2Escape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${b2Escape(q.explanation)}</p></div>`;
 b2Record(ok?1:0,1);
}
function b2Skip(){
 if(b2Done||b2Revealed)return;
 if(!b2Current.options){b2ShowExample(true);return}
 document.querySelectorAll('#b2-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===b2Current.correct)b.classList.add('good')});
 b2ClosedFeedback(false);
}
function b2ShowExample(skipped){
 if(b2Done||b2Revealed)return;
 const answer=$('#b2-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=b2Current;b2Revealed=true;answer.disabled=true;$('#b2-compare').hidden=true;$('#b2-skip').hidden=true;
 $('#b2-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${b2Escape(q.model)}</p><h3>Korte uitleg</h3><p>${b2Escape(q.explanation)}</p></div>${skipped?'':`<div id="b2-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. ${q.level===3?'Elk aangevinkt criterium is 1 oefenpunt. ':''}Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="b2-criterion-${i}"> ${b2Escape(c)}</label>`).join('')}<button class="start" onclick="b2AssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)b2Record(0,q.criteria.length);
 else $('#b2-selfcheck input').focus();
}
function b2AssessOpen(){
 if(b2Done||!b2Revealed)return;
 const checks=[...document.querySelectorAll('#b2-selfcheck input')],points=checks.filter(c=>c.checked).length,max=b2Current.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#b2-selfcheck button').hidden=true;
 $('#b2-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 b2Record(points,max);
}
function b2Record(points,max){
 if(b2Done)return;b2Done=true;b2Earned+=points;b2Possible+=max;if(points!==max)b2Miss.push(b2Current);
 b2Stats[b2Current.id]={points,max};try{localStorage.mawB2_2027=JSON.stringify(b2Stats)}catch{}
 $('#b2-skip').hidden=true;$('#b2-score').textContent=b2ScoreText();$('.para-quiz progress').value=b2Pos+1;
 $('#b2-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="b2Pos++;b2Question()">${b2Pos+1===b2Queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function b2Results(){
 const missed=b2Miss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${b2Level} · ${b2Levels[b2Level]}</span><h1>Ronde afgerond!</h1><p>${b2Queue.length-missed} van de ${b2Queue.length} vragen ${b2Level>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${b2Level===3?`<p><strong>${b2Earned} / ${b2Possible} oefenpunten</strong> (zelfbeoordeling)</p>`:''}${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startB2(b2Miss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="b2Home()">Nieuwe ronde kiezen</button><button onclick="domainHome('B')">Domein B – Vorming</button></div></section>`;
}
function b2ProgressMarkup(){
 return `<h2>B2 – Politieke socialisatie</h2><p>Domein B. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=b2Levels[i],bank=b2Bank.filter(q=>q.level===i);const scored=bank.filter(q=>b2Stats[q.id]);const good=scored.filter(q=>b2Stats[q.id].points===b2Stats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${b2Topics.map((t,j)=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>b2Stats[q.id]&&b2Stats[q.id].points===b2Stats[q.id].max).length;return `<li>${t}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryB2(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryB2(i){if(!activeStudyLevel(i)){b2Home();return}b2Level=i;b2Topic=-1;startB2(b2Bank.filter(q=>q.level===i&&b2Stats[q.id]&&b2Stats[q.id].points!==b2Stats[q.id].max))}
