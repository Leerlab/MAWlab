// B1 – Socialisatie – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const b1Escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const b1Colors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const b1Ink=['#6740d6','#128365','#aa640d','#c14177'];
let b1Level=1,b1Topic=-1,b1Round=10,b1Stats={},b1Queue=[],b1Pos=0,b1Current=null,b1Done=false,b1Revealed=false,b1Earned=0,b1Possible=0,b1Miss=[];
try{b1Stats=JSON.parse(localStorage.mawB1_2027||'{}')||{}}catch{}
function b1Pool(){return b1Bank.filter(q=>activeStudyQuestion(q)&&q.level===b1Level&&(b1Topic<0||q.topic===b1Topic))}
function b1Home(){header(6);renderB1Home()}
function renderB1Home(){
 if(!activeStudyLevel(b1Level))b1Level=1;
 const total=b1Pool().length,count=b1Round?Math.min(b1Round,total):total;
 main.innerHTML=`${backLink('Domein B – Vorming',"domainHome('B')")}<section class="hero"><div><span class="tag">${icon(3,21)} Examendomeinen · B – Vorming</span><h1>B1 – Socialisatie</h1><p>Oefen met de begrippen, theorieën en denkvaardigheden uit de VWO-syllabus 2027.</p></div></section>
 <h2>Kies je onderwerp</h2><button class="pill ${b1Topic<0?'chosen':''}" aria-pressed="${b1Topic<0}" onclick="b1Topic=-1;renderB1Home()">${icon(10,17)} Alle onderwerpen</button>
 <section class="b1-topics" aria-label="Syllabusonderdelen">${b1Topics.map((n,i)=>`<button class="b1-topic ${i===b1Topic?'chosen':''}" aria-pressed="${i===b1Topic}" onclick="b1Topic=${i};renderB1Home()"><span class="b1-code">${b1Codes[i]}</span><span class="b1-topic-copy"><strong>${n}</strong><small>${b1TopicDescriptions[i]}</small></span><span class="circle">${i===b1Topic?icon(8,16):''}</span></button>`).join('')}</section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===b1Level?'chosen':''}" aria-pressed="${i===b1Level}" onclick="b1Level=${i};renderB1Home()"><span class="circle">${i===b1Level?icon(8,16):''}</span><span class="tile" style="background:${b1Colors[i]};color:${b1Ink[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${b1Levels[i]}</strong><p>${b1Descriptions[i]}</p></button>`).join('')}</section>
 <div class="para-setting"><label for="b1-round">Aantal vragen per ronde</label><select id="b1-round" onchange="b1Round=Number(this.value);renderB1Home()"><option value="5" ${b1Round===5?'selected':''}>5 vragen</option><option value="10" ${b1Round===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${b1Round===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${b1Level} · ${b1Levels[b1Level]}</div><button class="start" onclick="startB1()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 ${b1Theory()}
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=16" target="_blank" rel="noopener">syllabus MAW vwo 2027, B1 (4.1–4.4, p. 16–21)</a>. De casussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function b1Theory(){
 const official=(name)=>b1Escape(data.find(d=>d.name===name).def);
 return `<div class="b1-theory">
 <details class="para-detail"><summary>4.1 · Het socialisatieproces</summary>
 <p><strong>Socialisatie (syllabusdefinitie):</strong> ${official('Socialisatie')}</p>
 <p><strong>Overdracht en verwerving:</strong> de socialisator draagt cultuur over; het individu verwerft cultuur. Dat kan bewust en formeel gebeuren of informeel in gewone interacties. Identificatie helpt mensen perspectieven en gedrag van anderen overnemen; internalisering maakt aangeleerde zaken vanzelfsprekend. Socialisatie vindt plaats gedurende het hele leven.</p>
 <p><strong>Enculturatie:</strong> verwerving van de cultuur waarin iemand opgroeit. <strong>Acculturatie (syllabusdefinitie):</strong> ${official('Acculturatie')}</p>
 <p><strong>Functies:</strong> cultuurcontinuïteit, cultuurverandering, identificatie en groepslidmaatschap, identiteitsontwikkeling en gedragsregulatie. Mensen kunnen uiteenlopende en soms tegenstrijdige cultuurelementen verwerven, eigen keuzes maken en ook stereotypen en vooroordelen aangeleerd krijgen.</p>
 <p><strong>Drie vormen van kapitaal:</strong> economisch (geld en bezit), sociaal (netwerken, relaties en respect) en cultureel (kennis, houdingen, opvattingen en smaak die bij hoge maatschappelijke posities horen). Ongelijke overdracht van hulpbronnen kan sociale overerving bevorderen.</p>
 <p><strong>Nature en nurture:</strong> aanleg, biologie, omgeving en cultuur werken samen. Verschillen in socialisatie zijn mede milieuafhankelijk.</p></details>
 <details class="para-detail"><summary>4.2 · Vormen van socialisatie</summary>
 <ul><li><strong>Primair:</strong> informeel leren in kleine groepen met persoonlijke relaties, zoals gezin en vrienden. De sociale huid verwijst naar diep verworven gewoonten die bij het zelfbesef horen.</li><li><strong>Secundair:</strong> leren van gedrag in georganiseerde omgevingen, zoals school, werk en verenigingen. Sociale kleren zijn gedragingen die iemand kan aanpassen aan de formele situatie.</li><li><strong>Tertiair:</strong> leren via anonieme socialisatoren zonder directe persoonlijke band, bijvoorbeeld media of publieke rolmodellen.</li></ul>
 <p>Collectieve rituelen, bijvoorbeeld een diploma-uitreiking, bevestigen gedeelde waarden en versterken het gemeenschapsgevoel. De grenzen tussen de drie vormen kunnen vervagen bij bijvoorbeeld kinderopvang, langdurige scholing en interactieve media.</p></details>
 <details class="para-detail"><summary>4.3 · Identiteit</summary>
 <p><strong>Identiteit (syllabusdefinitie):</strong> ${official('Identiteit')}.</p>
 <ul><li><strong>Persoonlijke identiteit:</strong> iemands zelfbeeld.</li><li><strong>Sociale identiteit:</strong> iemands zelfbeeld als lid van groepen of sociale categorieën.</li><li><strong>Interne collectieve identiteit:</strong> gezamenlijk zelfbeeld en wij-gevoel van een groep.</li><li><strong>Externe collectieve identiteit:</strong> een zij-beeld van een groep dat door buitenstaanders breed wordt gedeeld.</li></ul>
 <p>Belangrijke anderen en rolmodellen beïnvloeden het zelfbeeld; identificaties kunnen elkaar overlappen. Botsende groepsverplichtingen kunnen leiden tot een loyaliteitsconflict. Een ingroup kan zich afzetten tegen een outgroup. Negatieve opgelegde groepsbeelden kunnen stigmatiseren en sociale ongelijkheid versterken. In moderne samenlevingen ligt relatief meer nadruk op de persoonlijke identiteit.</p></details>
 <details class="para-detail"><summary>4.4 · Cultuur</summary>
 <p><strong>Cultuur (syllabusdefinitie):</strong> ${official('Cultuur')}</p>
 <p>Materiële cultuur is tastbaar (zoals kleding), immateriële cultuur omvat bijvoorbeeld taal, waarden en normen. Cultuur is dynamisch en tijd- en plaatsgebonden. De dominante cultuur hoort bij de groep met de invloedrijkste politieke of economische positie. Subculturen overlappen ermee en wijken er deels van af.</p>
 <p>De groei van welvaart, langer onderwijs, meer vrije tijd, veranderende gezinnen en nieuwe technologie droegen bij aan jongerenculturen. Die bieden ruimte voor identiteitsontwikkeling, maar kunnen zowel binding als uitsluiting veroorzaken.</p>
 <h3>De zes dimensies van Hofstede</h3>
 <dl class="b1-dimensions"><dt>Grote / kleine machtsafstand</dt><dd>Meer of minder acceptatie van ongelijke machtsverdeling.</dd><dt>Individualistisch / collectivistisch</dt><dd>Voorrang voor eigen belang of groepsbelang en hechte groepsbinding.</dd><dt>Masculien / feminien</dt><dd>Genderrollen duidelijk gescheiden of overlappend.</dd><dt>Hoge / lage onzekerheidsvermijding</dt><dd>Meer of minder behoefte aan regels om onzekerheid beheersbaar te maken.</dd><dt>Lange / korte termijngerichtheid</dt><dd>Volharding en sparen voor de toekomst tegenover nadruk op traditie en sociale verplichtingen.</dd><dt>Hedonisme / soberheid</dt><dd>Vrije behoeftebevrediging tegenover regulering door strikte sociale normen.</dd></dl>
 <p><strong>Kritiek:</strong> het model kan cultuur te homogeen en statisch voorstellen en stigmatisering bevorderen. De dimensies zijn een model om culturen te vergelijken, geen etiketten voor alle individuele inwoners.</p></details>
 </div>`;
}
function startB1(items=null){
 if(!activeStudyLevel(b1Level)){b1Home();return}
 b1Queue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===b1Level):shuffle(b1Pool()).slice(0,b1Round||b1Pool().length);
 if(!b1Queue.length){b1Home();return}
 b1Pos=0;b1Miss=[];b1Earned=0;b1Possible=0;header(6);b1Question();
}
function b1Question(){
 window.scrollTo(0,0);
 if(b1Pos>=b1Queue.length){b1Results();return}
 b1Current=b1Queue[b1Pos];if(!activeStudyQuestion(b1Current)){b1Home();return}b1Done=false;b1Revealed=false;
 const q=b1Current;
 const help=q.level===2?`<details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol><li>Benoem het gevraagde begrip en de relevante kenmerken.</li><li>Haal een concreet gegeven uit de bron.</li><li>Leg uit hoe dat gegeven bij het begrip past. Benoem bij een vergelijking beide begrippen.</li></ol></details>`:'';
 const body=q.options?`<div id="b1-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="b1Choose(this)">${b1Escape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();b1ShowExample(false)"><label class="para-label" for="b1-answer">Jouw antwoord</label><textarea id="b1-answer" maxlength="3000" required placeholder="Schrijf hier je antwoord…"></textarea><button type="submit" id="b1-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${b1Levels[q.level]}</b><button class="plain" onclick="b1Home()">Stoppen</button></div><progress value="${b1Pos}" max="${b1Queue.length}"></progress><div class="row between muted"><span>Vraag ${b1Pos+1} van ${b1Queue.length}</span><span id="b1-score">${b1ScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${b1Codes[q.topic]} · ${b1Topics[q.topic]}${q.hofstede?' · Dimensies van Hofstede':''}${q.source?' · Fictieve casus':''}</span>${q.level===3?`<span class="muted">${q.criteria.length} punten</span>`:''}</div>${q.source?`<div class="para-source">${b1Escape(q.source)}</div>`:''}<h2>${b1Escape(q.prompt)}</h2>${body}<div id="b1-response" aria-live="polite"></div><button type="button" class="plain" id="b1-skip" onclick="b1Skip()">Ik weet het niet</button></section></div>`;
}
function b1ScoreText(){return b1Level===3?`${b1Earned}/${b1Possible} punten (zelf)`:`${b1Pos+(b1Done?1:0)-b1Miss.length} ${b1Level===2?'volledig (zelf)':'goed'}`}
function b1Choose(button){
 if(b1Done||b1Revealed)return;
 const ok=Number(button.dataset.key)===b1Current.correct;
 document.querySelectorAll('#b1-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===b1Current.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 b1ClosedFeedback(ok);
}
function b1ClosedFeedback(ok){
 const q=b1Current;
 $('#b1-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${b1Escape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${b1Escape(q.explanation)}</p></div>`;
 b1Record(ok?1:0,1);
}
function b1Skip(){
 if(b1Done||b1Revealed)return;
 if(!b1Current.options){b1ShowExample(true);return}
 document.querySelectorAll('#b1-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===b1Current.correct)b.classList.add('good')});
 b1ClosedFeedback(false);
}
function b1ShowExample(skipped){
 if(b1Done||b1Revealed)return;
 const answer=$('#b1-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=b1Current;b1Revealed=true;answer.disabled=true;$('#b1-compare').hidden=true;$('#b1-skip').hidden=true;
 $('#b1-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${b1Escape(q.model)}</p><h3>Korte uitleg</h3><p>${b1Escape(q.explanation)}</p></div>${skipped?'':`<div id="b1-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. ${q.level===3?'Elk aangevinkt criterium is 1 oefenpunt. ':''}Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="b1-criterion-${i}"> ${b1Escape(c)}</label>`).join('')}<button class="start" onclick="b1AssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)b1Record(0,q.criteria.length);
 else $('#b1-selfcheck input').focus();
}
function b1AssessOpen(){
 if(b1Done||!b1Revealed)return;
 const checks=[...document.querySelectorAll('#b1-selfcheck input')],points=checks.filter(c=>c.checked).length,max=b1Current.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#b1-selfcheck button').hidden=true;
 $('#b1-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 b1Record(points,max);
}
function b1Record(points,max){
 if(b1Done)return;b1Done=true;b1Earned+=points;b1Possible+=max;if(points!==max)b1Miss.push(b1Current);
 b1Stats[b1Current.id]={points,max};try{localStorage.mawB1_2027=JSON.stringify(b1Stats)}catch{}
 $('#b1-skip').hidden=true;$('#b1-score').textContent=b1ScoreText();$('.para-quiz progress').value=b1Pos+1;
 $('#b1-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="b1Pos++;b1Question()">${b1Pos+1===b1Queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function b1Results(){
 const missed=b1Miss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${b1Level} · ${b1Levels[b1Level]}</span><h1>Ronde afgerond!</h1><p>${b1Queue.length-missed} van de ${b1Queue.length} vragen ${b1Level>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${b1Level===3?`<p><strong>${b1Earned} / ${b1Possible} oefenpunten</strong> (zelfbeoordeling)</p>`:''}${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startB1(b1Miss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="b1Home()">Nieuwe ronde kiezen</button><button onclick="domainHome('B')">Domein B – Vorming</button></div></section>`;
}
function b1ProgressMarkup(){
 return `<h2>B1 – Socialisatie</h2><p>Domein B. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=b1Levels[i],bank=b1Bank.filter(q=>q.level===i);const scored=bank.filter(q=>b1Stats[q.id]);const good=scored.filter(q=>b1Stats[q.id].points===b1Stats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${b1Topics.map((t,j)=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>b1Stats[q.id]&&b1Stats[q.id].points===b1Stats[q.id].max).length;return `<li>${t}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryB1(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryB1(i){if(!activeStudyLevel(i)){b1Home();return}b1Level=i;b1Topic=-1;startB1(b1Bank.filter(q=>q.level===i&&b1Stats[q.id]&&b1Stats[q.id].points!==b1Stats[q.id].max))}
