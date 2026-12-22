// Gedeelde index: uitsluitend verwijzingen naar de originele vragenbanken.
// Nieuwe vragen worden automatisch opgenomen; registreer nieuwe modules hier één keer.
const dbLevelNames=['Herkennen','Toepassen','Zelf formuleren','Onderscheiden','Benoemen','Aanvullen','Uitschrijven','Onderbouwen','Vergelijken','Examenniveau'];
const dbExamModules=[
 {code:'B1',bank:b1Bank,topics:b1Topics,codes:b1Codes,levelNames:b1Levels,stats:()=>b1Stats,key:'mawB1_2027'},
 {code:'B2',bank:b2Bank,topics:b2Topics,codes:b2Codes,levelNames:b2Levels,stats:()=>b2Stats,key:'mawB2_2027'},
 {code:'B3',bank:b3Bank,topics:b3Topics,codes:b3Codes,levelNames:b3Levels,stats:()=>b3Stats,key:'mawB3_2027'},
 {code:'C1',bank:c1Bank,topics:c1Topics,codes:c1Codes,order:c1TopicOrder,levelNames:c1Levels,stats:()=>c1Stats,key:'mawC1_2027'},
 {code:'C2',bank:c2Bank,topics:c2Topics,codes:c2Codes,order:c2TopicOrder,levelNames:c2Levels,stats:()=>c2Stats,key:'mawC2_2027'},
 {code:'C3',bank:c3Bank,topics:c3Topics,codes:c3Codes,order:c3TopicOrder,levelNames:c3Levels,stats:()=>c3Stats,key:'mawC3_2027'},
 {code:'C4',bank:c4Bank,topics:c4Topics,codes:c4Codes,order:c4TopicOrder,levelNames:c4Levels,stats:()=>c4Stats,key:'mawC4_2027'},
 {code:'C5',bank:c5Bank,topics:c5Topics,codes:c5Codes,order:c5TopicOrder,levelNames:c5Levels,stats:()=>c5Stats,key:'mawC5_2027'}
];
const dbResearchModules=[{code:'RQ',title:researchTopics[0],bank:rqBank,topics:rqTopics,levelNames:rqLevels,stats:()=>rqStats,key:'mawResearch2027'}];
const dbUnique=items=>[...new Set(items)];
const dbEscape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function dbBuildCatalog(){
 const entries=new Map(),nodes=new Map();
 function add(entry){if(entries.has(entry.id))throw Error('Dubbele vraag-ID: '+entry.id);entries.set(entry.id,entry);return entry.id}
 function node(id,label,children=[],ids=[]){
  const n={id,label,children,ids:dbUnique([...ids,...children.flatMap(c=>c.ids)])};
  n.leaves=children.length?children.flatMap(c=>c.leaves):n.ids.length?[id]:[];
  nodes.set(id,n);return n;
 }
 const conceptIds=data.map(d=>levels.map((name,i)=>add({id:'concept:'+i+'-'+d.i,originalId:String(d.i),legacyId:i+'-'+d.i,kind:'concept',q:d,originalLevel:i,level:name,levelTags:[name],module:'Kernconcepten',topic:d.name,statKey:'mawSyllabus2027',statTarget:()=>stats})));
 const conceptRoot=node('concepts','Kernconcepten',[1,2,3,4].map(group=>node('concept-group-'+group,topics[group],data.filter(d=>d.group.includes(String(group))).map(d=>node('concept-'+group+'-'+d.i,d.name,[],conceptIds[d.i])))));
 const paradigmIds=parBanks.flatMap((bank,i)=>bank.map((q,j)=>{
  // Niveau 4 heet in de bestaande module 'Toepassen': één perspectief per casus.
  const tags=i===3?['Toepassen','Vergelijken']:[parLevels[i]];
  return add({id:'paradigm:'+i+'-'+q.id,originalId:q.id,legacyId:i+'-'+q.id,kind:'paradigm',q,variant:i===0?j%3:null,originalLevel:i,level:parLevels[i],levelTags:tags,module:'Paradigma’s',topic:paradigms[q.paradigm].short,statKey:'mawParadigms2027',statTarget:()=>parStats});
 }));
 const moduleIds=new Map();
 for(const m of [...dbResearchModules,...dbExamModules]){
  const research=m.code==='RQ'||dbResearchModules.includes(m);
  const title=m.title||examDomains.flatMap(d=>d.subs).find(s=>s.startsWith(m.code+' '))||m.code;
  const ids=m.bank.filter(activeStudyQuestion).map(q=>{
   const name=m.levelNames[q.level];
   const compare=(m.code==='B3'&&q.topic===3)||((m.code==='C2'&&q.topic===4||m.code==='C3'&&q.topic===1)&&/vergelijk|verschil.*paradigma|beide paradigma/i.test(q.prompt));
   return add({id:'study:'+q.id,originalId:q.id,legacyId:q.id,kind:research?'research':'domain',q,originalLevel:q.level,level:name,levelTags:compare?[name,'Vergelijken']:[name],module:title,topic:m.topics[q.topic],code:m.codes?.[q.topic]||'',subdomain:research?null:m.code,domain:research?null:m.code[0],statKey:m.key,statTarget:m.stats,pointStats:true});
  });
  moduleIds.set(m.code,ids);
 }
 const generalPar=node('par-general','Algemene paradigma’s',paradigms.map((p,i)=>node('par-'+i,p.name,[],paradigmIds.filter(id=>entries.get(id).q.paradigm===i))));
 const contextPar=node('par-context','Paradigma’s per context',paradigmContextLinks.map(link=>node('par-context-'+link.id,link.title,[],(moduleIds.get(link.subdomain)||[]).filter(id=>!link.topics||link.topics.includes(entries.get(id).q.topic)))));
 const comparison=node('par-compare','Paradigma’s vergelijken',[],[...entries.values()].filter(e=>e.levelTags.includes('Vergelijken')).map(e=>e.id));
 const paradigmRoot=node('paradigms','Paradigma’s',[generalPar,contextPar,comparison]);
 function studyNode(m,id,label){return node(id,label,(m.order||m.topics.map((_,i)=>i)).map(i=>node(id+'-'+i,m.topics[i],[],(moduleIds.get(m.code)||[]).filter(key=>entries.get(key).q.topic===i))))}
 const researchRoot=node('research','Onderzoeksvaardigheden',[
  ...dbResearchModules.map(m=>studyNode(m,'research-'+m.code,m.title)),
  ...['Conceptuele modellen','Onafhankelijke en afhankelijke variabelen','Operationaliseren en indicatoren','Onderzoeksmethoden','Validiteit en betrouwbaarheid','Steekproeven, representativiteit en generaliseerbaarheid','Correlatie en causaliteit','Statistiek en onderzoeksresultaten'].filter(label=>!dbResearchModules.some(m=>m.title===label)).map((label,i)=>node('research-pending-'+i,label))
 ]);
 const domainRoot=node('domains','Examendomeinen',examDomains.map(d=>node('domain-'+d.code,'Domein '+d.code+' – '+d.name,d.subs.map(label=>{
  const code=label.split(' ')[0],m=dbExamModules.find(m=>m.code===code);
  return m?studyNode(m,'domain-'+code,label):node('domain-'+code,label)
 }))));
 return {entries,nodes,roots:[conceptRoot,paradigmRoot,researchRoot,domainRoot]};
}
const dbCatalog=dbBuildCatalog();
function dbFrontier(selection,catalog=dbCatalog){
 const set=new Set(selection);
 function walk(n){if(!n.leaves.some(x=>set.has(x)))return [];if(n.leaves.every(x=>set.has(x)))return [n];return n.children.flatMap(walk)}
 return catalog.roots.flatMap(walk);
}
function dbToggle(selection,nodeId,checked,catalog=dbCatalog){
 const set=new Set(selection);const n=catalog.nodes.get(nodeId);
 if(n)for(const leaf of n.leaves){if(checked)set.add(leaf);else set.delete(leaf)}
 return [...set];
}
// Bewaar de expliciet aangeklikte onderwerpblokken: twee volledig gekozen
// subdomeinen blijven twee verdeelgroepen, ook als het domein daardoor vol is.
function dbSelectedLeaves(groupIds,catalog=dbCatalog){return dbUnique(groupIds.flatMap(id=>catalog.nodes.get(id)?.leaves||[]))}
function dbChangeGroups(groupIds,nodeId,on,catalog=dbCatalog){
 const n=catalog.nodes.get(nodeId);if(!n||!n.leaves.length)return groupIds;
 const cut=new Set(n.leaves);
 if(on){
  if(groupIds.some(id=>n.leaves.every(x=>catalog.nodes.get(id)?.leaves.includes(x))))return groupIds;
  return [...groupIds.filter(id=>!catalog.nodes.get(id)?.leaves.every(x=>cut.has(x))),nodeId];
 }
 function subtract(g){if(!g.leaves.length)return [];if(!g.leaves.some(x=>cut.has(x)))return [g.id];if(g.leaves.every(x=>cut.has(x)))return [];return g.children.flatMap(subtract)}
 return dbUnique(groupIds.flatMap(id=>{const g=catalog.nodes.get(id);return g?subtract(g):[]}));
}
function dbGroups(groupIds,levelSelection,catalog=dbCatalog){
 const set=new Set(levelSelection);
 return groupIds.map(id=>catalog.nodes.get(id)).filter(Boolean).map(n=>({id:n.id,label:n.label,ids:n.ids.filter(id=>catalog.entries.get(id)?.levelTags.some(l=>set.has(l)))}));
}
function dbAvailable(groups){return dbUnique(groups.flatMap(g=>g.ids))}
// Verdeel op het hoogste volledig geselecteerde niveau, met herverdeling
// bij uitputting. Aliassen gebruiken dezelfde centrale IDs.
function dbGenerate(groups,count,distribution,shuffleFn=shuffle){
 const available=dbAvailable(groups);count=Math.min(available.length,Math.max(0,Math.floor(count)));
 const active=groups.filter(g=>g.ids.length),out=[];
 if(distribution==='random'){
  const counts=new Map(active.map(g=>[g.id,0]));
  for(const id of shuffleFn(available).slice(0,count)){
   const choices=active.filter(g=>g.ids.includes(id));
   choices.sort((a,b)=>counts.get(a.id)-counts.get(b.id));
   const g=choices[0];counts.set(g.id,counts.get(g.id)+1);out.push({id,groupId:g.id});
  }
 }else{
  // Geef iedere groep per ronde één extra plek. Bij overlap kan een
  // bestaande toewijzing worden omgeruild voor een ander beschikbaar item:
  // dit voorkomt dat een breed blok alle vragen van een smal blok wegneemt.
  const multiplicity=new Map(available.map(id=>[id,active.filter(g=>g.ids.includes(id)).length]));
  const pools=shuffleFn(active).map(g=>({id:g.id,ids:shuffleFn(g.ids).sort((a,b)=>multiplicity.get(a)-multiplicity.get(b))}));
  const poolMap=new Map(pools.map(p=>[p.id,p]));
  const owners=new Map();
  function augment(group,seenGroups,seenIds){
   if(seenGroups.has(group.id))return false;
   seenGroups.add(group.id);
   for(const id of group.ids){
    if(seenIds.has(id))continue;
    const owner=owners.get(id);
    if(owner===group.id)continue;
    seenIds.add(id);
    if(!owner||augment(poolMap.get(owner),seenGroups,seenIds)){owners.set(id,group.id);return true}
   }
   return false;
  }
  while(owners.size<count){
   let changed=false;
   for(const group of pools){
    if(augment(group,new Set(),new Set()))changed=true;
    if(owners.size===count)break;
   }
   if(!changed)break;
  }
  for(const [id,groupId] of owners)out.push({id,groupId});
 }
 return shuffleFn(out);
}
function dbHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function dbOrder(items,seed){return [...items].sort((a,b)=>dbHash(seed+'|'+a.key)-dbHash(seed+'|'+b.key))}
const dbSteps=steps=>'<details class="para-help"><summary>Stappenplan voor je antwoord</summary><ol>'+steps.map(s=>'<li>'+dbEscape(s)+'</li>').join('')+'</ol></details>';
const dbParaSteps=['Begin met een korte uitleg van het relevante uitgangspunt of een aanname.','Haal een concreet gegeven uit de bron aan.','Leg uit hoe het uitgangspunt bij de bron past.'];
function dbView(entry,seed=''){
 const q=entry.q,base={id:entry.id,label:[entry.module,entry.topic,entry.level].join(' · '),source:'',explanation:'',help:'',criteria:[],type:'mc'};
 const options=arr=>dbOrder(arr,seed+entry.id);
 if(entry.kind==='concept'){
  const i=entry.originalLevel,d=q;
  const prompt=i<2?'Welk concept hoort bij deze definitie?':i===2?'Vul de ontbrekende woorden in de definitie van '+d.name+' aan.':'Schrijf de volledige syllabusdefinitie van '+d.name+'.';
  const view={...base,label:'Kernconcepten · '+entry.level,prompt,source:i<2?(d.i<4?d.def.replace(d.name.toLowerCase(),'_____'):d.def):'',model:d.name+' — '+d.def,explanation:'Dit is de letterlijke definitie uit de syllabus. Vergelijk je antwoord met deze definitie.'+(d.name==='Macht'?' '+powerSourceOverviewText():'')};
  if(i===0){const other=dbOrder(data.filter(x=>x.i!==d.i&&(x.i<4)===(d.i<4)).map(x=>({key:String(x.i),text:x.name})),seed+entry.id+'d').slice(0,3);return {...view,options:options([{key:String(d.i),text:d.name},...other]),correct:String(d.i)}}
  if(i===1)return {...view,type:'text',expected:d.name};
  if(i===2)return {...view,type:'blanks',parts:d.raw.split('*'),expected:d.words};
  return {...view,type:'definition',expected:d.def,help:'<p class="muted">Hoofdletters, extra spaties en leestekens tellen niet mee.</p>'};
 }
 if(entry.kind==='paradigm'){
  base.label='Paradigma’s · '+entry.level;
  const p=paradigms[q.paradigm],i=entry.originalLevel,po=()=>options(paradigms.map((p,j)=>({key:String(j),text:p.name})));
  if(i===0){
   const reason=p.name+' — '+q.text,explanation=p.focus+': '+p.summary;
   if(entry.variant===0)return {...base,prompt:'Bij welk paradigma hoort deze aanname?',source:q.text,options:po(),correct:String(q.paradigm),model:reason,explanation};
   if(entry.variant===1){
    const others=paradigms.flatMap((_,j)=>j===q.paradigm?[]:[dbOrder(paradigmAssumptionBank.filter(a=>a.paradigm===j).map(a=>({key:a.id,text:a.text})),seed+entry.id)[0]]);
    return {...base,prompt:'Welke aanname hoort bij het '+p.name+'?',options:options([{key:q.id,text:q.text},...others]),correct:q.id,model:reason,explanation};
   }
   const at=q.text.toLowerCase().indexOf(q.blank.toLowerCase());
   return {...base,prompt:'Vul de ontbrekende woorden in de aanname van het '+p.name+' aan.',type:'blanks',parts:[q.text.slice(0,at),q.blank,q.text.slice(at+q.blank.length)],expected:[q.blank],model:reason,explanation};
  }
  if(i===1)return {...base,prompt:'Welk paradigma herken je in deze bron?',source:q.source,sourceTitle:q.title,options:po(),correct:String(q.paradigm),model:p.name,explanation:q.why};
  if(i===2)return {...base,type:'open',prompt:'Vanuit welk paradigma wordt hier geredeneerd? Gebruik een relevante aanname en een concreet gegeven uit de bron.',source:q.source,sourceTitle:q.title,help:dbSteps(['Benoem het paradigma.',...dbParaSteps]),model:p.name+' — '+p.summary+'\n\nDe aanname: '+p.assumptions[q.assumption][0]+'\n\nGegeven uit de bron: '+q.evidence+'\n\nVerband: '+q.reason,explanation:q.reason,criteria:['Ik heb het juiste paradigma genoemd.','Ik heb eerst een relevante aanname of het uitgangspunt kort en correct uitgelegd.','Ik heb een concreet gegeven uit de bron gebruikt.','Ik heb uitgelegd hoe de aanname bij dit gegeven past.']};
  return {...base,type:'open',source:q.source,sourceTitle:q.title,prompt:parCasePrompt(q),help:dbSteps(parCaseSteps),model:p.name+' — '+p.summary+'\n\n'+q.models[q.paradigm],explanation:p.summary,criteria:parCaseCriteria(q)};
 }
 const label=[entry.module,entry.code,entry.topic,q.hofstede?'Dimensies van Hofstede':'',q.theme||'',entry.level,q.source?'Fictieve casus':''].filter(Boolean).join(' · ');
 if(q.options)return {...base,label,source:q.source,prompt:q.prompt,options:options(q.options.map((text,i)=>({key:String(i),text}))),correct:String(q.correct),model:q.options[q.correct],explanation:q.explanation};
 return {...base,label,source:q.source,prompt:q.prompt,type:'open',help:entry.kind==='research'?dbSteps(q.steps||[]):applicationHelp(q),model:q.model,explanation:q.explanation,criteria:q.criteria,core:entry.kind==='domain'&&applicationIsCore(q),modelMarkup:entry.kind==='domain'?applicationModelMarkup(q):null,question:q};
}
function dbHasAnswer(value){return Array.isArray(value)?value.some(v=>String(v||'').trim()):typeof value==='string'&&value.trim()!==''}
function dbScore(view,value,checks=null){
 const max=view.type==='open'?view.criteria.length:view.type==='blanks'?view.expected.length:1;
 if(!dbHasAnswer(value))return {status:'unanswered',points:0,max,method:view.type==='open'?'self':'auto'};
 if(view.type==='open'&&checks===null)return {status:'pending',points:null,max,method:'self'};
 let points;
 if(view.type==='open')points=view.criteria.filter((_,i)=>checks[i]===true).length;
 else if(view.type==='mc')points=String(value)===view.correct?1:0;
 else if(view.type==='blanks')points=view.expected.filter((word,i)=>norm(value[i]||'')===norm(word)).length;
 else if(view.type==='definition')points=compareText(value,view.expected).ok?1:0;
 else points=(norm(value)===norm(view.expected)||(view.expected==='Sociale (on)gelijkheid'&&norm(value)==='sociale on gelijkheid'))?1:0;
 return {status:points===max?'good':points===0?'wrong':'partial',points,max,method:view.type==='open'?'self':'auto'};
}
