const $=s=>document.querySelector(s),main=$('main'),nav=$('nav')
const levels=['Herkennen','Benoemen','Aanvullen','Uitschrijven'],desc=['Kies het juiste concept bij de definitie.','Typ zelf het concept dat bij de definitie hoort.','Vul de ontbrekende woorden in de definitie in.','Schrijf de syllabusdefinitie uit je hoofd.']
const paths=[
'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
'M4 4H20V20H4Z M8 9H16 M8 13H16 M8 17H12',
'M4 20V13M12 20V4M20 20V9',
'M3 9L12 5L21 9L12 13Z M6 11V16Q12 21 18 16V11M21 9V16',
'M4 5H20Q22 5 22 7V18Q22 20 20 20H4Q2 20 2 18V7Q2 5 4 5Z M6 10L8 12L11 9M14 11H18M6 16H10M14 16H18',
'M3 5H21V19H3Z M7 9h.1m3 0h.1m3 0h.1m3 0h.1M7 12h.1m3 0h.1m3 0h.1m3 0h.1M9 15h6',
'M3 4H12Q14 9 17 4H21V12Q16 10 18 15Q19 16 21 16V21H13Q15 16 11 17Q9 17 9 21H3V15Q8 17 7 13Q7 11 3 11Z',
'M4 16L17 3Q18 2 19 3L21 5Q22 6 21 7L8 20L3 21Z M15 5L19 9M4 16L8 20M13 21H21',
'M5 12L10 17L19 7','M6 4L20 12L6 20Z',
'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z']
const icon=(i,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="${i===9?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`
let level=0,topic=0,stats={},queue,pos,miss,current,done
try{stats=JSON.parse(localStorage.mawSyllabus2027||'{}')}catch{}
function header(page=0){
nav.innerHTML='<button class="logo" onclick="landing()"><svg width="41" height="42" viewBox="0 0 44 44"><rect x="5" y="6" width="27" height="33" rx="6" fill="#b9a2ff" transform="rotate(-13 18 23)"/><rect x="12" y="5" width="28" height="34" rx="6" fill="#6c45da" transform="rotate(8 26 22)"/><path d="M19 16l13 2m-14 5 9 1.4" stroke="white" stroke-width="3" stroke-linecap="round"/></svg><span>MAW<span>lab</span></span></button>'+[['Home','landing',4,10],['Voortgang','progressPage',2,2]].map(([n,fn,id,ic])=>`<button class="${id===page?'active':''}" ${id===page?'aria-current="page"':''} onclick="${fn}()">${icon(ic)}${n}</button>`).join('')
window.scrollTo(0,0)}
const pool=()=>data.filter(d=>!topic||d.group.includes(topic))
function home(){header();main.innerHTML=`<section class="hero"><div><span class="tag">${icon(3,21)} Maatschappijwetenschappen</span><h1>Kernconcepten oefenen</h1><p>Kies je niveau en onderwerp en oefen in je eigen tempo.</p></div></section><div class="section-links"><button class="secondary-link" onclick="list()">${icon(1,20)} Definities kernconcepten</button></div><h2>Kies je niveau</h2><section class="grid">${levels.map((n,i)=>`<button class="level" onclick="level=${i};update()"><span class="circle"></span><span class="tile" style="background:${['#e6dcff','#d3f4ea','#ffedc5','#fddfeb'][i]};color:${['#6740d6','#128365','#aa640d','#c14177'][i]}">${icon(4+i,27)}</span><small>Niveau ${i+1}</small><strong>${n}</strong><p>${desc[i]}</p></button>`).join('')}</section><h2>Kies je onderwerp</h2><div class="row wrap">${topics.map((n,i)=>`<button class="pill" onclick="topic=${i};update()">${i?'':icon(10,17)}${n}</button>`).join('')}</div><div class="row actions"><div class="row muted" id="count"></div><button class="start" onclick="start()">${icon(9,17)} Start met oefenen</button></div>`;update()}
function update(){['.level','.pill'].forEach((s,j)=>document.querySelectorAll(s).forEach((b,i)=>{let on=i===(j?topic:level);b.classList.toggle('chosen',on);b.setAttribute('aria-pressed',on);if(!j)b.firstChild.innerHTML=on?icon(8,16):''}))
$('#count').innerHTML=icon(0)+' '+pool().length+' concepten · Niveau '+(level+1)+' · '+levels[level]}
function list(){header(1);main.innerHTML='<button class="back-link" onclick="home()">← Kernconcepten oefenen</button><h1>Definities kernconcepten</h1><p>Bekijk de syllabusdefinities van 4 hoofdconcepten en 23 kernconcepten.</p><br><input type="search" aria-label="Zoek een concept" placeholder="Zoek een concept…" oninput="lookup(this.value)"><section id="concept-list"></section><h2>Paradigma’s</h2><p>Overzicht van de vier perspectieven en hun letterlijke syllabusaannames.</p>'+paradigmOverview();lookup('')}
function lookup(q){$('#concept-list').innerHTML=data.filter(d=>d.name.toLowerCase().includes(q.trim().toLowerCase())).map(d=>`<details><summary>${d.name}</summary><small>${d.i<4?'Hoofdconcept':d.group.split('').map(x=>topics[x]).join(' · ')}</small><p>${d.def}</p>${d.name==='Macht'?powerSourceOverviewMarkup():''}</details>`).join('')||'<p>Geen concept gevonden.</p>'}
function progressPage(){header(2);main.innerHTML='<h1>Voortgang</h1><p>Je laatste beoordeling op dit apparaat. De voortgang wordt lokaal bijgehouden.</p><h2>Kernconcepten</h2><p>Niveau 4 toetst de letterlijke tekst.</p>'+levels.map((l,i)=>{let ok=data.filter(d=>stats[i+'-'+d.i]===true),bad=data.filter(d=>stats[i+'-'+d.i]===false);return `<section class="panel"><h3>${i+1}. ${l}</h3><progress max="27" value="${ok.length}"></progress><p>${ok.length} van 27 goed · ${bad.length} herhalen · ${27-ok.length-bad.length} nog te oefenen</p>${bad.length?`<br><p>${bad.map(d=>d.name).join(', ')}</p><button onclick="retry(${i})">Herhaal deze concepten</button>`:''}</section>`}).join('')+paradigmProgressMarkup()+researchProgressMarkup()+b1ProgressMarkup()+b2ProgressMarkup()+b3ProgressMarkup()+c1ProgressMarkup()+c2ProgressMarkup()+c3ProgressMarkup()+c4ProgressMarkup()+c5ProgressMarkup()}
function retry(i){level=i;start(data.filter(d=>stats[i+'-'+d.i]===false))}
function shuffle(a){a=[...a];for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[k],a[j]]=[a[j],a[k]]}return a}
function start(items=pool()){queue=shuffle(items);pos=0;miss=[];header();question()}
function question(){
window.scrollTo(0,0)
if(pos===queue.length){main.innerHTML=`<div class="quiz panel"><span class="tag">Niveau ${level+1} · ${levels[level]}</span><h1>Ronde afgerond!</h1><p>${pos-miss.length} van de ${pos} goed.</p>${miss.length?'<p>Nog oefenen met '+miss.map(d=>d.name).join(', ')+'.</p><button class="start" onclick="start(miss)">Herhaal deze concepten</button>':level<3?'<button class="start" onclick="level++;start(queue)">Door naar niveau '+(level+2)+'</button>':''}<br><button onclick="home()">Nieuwe ronde kiezen</button></div>`;return}
current=queue[pos];done=false;let d=current
let options=shuffle([d,...shuffle(data.filter(x=>x!==d&&(x.i<4)===(d.i<4))).slice(0,3)])
let body=[options.map(o=>`<button type="button" class="option" data-id="${o.i}" onclick="choose(this)">${o.name}</button>`).join(''),'<input required aria-label="Concept" placeholder="Typ het concept…" autocomplete="off">','<p>'+d.raw.split('*').map((s,i)=>i%2?`<input required class="blank" aria-label="Woord ${(i+1)/2}" autocomplete="off" style="width:${s.length+4}ch">`:s).join('')+'</p>','<textarea maxlength="1500" spellcheck="false" required aria-label="Jouw definitie" placeholder="Schrijf hier de volledige definitie…"></textarea>'][level]
main.innerHTML=`<div class="quiz"><div class="row between"><b>Niveau ${level+1} · ${levels[level]}</b><button class="plain" onclick="home()">Stoppen</button></div><progress value="${pos}" max="${queue.length}"></progress><div class="row between muted"><span>Vraag ${pos+1} van ${queue.length}</span><span id="score">${pos-miss.length} goed</span></div><section class="panel">${level<2?`<h2>Welk concept hoort bij deze definitie?</h2><p>${d.i<4?d.def.replace(d.name.toLowerCase(),'_____'):d.def}</p>`:`<h1>${d.name}</h1><p>${level===3?"Schrijf de volledige definitie precies zoals in de syllabus. Hoofdletters, extra spaties en leestekens tellen niet mee.":desc[level]}</p>`}<form onsubmit="event.preventDefault();evaluateAnswer()">${body}${level?'<button class="start" id="check">'+(level===3?'Vergelijk mijn antwoord':'Controleer antwoord')+'</button>':''}</form><div id="response" aria-live="polite"></div><button class="plain" id="skip" onclick="finish(false)">Ik weet het niet</button></section></div>`}
function choose(b){if(done)return;let correct=+b.dataset.id===current.i;b.classList.add(correct?'good':'bad');finish(correct)}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!?()]/g,'').trim().replace(/\s+/g,' ')
function evaluateAnswer(){if(done)return;let fields=[...document.querySelectorAll('form input,textarea')];if(fields.some(f=>!f.value.trim())){fields.find(f=>!f.value.trim()).focus();return}
if(level===3){const result=compareText(fields[0].value,current.def);finish(result.ok,result.html);return}
let correct=fields.map((f,i)=>{let v=norm(f.value),ok=v===norm(level===1?current.name:current.words[i])||(level===1&&current.name==='Sociale (on)gelijkheid'&&v==='sociale on gelijkheid');f.className+=' '+(ok?'good':'bad');return ok});finish(correct.every(Boolean))}
function compareText(value,model){
 const tokens=s=>s.toLowerCase().normalize('NFC').replace(/[()]/g,'').match(/[a-zÀ-ÿ0-9]+/gu)||[]
 const a=tokens(value),b=tokens(model)
 if(a.join(' ')===b.join(' '))return {ok:true,html:''}
 const dp=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1))
 for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)
 dp[i][j]=a[i]===b[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1])
 let i=0,j=0,parts=[]
 while(i<a.length||j<b.length){
 if(a[i]===b[j]){parts.push(b[j++]);i++}
 else if(i<a.length&&(j===b.length||dp[i+1][j]>=dp[i][j+1]))parts.push('<del>'+a[i++]+'</del>')
 else parts.push('<mark>'+b[j++]+'</mark>')
 }
 return {ok:false,html:'<b>Vergelijk je tekst</b><p>Geel geeft aan wat je moet toevoegen. Laat de doorgestreepte woorden weg.</p><p>'+parts.join(' ')+'</p>'}
}
function finish(ok,review=''){if(done)return;done=true;if(!ok)miss.push(current);$("#score").textContent=(pos+1-miss.length)+" goed";$("progress").value=pos+1;stats[level+'-'+current.i]=ok;try{localStorage.mawSyllabus2027=JSON.stringify(stats)}catch{}
document.querySelectorAll('form button,form input,textarea').forEach(el=>{el.disabled=true;if(el.id==='check')el.style.display='none';if(+el.dataset.id===current.i)el.classList.add('good')});$('#skip').hidden=true;$('#response').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'Goed!':'Nog even oefenen'} · ${current.name}</b><p>${current.def}</p>${current.name==='Macht'?powerSourceOverviewMarkup():''}${review}</div><button class="start" onclick="pos++;question()">${pos+1===queue.length?'Bekijk resultaat':'Volgende vraag'}</button>`;$('#response button').focus()}

// Main navigation. Existing concept and paradigm rounds keep their original code
// and localStorage keys; they are independent of these new curriculum pages.
const menuIcons={
  book:'M4 5c3-1 6-1 8 1v15c-2-2-5-2-8-1zM20 5c-3-1-6-1-8 1v15c2-2 5-2 8-1z',
  network:'M12 3v5m0 8v5M3 12h5m8 0h5M8 8l-3-3m11 11 3 3m-3-11 3-3M8 16l-3 3 M8 8h8v8H8z',
  flask:'M9 3h6m-5 0v7l-6 10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1l-6-10V3M7 15h10m-5 3h.01',
  exam:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5m4-2v7',
  database:'M5 3h14v18H5zM8 7h8M8 11h8M8 15h5M8 18h3',
  arrow:'M9 5l7 7-7 7',
  back:'M15 5l-7 7 7 7'
};
function menuIcon(name,size=26){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${menuIcons[name]}"/></svg>`;
}
const homeModules=[
 {title:'Kernconcepten',summary:'Definities leren, herkennen en uitschrijven.',icon:'book',tone:'blue',action:'home()'},
 {title:'Paradigma’s',summary:'Maatschappelijke verschijnselen vanuit vier perspectieven bekijken.',icon:'network',tone:'purple',action:'paradigmHome()'},
 {title:'Onderzoeksvaardigheden',summary:'Onderzoek opzetten, begrijpen en beoordelen.',icon:'flask',tone:'teal',action:'researchHome()'},
 {title:'Examendomeinen',summary:'Gericht oefenen met de onderwerpen uit de syllabus.',icon:'exam',tone:'amber',action:'examHome()'},
 {title:'Vragendatabase',summary:'Stel je eigen oefentoets samen.',icon:'database',tone:'green',action:'quizHome()'}
];
const examDomains=[
 {code:'B',name:'Vorming',tone:'blue',summary:'Socialisatie, identiteit en cultuur.',subs:['B1 – Socialisatie','B2 – Politieke socialisatie','B3 – Visies vanuit paradigma’s op (politieke) socialisatie']},
 {code:'C',name:'Verhouding',tone:'amber',summary:'Ongelijkheid, macht en internationale verhoudingen.',subs:['C1 – Nationale en internationale verhoudingen','C2 – Macht en gezag','C3 – Internationale conflicten en samenwerking','C4 – Machtsverhoudingen','C5 – Buitenlands beleid']},
 {code:'D',name:'Binding',tone:'green',summary:'Sociale cohesie, instituties en nationale identiteit.',subs:['D1 – Sociale cohesie','D2 – Politieke instituties en representatie/representativiteit','D3 – Politieke bindingen','D4 – Affectieve bindingen','D5 – Overheidsbeleid en politieke standpunten']},
 {code:'E',name:'Verandering',tone:'purple',summary:'Modernisering en maatschappelijke veranderingsprocessen.',subs:['E1 – Rationalisering, individualisering en institutionalisering','E2 – Staatsvorming, democratisering en globalisering','E3 – Effecten van veranderingen','E4 – Politieke stromingen en veranderingsprocessen']}
];
// Onderzoeksvaardigheden en examendomeinen: drie zichtbare niveaus. Originele
// banknummers 1 en 2 zijn nu niveau 1 en 2; 0 en 3 blijven gearchiveerd.
const activeStudyLevel=i=>i===1||i===2;
const activeStudyQuestion=q=>!!q&&activeStudyLevel(q.level);
const activeStudyCount=bank=>bank.filter(activeStudyQuestion).length;
function pendingExamLevel(){return `<button class="level pending-level" disabled aria-disabled="true"><span class="tile" style="background:#eeeaf6;color:#77728e">${icon(7,27)}</span><small>Niveau 3</small><strong>Examenniveau</strong><p>In ontwikkeling</p></button>`;}
function pendingExamProgress(){return '<section class="panel pending-progress"><h3>3. Examenniveau</h3><p>In ontwikkeling</p></section>';}
const researchTopics=[
 'Onderzoeksvragen en hypothesen','Variabelen en operationaliseren','Onderzoeksmethoden',
 'Betrouwbaarheid en validiteit','Steekproeven, representativiteit en generaliseerbaarheid',
 'Correlatie en causaliteit','Statistiek en onderzoeksresultaten'
];
const backLink=(label,action)=>`<button class="back-link" onclick="${action}">${menuIcon('back',17)} ${label}</button>`;
function landing(){
 header(4);
 document.title='MAWlab · Maatschappijwetenschappen oefenen';
 main.innerHTML=`<section class="home-heading"><p class="home-subject">Maatschappijwetenschappen</p><h1>Waar wil je mee oefenen?</h1></section>
 <section class="home-menu" aria-label="Kies een oefenonderdeel">${homeModules.map(m=>`<button class="menu-card tone-${m.tone}" onclick="${m.action}"><span class="menu-symbol">${menuIcon(m.icon,30)}</span><span class="menu-copy"><strong>${m.title}</strong><span>${m.summary}</span></span><span class="menu-arrow">${menuIcon('arrow',21)}</span></button>`).join('')}</section>`;
}
function examHome(){
 header(6);
 main.innerHTML=`${backLink('Hoofdmenu','landing()')}<section class="home-heading compact-heading"><h1>Examendomeinen</h1><p>Kies het domein dat je wilt oefenen.</p></section>
 <section class="domain-menu" aria-label="Examendomeinen B tot en met E">${examDomains.map(d=>`<button class="domain-card tone-${d.tone}" onclick="domainHome('${d.code}')"><span class="domain-symbol">${d.code}</span><span class="menu-copy"><strong>${d.name}</strong><span>${d.summary}</span></span><span class="menu-arrow">${menuIcon('arrow',21)}</span></button>`).join('')}</section>
 <p class="curriculum-note">De huidige indeling volgt de VWO-syllabus 2027. De HAVO-domeinen en overige oefeningen worden later uitgewerkt.</p>`;
}
function domainHome(code){
 const d=examDomains.find(x=>x.code===code);
 if(!d){examHome();return;}
 header(6);
 main.innerHTML=`${backLink('Examendomeinen','examHome()')}<section class="home-heading compact-heading"><p class="home-subject">Examendomeinen · VWO</p><h1>Domein ${d.code} – ${d.name}</h1><p>${d.summary}</p></section>
 <section class="curriculum-list" aria-label="Subdomeinen">${d.subs.map((s,i)=>code==='B'&&i===0?`<button class="curriculum-row research-link" onclick="b1Home()"><span><strong>${s}</strong><small>4.1–4.4 · ${activeStudyCount(b1Bank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:code==='B'&&i===1?`<button class="curriculum-row research-link" onclick="b2Home()"><span><strong>${s}</strong><small>5.1–5.2 · ${activeStudyCount(b2Bank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:code==='B'&&i===2?`<button class="curriculum-row research-link" onclick="b3Home()"><span><strong>${s}</strong><small>6 · ${activeStudyCount(b3Bank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:code==='C'&&i===0?`<button class="curriculum-row research-link" onclick="c1Home()"><span><strong>${s}</strong><small>9.1–9.2.5 · ${activeStudyCount(c1Bank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:code==='C'&&i===1?`<button class="curriculum-row research-link" onclick="c2Home()"><span><strong>${s}</strong><small>10.1–10.2 · ${activeStudyCount(c2Bank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:code==='C'&&i===2?`<button class="curriculum-row research-link" onclick="c3Home()"><span><strong>${s}</strong><small>11.1–11.4 · ${activeStudyCount(c3Bank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:code==='C'&&i===3?`<button class="curriculum-row research-link" onclick="c4Home()"><span><strong>${s}</strong><small>12.1–12.6 · ${activeStudyCount(c4Bank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:code==='C'&&i===4?`<button class="curriculum-row research-link" onclick="c5Home()"><span><strong>${s}</strong><small>13.1–13.3 · ${activeStudyCount(c5Bank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:`<div class="curriculum-row research-pending"><strong>${s}</strong><small>In ontwikkeling</small></div>`).join('')}</section>
 <p class="curriculum-note" role="status">${code==='B'?'Alle drie de CE-subdomeinen van B zijn beschikbaar voor herkennen en toepassen. Examenniveau is nog in ontwikkeling.':code==='C'?'Alle vijf de subdomeinen van C zijn beschikbaar voor herkennen en toepassen. Examenniveau is nog in ontwikkeling.':'De oefeningen voor dit domein zijn nog in ontwikkeling.'}</p>`;
}
function researchHome(){
 header(5);
 main.innerHTML=`${backLink('Hoofdmenu','landing()')}<section class="home-heading compact-heading"><h1>Onderzoeksvaardigheden</h1><p>Onderzoek begrijpen, opzetten en beoordelen.</p></section>
 <section class="curriculum-list" aria-label="Onderzoeksonderwerpen">${researchTopics.map((t,i)=>i===0?`<button class="curriculum-row research-link" onclick="researchQuestionsHome()"><span><strong>${t}</strong><small>A3.2 · Fase 1 · ${activeStudyCount(rqBank)} oefeningen</small></span><span aria-hidden="true">→</span></button>`:`<div class="curriculum-row research-pending"><strong>${t}</strong><small>In ontwikkeling</small></div>`).join('')}</section>
 <p class="curriculum-note" role="status">De overige onderzoeksonderwerpen zijn nog in ontwikkeling.</p>`;
}
landing()
