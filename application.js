// Gedeelde didactische structuur voor alle toepassingsvragen.
const applicationEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function applicationUnderlined(text){
 return applicationEscape(text).replace(/\[\[([\s\S]+?)\]\]/g,'<u>$1</u>');
}
function applyApplicationSpecs(){
 const banks=[b1Bank,b2Bank,b3Bank,c1Bank,c2Bank,c3Bank];
 for(const q of banks.flat()){
  if(q.level!==2)continue;
  const spec=applicationSpecs[q.id]||q.applicationDraft;
  if(!spec){console.warn('Nog geen specifieke antwoordstructuur:',q.id);continue}
  q.application=spec;
  if(spec.kind==='lesson'){
   q.model=spec.intro+'\n\n'+q.model;
   q.criteria=['Ik heb het begrip, de theorie of het relevante uitgangspunt eerst kort en correct uitgelegd.',...q.criteria];
  }else{
   q.model=spec.model;
   q.criteria=[
    ...(spec.kind==='mixed'?['Ik heb de overige lesstof kort en correct uitgelegd.']:[]),
    'Ik heb de gevraagde definitie-elementen van het kernconcept in mijn redenering verwerkt: '+spec.concepts.join(', ')+'.',
    ...q.criteria,
    'Ik heb de gebruikte formuleringen uit het kernconcept onderstreept; mijn concrete bronvoorbeelden niet.'
   ];
  }
 }
 // Bij onderzoek gaat het om een vaardigheid: alleen bij de expliciete
 // typeringsvraag is ook een korte uitleg van het vraagtype nodig.
 const q=rqBank.find(q=>q.id==='a32-0-2-0');
 if(q){
  q.model='Een beschrijvende onderzoeksvraag beschrijft kenmerken, verschillen of samenhang; zij zoekt geen verklaring.\n\nWelke samenhang bestaat er tussen deelname aan verenigingen en buurtverbondenheid onder 15- tot 19-jarige jongeren? Dit is daarom een beschrijvende vraag.';
  q.criteria=['Ik heb kort uitgelegd wat een beschrijvende onderzoeksvraag is.',...q.criteria];
 }
}
function applicationIsCore(q){return q.application&&q.application.kind!=='lesson'}
function applicationHelp(q){
 const spec=q.application;
 let heading='Gewone lesstof',steps;
 if(applicationIsCore(q)){
  heading=spec.kind==='mixed'?'Kernconcept én gewone lesstof':'Kernconcept';
  steps=[...(spec.kind==='mixed'?['Begin met een korte uitleg van het andere gevraagde begrip of uitgangspunt.']:[]),...spec.steps,'Verwerk de gebruikte definitie-elementen in je eigen redenering, met concrete gegevens uit de bron. Onderstreep alleen de formuleringen uit het kernconcept, niet de brongegevens.'];
 }else{
  steps=['Begin met een korte uitleg van de betekenis van het begrip, de theorie of het relevante uitgangspunt. Leg bij een vergelijking beide begrippen of perspectieven uit.','Haal concrete gegevens uit de bron aan.','Leg vervolgens uit waarom die gegevens passen bij het begrip of hoe de theorie het verschijnsel verklaart.'];
  if(q.prompt.toLowerCase().includes('hypothese'))steps=['Leg eerst het relevante uitgangspunt van het gevraagde paradigma kort uit.','Formuleer een toetsbare verwachting met de relevante kenmerken of variabelen uit de casus.','Leg uit waarom de verwachting past bij het uitgangspunt.'];
 }
 return `<details class="para-help"><summary>Stappenplan voor je antwoord · ${heading}</summary><ol>${steps.map(s=>`<li>${applicationEscape(s)}</li>`).join('')}</ol></details>`;
}
function applicationAnswerField(q,prefix){
 const id=prefix+'-answer';
 const core=applicationIsCore(q);
 return `<label class="para-label" for="${id}">Jouw antwoord</label><textarea id="${id}" maxlength="3000" required placeholder="Schrijf hier je antwoord…" ${core?`oninput="applicationPreview('${prefix}')"`:''}></textarea>${core?`<div class="application-underline"><button type="button" class="secondary-link" id="${prefix}-underline" onmousedown="event.preventDefault()" onclick="applicationToggleUnderline('${prefix}')"><u>U</u> Onderstreep geselecteerde tekst</button><p class="muted" id="${prefix}-underline-help">Selecteer de woorden uit het kernconcept in je antwoord en tik op Onderstreep. De onderstreepte tekst zie je in het voorbeeld hieronder. Tik nogmaals op een geselecteerde markering om die weg te halen.</p><div id="${prefix}-answer-preview" class="application-preview" hidden aria-label="Jouw antwoord met onderstreping"></div></div>`:''}`;
}
function applicationPreview(prefix){
 const el=document.querySelector('#'+prefix+'-answer'), preview=document.querySelector('#'+prefix+'-answer-preview');
 if(!el||!preview)return;
 preview.hidden=!el.value.trim();
 preview.innerHTML=applicationUnderlined(el.value);
}
function applicationToggleUnderline(prefix){
 const el=document.querySelector('#'+prefix+'-answer');
 if(!el||el.disabled)return;
 let start=el.selectionStart,end=el.selectionEnd;
 if(start===end){document.querySelector('#'+prefix+'-underline-help').textContent='Selecteer eerst de woorden die je wilt onderstrepen in je antwoord.';el.focus();return}
 let selected=el.value.slice(start,end);
 // Selectie binnen een gemarkeerd fragment: verwijder de hele bestaande markering.
 const before=el.value.lastIndexOf('[[',start), close=before>=0?el.value.indexOf(']]',before+2):-1;
 if(before>=0&&close>=end&&before<start){start=before;end=close+2;selected=el.value.slice(start,end);}
 const wrapped=selected.startsWith('[[')&&selected.endsWith(']]');
 if(!wrapped&&(/\[\[|\]\]/.test(selected))){
  document.querySelector('#'+prefix+'-underline-help').textContent='Selecteer één losse woordgroep of één bestaande markering.';
  return;
 }
 const next=wrapped?selected.slice(2,-2):'[['+selected+']]';
 if(el.value.length-(end-start)+next.length>el.maxLength)return;
 el.setRangeText(next,start,end,'select');el.focus();applicationPreview(prefix);
 document.querySelector('#'+prefix+'-underline-help').textContent='Selecteer de woorden uit het kernconcept en tik op Onderstreep. Hieronder zie je de onderstreping.';
}
function applicationFreezeAnswer(q,prefix){
 if(!applicationIsCore(q))return;
 applicationPreview(prefix);
 const el=document.querySelector('#'+prefix+'-underline');if(el)el.disabled=true;
}
function applicationModelMarkup(q){
 return applicationUnderlined(q.model);
}
applyApplicationSpecs();
