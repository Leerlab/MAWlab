// Vragendatabase en samengestelde oefentoetsen. Alle vraaginhoud komt uit dbCatalog.
const quizDefault={groups:[],levels:['Herkennen','Toepassen','Zelf formuleren'],amount:'20',custom:25,distribution:'equal',mode:'practice'};
function quizCleanSettings(raw){
 const s={...quizDefault,...(raw||{})};
 s.groups=dbUnique(Array.isArray(s.groups)?s.groups.filter(id=>dbCatalog.nodes.get(id)?.leaves.length):[]);
 s.levels=dbUnique(Array.isArray(s.levels)?s.levels.filter(l=>dbLevelNames.includes(l)&&[...dbCatalog.entries.values()].some(e=>e.levelTags.includes(l))):quizDefault.levels);
 if(!['10','20','30','40','50','custom','all'].includes(s.amount))s.amount='20';
 if(!['equal','random'].includes(s.distribution))s.distribution='equal';
 if(!['practice','test'].includes(s.mode))s.mode='practice';
 return s;
}
let quizSettings=quizCleanSettings(QuizStore.get('settings',quizDefault)),quizSession=null,quizHistoryView=false;
function quizCurrentGroups(){return dbGroups(quizSettings.groups,quizSettings.levels)}
function quizRequested(available){return quizSettings.amount==='all'?available:quizSettings.amount==='custom'?Number(quizSettings.custom):Number(quizSettings.amount)}
function quizSaveSettings(){QuizStore.put('settings',quizSettings)}
function quizStorageWarning(){return QuizStore.failed()?'<p class="db-warning" role="status">Lokale opslag is niet beschikbaar of vol. Je kunt verder oefenen, maar je werk kan verloren gaan als je dit tabblad sluit.</p>':''}
function quizValidSession(s){return !!(s&&Array.isArray(s.questions)&&s.questions.length&&new Set(s.questions.map(q=>q.id)).size===s.questions.length&&s.questions.every(q=>dbCatalog.entries.has(q.id))&&s.records&&Array.isArray(s.groups)&&s.settings&&['taking','review','complete'].includes(s.phase))}
function quizHome(){
 header(7);quizHistoryView=false;
 const draft=QuizStore.get('draft',null),valid=quizValidSession(draft)&&draft.phase!=='complete';
 main.innerHTML=`${backLink('Hoofdmenu','landing()')}<section class="home-heading compact-heading"><h1>Vragendatabase</h1><p>Stel je eigen oefentoets samen.</p></section>
 ${quizStorageWarning()}
 ${valid?`<section class="panel db-resume"><h3>${draft.phase==='review'?'Zelfbeoordeling afronden':'Je vorige oefentoets staat klaar'}</h3><p>${draft.questions.length} vragen · ${draft.phase==='review'?'Ingeleverd, nog te beoordelen':quizAnswered(draft)+' beantwoord'}</p><button class="start" onclick="quizResume()">Verdergaan</button></section>`:draft&&draft.phase!=='complete'?'<p class="db-warning">Een opgeslagen toets bevat vragen die niet meer beschikbaar zijn. Maak een nieuwe toets. Je afgeronde toetsgeschiedenis blijft bewaard.</p>':''}
 <div class="db-config"><section class="panel db-tree-panel"><div class="row between wrap"><h2>1. Onderwerpen</h2><button class="plain" onclick="quizClear()">Wis selectie</button></div><p class="muted">Klap een onderdeel uit om afzonderlijke onderwerpen te kiezen. Vink een hele groep aan om alles daaronder te selecteren.</p><div id="db-tree">${dbCatalog.roots.map(n=>quizTreeNode(n,0)).join('')}</div></section>
 <div class="db-settings"><section class="panel"><h2>2. Oefenniveaus</h2><div class="db-levels">${dbLevelNames.map(l=>{const active=[...dbCatalog.entries.values()].some(e=>e.levelTags.includes(l));return `<label class="db-check ${active?'':'db-pending'}"><input type="checkbox" data-db-level="${dbEscape(l)}" ${quizSettings.levels.includes(l)?'checked':''} ${!active?'disabled':''} onchange="quizLevel(this)"><span>${dbEscape(l)}${!active?' <small>In ontwikkeling</small>':''}</span></label>`}).join('')}</div><p class="db-note">Bij Vergelijken vind je vergelijkingsvragen en de paradigma-casussen per perspectief. Overlap met Toepassen telt één keer.</p></section>
 <section class="panel"><h2>3. Aantal vragen</h2><label for="db-amount">Vragen per oefentoets</label><select id="db-amount" onchange="quizSetting('amount',this.value)">${[['10','10 vragen'],['20','20 vragen'],['30','30 vragen'],['40','40 vragen'],['50','50 vragen'],['custom','Zelf een aantal invoeren'],['all','Alle beschikbare vragen']].map(([v,n])=>`<option value="${v}" ${quizSettings.amount===v?'selected':''}>${n}</option>`).join('')}</select><label id="db-custom-wrap" ${quizSettings.amount==='custom'?'':'hidden'}>Zelfgekozen aantal<input id="db-custom" type="number" min="1" step="1" value="${dbEscape(quizSettings.custom??'')}" oninput="quizSetting('custom',this.value)"></label>
 <h3>Verdeling</h3><div class="db-choices">${quizRadio('distribution','equal','Gelijkmatig','Zo gelijk mogelijk over de geselecteerde onderwerpblokken.')}${quizRadio('distribution','random','Willekeurig','Uit alle unieke beschikbare vragen.')}</div>
 <h3>Feedback</h3><div class="db-choices">${quizRadio('mode','practice','Oefenmodus','Direct feedback per vraag.')}${quizRadio('mode','test','Toetsmodus','Feedback en zelfbeoordeling na het inleveren.')}</div></section>
 <section class="panel db-summary" aria-label="Gekozen instellingen" id="db-summary"></section></div></div>
 <section class="panel db-history" id="db-history">${quizHistoryMarkup()}</section>`;
 quizRefreshConfig();
}
function quizRadio(key,value,title,description){return `<label class="db-radio"><input type="radio" name="db-${key}" value="${value}" ${quizSettings[key]===value?'checked':''} onchange="quizSetting('${key}',this.value)"><span><strong>${title}</strong><small>${description}</small></span></label>`}
function quizTreeNode(n,depth){
 const checkbox=`<input type="checkbox" data-db-node="${n.id}" aria-label="${dbEscape(n.label)}" ${!n.leaves.length?'disabled':''} onclick="event.stopPropagation()" onchange="quizNode(this)">`;
 const title=`<span class="db-node-text">${dbEscape(n.label)}</span><small data-db-count="${n.id}">${n.ids.length?'':'In ontwikkeling'}</small>`;
 if(n.children.length)return `<details class="db-branch db-depth-${depth}"><summary>${checkbox}${title}</summary><div class="db-children">${n.children.map(c=>quizTreeNode(c,depth+1)).join('')}</div></details>`;
 return `<label class="db-leaf ${n.ids.length?'':'db-pending'}">${checkbox}${title}</label>`;
}
function quizRefreshConfig(){
 const leaves=new Set(dbSelectedLeaves(quizSettings.groups)),levelsSet=new Set(quizSettings.levels);
 document.querySelectorAll('[data-db-node]').forEach(input=>{const n=dbCatalog.nodes.get(input.dataset.dbNode),count=n.leaves.filter(l=>leaves.has(l)).length;input.checked=!!count&&count===n.leaves.length;input.indeterminate=count>0&&count<n.leaves.length;input.setAttribute('aria-checked',input.indeterminate?'mixed':String(input.checked))});
 document.querySelectorAll('[data-db-count]').forEach(el=>{const n=dbCatalog.nodes.get(el.dataset.dbCount);if(n.ids.length)el.textContent=n.ids.filter(id=>dbCatalog.entries.get(id).levelTags.some(l=>levelsSet.has(l))).length+' vragen'});
 document.querySelectorAll('[data-db-level]').forEach(input=>input.checked=levelsSet.has(input.dataset.dbLevel));
 const groups=quizCurrentGroups(),available=dbAvailable(groups).length,requested=quizRequested(available),valid=available>0&&Number.isInteger(requested)&&requested>0,tooMany=valid&&requested>available;
 const custom=$('#db-custom-wrap');if(custom)custom.hidden=quizSettings.amount!=='custom';
 const sel=$('#db-amount');if(sel)sel.value=quizSettings.amount;
 $('#db-summary').innerHTML=`<h2>Jouw oefentoets</h2><p class="db-count"><strong>${available}</strong> unieke vragen beschikbaar</p>${groups.length?`<ul class="db-selected">${groups.map(g=>`<li><span>${dbEscape(g.label)}</span><small>${g.ids.length}</small></li>`).join('')}</ul>`:'<p>Kies minimaal één onderwerp.</p>'}
 <p class="db-note">${quizSettings.levels.length?dbEscape(quizSettings.levels.join(', ')):'Kies minimaal één niveau.'}</p><p class="db-note">${quizSettings.distribution==='equal'?'Gelijkmatige verdeling':'Willekeurige verdeling'} · ${quizSettings.mode==='practice'?'Oefenmodus':'Toetsmodus'} · ${Number.isInteger(requested)&&requested>0?requested+' vragen':'Kies een geldig aantal'}</p>
 ${tooMany?`<p class="db-warning" role="status">Je kiest ${requested} vragen, maar er zijn er ${available} beschikbaar.</p><button class="secondary-link" onclick="quizUseAll()">Gebruik alle ${available} vragen</button>`:''}
 <button class="start db-generate" ${!valid||tooMany?'disabled':''} onclick="quizGenerate()">Genereer oefentoets</button>${groups.length>1?'<p class="db-note">Een vraag die bij meerdere gekozen blokken hoort, telt één keer. Bij gelijkmatige verdeling krijgt ieder gekozen blok zo veel mogelijk vragen.</p>':''}`;
}
function quizClear(){quizSettings.groups=[];quizSaveSettings();quizRefreshConfig()}
function quizNode(el){quizSettings.groups=dbChangeGroups(quizSettings.groups,el.dataset.dbNode,el.checked);quizSaveSettings();quizRefreshConfig()}
function quizLevel(el){const set=new Set(quizSettings.levels);el.checked?set.add(el.dataset.dbLevel):set.delete(el.dataset.dbLevel);quizSettings.levels=[...set];quizSaveSettings();quizRefreshConfig()}
function quizSetting(key,value){quizSettings[key]=value;quizSaveSettings();quizRefreshConfig()}
function quizUseAll(){quizSettings.amount='all';quizSaveSettings();quizRefreshConfig()}
function quizNewSession(questions,groups,settings){
 if(!questions.length)return;
 const existing=QuizStore.get('draft',null);
 if(quizValidSession(existing)&&existing.phase!=='complete'&&!confirm('Je hebt nog een onafgeronde oefentoets. Wil je die vervangen door deze nieuwe oefentoets?'))return;
 const now=Date.now();quizSession={version:1,id:now.toString(36)+'-'+Math.random().toString(36).slice(2,10),startedAt:now,settings:{...settings,groups:[...settings.groups],levels:[...settings.levels]},groups:groups.map(g=>({id:g.id,label:g.label})),questions:questions.map(q=>({...q})),records:{},pos:0,phase:'taking'};
 quizHistoryView=false;quizPersist();header(7);quizRenderQuestion();
}
function quizGenerate(){const gs=quizCurrentGroups(),available=dbAvailable(gs).length,n=quizRequested(available);if(!Number.isInteger(n)||n<1||n>available)return;quizNewSession(dbGenerate(gs,n,quizSettings.distribution),gs,quizSettings)}
function quizResume(){const s=QuizStore.get('draft',null);if(!quizValidSession(s))return;quizSession=s;quizHistoryView=false;header(7);if(s.phase==='taking')quizRenderQuestion();else quizResults()}
function quizPersist(){if(quizHistoryView||!quizSession)return;QuizStore.put('draft',quizSession.phase==='complete'?null:quizSession)}
function quizRecord(id){return quizSession.records[id]||(quizSession.records[id]={value:null,locked:false,checks:null,score:null})}
function quizAnswered(session=quizSession){return session.questions.filter(q=>dbHasAnswer(session.records[q.id]?.value)).length}
function quizCurrent(){const item=quizSession.questions[quizSession.pos],entry=dbCatalog.entries.get(item.id);return {item,entry,view:dbView(entry,quizSession.id),record:quizRecord(item.id)}}
function quizStatusFor(id){const r=quizSession.records[id];if(quizSession.phase==='taking'&&quizSession.settings.mode==='test')return dbHasAnswer(r?.value)?'answered':'empty';return r?.score?.status||(dbHasAnswer(r?.value)?'answered':'empty')}
const quizStatusLabel={good:'Goed',partial:'Gedeeltelijk goed',wrong:'Fout',unanswered:'Onbeantwoord',pending:'Zelf beoordelen',answered:'Beantwoord',empty:'Onbeantwoord'};
function quizNavMarkup(){return quizSession.questions.map((q,i)=>{const status=quizStatusFor(q.id),current=i===quizSession.pos;return `<button class="db-number db-${status} ${current?'db-current':''}" aria-label="Vraag ${i+1}: ${quizStatusLabel[status]}" ${current?'aria-current="step"':''} onclick="quizMove(${i})">${i+1}</button>`}).join('')}
function quizRefreshNavigation(){
 const nav=$('#db-nav-grid');if(nav)nav.innerHTML=quizNavMarkup();
 const progress=$('#db-progress');if(progress)progress.value=quizAnswered();
 const text=$('#db-answered');if(text)text.textContent=quizAnswered()+' van '+quizSession.questions.length+' beantwoord';
}
function quizInputMarkup(v,r,locked){
 const disabled=locked?'disabled':'';
 if(v.type==='mc')return `<fieldset class="db-answer-options" ${disabled}><legend class="db-sr">Kies je antwoord</legend>${v.options.map(o=>`<label class="db-option ${r.value===o.key?'db-selected-option':''}"><input type="radio" name="db-answer" value="${dbEscape(o.key)}" ${r.value===o.key?'checked':''} onchange="quizSaveValue(this.value)"><span>${dbEscape(o.text)}</span></label>`).join('')}</fieldset>`;
 if(v.type==='blanks')return `<div class="para-source db-blanks">${v.parts.map((s,i)=>i%2?`<input class="db-blank" type="text" aria-label="Ontbrekend woord of woordgroep ${(i+1)/2}" autocomplete="off" maxlength="160" style="width:${Math.min(30,Math.max(8,s.length+3))}ch" data-db-blank="${(i-1)/2}" value="${dbEscape(r.value?.[(i-1)/2]||'')}" ${disabled} oninput="quizSaveBlanks()">`:dbEscape(s)).join('')}</div>`;
 if(v.type==='text')return `<label for="quiz-answer">Jouw antwoord</label><input id="quiz-answer" type="text" autocomplete="off" maxlength="250" value="${dbEscape(r.value||'')}" ${disabled} oninput="quizSaveValue(this.value)">`;
 const max=v.type==='definition'?1500:3000;
 return `<label class="para-label" for="quiz-answer">Jouw antwoord</label><textarea id="quiz-answer" maxlength="${max}" placeholder="Schrijf hier je antwoord…" ${disabled} oninput="quizSaveValue(this.value);${v.core?'applicationPreview(\'quiz\')':''}">${dbEscape(r.value||'')}</textarea>${v.core?`<div class="application-underline"><button type="button" class="secondary-link" id="quiz-underline" ${disabled} onmousedown="event.preventDefault()" onclick="quizUnderline()"><u>U</u> Onderstreep geselecteerde tekst</button><p class="muted" id="quiz-underline-help">Selecteer de gebruikte woorden uit het kernconcept en tik op Onderstreep.</p><div id="quiz-answer-preview" class="application-preview" hidden aria-label="Jouw antwoord met onderstreping"></div></div>`:''}`;
}
function quizSaveValue(value){
 const {record}=quizCurrent();if(quizSession.phase!=='taking'||record.locked)return;
 const wasAnswered=dbHasAnswer(record.value);record.value=value;record.score=null;record.checks=null;quizPersist();if(wasAnswered!==dbHasAnswer(value))quizRefreshNavigation();
 if(typeof value==='string')document.querySelectorAll('.db-option').forEach(el=>el.classList.toggle('db-selected-option',el.querySelector('input').checked));
 const msg=$('#db-answer-message');if(msg)msg.textContent='';
}
function quizSaveBlanks(){quizSaveValue([...document.querySelectorAll('[data-db-blank]')].map(el=>el.value))}
function quizUnderline(){applicationToggleUnderline('quiz');quizSaveValue($('#quiz-answer').value)}
function quizRenderQuestion(){
 if(!quizValidSession(quizSession)){quizHome();return}
 const {item,entry,view:v,record:r}=quizCurrent(),s=quizSession,review=s.phase!=='taking',practice=s.settings.mode==='practice',show=r.locked&&practice||review,locked=r.locked||review;
 const previous=s.pos>0,next=s.pos<s.questions.length-1,mode=practice?'Oefenmodus':'Toetsmodus';
 main.innerHTML=`${backLink('Vragendatabase','quizHome()')}<div class="db-quiz"><div class="row between wrap"><strong>${review?'Antwoorden bekijken':mode}</strong><span id="db-answered">${quizAnswered()} van ${s.questions.length} beantwoord</span></div><progress id="db-progress" aria-label="Beantwoorde vragen" value="${quizAnswered()}" max="${s.questions.length}"></progress>
 <div class="db-test-layout"><section class="panel db-question"><div class="row between wrap"><span class="db-question-count">Vraag ${s.pos+1} van ${s.questions.length}</span><small>${dbEscape(v.label)}</small></div>${v.sourceTitle?`<p class="para-focus">${dbEscape(v.sourceTitle)} · Fictieve bron</p>`:''}${v.source?`<div class="para-source">${dbEscape(v.source)}</div>`:''}<h2>${dbEscape(v.prompt)}</h2>
 ${(practice||review)?v.help:''}${quizInputMarkup(v,r,locked)}<div id="db-answer-message" role="status"></div>
 ${practice&&!locked?`<button class="start" onclick="quizCheck()">${v.type==='open'?'Vergelijk met het voorbeeldantwoord':'Controleer antwoord'}</button>`:''}
 ${show?quizFeedback(v,r):''}
 <div class="db-question-actions"><button ${previous?'':'disabled'} onclick="quizMove(${s.pos-1})">← Vorige</button>${!review&&!locked&&next?`<button class="plain" onclick="quizMove(${s.pos+1})">Overslaan</button>`:''}<button ${!next?'disabled':''} onclick="quizMove(${s.pos+1})">Volgende →</button></div></section>
 <aside class="panel db-question-index"><h3>Vragenoverzicht</h3><p class="muted">${review||practice?'Kleur en status tonen je voortgang.':'Geen inhoudelijke feedback vóór het inleveren.'}</p><div class="db-legend"><span>○ Onbeantwoord</span><span>● Beantwoord</span>${show||practice?'<span>✓ Goed</span><span>◐ Deels / zelf beoordelen</span><span>× Fout</span>':''}</div><div class="db-nav-grid" id="db-nav-grid">${quizNavMarkup()}</div>${review?'<button class="start" onclick="quizResults()">Naar resultaten</button>':'<button class="start" onclick="quizSubmit()">Toets inleveren</button>'}</aside></div>${quizStorageWarning()}</div>`;
 if(v.core)applicationPreview('quiz');window.scrollTo(0,0);
}
function quizMove(index){if(!quizSession||index<0||index>=quizSession.questions.length)return;quizSession.pos=index;quizPersist();quizRenderQuestion()}
function quizCheck(){
 const {view,record,entry}=quizCurrent();if(quizSession.phase!=='taking'||quizSession.settings.mode!=='practice'||record.locked)return;
 if(!dbHasAnswer(record.value)){$('#db-answer-message').textContent='Vul eerst een antwoord in, of sla de vraag over.';return}
 record.locked=true;record.score=dbScore(view,record.value,record.checks);
 if(record.score.status!=='pending')QuizStore.legacy(entry,record.score);
 quizPersist();quizRenderQuestion();
}
function quizFeedback(v,r){
 const score=r.score;if(!score)return '';
 const className=score.status==='good'?'good':score.status==='wrong'?'bad':'';
 const method=score.method==='self'?'Zelfbeoordeling':'Automatisch beoordeeld';
 const diff=v.type==='definition'&&dbHasAnswer(r.value)?compareText(r.value,v.expected).html:'';
 const blanks=v.type==='blanks'?`<p><b>Ontbrekende woorden:</b> ${v.expected.map((word,i)=>dbEscape((i+1)+'. '+word)).join(' · ')}</p>`:'';
 let self='';
 if(v.type==='open'&&dbHasAnswer(r.value)){
  const editable=score.status==='pending'&&!quizHistoryView;
  self=`<div class="para-selfcheck"><h3>Controleer je eigen antwoord</h3><p>Vink aan wat voldoende in je eigen antwoord staat. Andere inhoudelijk juiste formuleringen zijn ook goed. De website beoordeelt open redeneringen niet automatisch.</p>${v.criteria.map((c,i)=>`<label class="para-check"><input type="checkbox" data-db-criterion="${i}" ${r.checks?.[i]?'checked':''} ${editable?'':'disabled'} onchange="quizDraftChecks()"> ${dbEscape(c)}</label>`).join('')}${editable?'<button class="start" onclick="quizAssess()">Sla mijn beoordeling op</button>':''}</div>`;
 }
 return `<div class="feedback ${className}" id="db-feedback"><b>${quizStatusLabel[score.status]} · ${method}${score.status==='pending'?'':` · ${score.points}/${score.max}`}</b><h3>${v.type==='open'?'Voorbeeldantwoord':'Juiste antwoord'}</h3><p class="rq-model-text">${v.modelMarkup??dbEscape(v.model)}</p>${blanks}${diff}${v.explanation?`<h3>Korte uitleg</h3><p>${dbEscape(v.explanation)}</p>`:''}</div>${self}`;
}
function quizDraftChecks(){
 const {record}=quizCurrent();if(!record.locked||record.score?.status!=='pending'||quizHistoryView)return;
 record.checks=[...document.querySelectorAll('[data-db-criterion]')].map(el=>el.checked);quizPersist();
}
function quizAssess(){
 const {entry,view,record}=quizCurrent();if(quizHistoryView||record.score?.status!=='pending')return;
 quizDraftChecks();record.score=dbScore(view,record.value,record.checks);QuizStore.legacy(entry,record.score);
 if(quizSession.phase==='review')quizMaybeComplete();
 quizPersist();quizRenderQuestion();
}
function quizSubmit(){
 if(!quizSession||quizSession.phase!=='taking')return;
 const unanswered=quizSession.questions.length-quizAnswered();
 if(unanswered&&!confirm('Je hebt '+unanswered+' onbeantwoorde vragen. Wil je de oefentoets toch inleveren?'))return;
 for(const {id} of quizSession.questions){
  const e=dbCatalog.entries.get(id),v=dbView(e,quizSession.id),r=quizRecord(id),wasLocked=r.locked;
  // Een niet-opgeslagen zelfbeoordeling blijft voorlopig.
  if(!wasLocked||!r.score)r.score=dbScore(v,r.value,null);
  r.locked=true;if(!wasLocked&&r.score.status!=='pending')QuizStore.legacy(e,r.score);
 }
 quizSession.phase='review';quizSession.submittedAt=Date.now();quizMaybeComplete();quizPersist();quizResults();
}
function quizMaybeComplete(){
 const s=quizSession;if(s.phase!=='review'||s.questions.some(q=>s.records[q.id]?.score?.status==='pending'))return false;
 s.phase='complete';s.completedAt=Date.now();s.summary=quizSummarize(s);QuizStore.saveHistory(s);return true;
}
function quizSummarize(s){
 const empty=()=>({total:0,good:0,partial:0,wrong:0,unanswered:0,pending:0,auto:0,self:0,earned:0,graded:0});
 const total=empty();
 const groups=Object.fromEntries(s.groups.map(g=>[g.id,{...empty(),label:g.label}]));
 const levels={};
 for(const item of s.questions){
  const e=dbCatalog.entries.get(item.id),score=s.records[item.id]?.score||{status:'unanswered',points:0,max:1,method:e?.kind==='concept'?'auto':'self'};
  const level=e?.level||'Onbekend niveau';
  if(!groups[item.groupId])groups[item.groupId]={...empty(),label:item.groupId};
  if(!levels[level])levels[level]={...empty(),label:level};
  for(const a of [total,groups[item.groupId],levels[level]]){
   a.total++;a[score.status]++;a[score.method]++;
   if(score.status!=='pending'){a.graded++;a.earned+=score.max?score.points/score.max:0}
  }
 }
 const percent=a=>({...a,percent:a.graded?Math.round(a.earned/a.graded*100):null});
 return {total:percent(total),groups:Object.entries(groups).map(([id,a])=>({...percent(a),id})),levels:Object.values(levels).map(percent)};
}
function quizResultTable(items,byGroup=false){
 return `<div class="db-table-wrap"><table class="db-table"><thead><tr><th scope="col">${byGroup?'Onderwerp':'Niveau'}</th><th scope="col">Vragen</th><th scope="col">Resultaat</th>${byGroup?'<th scope="col">Verder oefenen</th>':''}</tr></thead><tbody>${items.map(a=>`<tr><th scope="row">${dbEscape(a.label)}</th><td>${a.total}</td><td>${a.percent===null?'—':a.percent+'%'}${a.pending?`<small> · ${a.pending} zelf beoordelen</small>`:''}</td>${byGroup?`<td>${a.total&&dbCatalog.nodes.get(a.id)?.leaves.length?`<button class="plain" data-db-group="${dbEscape(a.id)}" onclick="quizFocusGroup(this.dataset.dbGroup)">Oefen dit onderwerp</button>`:'—'}</td>`:''}</tr>`).join('')}</tbody></table></div>`;
}
function quizResults(){
 if(!quizSession||quizSession.phase==='taking'){quizHome();return}
 const s=quizSession,summary=s.phase==='complete'&&s.summary?s.summary:quizSummarize(s),a=summary.total,pending=a.pending>0,valid=quizValidSession(s);
 const weak=summary.groups.filter(g=>g.total>0&&g.percent!==null&&g.percent<80).sort((a,b)=>a.percent-b.percent);
 const reviewable=valid&&s.questions.length>0;
 main.innerHTML=`${backLink('Vragendatabase','quizHome()')}<section class="home-heading compact-heading"><h1>Resultaten oefentoets</h1><p>${s.settings.mode==='test'?'Toetsmodus':'Oefenmodus'} · ${a.total} vragen · ${pending?'Voorlopig resultaat':'Definitief resultaat'}</p></section>
 ${pending?`<section class="panel db-warning"><h3>Rond je zelfbeoordeling af</h3><p>${a.pending} open ${a.pending===1?'vraag moet':'vragen moeten'} nog door jou beoordeeld worden. Het voorlopige percentage is gebaseerd op de ${a.graded} reeds beoordeelde of onbeantwoorde vragen.</p><button class="start" onclick="quizPending()">Beoordeel open vragen</button></section>`:''}
 <section class="panel db-score-panel"><div><p class="muted">${pending?'Voorlopige totaalscore':'Totaalscore'}</p><strong class="db-big-score">${a.percent===null?'—':a.percent+'%'}</strong><p>${a.earned.toLocaleString('nl-NL',{maximumFractionDigits:2})} / ${a.graded} vraag-equivalenten ${pending?'(voorlopig)':''}</p></div><div class="db-score-grid">${[['Goed',a.good,'good'],['Gedeeltelijk goed',a.partial,'partial'],['Fout',a.wrong,'wrong'],['Onbeantwoord',a.unanswered,'unanswered'],['Zelf beoordelen',a.pending,'pending'],['Totaal',a.total,'']].map(([label,n,status])=>`<div class="db-stat db-${status}"><strong>${n}</strong><small>${label}</small></div>`).join('')}</div><p class="db-note">Elke vraag weegt even zwaar. Deelpunten tellen evenredig mee. ${a.auto} automatisch beoordeelde vraagtypen en ${a.self} open vraagtypen (zelfbeoordeling); onbeantwoorde vragen tellen als nul.</p></section>
 <section class="panel"><h2>Resultaten per onderwerp</h2>${quizResultTable(summary.groups,true)}<p class="db-note">Vragen met meerdere onderwerpverwijzingen worden aan één geselecteerd blok toegerekend. Een onderwerp met 0 getrokken vragen heeft geen resultaat.</p></section>
 <section class="panel"><h2>Resultaten per oefenniveau</h2>${quizResultTable(summary.levels)}</section>
 ${pending?'':`<section class="panel"><h2>Oefenadvies</h2><p>${weak.length?'Oefen extra met '+weak.map(x=>dbEscape(x.label)).join(', ')+'. Dit zijn de geoefende onderdelen met minder dan 80% in deze ronde.':'Er is geen geoefend onderwerp met een resultaat onder 80% in deze ronde.'}</p><p class="db-note">Dit advies is gebaseerd op deze oefentoets, niet op een officiële examennorm of volledige beheersing.</p></section>`}
 <section class="panel db-result-actions"><h2>Wat wil je nu doen?</h2>${reviewable?'<button class="secondary-link" onclick="quizReview()">Bekijk antwoorden en uitleg</button>':''}${!pending&&reviewable&&a.wrong?`<button onclick="quizRetry('wrong')">Herhaal fout beantwoorde vragen (${a.wrong})</button>`:''}${!pending&&reviewable&&a.partial?`<button onclick="quizRetry('partial')">Herhaal gedeeltelijk goede vragen (${a.partial})</button>`:''}${!pending&&reviewable&&a.unanswered?`<button onclick="quizRetry('unanswered')">Oefen onbeantwoorde vragen (${a.unanswered})</button>`:''}${pending?'':'<button class="start" onclick="quizAgain()">Nieuwe toets met dezelfde instellingen</button><button onclick="quizAdjust()">Pas instellingen aan</button>'}<button onclick="landing()">Naar homepage</button><button onclick="quizHome()">Vragendatabase</button></section>${quizStorageWarning()}`;
 window.scrollTo(0,0);
}
function quizReview(){if(!quizValidSession(quizSession))return;quizSession.pos=0;quizPersist();quizRenderQuestion()}
function quizPending(){const pos=quizSession.questions.findIndex(q=>quizSession.records[q.id]?.score?.status==='pending');if(pos>=0)quizMove(pos)}
function quizRetry(status){
 const s=quizSession;const items=s.questions.filter(q=>s.records[q.id]?.score?.status===status);
 if(!items.length||s.phase!=='complete')return;
 quizNewSession(shuffle(items),s.groups.filter(g=>items.some(q=>q.groupId===g.id)),{...s.settings,mode:'practice',amount:'custom',custom:items.length});
}
function quizAdjust(){if(quizSession)quizSettings=quizCleanSettings(quizSession.settings);quizSaveSettings();quizHome()}
function quizAgain(){
 if(!quizSession)return;quizSettings=quizCleanSettings(quizSession.settings);quizSaveSettings();const gs=quizCurrentGroups(),available=dbAvailable(gs).length,n=quizRequested(available);
 if(!Number.isInteger(n)||n<1||n>available){quizHome();return}
 quizNewSession(dbGenerate(gs,n,quizSettings.distribution),gs,quizSettings);
}
function quizFocusGroup(id){
 const n=dbCatalog.nodes.get(id);if(!n||!n.leaves.length)return;
 quizSettings=quizCleanSettings({...quizSession.settings,groups:[id],mode:'practice'});const available=dbAvailable(quizCurrentGroups()).length;
 if(quizRequested(available)>available)quizSettings.amount='all';
 quizSaveSettings();quizHome();
}
function quizHistoryMarkup(){
 const history=QuizStore.get('history',[]);
 return `<h2>Toetsgeschiedenis</h2><p class="muted">Afgeronde oefentoetsen op dit apparaat. Je antwoorden en resultaten worden alleen in deze browser opgeslagen.</p>${history.length?`<ul class="db-history-list">${history.map(s=>`<li><div><strong>${new Date(s.completedAt).toLocaleString('nl-NL',{dateStyle:'medium',timeStyle:'short'})}</strong><small>${s.summary?.total?.total??s.questions.length} vragen · ${s.summary?.total?.percent??'—'}% · ${s.settings.mode==='test'?'Toetsmodus':'Oefenmodus'}</small></div><button data-history-id="${dbEscape(s.id)}" onclick="quizOpenHistory(this.dataset.historyId)">Bekijk</button></li>`).join('')}</ul>`:'<p class="db-note">Nog geen afgeronde oefentoetsen.</p>'}`;
}
function quizOpenHistory(id){const s=QuizStore.get('history',[]).find(x=>x.id===id);if(!s||!s.summary)return;quizSession=s;quizHistoryView=true;header(7);quizResults()}
