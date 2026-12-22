// C5 – Buitenlands beleid – oefeningen; de beoordeling van open antwoorden is zelfbeoordeling.
const c5Escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const c5Colors=['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'];
const c5Ink=['#6740d6','#128365','#aa640d','#c54177'];
let c5Level=1,c5Topic=-1,c5Round=10,c5Stats={},c5Queue=[],c5Pos=0,c5Current=null,c5Done=false,c5Revealed=false,c5Earned=0,c5Possible=0,c5Miss=[];
try{c5Stats=JSON.parse(localStorage.mawC5_2027||'{}')||{}}catch{}
function c5Pool(){return c5Bank.filter(q=>activeStudyQuestion(q)&&q.level===c5Level&&(c5Topic<0||q.topic===c5Topic))}
function c5Home(){header(6);renderC5Home()}
function renderC5Home(){
 if(!activeStudyLevel(c5Level))c5Level=1;
 const total=c5Pool().length,count=c5Round?Math.min(c5Round,total):total;
 main.innerHTML=`${backLink('Domein C – Verhouding',"domainHome('C')")}<section class="hero"><div><span class="tag">${icon(3,21)} Examendomeinen · C – Verhouding</span><h1>C5 – Buitenlands beleid</h1><p>Oefen met internationale samenwerking, de VN, de NAVO en de EU, en de positie en het buitenlandbeleid van Nederland.</p></div></section>
 <h2>Kies je onderwerp</h2><button class="pill ${c5Topic<0?'chosen':''}" aria-pressed="${c5Topic<0}" onclick="c5Topic=-1;renderC5Home()">${icon(10,17)} Alle onderwerpen</button>
 <section class="b1-topics" aria-label="Oefenonderwerpen uit de syllabus">${c5TopicOrder.map(i=>`<button class="b1-topic ${i===c5Topic?'chosen':''}" aria-pressed="${i===c5Topic}" onclick="c5Topic=${i};renderC5Home()"><span class="b1-code">${c5Codes[i]}</span><span class="b1-topic-copy"><strong>${c5Topics[i]}</strong><small>${c5TopicDescriptions[i]}</small></span><span class="circle">${i===c5Topic?icon(8,16):''}</span></button>`).join('')}</section>
 <h2>Kies je niveau</h2><section class="grid para-grid three-levels">${[1,2,3].map(i=>i===3?pendingExamLevel():`<button class="level ${i===c5Level?'chosen':''}" aria-pressed="${i===c5Level}" onclick="c5Level=${i};renderC5Home()"><span class="circle">${i===c5Level?icon(8,16):''}</span><span class="tile" style="background:${c5Colors[i]};color:${c5Ink[i]}">${icon(4+i,27)}</span><small>Niveau ${i}</small><strong>${c5Levels[i]}</strong><p>${c5Descriptions[i]}</p></button>`).join('')}</section>
 <div class="para-setting"><label for="c5-round">Aantal vragen per ronde</label><select id="c5-round" onchange="c5Round=Number(this.value);renderC5Home()"><option value="5" ${c5Round===5?'selected':''}>5 vragen</option><option value="10" ${c5Round===10?'selected':''}>10 vragen (of alle beschikbare)</option><option value="0" ${c5Round===0?'selected':''}>Alle beschikbare vragen</option></select></div>
 <div class="row actions"><div class="row muted">${icon(0)} ${count} ${count===1?'vraag':'vragen'} · Niveau ${c5Level} · ${c5Levels[c5Level]}</div><button class="start" onclick="startC5()">${icon(9,17)} Start met oefenen</button></div>
 <h2>Wat moet je kennen en kunnen?</h2>
 ${c5Theory()}
 <p class="para-note">Gebaseerd op de <a href="https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=37" target="_blank" rel="noopener">syllabus MAW vwo 2027, C5 (13.1–13.3, p. 37–40)</a>. De onderwerpen zijn didactisch geordend. De casussen zijn fictief. Examenniveau is in ontwikkeling.</p>`;
}
function c5Theory(){
 return `<div class="b1-theory">
 <details class="para-detail"><summary>13.1 · Vormen van internationale samenwerking</summary>
 <p>Internationale samenwerking ontstaat ook tussen burgers, kennisinstellingen, bedrijven, gemeenten en provincies. Via deze grensoverschrijdende bindingen zijn staten met elkaar verbonden. Samenwerking biedt wederzijds voordeel en kan helpen problemen aan te pakken.</p>
 <dl class="b1-dimensions"><dt>Bilateraal</dt><dd>Samenwerking tussen twee staten.</dd><dt>Multilateraal</dt><dd>Samenwerking tussen meer dan twee staten.</dd><dt>Intergouvernementeel</dt><dd>Nationale regeringen behouden de beslissingsbevoegdheid; bij besluitvorming met consensus of unanimiteit kan een regering een besluit tegenhouden.</dd><dt>Supranationaal</dt><dd>Bevoegdheden zijn aan gezamenlijke bovenstatelijke organen overgedragen. Binnen die bevoegdheden kunnen besluiten lidstaten ook binden als zij tegenstemmen.</dd></dl>
 <p>Gebrek aan wederzijds vertrouwen en het collectieve-actieprobleem kunnen samenwerking hinderen: een staat kan proberen van een gezamenlijk resultaat te profiteren zonder zelf voldoende bij te dragen.</p></details>
 <details class="para-detail"><summary>13.1 · De Verenigde Naties (VN)</summary>
 <p>Een multilaterale, in de kern intergouvernementele organisatie. Lidstaten werken samen rond internationale veiligheid, internationaal recht, mensenrechten, economische en maatschappelijke ontwikkeling. De VN oefent invloed uit via financiering, kennis en verspreiding van ideeën.</p>
 <dl class="b1-dimensions"><dt>Algemene Vergadering</dt><dd>Een forum van VN-lidstaten; aanbevelende resoluties zijn doorgaans niet bindend voor hen.</dd><dt>Veiligheidsraad</dt><dd>Kan binnen zijn bevoegdheden voor internationale vrede en veiligheid bindende maatregelen vaststellen, zoals sancties. Die besluiten kunnen de handelingsruimte van staten beperken.</dd><dt>Vetorecht</dt><dd>Een permanent lid kan een inhoudelijk ontwerpbesluit blokkeren. Tegengestelde belangen en veto's kunnen het benutten van de bevoegdheden van de Veiligheidsraad belemmeren.</dd></dl></details>
 <details class="para-detail"><summary>13.1 · Internationale economische en regionale organisaties</summary>
 <dl class="b1-dimensions"><dt>IMF</dt><dd>Internationaal Monetair Fonds: bevordert financiële stabiliteit en kan landen met internationale betalingsproblemen financiering bieden.</dd><dt>Wereldbank</dt><dd>Ondersteunt onder meer economische en maatschappelijke ontwikkeling met financiering en kennis. Zowel IMF als Wereldbank kunnen invloed uitoefenen via het wel of niet beschikbaar stellen van financiële middelen en de voorwaarden die zij daaraan verbinden.</dd><dt>Wereldhandelsorganisatie (WTO)</dt><dd>Bevordert internationale handel, biedt een kader voor handelsregels en de beslechting van handelsgeschillen en beoogt handelsbarrières te verminderen. Landen kunnen onder voorwaarden daarnaast verdergaande handelsafspraken maken.</dd><dt>Regionale samenwerking</dt><dd>Naast de EU noemt de syllabus de Shanghai-samenwerkingsorganisatie, de Unie van Zuid-Amerikaanse Naties en de Economische Gemeenschap van West-Afrikaanse Staten als voorbeelden.</dd></dl></details>
 <details class="para-detail"><summary>13.2 · De positie van Nederland in het internationale krachtenveld</summary>
 <p>Nederland is historisch sterk op het buitenland georiënteerd. De economie is afhankelijk van invoer, uitvoer en wederzijdse investeringen. Internationale samenwerking dient daarnaast veiligheid, rechtsorde en andere maatschappelijke doelen. Als relatief kleine staat heeft Nederland belang bij betrouwbare betrekkingen en gezamenlijke regels die willekeur door grotere machten kunnen begrenzen.</p></details>
 <details class="para-detail"><summary>13.2.1 · NAVO en internationale veiligheid</summary>
 <p>De Nederlandse deelname aan de NAVO dient onder meer het voorkomen van oorlog en het verzekeren van nationale veiligheid. Collectieve verdediging is centraal: een gewapende aanval op een bondgenoot wordt als aanval op allen beschouwd; bondgenoten verlenen bijstand volgens de verdragsafspraken. Besluitvorming vindt plaats bij consensus; de NAVO is intergouvernementeel.</p>
 <p>De band met de VS speelde een centrale rol tijdens de Koude Oorlog. Daarna traden ook voormalige Warschaupactlanden toe en werden conflictpreventie, crisisbeheersing en stabiliteitsbevordering aanvullende taken. Afstemming met VN en EU is belangrijk. De EU beschikt niet over een eigen permanent leger; lidstaten kunnen nationale middelen voor gezamenlijke operaties beschikbaar stellen. Deelnemers en belangen van EU en NAVO vallen niet volledig samen. Sommige landen leggen meer nadruk op de trans-Atlantische relatie, andere op een zelfstandiger Europese rol. Ook de verdeling van defensiebijdragen kan spanning opleveren.</p>
 <p class="muted">De syllabus bevat enkele historische cijfers over defensie-uitgaven. Oefen hier het achterliggende vraagstuk van de verdeling van bijdragen, niet een actuele numerieke norm.</p></details>
 <details class="para-detail"><summary>13.2.2 · Europese integratie</summary>
 <p>Europese integratie is gericht op vrede en economische voorspoed. Samenwerking op steeds meer terreinen kan schaal- en handelsvoordelen opleveren en gaat tegelijk gepaard met overdracht of gezamenlijke uitoefening van nationale bevoegdheden. Nederland kan daardoor op bepaalde terreinen minder zelfstandig beslissen. De EU combineert supranationale en intergouvernementele besluitvorming, afhankelijk van het beleidsterrein.</p></details>
 <details class="para-detail"><summary>13.2.2 · De belangrijkste EU-instellingen</summary>
 <dl class="b1-dimensions"><dt>Europese Raad</dt><dd>Regeringsleiders of staatshoofden van de lidstaten, met de voorzitter van de Europese Raad en de voorzitter van de Commissie. Bepaalt de algemene beleidslijnen en prioriteiten, meestal bij consensus.</dd><dt>Raad van de Europese Unie</dt><dd>Nationale vakministers komen bijeen afhankelijk van het onderwerp. Samen met het Europees Parlement doorgaans medewetgever en begrotingsautoriteit. Besluit vaak met gekwalificeerde meerderheid; op sommige terreinen, bijvoorbeeld delen van het belasting- en buitenlands beleid, is unanimiteit vereist.</dd><dt>Europees Parlement</dt><dd>Elke vijf jaar rechtstreeks gekozen. Heeft drie hoofdtaken: wetgeving (op veel terreinen samen met de Raad), democratische controle (onder meer over de Commissie en haar benoeming/afkeuring) en begrotingsbevoegdheid samen met de Raad.</dd><dt>Europese Commissie</dt><dd>Onafhankelijk dagelijks bestuur met een commissaris uit elke lidstaat. Dient doorgaans wetsvoorstellen in bij Parlement en Raad, voert beleid uit binnen haar bevoegdheden en ziet toe op naleving.</dd><dt>Hof van Justitie van de Europese Unie</dt><dd>Rechterlijke instelling; zorgt samen met nationale rechters voor uniforme uitlegging en toepassing van EU-recht.</dd></dl>
 <p><strong>Let op:</strong> de Europese Raad, die de politieke richting bepaalt, is iets anders dan de Raad van de EU, die onder meer wetgeving behandelt. De Europese Raad is ook niet de Raad van Europa, een afzonderlijke internationale organisatie.</p></details>
 <details class="para-detail"><summary>13.3 · Buitenlands beleid: koopman en dominee</summary>
 <p>In de Grondwet is vastgelegd dat Nederland de ontwikkeling van de internationale rechtsorde bevordert. Dat dient ideële doelen én het belang van een relatief kleine, handelsgerichte staat bij duidelijke, betrouwbare internationale regels.</p>
 <dl class="b1-dimensions"><dt>Koopman</dt><dd>Nadruk op uitbreiding en bescherming van economische en handelsrelaties.</dd><dt>Dominee</dt><dd>Nadruk op mensenrechten, democratische waarden en ideële doelen, waaronder politieke en economische zelfbeschikking.</dd></dl>
 <p>De rollen kunnen botsen, bijvoorbeeld bij mensenrechtenkritiek op handelspartners, maar ook samengaan: een rechtvaardiger en stabielere rechtsorde kan handel bevorderen, terwijl economische welvaart mogelijkheden schept om ideële waarden te bevorderen.</p></details>
 <details class="para-detail"><summary>13.3 · Oriëntatie en investeringen in buitenlandbeleid</summary>
 <dl class="b1-dimensions"><dt>Atlantisch</dt><dd>Nadruk op de trans-Atlantische band, met name samenwerking met de VS via onder meer NAVO.</dd><dt>Europees</dt><dd>Nadruk op samenwerking met Europese partners, waaronder de EU.</dd><dt>Multilateraal</dt><dd>Nadruk op brede internationale samenwerking tussen meerdere staten, bijvoorbeeld in VN-verband.</dd></dl>
 <p>Deze oriëntaties kunnen elkaar overlappen. De politieke steun voor bijvoorbeeld verdergaande integratie of operaties buiten het NAVO-gebied kan veranderen. Nederland kan door financiële bijdragen, ontwikkelingssamenwerking, crisisbeheersing, vredesmissies en wederopbouw bijdragen aan gezamenlijke doelen en als relatief kleine staat zijn mogelijkheden om internationaal mee te praten vergroten. Dat is geen garantie voor zeggenschap.</p></details>
 </div>`;
}
function startC5(items=null){
 if(!activeStudyLevel(c5Level)){c5Home();return}
 c5Queue=items?items.filter(q=>activeStudyQuestion(q)&&q.level===c5Level):shuffle(c5Pool()).slice(0,c5Round||c5Pool().length);
 if(!c5Queue.length){c5Home();return}
 c5Pos=0;c5Miss=[];c5Earned=0;c5Possible=0;header(6);c5Question();
}
function c5Question(){
 window.scrollTo(0,0);
 if(c5Pos>=c5Queue.length){c5Results();return}
 c5Current=c5Queue[c5Pos];if(!activeStudyQuestion(c5Current)){c5Home();return}c5Done=false;c5Revealed=false;
 const q=c5Current;
 const help=q.level===2?applicationHelp(q):'';
 const body=q.options?`<div id="c5-options">${shuffle(q.options.map((o,i)=>({o,i}))).map(({o,i})=>`<button type="button" class="option" data-key="${i}" onclick="c5Choose(this)">${c5Escape(o)}</button>`).join('')}</div>`:`${help}<form onsubmit="event.preventDefault();c5ShowExample(false)">${applicationAnswerField(q,'c5')}<button type="submit" id="c5-compare" class="start">Vergelijk met het voorbeeldantwoord</button></form>`;
 main.innerHTML=`<div class="quiz para-quiz"><div class="row between"><b>Niveau ${q.level} · ${c5Levels[q.level]}</b><button class="plain" onclick="c5Home()">Stoppen</button></div><progress value="${c5Pos}" max="${c5Queue.length}"></progress><div class="row between muted"><span>Vraag ${c5Pos+1} van ${c5Queue.length}</span><span id="c5-score">${c5ScoreText()}</span></div><section class="panel"><div class="row between"><span class="para-focus">${c5Codes[q.topic]} · ${c5Topics[q.topic]}${q.source?' · Fictieve casus':''}</span></div>${q.source?`<div class="para-source">${c5Escape(q.source)}</div>`:''}<h2>${c5Escape(q.prompt)}</h2>${body}<div id="c5-response" aria-live="polite"></div><button type="button" class="plain" id="c5-skip" onclick="c5Skip()">Ik weet het niet</button></section></div>`;
}
function c5ScoreText(){return `${c5Pos+(c5Done?1:0)-c5Miss.length} ${c5Level===2?'volledig (zelf)':'goed'}`}
function c5Choose(button){
 if(c5Done||c5Revealed)return;
 const ok=Number(button.dataset.key)===c5Current.correct;
 document.querySelectorAll('#c5-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c5Current.correct)b.classList.add('good')});
 if(!ok)button.classList.add('bad');
 c5ClosedFeedback(ok);
}
function c5ClosedFeedback(ok){
 const q=c5Current;
 $('#c5-response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'}</b><p><strong>Juiste antwoord:</strong> ${c5Escape(q.options[q.correct])}</p><p><strong>Korte uitleg:</strong> ${c5Escape(q.explanation)}</p></div>`;
 c5Record(ok?1:0,1);
}
function c5Skip(){
 if(c5Done||c5Revealed)return;
 if(!c5Current.options){c5ShowExample(true);return}
 document.querySelectorAll('#c5-options button').forEach(b=>{b.disabled=true;if(Number(b.dataset.key)===c5Current.correct)b.classList.add('good')});
 c5ClosedFeedback(false);
}
function c5ShowExample(skipped){
 if(c5Done||c5Revealed)return;
 const answer=$('#c5-answer');if(!skipped&&!answer.value.trim()){answer.focus();return}
 const q=c5Current;c5Revealed=true;answer.disabled=true;applicationFreezeAnswer(q,'c5');$('#c5-compare').hidden=true;$('#c5-skip').hidden=true;
 $('#c5-response').innerHTML=`<div class="para-model"><h3>Voorbeeldantwoord</h3><p class="rq-model-text">${applicationModelMarkup(q)}</p><h3>Korte uitleg</h3><p>${c5Escape(q.explanation)}</p></div>${skipped?'':`<div id="c5-selfcheck" class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p class="muted">Vink aan wat voldoende in je eigen antwoord staat. Een andere formulering kan ook goed zijn. Er is geen automatische beoordeling van open antwoorden.</p>${q.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" id="c5-criterion-${i}"> ${c5Escape(c)}</label>`).join('')}<button class="start" onclick="c5AssessOpen()">Sla mijn beoordeling op</button></div>`}`;
 if(skipped)c5Record(0,q.criteria.length);
 else $('#c5-selfcheck input').focus();
}
function c5AssessOpen(){
 if(c5Done||!c5Revealed)return;
 const checks=[...document.querySelectorAll('#c5-selfcheck input')],points=checks.filter(c=>c.checked).length,max=c5Current.criteria.length;
 if(checks.length!==max)return;
 checks.forEach(c=>c.disabled=true);$('#c5-selfcheck button').hidden=true;
 $('#c5-response').insertAdjacentHTML('beforeend',`<div class="feedback ${points===max?'good':'bad'}"><b>${points===max?'Volgens je zelfbeoordeling is je antwoord volledig.':`Je hebt ${points} van de ${max} criteria behaald. Oefen de ontbrekende onderdelen nog eens.`}</b></div>`);
 c5Record(points,max);
}
function c5Record(points,max){
 if(c5Done)return;c5Done=true;c5Earned+=points;c5Possible+=max;if(points!==max)c5Miss.push(c5Current);
 c5Stats[c5Current.id]={points,max};try{localStorage.mawC5_2027=JSON.stringify(c5Stats)}catch{}
 $('#c5-skip').hidden=true;$('#c5-score').textContent=c5ScoreText();$('.para-quiz progress').value=c5Pos+1;
 $('#c5-response').insertAdjacentHTML('beforeend',`<button class="start para-next" onclick="c5Pos++;c5Question()">${c5Pos+1===c5Queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`);
 $('.para-next').focus();
}
function c5Results(){
 const missed=c5Miss.length;
 main.innerHTML=`<section class="quiz panel"><span class="tag">Niveau ${c5Level} · ${c5Levels[c5Level]}</span><h1>Ronde afgerond!</h1><p>${c5Queue.length-missed} van de ${c5Queue.length} vragen ${c5Level>=2?'volledig volgens je zelfbeoordeling':'goed'}.</p>${missed?`<p>${missed} ${missed===1?'vraag':'vragen'} om nog eens te oefenen.</p><button class="start" onclick="startC5(c5Miss)">Herhaal deze vragen</button>`:''}<div class="rq-result-actions"><button onclick="c5Home()">Nieuwe ronde kiezen</button><button onclick="domainHome('C')">Domein C – Verhouding</button></div></section>`;
}
function c5ProgressMarkup(){
 return `<h2>C5 – Buitenlands beleid</h2><p>Domein C. Open antwoorden zijn door jezelf beoordeeld.</p>${[1,2].map(i=>{const name=c5Levels[i],bank=c5Bank.filter(q=>q.level===i);const scored=bank.filter(q=>c5Stats[q.id]);const good=scored.filter(q=>c5Stats[q.id].points===c5Stats[q.id].max).length,bad=scored.length-good;return `<section class="panel"><h3>${i}. ${name}</h3><progress max="${bank.length}" value="${good}"></progress><p>${good} van ${bank.length} ${i>=2?'volledig (zelf)':'goed'} · ${bad} herhalen · ${bank.length-scored.length} nog te oefenen</p><details class="para-progress-detail"><summary>Per onderwerp</summary><ul>${c5TopicOrder.map(j=>{const sub=bank.filter(q=>q.topic===j),ok=sub.filter(q=>c5Stats[q.id]&&c5Stats[q.id].points===c5Stats[q.id].max).length;return `<li>${c5Topics[j]}: ${ok} / ${sub.length}</li>`}).join('')}</ul></details>${bad?`<button onclick="retryC5(${i})">Herhaal deze vragen</button>`:''}</section>`}).join('')}${pendingExamProgress()}`;
}
function retryC5(i){if(!activeStudyLevel(i)){c5Home();return}c5Level=i;c5Topic=-1;startC5(c5Bank.filter(q=>q.level===i&&c5Stats[q.id]&&c5Stats[q.id].points!==c5Stats[q.id].max))}
