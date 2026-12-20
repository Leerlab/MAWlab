// B3 – Visies vanuit paradigma’s op (politieke) socialisatie – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const b3Escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const b3Colors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const b3Ink=['#6740d6','#128365','#aa640d','#c14177'];
let b3Level=1,b3Topic=-1,b3Round=10,b3Stats={},b3Queue=[],b3Pos=0,b3Current=null,b3Done=false,b3Revealed=false,b3Earned=0,b3Possible=0,b3Miss=[];
try{b3Stats=JSON.parse(localStorage.mawB3_2027||'{}')||{}}catch{}
function b3Pool(){return b3Bank.filter(q=>activeStudyQuestion(q)&&q.level===b3Level&&(b3Topic<0||q.topic===b3Topic))}
function b3Home(){header(6);renderB3Home()}
function renderB3Home(){
 if(!activeStudyLevel(b3Level))b3Level=1;
 const total=b3Pool().length,count=b3Round?Math.min(b3Round,total):total;
 main.innerHTML=`${backLink('Domein B – Vorming',"domainHome('B')")}<section class="hero"><div><span class="tag">${icon(3,21)} Examendomeinen · B – Vorming</span><h1>B3 – Visies vanuit paradigma’s op (politieke) socialisatie</h1><p>Oefen met drie verschillende verklaringen van socialisatie en politieke socialisatie.</p></div></section>
 <h2>Kies je onderwerp</h2><button class="pill ${b3Topic<0?'chosen':''}" aria-pressed="${b3Topic<0}" onclick="b3Topic=-1;renderB3Home()">${icon(10,17)} Alle onderwerpen</button>
 <section class="b1-topics" aria-label="Oefenonderwerpen uit de syllabus">${b3Topics.map((n,i)=>`<button class="b1-topic ${i===b3Topic?'chosen':''}" aria-pressed="${i===b3Topic}" onclick="b3Topic=${i};renderB3Home()"><span class="b1-code">${b3Codes[i]}</span><span class="b1-topic-copy"><strong>${n}</strong><small>${b3TopicDescriptions[i]}</small></span><span class="circle">${i===b3Topic?icon(8,16):''}</span></button>`).join('')}</section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===b3Level?'chosen':''}" aria-pressed="${i===b3Level}" onclick="b3Level=${i};renderB3Home()"><span class="circle">${i===b3Level?icon(8,16):''}</span><span class="tile" style="background:${b3Colors[i]};color:${b3Ink[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${b3Levels[i]}</strong><p>${b3Descriptions[i]}</p></button>`).join('')}</section>
 <div class="para-setting"><label for="b3-round">Aantal vragen per ronde</label><select id="b3-round" onchange="b3Round=Number(this.value);renderB3Home()"><option value="5" ${b3Round===5?'selected':''}>5 vragen</option><option value="10" ${b3Round===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${b3Round===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${b3Level} · ${b3Levels[b3Level]}</div><button class="start" onclick="startB3()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 ${b3Theory()}
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=22" target="_blank" rel="noopener">syllabus MAW vwo 2027, B3 (eindterm 6, p. 22–23)</a>. De vier oefenthema’s zijn een didactische indeling van eindterm 6. De casussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function b3Theory(){
 return `<div class="b1-theory">
 <details class="para-detail"><summary>6 · Functionalismeparadigma</summary>
 <p><strong>Uitgangspunt:</strong> de samenleving vormt een geordend systeem. Normen, waarden en rolverwachtingen dragen bij aan het functioneren daarvan.</p>
 <p><strong>Socialisatie:</strong> door rolverwachtingen te internaliseren wordt de persoonlijkheid gevormd. Identiteit hangt samen met de normen en verwachtingen die horen bij de maatschappelijke rollen die een persoon vervult.</p>
 <p><strong>Politieke socialisatie:</strong> overdracht en verwerving van politieke waarden, opvattingen en gedragspatronen bevorderen politieke integratie en dragen bij aan het voortbestaan van de politieke cultuur en het politieke systeem. De cultuur kan daarbij veranderen.</p>
 <p><strong>Voorbeeld:</strong> in een leerlingenraad leren jongeren dat een vertegenwoordiger luistert naar anderen, belangen afweegt en besluiten respecteert. Als ze deze verwachtingen eigen maken, dragen ze bij aan het functioneren van de raad.</p></details>
 <details class="para-detail"><summary>6 · Conflictparadigma</summary>
 <p><strong>Uitgangspunt:</strong> de nadruk ligt op verschillen in macht, hulpbronnen en maatschappelijke posities, en de strijd of samenwerking rond die verschillen.</p>
 <p><strong>Socialisatie:</strong> door opvoeding en onderwijs leren mensen machtsverhoudingen herkennen. Verschillen in economisch, sociaal en cultureel kapitaal kunnen via socialisatie doorwerken in de verdeling van maatschappelijke posities, bijvoorbeeld naar sociale klasse of gender.</p>
 <p><strong>Politieke socialisatie:</strong> verschillende ervaringen en hulpbronnen kunnen politieke opvattingen en ideologische voorkeuren beïnvloeden, en samengaan met ongelijke invloed op politieke besluiten, politieke strijd of samenwerking.</p>
 <p><strong>Voorbeeld:</strong> jongeren die thuis leren hoe ze een bestuurder benaderen en die via hun ouders contacten hebben met raadsleden, kunnen makkelijker invloed uitoefenen dan jongeren zonder deze hulpbronnen.</p></details>
 <details class="para-detail"><summary>6 · Sociaalconstructivismeparadigma</summary>
 <p><strong>Uitgangspunt:</strong> mensen geven in interactie betekenis aan hun sociale werkelijkheid. Die betekenissen kunnen door nieuwe ervaringen veranderen.</p>
 <p><strong>Socialisatie:</strong> mensen construeren hun identiteit en sociale werkelijkheid in een voortdurend proces van kennisoverdracht, betekenisgeving en ervaring, onder invloed van hun sociale, politieke, economische en culturele omgeving.</p>
 <p><strong>Politieke socialisatie:</strong> in gesprekken en door ervaringen ontwikkelen mensen betekenissen rond burgerschap, politiek en hun eigen rol daarin. Zij kunnen zichzelf bijvoorbeeld gaan zien als iemand die invloed kan uitoefenen.</p>
 <p><strong>Voorbeeld:</strong> leerlingen bespreken verschillende ervaringen met inspraak. Gaandeweg geven ze aan het begrip inspraak een gedeelde betekenis en gaan ze zichzelf zien als actieve deelnemers.</p></details>
 <details class="para-detail"><summary>6 · De drie paradigma’s vergelijken</summary>
 <dl class="b1-dimensions"><dt>Functionalisme</dt><dd>Hoe dragen geïnternaliseerde rolverwachtingen, cultuuroverdracht en integratie bij aan het functioneren en voortbestaan van het systeem?</dd><dt>Conflictparadigma</dt><dd>Hoe werken machtsverschillen en ongelijke hulpbronnen via socialisatie door in posities, politieke deelname en strijd?</dd><dt>Sociaalconstructivisme</dt><dd>Hoe construeren mensen in interactie hun identiteit en sociale werkelijkheid?</dd></dl>
 <p>Een situatie kan vanuit meerdere paradigma’s verklaard worden. Let op de verklaring die in de tekst centraal staat, niet alleen op losse trefwoorden als macht, normen of identiteit. Het rationele-actorparadigma wordt behandeld bij paradigma’s (A2.5), maar behoort niet tot de drie visies van B3.</p></details>
 </div>`;
}
function startB3(items=null){
 if(!activeStudyLevel(b3Level)){b3Home();return}
 b3Queue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===b3Level):shuffle(b3Pool()).slice(0,b3Round||b3Pool().length);
 if(!b3Queue.length){b3Home();return}
 b3Pos=0;b3Miss=[];b3Earned=0;b3Possible=0;header(6);b3Question();
}
function b3Question(){
 window.scrollTo(0,0);
 if(b3Pos>=b3Queue.length){b3Results();return}
 b3Current=b3Queue[b3Pos];if(!activeStudyQuestion(b3Current)){b3Home();return}b3Done=false;b3Revealed=false;
 const q=b3Current;
 const help=q.level===2?`<details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol><li>Benoem het gevraagde paradigma en het relevante uitgangspunt.</li><li>Haal een concreet gegeven uit de bron.</li><li>Leg uit hoe het uitgangspunt het (politieke) socialisatieproces verklaart. Werk bij een vergelijking beide perspectieven uit.</li></ol></details>`:'';
 const body=q.options?`<div id="b3-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="b3Choose(this)">${b3Escape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();b3ShowExample(false)"><label class="para-label" for="b3-answer">Jouw antwoord</label><textarea id="b3-answer" maxlength="3000" required placeholder="Schrijf hier je antwoord…"></textarea><button type="submit" id="b3-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${b3Levels[q.level]}</b><button class="plain" onclick="b3Home()">Stoppen</button></div><progress value="${b3Pos}" max="${b3Queue.length}"></progress><div class="row between muted"><span>Vraag ${b3Pos+1} van ${b3Queue.length}</span><span id="b3-score">${b3ScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${b3Codes[q.topic]} · ${b3Topics[q.topic]}${q.source?' · Fictieve casus':''}</span></div>${q.source?`<div class="para-source">${b3Escape(q.source)}</div>`:''}<h2>${b3Escape(q.prompt)}</h2>${body}<div id="b3-response" aria-live="polite"></div><button type="button" class="plain" id="b3-skip" onclick="b3Skip()">Ik weet het niet</button></section></div>`;
}
function b3ScoreText(){return `${b3Pos+(b3Done?1:0)-b3Miss.length} ${b3Level===2?'volledig (zelf)':'goed'}`}
function b3Choose(button){
 if(b3Done||b3Revealed)return;
 const ok=Number(button.dataset.key)===b3Current.correct;
 document.querySelectorAll('#b3-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===b3Current.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 b3ClosedFeedback(ok);
}
function b3ClosedFeedback(ok){
 const q=b3Current;
 $('#b3-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${b3Escape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${b3Escape(q.explanation)}</p></div>`;
 b3Record(ok?1:0,1);
}
function b3Skip(){
 if(b3Done||b3Revealed)return;
 if(!b3Current.options){b3ShowExample(true);return}
 document.querySelectorAll('#b3-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===b3Current.correct)b.classList.add('good')});
 b3ClosedFeedback(false);
}
function b3ShowExample(skipped){
 if(b3Done||b3Revealed)return;
 const answer=$('#b3-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=b3Current;b3Revealed=true;answer.disabled=true;$('#b3-compare').hidden=true;$('#b3-skip').hidden=true;
 $('#b3-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${b3Escape(q.model)}</p><h3>Korte uitleg</h3><p>${b3Escape(q.explanation)}</p></div>${skipped?'':`<div id="b3-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="b3-criterion-${i}"> ${b3Escape(c)}</label>`).join('')}<button class="start" onclick="b3AssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)b3Record(0,q.criteria.length);
 else $('#b3-selfcheck input').focus();
}
function b3AssessOpen(){
 if(b3Done||!b3Revealed)return;
 const checks=[...document.querySelectorAll('#b3-selfcheck input')],points=checks.filter(c=>c.checked).length,max=b3Current.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#b3-selfcheck button').hidden=true;
 $('#b3-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 b3Record(points,max);
}
function b3Record(points,max){
 if(b3Done)return;b3Done=true;b3Earned+=points;b3Possible+=max;if(points!==max)b3Miss.push(b3Current);
 b3Stats[b3Current.id]={points,max};try{localStorage.mawB3_2027=JSON.stringify(b3Stats)}catch{}
 $('#b3-skip').hidden=true;$('#b3-score').textContent=b3ScoreText();$('.para-quiz progress').value=b3Pos+1;
 $('#b3-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="b3Pos++;b3Question()">${b3Pos+1===b3Queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function b3Results(){
 const missed=b3Miss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${b3Level} · ${b3Levels[b3Level]}</span><h1>Ronde afgerond!</h1><p>${b3Queue.length-missed} van de ${b3Queue.length} vragen ${b3Level>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startB3(b3Miss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="b3Home()">Nieuwe ronde kiezen</button><button onclick="domainHome('B')">Domein B – Vorming</button></div></section>`;
}
function b3ProgressMarkup(){
 return `<h2>B3 – Visies vanuit paradigma’s op (politieke) socialisatie</h2><p>Domein B. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=b3Levels[i],bank=b3Bank.filter(q=>q.level===i);const scored=bank.filter(q=>b3Stats[q.id]);const good=scored.filter(q=>b3Stats[q.id].points===b3Stats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${b3Topics.map((t,j)=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>b3Stats[q.id]&&b3Stats[q.id].points===b3Stats[q.id].max).length;return `<li>${t}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryB3(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryB3(i){if(!activeStudyLevel(i)){b3Home();return}b3Level=i;b3Topic=-1;startB3(b3Bank.filter(q=>q.level===i&&b3Stats[q.id]&&b3Stats[q.id].points!==b3Stats[q.id].max))}
