// C4 – Machtsverhoudingen – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const c4Escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const c4Colors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const c4Ink=['#6740d6','#128365','#aa640d','#c44177'];
let c4Level=1,c4Topic=-1,c4Round=10,c4Stats={},c4Queue=[],c4Pos=0,c4Current=null,c4Done=false,c4Revealed=false,c4Earned=0,c4Possible=0,c4Miss=[];
try{c4Stats=JSON.parse(localStorage.mawC4_2027||'{}')||{}}catch{}
function c4Pool(){return c4Bank.filter(q=>activeStudyQuestion(q)&&q.level===c4Level&&(c4Topic<0||q.topic===c4Topic))}
function c4Home(){header(6);renderC4Home()}
function renderC4Home(){
 if(!activeStudyLevel(c4Level))c4Level=1;
 const total=c4Pool().length,count=c4Round?Math.min(c4Round,total):total;
 main.innerHTML=`${backLink('Domein C – Verhouding',"domainHome('C')")}<section class="hero"><div><span class="tag">${icon(3,21)} Examendomeinen · C – Verhouding</span><h1>C4 – Machtsverhoudingen</h1><p>Oefen met mondiale machtsverschuivingen, fragiele staten, cultuur, internationaal recht en ontwikkelingstheorieën.</p></div></section>
 <h2>Kies je onderwerp</h2><button class="pill ${c4Topic<0?'chosen':''}" aria-pressed="${c4Topic<0}" onclick="c4Topic=-1;renderC4Home()">${icon(10,17)} Alle onderwerpen</button>
 <section class="b1-topics" aria-label="Oefenonderwerpen uit de syllabus">${c4TopicOrder.map(i=>`<button class="b1-topic ${i===c4Topic?'chosen':''}" aria-pressed="${i===c4Topic}" onclick="c4Topic=${i};renderC4Home()"><span class="b1-code">${c4Codes[i]}</span><span class="b1-topic-copy"><strong>${c4Topics[i]}</strong><small>${c4TopicDescriptions[i]}</small></span><span class="circle">${i===c4Topic?icon(8,16):''}</span></button>`).join('')}</section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===c4Level?'chosen':''}" aria-pressed="${i===c4Level}" onclick="c4Level=${i};renderC4Home()"><span class="circle">${i===c4Level?icon(8,16):''}</span><span class="tile" style="background:${c4Colors[i]};color:${c4Ink[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${c4Levels[i]}</strong><p>${c4Descriptions[i]}</p></button>`).join('')}</section>
 <div class="para-setting"><label for="c4-round">Aantal vragen per ronde</label><select id="c4-round" onchange="c4Round=Number(this.value);renderC4Home()"><option value="5" ${c4Round===5?'selected':''}>5 vragen</option><option value="10" ${c4Round===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${c4Round===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${c4Level} · ${c4Levels[c4Level]}</div><button class="start" onclick="startC4()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 ${c4Theory()}
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=33" target="_blank" rel="noopener">syllabus MAW vwo 2027, C4 (12.1–12.6, p. 33–37)</a>. De onderwerpen zijn didactisch geordend. De casussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function c4Theory(){
 return `<div class="b1-theory">
 <details class="para-detail"><summary>12.1 · Het ontstaan van het statensysteem</summary>
 <dl class="b1-dimensions"><dt>Interne soevereiniteit</dt><dd>Het hoogste gezag over de bevolking en het grondgebied binnen de staat.</dd><dt>Externe soevereiniteit</dt><dd>Erkenning door andere staten van dat hoogste gezag en de onafhankelijkheid van de staat.</dd><dt>Non-interventie</dt><dd>Staten mengen zich in beginsel niet in elkaars binnenlandse aangelegenheden.</dd></dl>
 <p>Staatsvorming begon in West-Europa in de late middeleeuwen. In het midden van de zeventiende eeuw ontstond het moderne statensysteem. Door Europese kolonisatie en later dekolonisatie verspreidde dit systeem zich over de wereld.</p></details>
 <details class="para-detail"><summary>12.2.1 · Opkomende staten en mondiale machtsverschuivingen</summary>
 <p>Volgens de syllabus neemt het economische en politieke gewicht van onder meer China en India toe, terwijl dat van de Verenigde Staten en Europa relatief afneemt. Relatief betekent niet noodzakelijk dat hun economieën krimpen. Binnen de EU bestaan spanningen over economische solidariteit, migratie en rechtsstatelijkheid. De samenstelling van de VN-Veiligheidsraad weerspiegelt voor een belangrijk deel de machtsverhoudingen na de Tweede Wereldoorlog; veranderende verhoudingen leiden tot discussies over hervorming.</p></details>
 <details class="para-detail"><summary>12.2.2 · Fragiele staten: kenmerken, oorzaken en gevolgen</summary>
 <p>Het meest fundamentele kenmerk is het feitelijke verlies van het geweldsmonopolie. Het gezag controleert niet het hele gebied, kan veiligheid onvoldoende waarborgen en kan publieke diensten onvoldoende leveren of mogelijk maken.</p>
 <dl class="b1-dimensions"><dt>Interne oorzaken</dt><dd>Van buitenaf opgelegde politieke instituties kunnen slecht aansluiten bij de samenleving; zwakke machtenscheiding, gebrek aan onafhankelijke rechtspraak en een onvoldoende professioneel ambtenarenapparaat kunnen het bestuur verzwakken.</dd><dt>Externe oorzaken</dt><dd>Wegvallen van steun van grootmachten na de Koude Oorlog, kwetsbaarheid door eenzijdige handelsrelaties en belangen van externe actoren bij zwak bestuur.</dd><dt>Gevolgen</dt><dd>Door internationale interdependentie kunnen bestuurlijke crises, onveiligheid, verstoring van handel en vluchtelingenstromen ook andere landen raken.</dd></dl></details>
 <details class="para-detail"><summary>12.2.2 · Sociaalconstructivisme en beeldvorming over fragiele staten</summary>
 <p>De betekenis die actoren geven aan een staat of crisis ontstaat in sociale interactie. Een label als 'fragiele staat' kan bijdragen aan een gedeeld beeld dat buitenlandse bemoeienis wenselijk of legitiem maakt. Wie de betekenisgeving beïnvloedt, kan daarmee macht uitoefenen. Zo'n label is op zichzelf geen juridische toestemming voor interventie.</p></details>
 <details class="para-detail"><summary>12.2.3 · Internationale en multinationale spelers</summary>
 <dl class="b1-dimensions"><dt>Multinational</dt><dd>Een onderneming die in meerdere landen economische activiteiten ontplooit.</dd><dt>Internationale ngo</dt><dd>Een grensoverschrijdende niet-gouvernementele organisatie.</dd><dt>Intergouvernementele organisatie</dt><dd>Een organisatie waarin staten via hun regeringen samenwerken.</dd></dl>
 <p>Multinationals beschikken soms over grote economische hulpbronnen. Staten concurreren om investeringen, werkgelegenheid en belastinginkomsten. Een overheid kan haar beleid al aanpassen in afwachting van een mogelijk vertrek van een bedrijf: geanticipeerde invloed. Formele bevoegdheid en feitelijke macht zijn dus niet hetzelfde.</p></details>
 <details class="para-detail"><summary>12.3 · Culturele gevolgen van globalisering</summary>
 <p>Na de Koude Oorlog werd vaak een westerse culturele hegemonie verwacht. Culturele globalisering blijkt complexer: weerstand tegen westerse waarden, lokale betekenisgeving en meerdere invloedrijke culturele centra. Spanningen kunnen zowel tussen als binnen samenlevingen ontstaan: traditie tegenover moderniteit, populisme tegenover gevestigde politiek, en winnaars tegenover verliezers van globalisering. Verschillen in opleidingsniveau kunnen met die laatste tegenstelling samenhangen; het gaat niet om vaste eigenschappen van individuen.</p></details>
 <details class="para-detail"><summary>12.3 · Cultuurrelativisme, universalisme en fundamentalisme</summary>
 <dl class="b1-dimensions"><dt>Cultuurrelativisme</dt><dd>Culturele normen en waarden begrijpen en beoordelen vanuit hun eigen culturele context.</dd><dt>Cultureel universalisme</dt><dd>Uitgaan van normen of waarden die voor alle mensen en culturen geldend worden geacht. Critici wijzen erop dat actoren universele claims kunnen gebruiken om eigen belangen te bevorderen.</dd><dt>Traditioneel universalisme</dt><dd>De overtuiging dat traditionele normen of religieuze waarden universeel behoren te gelden.</dd><dt>Religieus fundamentalisme</dt><dd>Een streven naar strikte navolging van als fundamenteel beschouwde, vaak letterlijk geïnterpreteerde religieuze uitgangspunten. Dit is niet automatisch gewelddadig.</dd></dl></details>
 <details class="para-detail"><summary>12.4 · Nieuwe problemen, veiligheid en internationale samenwerking</summary>
 <p>Ontwikkeling en veiligheid raken met elkaar verweven. De grens tussen interne en externe veiligheid vervaagt doordat problemen grensoverschrijdende gevolgen hebben. De Verenigde Naties zijn afhankelijk van overeenstemming tussen staten; hun gezag kan daardoor onder druk staan. Staten werken ook samen met andere soorten actoren, in wisselende coalities en in informele overlegverbanden zoals de G20, gericht op coördinatie van beleid.</p></details>
 <details class="para-detail"><summary>12.5 · Internationaal recht</summary>
 <p>Internationaal recht berust voor een belangrijk deel op soevereiniteit en instemming van staten. Handhaving verschilt van nationale rechtshandhaving: er bestaat geen vergelijkbare wereldregering met algemeen geweldsmonopolie. Internationale organisaties hebben soms regelgevende bevoegdheden; individuen kunnen internationaal beschermde rechten én strafrechtelijke verantwoordelijkheid hebben. In bepaalde omstandigheden kan de VN-Veiligheidsraad binnen zijn bevoegdheden maatregelen nemen. Dat relativeert het absolute karakter van soevereiniteit en non-interventie.</p>
 <dl class="b1-dimensions"><dt>Internationaal Gerechtshof (ICJ)</dt><dd>Behandelt onder meer juridische geschillen tussen staten, voor zover het rechtsmacht heeft.</dd><dt>Internationaal Strafhof (ICC)</dt><dd>Behandelt individuele strafrechtelijke verantwoordelijkheid voor bepaalde internationale misdrijven, binnen zijn rechtsmacht.</dd></dl></details>
 <details class="para-detail"><summary>12.6 · Economische ontwikkeling en afhankelijkheid</summary>
 <dl class="b1-dimensions"><dt>Evolutionistische theorieën / moderniseringstheorieën</dt><dd>Verklaren onderontwikkeling vooral uit interne factoren in de samenleving en een achterstand in het ontwikkelingsproces. Verschillende theorieën sluiten aan bij liberale denkbeelden, sommige bij het functionalisme.</dd><dt>Afhankelijkheidstheorieën</dt><dd>Verklaren onderontwikkeling vanuit structureel ongelijke verhoudingen, koloniale erfenissen, ongunstige ruilverhoudingen en protectionisme. Ze sluiten aan bij het conflictparadigma; sommige zijn geïnspireerd door Marx. Varianten leggen nadruk op kapitaalaccumulatie in een wereldwijd systeem.</dd><dt>Ongelijkheid binnen landen</dt><dd>Evolutionistische theorieën kunnen verschillen tussen regio's en bevolkingsgroepen als een tijdelijke ontwikkelingsfase verklaren. Afhankelijkheidstheorieën wijzen op elites die profiteren van afhankelijkheid en zo bestaande ongelijkheid in stand kunnen houden.</dd></dl></details>
 </div>`;
}
function startC4(items=null){
 if(!activeStudyLevel(c4Level)){c4Home();return}
 c4Queue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===c4Level):shuffle(c4Pool()).slice(0,c4Round||c4Pool().length);
 if(!c4Queue.length){c4Home();return}
 c4Pos=0;c4Miss=[];c4Earned=0;c4Possible=0;header(6);c4Question();
}
function c4Question(){
 window.scrollTo(0,0);
 if(c4Pos>=c4Queue.length){c4Results();return}
 c4Current=c4Queue[c4Pos];if(!activeStudyQuestion(c4Current)){c4Home();return}c4Done=false;c4Revealed=false;
 const q=c4Current;
 const help=q.level===2?applicationHelp(q):'';
 const body=q.options?`<div id="c4-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="c4Choose(this)">${c4Escape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();c4ShowExample(false)">${applicationAnswerField(q,'c4')}<button type="submit" id="c4-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${c4Levels[q.level]}</b><button class="plain" onclick="c4Home()">Stoppen</button></div><progress value="${c4Pos}" max="${c4Queue.length}"></progress><div class="row between muted"><span>Vraag ${c4Pos+1} van ${c4Queue.length}</span><span id="c4-score">${c4ScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${c4Codes[q.topic]} · ${c4Topics[q.topic]}${q.source?' · Fictieve casus':''}</span></div>${q.source?`<div class="para-source">${c4Escape(q.source)}</div>`:''}<h2>${c4Escape(q.prompt)}</h2>${body}<div id="c4-response" aria-live="polite"></div><button type="button" class="plain" id="c4-skip" onclick="c4Skip()">Ik weet het niet</button></section></div>`;
}
function c4ScoreText(){return `${c4Pos+(c4Done?1:0)-c4Miss.length} ${c4Level===2?'volledig (zelf)':'goed'}`}
function c4Choose(button){
 if(c4Done||c4Revealed)return;
 const ok=Number(button.dataset.key)===c4Current.correct;
 document.querySelectorAll('#c4-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c4Current.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 c4ClosedFeedback(ok);
}
function c4ClosedFeedback(ok){
 const q=c4Current;
 $('#c4-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${c4Escape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${c4Escape(q.explanation)}</p></div>`;
 c4Record(ok?1:0,1);
}
function c4Skip(){
 if(c4Done||c4Revealed)return;
 if(!c4Current.options){c4ShowExample(true);return}
 document.querySelectorAll('#c4-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c4Current.correct)b.classList.add('good')});
 c4ClosedFeedback(false);
}
function c4ShowExample(skipped){
 if(c4Done||c4Revealed)return;
 const answer=$('#c4-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=c4Current;c4Revealed=true;answer.disabled=true;applicationFreezeAnswer(q,'c4');$('#c4-compare').hidden=true;$('#c4-skip').hidden=true;
 $('#c4-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${applicationModelMarkup(q)}</p><h3>Korte uitleg</h3><p>${c4Escape(q.explanation)}</p></div>${skipped?'':`<div id="c4-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="c4-criterion-${i}"> ${c4Escape(c)}</label>`).join('')}<button class="start" onclick="c4AssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)c4Record(0,q.criteria.length);
 else $('#c4-selfcheck input').focus();
}
function c4AssessOpen(){
 if(c4Done||!c4Revealed)return;
 const checks=[...document.querySelectorAll('#c4-selfcheck input')],points=checks.filter(c=>c.checked).length,max=c4Current.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#c4-selfcheck button').hidden=true;
 $('#c4-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 c4Record(points,max);
}
function c4Record(points,max){
 if(c4Done)return;c4Done=true;c4Earned+=points;c4Possible+=max;if(points!==max)c4Miss.push(c4Current);
 c4Stats[c4Current.id]={points,max};try{localStorage.mawC4_2027=JSON.stringify(c4Stats)}catch{}
 $('#c4-skip').hidden=true;$('#c4-score').textContent=c4ScoreText();$('.para-quiz progress').value=c4Pos+1;
 $('#c4-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="c4Pos++;c4Question()">${c4Pos+1===c4Queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function c4Results(){
 const missed=c4Miss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${c4Level} · ${c4Levels[c4Level]}</span><h1>Ronde afgerond!</h1><p>${c4Queue.length-missed} van de ${c4Queue.length} vragen ${c4Level>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startC4(c4Miss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="c4Home()">Nieuwe ronde kiezen</button><button onclick="domainHome('C')">Domein C – Verhouding</button></div></section>`;
}
function c4ProgressMarkup(){
 return `<h2>C4 – Machtsverhoudingen</h2><p>Domein C. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=c4Levels[i],bank=c4Bank.filter(q=>q.level===i);const scored=bank.filter(q=>c4Stats[q.id]);const good=scored.filter(q=>c4Stats[q.id].points===c4Stats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${c4TopicOrder.map(j=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>c4Stats[q.id]&&c4Stats[q.id].points===c4Stats[q.id].max).length;return `<li>${c4Topics[j]}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryC4(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryC4(i){if(!activeStudyLevel(i)){c4Home();return}c4Level=i;c4Topic=-1;startC4(c4Bank.filter(q=>q.level===i&&c4Stats[q.id]&&c4Stats[q.id].points!==c4Stats[q.id].max))}
