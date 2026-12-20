// C2 – Macht en gezag – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const c2Escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const c2Colors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const c2Ink=['#6740d6','#128365','#aa640d','#c24177'];
let c2Level=1,c2Topic=-1,c2Round=10,c2Stats={},c2Queue=[],c2Pos=0,c2Current=null,c2Done=false,c2Revealed=false,c2Earned=0,c2Possible=0,c2Miss=[];
try{c2Stats=JSON.parse(localStorage.mawC2_2027||'{}')||{}}catch{}
function c2Pool(){return c2Bank.filter(q=>activeStudyQuestion(q)&&q.level===c2Level&&(c2Topic<0||q.topic===c2Topic))}
function c2Home(){header(6);renderC2Home()}
function renderC2Home(){
 if(!activeStudyLevel(c2Level))c2Level=1;
 const total=c2Pool().length,count=c2Round?Math.min(c2Round,total):total;
 main.innerHTML=`${backLink('Domein C – Verhouding',"domainHome('C')")}<section class="hero"><div><span class="tag">${icon(3,21)} Examendomeinen · C – Verhouding</span><h1>C2 – Macht en gezag</h1><p>Oefen met machtsverhoudingen, bronnen van macht en gezag, onderzoek en politieke besluitvorming.</p></div></section>
 <h2>Kies je onderwerp</h2><button class="pill ${c2Topic<0?'chosen':''}" aria-pressed="${c2Topic<0}" onclick="c2Topic=-1;renderC2Home()">${icon(10,17)} Alle onderwerpen</button>
 <section class="b1-topics" aria-label="Oefenonderwerpen uit de syllabus">${c2TopicOrder.map(i=>`<button class="b1-topic ${i===c2Topic?'chosen':''}" aria-pressed="${i===c2Topic}" onclick="c2Topic=${i};renderC2Home()"><span class="b1-code" ${c2Codes[i]==='Bijl. 5'?'style="font-size:11px;text-align:center"':''}>${c2Codes[i]}</span><span class="b1-topic-copy"><strong>${c2Topics[i]}</strong><small>${c2TopicDescriptions[i]}</small></span><span class="circle">${i===c2Topic?icon(8,16):''}</span></button>`).join('')}</section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===c2Level?'chosen':''}" aria-pressed="${i===c2Level}" onclick="c2Level=${i};renderC2Home()"><span class="circle">${i===c2Level?icon(8,16):''}</span><span class="tile" style="background:${c2Colors[i]};color:${c2Ink[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${c2Levels[i]}</strong><p>${c2Descriptions[i]}</p></button>`).join('')}</section>
 <div class="para-setting"><label for="c2-round">Aantal vragen per ronde</label><select id="c2-round" onchange="c2Round=Number(this.value);renderC2Home()"><option value="5" ${c2Round===5?'selected':''}>5 vragen</option><option value="10" ${c2Round===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${c2Round===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${c2Level} · ${c2Levels[c2Level]}</div><button class="start" onclick="startC2()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 ${c2Theory()}
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=27" target="_blank" rel="noopener">syllabus MAW vwo 2027, C2 (10.1–10.2, p. 27–29)</a>. De onderwerpen zijn didactisch geordend. De onderdelen met het label Bijl. 5 behandelen politieke besluitvorming uit bijlage 5 (p. 85–87), waarnaar 10.1 verwijst. De casussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function c2Theory(){
 const official=name=>c2Escape(data.find(d=>d.name===name).def);
 return `<div class="b1-theory">
 <details class="para-detail"><summary>10.1 · Macht en machtsverhoudingen</summary>
 <p><strong>Macht (syllabusdefinitie):</strong> ${official('Macht')}</p>
 <p>Macht is relationeel: de macht van een actor bestaat in relatie tot anderen. In een asymmetrische relatie hebben actoren ongelijke mogelijkheden om hun doelen te bereiken en elkaars handelen te beïnvloeden. Macht komt voor op micro- (personen), meso- (groepen, organisaties, instituties) en macroniveau (maatschappij, staten en internationale machtsblokken).</p>
 <dl class="b1-dimensions"><dt>Formele macht</dt><dd>Macht die is vastgelegd in wetten, contracten of formele afspraken.</dd><dt>Informele macht</dt><dd>Macht die niet formeel is vastgelegd, bijvoorbeeld door kennis, vaardigheden, traditie of charisma.</dd><dt>Machtsevenwicht</dt><dd>De belangrijkste actoren hebben ongeveer evenveel macht en kunnen elkaar niet eenvoudig hun wil opleggen.</dd><dt>Hegemonie</dt><dd>Machtsoverwicht van een actor of groep.</dd><dt>Machtsvacuüm</dt><dd>Een situatie waarin bestaande gezags- of machtsstructuren wegvallen en niemand de ontstane machtsruimte voldoende beheerst.</dd></dl>
 <p>Machtsongelijkheid kan leiden tot conflict, maar dat is niet onvermijdelijk. Een actor hoeft het vermogen om macht uit te oefenen niet werkelijk te benutten om macht te hebben.</p></details>
 <details class="para-detail"><summary>10.1 · Machtsbronnen en politieke macht</summary>
 <dl class="b1-dimensions"><dt>Economische bronnen</dt><dd>Geld, bezit, productiemiddelen of een dominante positie in handelsnetwerken.</dd><dt>Cognitieve bronnen</dt><dd>Waardevolle kennis, expertise en informatie.</dd><dt>Politieke bronnen</dt><dd>Wetten, formele bevoegdheden, juridische en fysieke dwangmiddelen.</dd><dt>Affectieve bronnen</dt><dd>Charisma en het vermogen om via emotionele betrokkenheid invloed te hebben.</dd></dl>
 <p><strong>Politieke macht:</strong> het vermogen politieke besluitvorming te beïnvloeden. De overheid en volksvertegenwoordiging hebben formeel vastgelegde bevoegdheden, maar ook actoren zonder formele politieke functie kunnen politieke macht hebben.</p>
 <p><strong>Let op:</strong> de indeling in vier machtsbronnen is niet dezelfde als de indeling in vier soorten hulpbronnen bij sociale ongelijkheid (C1). Benoem bij toepassing steeds de hulpbron, het doel en de beïnvloeding van de handelingsmogelijkheden van anderen.</p></details>
 <details class="para-detail"><summary>10.1 · Gezag en legitimiteit</summary>
 <p><strong>Gezag (syllabusdefinitie):</strong> ${official('Gezag')}</p>
 <p>Gezag bestaat wanneer degene die macht heeft én degenen die de invloed aanvaarden die machtsuitoefening rechtmatig vinden. Zij accepteren de beslissingen vrijwillig vanuit die erkenning, niet slechts uit angst voor dwang. Formele bevoegdheid is niet automatisch gezag: twee mensen met dezelfde bevoegdheid kunnen verschillen in gezag.</p>
 <dl class="b1-dimensions"><dt>Kwaliteiten</dt><dd>Erkende deskundigheid, integriteit of andere eigenschappen.</dd><dt>Positie</dt><dd>De als rechtmatig erkende rol of functie die iemand inneemt.</dd><dt>Prestaties</dt><dd>Erkende resultaten of successen.</dd></dl>
 <p>Gezag moet vaak worden opgebouwd en behouden. Verlies van vertrouwen kan gezag aantasten. Politiek gezag kan het gebruik van dwang verminderen, de stabiliteit van een regering vergroten en de internationale positie van een staat versterken.</p></details>
 <details class="para-detail"><summary>10.1 · Polity, politics en policy</summary>
 <dl class="b1-dimensions"><dt>Polity</dt><dd>De politieke gemeenschap, instituties en formele en informele structuren; bijvoorbeeld de samenstelling en bevoegdheden van de gemeenteraad.</dd><dt>Politics</dt><dd>Het politieke proces van belangenafweging, strijd, onderhandeling en besluitvorming; bijvoorbeeld een raadsdebat.</dd><dt>Policy</dt><dd>De inhoud van het beleid: doelen en middelen; bijvoorbeeld een vastgesteld woningbouwplan.</dd></dl>
 <p>Een situatie kan meerdere aspecten bevatten. Let op het concrete onderdeel waarnaar wordt gevraagd. Zie ook bijlage 5.</p></details>
 <details class="para-detail"><summary>10.2 · De vier paradigma’s en hypothesen</summary>
 <dl class="b1-dimensions"><dt>Functionalisme</dt><dd>Macht en gezag dragen bij aan orde, integratie, sociale cohesie en het voortbestaan van het systeem. Instituties zijn wederzijds afhankelijk en vervullen gemeenschappelijke behoeften.</dd><dt>Conflictparadigma</dt><dd>Wie trekt aan de touwtjes? Ongelijke verdeling van bezit, productiemiddelen, prestige en andere machtsbronnen kan leiden tot strijd tussen meer en minder machtige actoren.</dd><dt>Sociaalconstructivisme</dt><dd>Macht en gezag hangen samen met de betekenis die actoren aan de machtsverhouding geven. Als machtsuitoefening als gerechtvaardigd wordt gezien, kan macht gezag worden. Ideologische argumenten kunnen helpen macht te legitimeren.</dd><dt>Rationele actor</dt><dd>De aandacht gaat naar doelgerichte handelende actoren binnen sociale en politieke structuren; zij maken afwegingen en geven met hun herhaalde keuzes vorm aan institutionele patronen. Ook erkenning van gezag kan worden bestudeerd vanuit de verwachte baten en kosten van handelen.</dd></dl>
 <p><strong>Hypothese:</strong> formuleer vanuit het gevraagde paradigma een toetsbare verwachte samenhang tussen verschijnselen, bijvoorbeeld: hoe meer burgers besluiten van de raad als rechtmatig ervaren, des te vaker zij die besluiten vrijwillig opvolgen (sociaalconstructivisme).</p></details>
 <details class="para-detail"><summary>10.2 · Onderzoeksmethoden voor macht</summary>
 <dl class="b1-dimensions"><dt>Besluitvormingsmethode</dt><dd>Onderzoekers volgen besluitvorming, brengen de inbreng van actoren in kaart en onderzoeken wiens wensen gerealiseerd worden.</dd><dt>Positiemethode</dt><dd>Onderzoekers inventariseren formele posities en netwerken, zoals lidmaatschappen, leidinggevende functies en relaties binnen internationale organisaties.</dd><dt>Uitkomstenmethode</dt><dd>Onderzoekers inventariseren de machtsbronnen waarover actoren beschikken, bijvoorbeeld economische ontwikkeling, infrastructuur, ligging, bevolking, organisatie en defensiecapaciteit van staten. Ondanks de naam kijkt deze methode naar beschikbare hulpbronnen, niet naar wie in een besluit zijn zin krijgt.</dd></dl>
 <p>Deze beschrijvende methoden geven verschillende soorten informatie over macht. Bij elke methode kun je afvragen wat buiten beeld blijft; een beschikbare hulpbron garandeert bijvoorbeeld geen succesvolle inzet.</p></details>
 <details class="para-detail"><summary>10.2 · Law of anticipated reactions</summary>
 <p>Actoren stemmen hun gedrag soms vooraf af op de verwachte reactie van een machtigere actor. Een voorstel kan worden aangepast of nooit op de agenda komen, zonder dat de machtigere actor zichtbaar ingrijpt.</p>
 <p>Dit is kritiek op de besluitvormingsmethode: die kan macht missen als zij alleen zichtbaar uitgeoefende macht en gerealiseerde wensen binnen het besluitvormingsproces onderzoekt. Macht is een vermogen en werkt ook via anticipatie.</p></details>
 <details class="para-detail"><summary>Bijlage 5 · Het systeemmodel</summary>
 <dl class="b1-dimensions"><dt>Input (invoer)</dt><dd>Eisen, wensen en steun uit de samenleving. Poortwachters, zoals media, partijen en pressiegroepen, beïnvloeden welke eisen de agenda bereiken.</dd><dt>Conversie (omzetting)</dt><dd>Politieke agendavorming: besluiten om een probleem aan te pakken; beleidsvoorbereiding: informatie, adviezen en alternatieven verzamelen, belangen afwegen; beleidsbepaling: een beslissing over het beleid nemen.</dd><dt>Output (uitvoer)</dt><dd>Politieke besluiten en maatregelen; de uitvoering ervan gebeurt vaak door ambtenaren.</dd><dt>Feedback (terugkoppeling)</dt><dd>Reacties en evaluaties van beleid kunnen leiden tot nieuwe input.</dd></dl>
 <p>Agendavorming wordt onder meer beïnvloed door omvang en urgentie van het probleem, emoties, frequentie, haalbaarheid, poortwachters en ruimte op de agenda. De interne omgeving omvat demografische, ecologische, economische, culturele, technologische en sociale ontwikkelingen. De externe omgeving bestaat onder meer uit internationale betrekkingen en overdracht van bevoegdheden.</p></details>
 <details class="para-detail"><summary>Bijlage 5 · Barrièremodel</summary>
 <p>De nadruk ligt op belangenstrijd en macht. <strong>Realisatiemacht</strong> is het vermogen om beleid of een volgende stap te realiseren. <strong>Hindermacht</strong> is het vermogen om beleid of een volgende stap te blokkeren.</p>
 <ol><li>Een probleem als politiek probleem erkennen.</li><li>Wensen afwegen en prioriteit toekennen.</li><li>Beslissen over een beleidsmatige oplossing.</li><li>Besluiten uitvoeren.</li></ol>
 <p>Pressiegroepen, partijen, media en burgers spelen vaak een rol bij de eerste barrière; volksvertegenwoordiging, regering en ambtenaren bij afweging en besluiten; ambtenaren bij uitvoering. De betrokken actoren kunnen per situatie verschillen.</p></details>
 <details class="para-detail"><summary>Bijlage 5 · Actoren en media bij politieke besluitvorming</summary>
 <p>Politieke partijen streven via verkiezingen naar politieke macht en moeten uiteenlopende belangen afwegen. Pressiegroepen behartigen deelbelangen en beïnvloeden beleid zonder kandidaten te stellen. Beide verbinden burgers en overheid. Een pressiegroep kan veranderen in een single-issuepartij.</p>
 <p>Ambtenaren bereiden beleid voor, voeren het uit en leggen besluiten uit; specialistische kennis en continuïteit geven hun invloed. Media selecteren welke onderwerpen aandacht krijgen, kunnen als poortwachter functioneren en hebben invloed op agendavorming.</p>
 <dl class="b1-dimensions"><dt>Mediahype</dt><dd>Een sterke nieuwspiek waarbij berichtgeving vanuit één centrale definitie van een situatie steeds meer vergelijkbare gebeurtenissen en bijbehorend nieuws benadrukt.</dd><dt>Personalisering</dt><dd>Meer nadruk op individuele politici dan op partijen en standpunten.</dd><dt>Framing</dt><dd>Door bepaalde aspecten te benadrukken een interpretatiekader voor een onderwerp beïnvloeden.</dd><dt>Issue-ownership</dt><dd>Het streven om als politieke actor sterk met een thema geassocieerd te worden.</dd></dl>
 <p>Commercialisering en concurrentie beïnvloeden de werking van het medialandschap.</p></details>
 <details class="para-detail"><summary>Bijlage 5 · Stromenmodel</summary>
 <p>Het stromenmodel legt de nadruk op het moment waarop drie relatief zelfstandige stromen bij elkaar komen: de <strong>partijenstroom</strong> (politieke beslissers en steun), de <strong>oplossingenstroom</strong> (beschikbare beleidsideeën) en de <strong>problemenstroom</strong> (problemen die aandacht krijgen). Bij een <em>window of opportunity</em> raken de stromen gekoppeld en kan beleidswijziging plaatsvinden.</p>
 <p>Vergelijk: het systeemmodel gaat over de omzetting van input naar output en feedback; het barrièremodel over machtsstrijd bij drempels; het stromenmodel over koppeling en timing.</p></details>
 </div>`;
}
function startC2(items=null){
 if(!activeStudyLevel(c2Level)){c2Home();return}
 c2Queue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===c2Level):shuffle(c2Pool()).slice(0,c2Round||c2Pool().length);
 if(!c2Queue.length){c2Home();return}
 c2Pos=0;c2Miss=[];c2Earned=0;c2Possible=0;header(6);c2Question();
}
function c2Question(){
 window.scrollTo(0,0);
 if(c2Pos>=c2Queue.length){c2Results();return}
 c2Current=c2Queue[c2Pos];if(!activeStudyQuestion(c2Current)){c2Home();return}c2Done=false;c2Revealed=false;
 const q=c2Current;
 const help=q.level===2?`<details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol><li>Benoem het gevraagde begrip, de machtsbron, de methode of de theorie en het relevante uitgangspunt.</li><li>Haal een concreet gegeven uit de bron.</li><li>Leg uit hoe het brongegeven bij het begrip of de theorie past. Maak bij macht de hulpbron, het doel en de veranderde handelingsmogelijkheden concreet; formuleer een toetsbare verwachting als er om een hypothese wordt gevraagd.</li></ol></details>`:'';
 const body=q.options?`<div id="c2-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="c2Choose(this)">${c2Escape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();c2ShowExample(false)"><label class="para-label" for="c2-answer">Jouw antwoord</label><textarea id="c2-answer" maxlength="3000" required placeholder="Schrijf hier je antwoord…"></textarea><button type="submit" id="c2-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${c2Levels[q.level]}</b><button class="plain" onclick="c2Home()">Stoppen</button></div><progress value="${c2Pos}" max="${c2Queue.length}"></progress><div class="row between muted"><span>Vraag ${c2Pos+1} van ${c2Queue.length}</span><span id="c2-score">${c2ScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${c2Codes[q.topic]} · ${c2Topics[q.topic]}${q.source?' · Fictieve casus':''}</span></div>${q.source?`<div class="para-source">${c2Escape(q.source)}</div>`:''}<h2>${c2Escape(q.prompt)}</h2>${body}<div id="c2-response" aria-live="polite"></div><button type="button" class="plain" id="c2-skip" onclick="c2Skip()">Ik weet het niet</button></section></div>`;
}
function c2ScoreText(){return `${c2Pos+(c2Done?1:0)-c2Miss.length} ${c2Level===2?'volledig (zelf)':'goed'}`}
function c2Choose(button){
 if(c2Done||c2Revealed)return;
 const ok=Number(button.dataset.key)===c2Current.correct;
 document.querySelectorAll('#c2-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c2Current.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 c2ClosedFeedback(ok);
}
function c2ClosedFeedback(ok){
 const q=c2Current;
 $('#c2-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${c2Escape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${c2Escape(q.explanation)}</p></div>`;
 c2Record(ok?1:0,1);
}
function c2Skip(){
 if(c2Done||c2Revealed)return;
 if(!c2Current.options){c2ShowExample(true);return}
 document.querySelectorAll('#c2-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c2Current.correct)b.classList.add('good')});
 c2ClosedFeedback(false);
}
function c2ShowExample(skipped){
 if(c2Done||c2Revealed)return;
 const answer=$('#c2-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=c2Current;c2Revealed=true;answer.disabled=true;$('#c2-compare').hidden=true;$('#c2-skip').hidden=true;
 $('#c2-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${c2Escape(q.model)}</p><h3>Korte uitleg</h3><p>${c2Escape(q.explanation)}</p></div>${skipped?'':`<div id="c2-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="c2-criterion-${i}"> ${c2Escape(c)}</label>`).join('')}<button class="start" onclick="c2AssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)c2Record(0,q.criteria.length);
 else $('#c2-selfcheck input').focus();
}
function c2AssessOpen(){
 if(c2Done||!c2Revealed)return;
 const checks=[...document.querySelectorAll('#c2-selfcheck input')],points=checks.filter(c=>c.checked).length,max=c2Current.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#c2-selfcheck button').hidden=true;
 $('#c2-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 c2Record(points,max);
}
function c2Record(points,max){
 if(c2Done)return;c2Done=true;c2Earned+=points;c2Possible+=max;if(points!==max)c2Miss.push(c2Current);
 c2Stats[c2Current.id]={points,max};try{localStorage.mawC2_2027=JSON.stringify(c2Stats)}catch{}
 $('#c2-skip').hidden=true;$('#c2-score').textContent=c2ScoreText();$('.para-quiz progress').value=c2Pos+1;
 $('#c2-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="c2Pos++;c2Question()">${c2Pos+1===c2Queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function c2Results(){
 const missed=c2Miss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${c2Level} · ${c2Levels[c2Level]}</span><h1>Ronde afgerond!</h1><p>${c2Queue.length-missed} van de ${c2Queue.length} vragen ${c2Level>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startC2(c2Miss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="c2Home()">Nieuwe ronde kiezen</button><button onclick="domainHome('C')">Domein C – Verhouding</button></div></section>`;
}
function c2ProgressMarkup(){
 return `<h2>C2 – Macht en gezag</h2><p>Domein C. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=c2Levels[i],bank=c2Bank.filter(q=>q.level===i);const scored=bank.filter(q=>c2Stats[q.id]);const good=scored.filter(q=>c2Stats[q.id].points===c2Stats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${c2TopicOrder.map(j=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>c2Stats[q.id]&&c2Stats[q.id].points===c2Stats[q.id].max).length;return `<li>${c2Topics[j]}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryC2(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryC2(i){if(!activeStudyLevel(i)){c2Home();return}c2Level=i;c2Topic=-1;startC2(c2Bank.filter(q=>q.level===i&&c2Stats[q.id]&&c2Stats[q.id].points!==c2Stats[q.id].max))}
