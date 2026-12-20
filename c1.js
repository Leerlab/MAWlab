// C1 – Nationale en internationale verhoudingen – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const c1Escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const c1Colors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const c1Ink=['#6740d6','#128365','#aa640d','#c14177'];
let c1Level=1,c1Topic=-1,c1Round=10,c1Stats={},c1Queue=[],c1Pos=0,c1Current=null,c1Done=false,c1Revealed=false,c1Earned=0,c1Possible=0,c1Miss=[];
try{c1Stats=JSON.parse(localStorage.mawC1_2027||'{}')||{}}catch{}
function c1Pool(){return c1Bank.filter(q=>activeStudyQuestion(q)&&q.level===c1Level&&(c1Topic<0||q.topic===c1Topic))}
function c1Home(){header(6);renderC1Home()}
function renderC1Home(){
 if(!activeStudyLevel(c1Level))c1Level=1;
 const total=c1Pool().length,count=c1Round?Math.min(c1Round,total):total;
 main.innerHTML=`${backLink('Domein C – Verhouding',"domainHome('C')")}<section class="hero"><div><span class="tag">${icon(3,21)} Examendomeinen · C – Verhouding</span><h1>C1 – Nationale en internationale verhoudingen</h1><p>Oefen met sociale ongelijkheid en verklaringen voor het gedrag van staten.</p></div></section>
 <h2>Kies je onderwerp</h2><button class="pill ${c1Topic<0?'chosen':''}" aria-pressed="${c1Topic<0}" onclick="c1Topic=-1;renderC1Home()">${icon(10,17)} Alle onderwerpen</button>
 <section class="b1-topics" aria-label="Oefenonderwerpen uit de syllabus">${c1TopicOrder.map(i=>`<button class="b1-topic ${i===c1Topic?'chosen':''}" aria-pressed="${i===c1Topic}" onclick="c1Topic=${i};renderC1Home()"><span class="b1-code">${c1Codes[i]}</span><span class="b1-topic-copy"><strong>${c1Topics[i]}</strong><small>${c1TopicDescriptions[i]}</small></span><span class="circle">${i===c1Topic?icon(8,16):''}</span></button>`).join('')}</section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===c1Level?'chosen':''}" aria-pressed="${i===c1Level}" onclick="c1Level=${i};renderC1Home()"><span class="circle">${i===c1Level?icon(8,16):''}</span><span class="tile" style="background:${c1Colors[i]};color:${c1Ink[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${c1Levels[i]}</strong><p>${c1Descriptions[i]}</p></button>`).join('')}</section>
 <div class="para-setting"><label for="c1-round">Aantal vragen per ronde</label><select id="c1-round" onchange="c1Round=Number(this.value);renderC1Home()"><option value="5" ${c1Round===5?'selected':''}>5 vragen</option><option value="10" ${c1Round===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${c1Round===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${c1Level} · ${c1Levels[c1Level]}</div><button class="start" onclick="startC1()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 ${c1Theory()}
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=24" target="_blank" rel="noopener">syllabus MAW vwo 2027, C1 (9.1–9.2.5, p. 24–26)</a>. De onderwerpen zijn didactisch geordend. 9.1+ is een verdieping met begrippen uit D4 (p. 52) en E3 (21.3, p. 63–64); geen aparte officiële syllabusparagraaf. De casussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function c1Theory(){
 const official=c1Escape(data.find(d=>d.name==='Sociale (on)gelijkheid').def);
 return `<div class="b1-theory">
 <details class="para-detail"><summary>9.1 · Sociale ongelijkheid</summary>
 <p><strong>Sociale ongelijkheid (syllabusdefinitie):</strong> ${official}</p>
 <p>Verschillen worden sociale ongelijkheid wanneer er gevolgen zijn voor maatschappelijke posities, de verdeling van schaarse en hooggewaardeerde zaken, of waardering en behandeling. Waardering van kenmerken is cultureel bepaald en kan veranderen. Ongelijkheid kan structureel verankerd zijn in maatschappelijke regels en gewoonten (geïnstitutionaliseerd).</p>
 <dl class="b1-dimensions"><dt>Kasten</dt><dd>Vrijwel gesloten, erfelijke sociale groepen.</dd><dt>Standen</dt><dd>Hiërarchische groepen met historisch bepaalde status, rechten en verplichtingen; overgang is beperkt.</dd><dt>Klassen</dt><dd>Groepen op basis van onder meer economische positie; sociale mobiliteit is in beginsel mogelijk.</dd><dt>Rangen</dt><dd>Hiërarchisch geordende posities binnen organisaties.</dd></dl>
 <p>Ongelijkheid kan aanleiding geven tot verzet, conflicten, opstanden of emancipatiebewegingen. Onderwijsniveau kan samenhangen met alle vier soorten ongelijkheid; het bepaalt een positie niet volledig.</p></details>
 <details class="para-detail"><summary>9.1+ · Maatschappelijke posities en sociale gelaagdheid</summary>
 <p>Deze verdieping sluit aan op sociale ongelijkheid bij C1. De begrippen positietoewijzing en positieverwerving staan expliciet bij D4 (p. 52); sociale stratificatie, mobiliteit, de meritocratische gedachte en reproductie komen terug bij E3 (21.3, p. 63–64).</p>
 <dl class="b1-dimensions">
 <dt>Sociale stratificatie</dt><dd>De hiërarchische ordening van sociale lagen, die elk bestaan uit min of meer gelijkwaardige maatschappelijke posities. Lagen verschillen bijvoorbeeld in inkomen, macht en status.</dd>
 <dt>Sociale mobiliteit</dt><dd>Het veranderen van maatschappelijke positie. Bij verticale mobiliteit stijgt of daalt iemand op de maatschappelijke ladder. Hoe open of gesloten sociale lagen zijn, beïnvloedt de mogelijkheden om te stijgen of te dalen.</dd>
 <dt>Positietoewijzing</dt><dd>De invloed van maatschappelijke omstandigheden, instituties of het handelen van anderen op iemands maatschappelijke positie. Denk aan selectie door werkgevers, discriminatie, regels of kansen die samenhangen met afkomst.</dd>
 <dt>Positieverwerving</dt><dd>Het verkrijgen of beïnvloeden van een maatschappelijke positie door eigen handelen of het handelen van de groep waartoe iemand behoort. Denk aan een opleiding volgen, solliciteren of gezamenlijk opkomen voor betere kansen.</dd>
 <dt>Meritocratie</dt><dd>Het ideaal dat maatschappelijke posities worden bepaald door individuele capaciteiten en prestaties. De kritiek is dat afkomst, gender, discriminatie en ongelijke hulpbronnen ook invloed op iemands kansen kunnen hebben.</dd>
 <dt>Sociale reproductie</dt><dd>Het voortbestaan van sociale ongelijkheid over generaties. Bijvoorbeeld doordat gezinnen in verschillende mate economische, sociale en culturele hulpbronnen overdragen.</dd>
 </dl>
 <p><strong>Let op:</strong> positietoewijzing en positieverwerving kunnen tegelijk een rol spelen. Een leerling kan zelf een diploma behalen, maar de kansen om dat te doen worden mede bepaald door bijvoorbeeld de beschikbare financiële middelen en de toegang tot onderwijs. Sociale stratificatie beschrijft de gelaagdheid, sociale mobiliteit beschrijft verandering van positie en sociale reproductie beschrijft het voortbestaan van ongelijkheid.</p>
 </details>
 <details class="para-detail"><summary>9.1 · Vier soorten hulpbronnen</summary>
 <dl class="b1-dimensions"><dt>Economische hulpbronnen</dt><dd>Inkomen, vermogen, bezit, consumptiegoederen en (in deze syllabusindeling) opleiding en beroepservaring omdat die toegang tot werk en inkomen bieden.</dd><dt>Sociale hulpbronnen</dt><dd>Netwerken en contacten die iemand kan benutten.</dd><dt>Symbolische hulpbronnen</dt><dd>Status, aanzien en prestige, met gevolgen voor waardering en behandeling.</dd><dt>Politieke hulpbronnen</dt><dd>Macht en gezag, waaronder juridische en fysieke dwangmiddelen.</dd></dl>
 <p>Een hulpbron kan bijdragen aan het verwerven van andere hulpbronnen. Let op wat in de casus precies wordt verdeeld.</p></details>
 <details class="para-detail"><summary>9.1 · Mondiale ongelijkheid en machtsverhoudingen</summary>
 <p>Door globalisering, schaalvergroting van de economie en samenwerking neemt de wederzijdse afhankelijkheid toe. Staten hebben niet dezelfde economische middelen, militaire macht of invloed. Grote staten en machtsblokken proberen hun invloed in regio’s te vergroten en belangen veilig te stellen: geopolitieke machtsstrijd.</p>
 <p>Naast economie spelen bijvoorbeeld demografie, oppervlakte/geografie, geschiedenis, politieke organisatie en cultuur een rol bij de verhoudingen tussen staten.</p></details>
 <details class="para-detail"><summary>9.2.1 · Realistische theorieën</summary>
 <p><strong>Uitgangspunten:</strong> soevereine staten bestaan in een internationaal systeem zonder overkoepelend gezag dat naleving altijd kan afdwingen (anarchie). Staten streven naar eigen belang, macht en veiligheid. Zij vertrouwen niet op internationale organisaties als garantie voor hun veiligheid.</p>
 <p>Een machtsevenwicht of hegemonie kan oorlog tijdelijk voorkomen. Staten zoeken allianties, diplomatie of samenwerking als dit hun eigen belangen dient. Meer macht voor de ene staat kan de andere staat onzeker maken; dit veiligheidsdilemma is volgens realisten niet definitief oplosbaar. Militaire macht geldt als belangrijk machtsmiddel; economische belangen spelen ook een rol.</p></details>
 <details class="para-detail"><summary>9.2.2 · Marxistische theorieën</summary>
 <p><strong>Uitgangspunten:</strong> de kapitalistische productiewijze en ongelijke macht van bezitters en niet-bezitters van productiemiddelen vormen de onderliggende structuur. Kapitaalbezitters streven naar groei van hun kapitaal (kapitaalaccumulatie) over staatsgrenzen heen.</p>
 <p>Staten proberen bedrijven aan te trekken omdat deze banen, belastingopbrengsten, kennis en welvaart kunnen opleveren. Daardoor kunnen bedrijven staten tegen elkaar uitspelen; verschillen tussen rijke en arme landen kunnen vanuit deze economische machtsverhoudingen worden verklaard.</p></details>
 <details class="para-detail"><summary>9.2.3 · Liberale theorieën</summary>
 <p><strong>Uitgangspunten:</strong> conflict is niet onvermijdelijk. Binnenlandse actoren met uiteenlopende belangen beïnvloeden wat als nationaal belang verschijnt. Ook bedrijven, ngo’s en internationale organisaties spelen een rol.</p>
 <p>Wederzijdse afhankelijkheid en gemeenschappelijke belangen maken samenwerking mogelijk. Samenwerking kan vrede, vooruitgang en welvaart bevorderen. De bindingen tussen uiteenlopende actoren beperken de handelingsruimte van staten; naast militaire macht tellen economische, technologische en milieuaspecten mee.</p></details>
 <details class="para-detail"><summary>9.2.4 · Sociaalconstructivistische theorieën</summary>
 <p><strong>Uitgangspunten:</strong> de sociale werkelijkheid wordt gevormd door ideeën, normen en betekenissen die mensen samen construeren. Ook de betekenis van macht, vijandschap en legitimiteit wordt in de omgang tussen actoren gevormd.</p>
 <p>Veranderen de gedeelde opvattingen en normen, dan kunnen machtsverhoudingen en gedrag tussen staten veranderen zonder dat eerst de materiële hulpbronnen hoeven te veranderen. Onderzoek daarom hoe normen en ideeën ontstaan, internationaal verspreid raken en geïnstitutionaliseerd worden.</p></details>
 <details class="para-detail"><summary>9.2.5 · Politiek-psychologische theorieën</summary>
 <p><strong>Uitgangspunten:</strong> contacten tussen staten verlopen via concrete personen en groepen, zoals regeringsleiders, ministers en diplomaten. Hun karakter, capaciteiten, attitudes, kennis en misvattingen beïnvloeden hoe zij situaties interpreteren en besluiten nemen.</p>
 <p>Een verschil in waarneming of een verandering van leider kan daardoor bijdragen aan ander buitenlands beleid, ook wanneer de materiële omstandigheden van een staat weinig veranderen.</p></details>
 <details class="para-detail"><summary>9.2 · De vijf theorieën vergelijken</summary>
 <dl class="b1-dimensions"><dt>Realistisch</dt><dd>Eigenbelang, veiligheid en machtsverdeling tussen soevereine staten.</dd><dt>Marxistisch</dt><dd>Kapitalistische productiewijze, kapitaalaccumulatie en ongelijke economische macht.</dd><dt>Liberaal</dt><dd>Wederzijdse afhankelijkheid, belangen van verschillende actoren en samenwerking.</dd><dt>Sociaalconstructivistisch</dt><dd>Gedeelde betekenissen, normen en legitimiteit.</dd><dt>Politiek-psychologisch</dt><dd>Waarnemingen, kenmerken en besluitvorming van personen.</dd></dl>
 <p>Dezelfde gebeurtenis kan verschillend verklaard worden; kies het verklaringsmechanisme dat in de bron centraal staat. Deze vijf theorieën over internationale betrekkingen zijn niet hetzelfde als de vier algemene paradigma’s van A2.</p></details>
 </div>`;
}
function startC1(items=null){
 if(!activeStudyLevel(c1Level)){c1Home();return}
 c1Queue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===c1Level):shuffle(c1Pool()).slice(0,c1Round||c1Pool().length);
 if(!c1Queue.length){c1Home();return}
 c1Pos=0;c1Miss=[];c1Earned=0;c1Possible=0;header(6);c1Question();
}
function c1Question(){
 window.scrollTo(0,0);
 if(c1Pos>=c1Queue.length){c1Results();return}
 c1Current=c1Queue[c1Pos];if(!activeStudyQuestion(c1Current)){c1Home();return}c1Done=false;c1Revealed=false;
 const q=c1Current;
 const help=q.level===2?`<details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol><li>Benoem het gevraagde begrip, de hulpbron of de theorie en het relevante uitgangspunt.</li><li>Haal een concreet gegeven uit de bron.</li><li>Leg uit hoe het brongegeven past bij het begrip, of hoe de theorie gedrag of verhoudingen verklaart. Werk bij een vergelijking beide perspectieven uit.</li></ol></details>`:'';
 const body=q.options?`<div id="c1-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="c1Choose(this)">${c1Escape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();c1ShowExample(false)"><label class="para-label" for="c1-answer">Jouw antwoord</label><textarea id="c1-answer" maxlength="3000" required placeholder="Schrijf hier je antwoord…"></textarea><button type="submit" id="c1-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${c1Levels[q.level]}</b><button class="plain" onclick="c1Home()">Stoppen</button></div><progress value="${c1Pos}" max="${c1Queue.length}"></progress><div class="row between muted"><span>Vraag ${c1Pos+1} van ${c1Queue.length}</span><span id="c1-score">${c1ScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${c1Codes[q.topic]} · ${c1Topics[q.topic]}${q.source?' · Fictieve casus':''}</span></div>${q.source?`<div class="para-source">${c1Escape(q.source)}</div>`:''}<h2>${c1Escape(q.prompt)}</h2>${body}<div id="c1-response" aria-live="polite"></div><button type="button" class="plain" id="c1-skip" onclick="c1Skip()">Ik weet het niet</button></section></div>`;
}
function c1ScoreText(){return `${c1Pos+(c1Done?1:0)-c1Miss.length} ${c1Level===2?'volledig (zelf)':'goed'}`}
function c1Choose(button){
 if(c1Done||c1Revealed)return;
 const ok=Number(button.dataset.key)===c1Current.correct;
 document.querySelectorAll('#c1-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c1Current.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 c1ClosedFeedback(ok);
}
function c1ClosedFeedback(ok){
 const q=c1Current;
 $('#c1-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${c1Escape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${c1Escape(q.explanation)}</p></div>`;
 c1Record(ok?1:0,1);
}
function c1Skip(){
 if(c1Done||c1Revealed)return;
 if(!c1Current.options){c1ShowExample(true);return}
 document.querySelectorAll('#c1-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c1Current.correct)b.classList.add('good')});
 c1ClosedFeedback(false);
}
function c1ShowExample(skipped){
 if(c1Done||c1Revealed)return;
 const answer=$('#c1-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=c1Current;c1Revealed=true;answer.disabled=true;$('#c1-compare').hidden=true;$('#c1-skip').hidden=true;
 $('#c1-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${c1Escape(q.model)}</p><h3>Korte uitleg</h3><p>${c1Escape(q.explanation)}</p></div>${skipped?'':`<div id="c1-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="c1-criterion-${i}"> ${c1Escape(c)}</label>`).join('')}<button class="start" onclick="c1AssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)c1Record(0,q.criteria.length);
 else $('#c1-selfcheck input').focus();
}
function c1AssessOpen(){
 if(c1Done||!c1Revealed)return;
 const checks=[...document.querySelectorAll('#c1-selfcheck input')],points=checks.filter(c=>c.checked).length,max=c1Current.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#c1-selfcheck button').hidden=true;
 $('#c1-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 c1Record(points,max);
}
function c1Record(points,max){
 if(c1Done)return;c1Done=true;c1Earned+=points;c1Possible+=max;if(points!==max)c1Miss.push(c1Current);
 c1Stats[c1Current.id]={points,max};try{localStorage.mawC1_2027=JSON.stringify(c1Stats)}catch{}
 $('#c1-skip').hidden=true;$('#c1-score').textContent=c1ScoreText();$('.para-quiz progress').value=c1Pos+1;
 $('#c1-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="c1Pos++;c1Question()">${c1Pos+1===c1Queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function c1Results(){
 const missed=c1Miss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${c1Level} · ${c1Levels[c1Level]}</span><h1>Ronde afgerond!</h1><p>${c1Queue.length-missed} van de ${c1Queue.length} vragen ${c1Level>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startC1(c1Miss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="c1Home()">Nieuwe ronde kiezen</button><button onclick="domainHome('C')">Domein C – Verhouding</button></div></section>`;
}
function c1ProgressMarkup(){
 return `<h2>C1 – Nationale en internationale verhoudingen</h2><p>Domein C. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=c1Levels[i],bank=c1Bank.filter(q=>q.level===i);const scored=bank.filter(q=>c1Stats[q.id]);const good=scored.filter(q=>c1Stats[q.id].points===c1Stats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${c1TopicOrder.map(j=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>c1Stats[q.id]&&c1Stats[q.id].points===c1Stats[q.id].max).length;return `<li>${c1Topics[j]}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryC1(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryC1(i){if(!activeStudyLevel(i)){c1Home();return}c1Level=i;c1Topic=-1;startC1(c1Bank.filter(q=>q.level===i&&c1Stats[q.id]&&c1Stats[q.id].points!==c1Stats[q.id].max))}
