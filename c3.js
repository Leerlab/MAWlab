// C3 – Internationale conflicten en samenwerking – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const c3Escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const c3Colors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const c3Ink=['#6740d6','#128365','#aa640d','#c34177'];
let c3Level=1,c3Topic=-1,c3Round=10,c3Stats={},c3Queue=[],c3Pos=0,c3Current=null,c3Done=false,c3Revealed=false,c3Earned=0,c3Possible=0,c3Miss=[];
try{c3Stats=JSON.parse(localStorage.mawC3_2027||'{}')||{}}catch{}
function c3Pool(){return c3Bank.filter(q=>activeStudyQuestion(q)&&q.level===c3Level&&(c3Topic<0||q.topic===c3Topic))}
function c3Home(){header(6);renderC3Home()}
function renderC3Home(){
 if(!activeStudyLevel(c3Level))c3Level=1;
 const total=c3Pool().length,count=c3Round?Math.min(c3Round,total):total;
 main.innerHTML=`${backLink('Domein C – Verhouding',"domainHome('C')")}<section class="hero"><div><span class="tag">${icon(3,21)} Examendomeinen · C – Verhouding</span><h1>C3 – Internationale conflicten en samenwerking</h1><p>Oefen met conflicten, samenwerking, de vier paradigma’s en internationale dilemma’s.</p></div></section>
 <h2>Kies je onderwerp</h2><button class="pill ${c3Topic<0?'chosen':''}" aria-pressed="${c3Topic<0}" onclick="c3Topic=-1;renderC3Home()">${icon(10,17)} Alle onderwerpen</button>
 <section class="b1-topics" aria-label="Oefenonderwerpen uit de syllabus">${c3TopicOrder.map(i=>`<button class="b1-topic ${i===c3Topic?'chosen':''}" aria-pressed="${i===c3Topic}" onclick="c3Topic=${i};renderC3Home()"><span class="b1-code">${c3Codes[i]}</span><span class="b1-topic-copy"><strong>${c3Topics[i]}</strong><small>${c3TopicDescriptions[i]}</small></span><span class="circle">${i===c3Topic?icon(8,16):''}</span></button>`).join('')}</section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===c3Level?'chosen':''}" aria-pressed="${i===c3Level}" onclick="c3Level=${i};renderC3Home()"><span class="circle">${i===c3Level?icon(8,16):''}</span><span class="tile" style="background:${c3Colors[i]};color:${c3Ink[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${c3Levels[i]}</strong><p>${c3Descriptions[i]}</p></button>`).join('')}</section>
 <div class="para-setting"><label for="c3-round">Aantal vragen per ronde</label><select id="c3-round" onchange="c3Round=Number(this.value);renderC3Home()"><option value="5" ${c3Round===5?'selected':''}>5 vragen</option><option value="10" ${c3Round===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${c3Round===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${c3Level} · ${c3Levels[c3Level]}</div><button class="start" onclick="startC3()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 ${c3Theory()}
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=30" target="_blank" rel="noopener">syllabus MAW vwo 2027, C3 (11.1–11.4, p. 30–32)</a>. De onderwerpen zijn didactisch geordend. De casussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function c3Theory(){
 return `<div class="b1-theory">
 <details class="para-detail"><summary>11.1 · Maatschappelijke en politieke conflicten</summary>
 <p><strong>Kernconcept conflict:</strong> ${c3Escape(data.find(x=>x.name==='Conflict').def)}</p>
 <dl class="b1-dimensions"><dt>Microniveau</dt><dd>Conflicten tussen personen in directe interactie.</dd><dt>Mesoniveau</dt><dd>Conflicten tussen groepen en organisaties.</dd><dt>Macroniveau</dt><dd>Conflicten op het niveau van de samenleving en de internationale verhoudingen.</dd><dt>Latent conflict</dt><dd>Een belangentegenstelling die nog niet openlijk zichtbaar is.</dd><dt>Manifest conflict</dt><dd>Een conflict waarbij actoren zichtbaar conflictgedrag vertonen.</dd></dl>
 <p>Politieke conflicten hebben betrekking op de gewenste inrichting van de samenleving of wereldorde en de koers van het beleid. Zowel materiële belangen (zoals geld) als niet-materiële belangen en waarden (zoals privacy) kunnen een rol spelen.</p></details>
 <details class="para-detail"><summary>11.1 · Conflicten vanuit de vier paradigma’s</summary>
 <dl class="b1-dimensions"><dt>Functionalisme</dt><dd>De samenleving is een systeem van onderdelen die bijdragen aan orde en stabiliteit. Conflict is een verstoring van het functioneren van relaties en kan de orde bedreigen. Herstel van de samenwerking draagt bij aan stabiliteit.</dd><dt>Conflictparadigma</dt><dd>De samenleving is een arena van ongelijke machtsverhoudingen, concurrerende belangen en strijd om hulpbronnen of invloed. Conflict kan de motor zijn van maatschappelijke verandering.</dd><dt>Marx</dt><dd>Een stroming binnen het conflictparadigma: ongelijke bezitsverhoudingen tussen de bezitters en niet-bezitters van productiemiddelen leiden tot tegengestelde belangen en klassenstrijd.</dd><dt>Huntington</dt><dd>Een andere conflictgerichte stroming: uiteenlopende sociale en culturele verschillen (bijvoorbeeld etnisch, religieus of politiek) kunnen bijdragen aan conflicten. Dat betekent niet dat culturele verschillen automatisch tot conflict leiden.</dd><dt>Sociaalconstructivisme</dt><dd>Onderzoekt de betekenis die verschillende actoren in interactie geven aan elkaars gedragingen in conflict- en samenwerkingssituaties.</dd><dt>Rationele actor</dt><dd>Onderzoekt de doelgerichte afwegingen van actoren met tegengestelde belangen: hoe gaan zij met elkaar om, welke alternatieven kiezen zij en wanneer is een oplossing of samenwerking aantrekkelijk?</dd></dl></details>
 <details class="para-detail"><summary>11.2 · Vormen en oorzaken van internationale conflicten</summary>
 <p>Een <strong>intrastatelijk conflict</strong> speelt binnen één staat; een <strong>interstatelijk conflict</strong> tussen staten. Conflicten kunnen geweldloos of gewelddadig zijn. Mogelijke oorzaken: etnisch, religieus, ideologisch, territoriaal, politiek, economisch en ecologisch. Meerdere oorzaken kunnen samenspelen; het label dat aan een conflict wordt gegeven kan andere oorzaken verhullen.</p>
 <p>Bij intrastatelijke conflicten kan de overheid niet door alle partijen worden erkend of haar geweldsmonopolie niet effectief handhaven. Door globalisering en internationale interdependentie kunnen binnenlandse conflicten gevolgen hebben buiten de landsgrenzen, bijvoorbeeld voor migratie, handel en internationale veiligheid. Dat maakt ze niet automatisch interstatelijk.</p></details>
 <details class="para-detail"><summary>11.2 · Internationale conflictoplossing</summary>
 <p>Voorbeelden van middelen waarmee staten en internationale organisaties conflicten proberen op te lossen of te beïnvloeden:</p>
 <dl class="b1-dimensions"><dt>Overleg en onderhandelingen</dt><dd>Partijen zoeken zelf of met bemiddeling naar afspraken.</dd><dt>Waarnemers</dt><dd>Onafhankelijke observatie en rapportage, bijvoorbeeld over de naleving van een akkoord.</dd><dt>Diplomatieke druk en publieke opinie</dt><dd>Invloed via diplomatieke contacten en standpunten of publieke steun.</dd><dt>Economische sancties</dt><dd>Economische drukmiddelen om een actor tot bepaald gedrag te bewegen.</dd><dt>Internationale rechtspraak</dt><dd>Een bevoegd internationaal gerecht behandelt het juridische geschil.</dd><dt>Interventie</dt><dd>Ingrijpen van buitenlandse staten of internationale organisaties; vaak worden eerst niet-gewelddadige middelen geprobeerd.</dd></dl>
 <p>De meest geschikte aanpak hangt af van partijen, oorzaken, omstandigheden en bevoegdheden. Er is geen vaste volgorde die in ieder conflict geldt.</p></details>
 <details class="para-detail"><summary>11.3 · Maatschappelijke en politieke samenwerking</summary>
 <p><strong>Kernconcept samenwerking:</strong> ${c3Escape(data.find(x=>x.name==='Samenwerking').def)}</p>
 <p>Samenwerking kan kort of langdurig zijn en berusten op formele of informele afspraken. Redenen zijn het benutten van elkaars sterke punten, samen meer bereiken, gedeelde waarden en belangen, interdependentie of dwang. Samenwerking kan sociale cohesie versterken en conflicten helpen oplossen of voorkomen.</p></details>
 <details class="para-detail"><summary>11.3 · Voorwaarden voor samenwerking</summary>
 <dl class="b1-dimensions"><dt>Onderling vertrouwen</dt><dd>Verwachten dat partners afspraken naleven.</dd><dt>Wederzijdse acceptatie</dt><dd>Elkaar als gesprekspartner erkennen en respecteren.</dd><dt>Compromisbereidheid</dt><dd>Bereid zijn een deel van de eigen wensen op te geven voor een gezamenlijke uitkomst.</dd><dt>Autonomie</dt><dd>Zelfstandig kunnen beslissen. Bij samenwerking leveren partijen vaak een deel hiervan in.</dd><dt>Overleg en heldere afspraken</dt><dd>Bereid zijn met elkaar te overleggen en rollen, taken en verwachtingen duidelijk vast te leggen.</dd><dt>Asymmetrische interdependentie</dt><dd>Partijen hebben elkaar nodig, maar niet even sterk: de partij met meer alternatieven kan een sterkere onderhandelingspositie hebben.</dd></dl></details>
 <details class="para-detail"><summary>11.3 · Harmoniemodel en conflictmodel</summary>
 <p><strong>Harmoniemodel:</strong> nadruk op overlegcultuur en het streven naar consensus (breed gedragen overeenstemming). Meningsverschillen zijn mogelijk, maar partijen zoeken gezamenlijk naar een oplossing.</p>
 <p><strong>Conflictmodel:</strong> nadruk op belangenstrijd en inzet van strijdmiddelen, bijvoorbeeld lobby, media, protest of staking. Een compromis na onderhandeling of bemiddeling blijft mogelijk. De modellen verschillen in nadruk op overleg of strijd, niet in de afwezigheid van belangentegenstellingen.</p></details>
 <details class="para-detail"><summary>11.4 · Veiligheidsdilemma</summary>
 <p>Realistische theorieën gaan uit van internationale anarchie: er is geen overkoepelend gezag dat staten gegarandeerd beschermt. Staten streven naar eigen veiligheid. Een defensieve maatregel van staat A kan door B als dreiging worden ervaren, waarop B eigen maatregelen treft. Dat kan weer het gevoel van dreiging bij A versterken.</p>
 <p>Hierdoor kan afzonderlijk rationeel handelen leiden tot collectief meer onveiligheidsgevoelens. Overleg en wederzijds vertrouwen kunnen deze wisselwerking verminderen. Kanttekening: afschrikking kan volgens sommige onderzoekers juist aanvallen ontmoedigen doordat de verwachte kosten van een aanval groot worden; dit is geen garantie voor veiligheid.</p></details>
 <details class="para-detail"><summary>11.4 · Prisoner’s dilemma, collectieve actie en free-riders</summary>
 <p><strong>Prisoner’s dilemma:</strong> afzonderlijk rationele keuzes kunnen resulteren in een gezamenlijk slechtere uitkomst dan wederzijdse samenwerking. Het laat spanning tussen eigen of kortetermijnbelang en gemeenschappelijk of langetermijnbelang zien.</p>
 <p><strong>Collectieve-actieprobleem:</strong> een collectief goed vraagt inspanningen, maar afzonderlijke actoren kunnen het aantrekkelijk vinden die inspanningen aan anderen over te laten. <strong>Free-rider:</strong> profiteert van het gezamenlijke resultaat zonder passend bij te dragen. Bij veel actoren kan dit probleem extra groot zijn.</p>
 <p>Onderling vertrouwen, overleg, duidelijke afspraken en coördinatie (soms door een machtige staat) kunnen collectieve actie bevorderen.</p></details>
 </div>`;
}
function startC3(items=null){
 if(!activeStudyLevel(c3Level)){c3Home();return}
 c3Queue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===c3Level):shuffle(c3Pool()).slice(0,c3Round||c3Pool().length);
 if(!c3Queue.length){c3Home();return}
 c3Pos=0;c3Miss=[];c3Earned=0;c3Possible=0;header(6);c3Question();
}
function c3Question(){
 window.scrollTo(0,0);
 if(c3Pos>=c3Queue.length){c3Results();return}
 c3Current=c3Queue[c3Pos];if(!activeStudyQuestion(c3Current)){c3Home();return}c3Done=false;c3Revealed=false;
 const q=c3Current;
 const help=q.level===2?applicationHelp(q):'';
 const body=q.options?`<div id="c3-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="c3Choose(this)">${c3Escape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();c3ShowExample(false)">${applicationAnswerField(q,'c3')}<button type="submit" id="c3-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${c3Levels[q.level]}</b><button class="plain" onclick="c3Home()">Stoppen</button></div><progress value="${c3Pos}" max="${c3Queue.length}"></progress><div class="row between muted"><span>Vraag ${c3Pos+1} van ${c3Queue.length}</span><span id="c3-score">${c3ScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${c3Codes[q.topic]} · ${c3Topics[q.topic]}${q.source?' · Fictieve casus':''}</span></div>${q.source?`<div class="para-source">${c3Escape(q.source)}</div>`:''}<h2>${c3Escape(q.prompt)}</h2>${body}<div id="c3-response" aria-live="polite"></div><button type="button" class="plain" id="c3-skip" onclick="c3Skip()">Ik weet het niet</button></section></div>`;
}
function c3ScoreText(){return `${c3Pos+(c3Done?1:0)-c3Miss.length} ${c3Level===2?'volledig (zelf)':'goed'}`}
function c3Choose(button){
 if(c3Done||c3Revealed)return;
 const ok=Number(button.dataset.key)===c3Current.correct;
 document.querySelectorAll('#c3-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c3Current.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 c3ClosedFeedback(ok);
}
function c3ClosedFeedback(ok){
 const q=c3Current;
 $('#c3-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${c3Escape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${c3Escape(q.explanation)}</p></div>`;
 c3Record(ok?1:0,1);
}
function c3Skip(){
 if(c3Done||c3Revealed)return;
 if(!c3Current.options){c3ShowExample(true);return}
 document.querySelectorAll('#c3-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c3Current.correct)b.classList.add('good')});
 c3ClosedFeedback(false);
}
function c3ShowExample(skipped){
 if(c3Done||c3Revealed)return;
 const answer=$('#c3-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=c3Current;c3Revealed=true;answer.disabled=true;applicationFreezeAnswer(q,'c3');$('#c3-compare').hidden=true;$('#c3-skip').hidden=true;
 $('#c3-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${applicationModelMarkup(q)}</p><h3>Korte uitleg</h3><p>${c3Escape(q.explanation)}</p></div>${skipped?'':`<div id="c3-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="c3-criterion-${i}"> ${c3Escape(c)}</label>`).join('')}<button class="start" onclick="c3AssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)c3Record(0,q.criteria.length);
 else $('#c3-selfcheck input').focus();
}
function c3AssessOpen(){
 if(c3Done||!c3Revealed)return;
 const checks=[...document.querySelectorAll('#c3-selfcheck input')],points=checks.filter(c=>c.checked).length,max=c3Current.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#c3-selfcheck button').hidden=true;
 $('#c3-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 c3Record(points,max);
}
function c3Record(points,max){
 if(c3Done)return;c3Done=true;c3Earned+=points;c3Possible+=max;if(points!==max)c3Miss.push(c3Current);
 c3Stats[c3Current.id]={points,max};try{localStorage.mawC3_2027=JSON.stringify(c3Stats)}catch{}
 $('#c3-skip').hidden=true;$('#c3-score').textContent=c3ScoreText();$('.para-quiz progress').value=c3Pos+1;
 $('#c3-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="c3Pos++;c3Question()">${c3Pos+1===c3Queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function c3Results(){
 const missed=c3Miss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${c3Level} · ${c3Levels[c3Level]}</span><h1>Ronde afgerond!</h1><p>${c3Queue.length-missed} van de ${c3Queue.length} vragen ${c3Level>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startC3(c3Miss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="c3Home()">Nieuwe ronde kiezen</button><button onclick="domainHome('C')">Domein C – Verhouding</button></div></section>`;
}
function c3ProgressMarkup(){
 return `<h2>C3 – Internationale conflicten en samenwerking</h2><p>Domein C. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=c3Levels[i],bank=c3Bank.filter(q=>q.level===i);const scored=bank.filter(q=>c3Stats[q.id]);const good=scored.filter(q=>c3Stats[q.id].points===c3Stats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${c3TopicOrder.map(j=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>c3Stats[q.id]&&c3Stats[q.id].points===c3Stats[q.id].max).length;return `<li>${c3Topics[j]}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryC3(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryC3(i){if(!activeStudyLevel(i)){c3Home();return}c3Level=i;c3Topic=-1;startC3(c3Bank.filter(q=>q.level===i&&c3Stats[q.id]&&c3Stats[q.id].points!==c3Stats[q.id].max))}
