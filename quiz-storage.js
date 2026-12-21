// Opslaggrens: instellingen, één open poging en afgeronde pogingen.
// Geen accounts, externe requests of persoonsgegevens. Vervang later deze
// adapter om synchronisatie toe te voegen; de toetslogica kent geen backend.
const QuizStore=(()=>{
 const prefix='mawQuizV1.',memory=new Map();let error=false;
 function get(key,fallback){
  if(memory.has(key))return JSON.parse(memory.get(key));
  try{const raw=localStorage.getItem(prefix+key);return raw===null?fallback:JSON.parse(raw)}
  catch{error=true;return fallback}
 }
 function put(key,value){
  const raw=JSON.stringify(value);memory.set(key,raw);
  try{localStorage.setItem(prefix+key,raw);return true}catch{error=true;return false}
 }
 function saveHistory(session){
  const history=get('history',[]);const idx=history.findIndex(x=>x.id===session.id);
  if(idx<0)history.unshift(session);else history[idx]=session;
  return put('history',history);
 }
 function legacy(entry,score){
  if(!score||score.status==='pending'||score.status==='unanswered')return;
  try{
   // Gebruik dezelfde in-memory objecten en sleutels als de bestaande modules.
   const target=entry.statTarget();Object.assign(target,JSON.parse(localStorage.getItem(entry.statKey)||'{}'));target[entry.legacyId]=entry.pointStats?{points:score.points,max:score.max}:score.status==='good';
   localStorage.setItem(entry.statKey,JSON.stringify(target));
  }catch{error=true}
 }
 return {get,put,saveHistory,legacy,failed:()=>error};
})();
