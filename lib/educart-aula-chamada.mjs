export const isCombined = action => ['aula_chamada_list','aula_chamada_save','aula_chamada_cancel'].includes(action);
const statuses = new Set(['','presente','falta','justificada']);
export async function combined(body,{key,base,json,fetcher=fetch}) {
 if(!key)return json({error:'unavailable'},503);
 const action=body.action.slice('aula_chamada_'.length), args={p_acao:action};
 if(action!=='list'){
  if(typeof body.id!=='string'||!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(body.id)||!Number.isSafeInteger(body.version)||body.version<0)return json({error:'invalid_request'},422);
  Object.assign(args,{p_id:body.id,p_versao:body.version});
 }
 if(action==='save'){
  const {group,date,hours,teacher,marks}=body;
  if(typeof group!=='string'||!/^T[1-5]$/.test(group)||typeof date!=='string'||!/^20\d\d-\d\d-\d\d$/.test(date)||isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||
   typeof teacher!=='string'||!/^DOC-[1-9]\d*$/.test(teacher)||!Number.isFinite(hours)||hours<=0||hours>24||
   !marks||typeof marks!=='object'||Array.isArray(marks)||Object.keys(marks).length>99||
   !Object.entries(marks).every(([id,s])=>new RegExp('^'+group+'-\\d{2}$').test(id)&&statuses.has(s)))return json({error:'invalid_request'},422);
  Object.assign(args,{p_turma:group,p_dia:date,p_horas:hours,p_docente:teacher,p_marcacoes:marks});
 }
 try{
  const r=await fetcher(new URL('/functions/v1/educart-aula-chamada',base),{method:'POST',signal:AbortSignal.timeout(8000),cache:'no-store',headers:{'x-educart-secretaria':key,'Content-Type':'application/json'},body:JSON.stringify(args)});
  const out=await r.json();
  if(!r.ok)return out.code==='40001'?json({error:'conflict'},409):['22023','23514'].includes(out.code)?json({error:'invalid_lesson'},422):json({error:'data_unavailable'},502);
  if(action==='list')return Array.isArray(out)?json({lessons:out}):json({error:'invalid_upstream'},502);
  return out?.ok===true?json(out):json({error:'invalid_upstream'},502);
 }catch{return json({error:'data_unavailable'},502);}
}
