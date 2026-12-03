import {createHash, createHmac, randomBytes, timingSafeEqual} from "node:crypto";

const HOST="educart-houston-v95-staging.vercel.app", ORIGIN="https://"+HOST;
const URL="https://gmmrlibtaecpfyfmimia.supabase.co/rest/v1/rpc/educart_secretaria_preview_v1";
const PUBLIC="sb_publishable_kvP0VoWt7AtX2qKXTBWymQ_Q5cETqG0";
const NAME="__Secure-ed-sec", TTL=30*60, attempts=new Map();
const hd={"Cache-Control":"private, no-store, max-age=0","Pragma":"no-cache","X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex, nofollow","Vary":"Cookie"};
const json=(body,status=200,extra={})=>Response.json(body,{status,headers:{...hd,...extra}});
function equals(a,b){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)}
function limit(key){
 const now=Date.now(), v=attempts.get(key);
 if(v&&v.until>now){v.n++;return v.n>8;}
 if(attempts.size>1500){for(const [k,w] of attempts)if(w.until<=now)attempts.delete(k);if(attempts.size>2000)attempts.delete(attempts.keys().next().value)}
 attempts.set(key,{until:now+5*60*1000,n:1});return false;
}
function sig(token,s){return createHmac('sha256',s).update(token).digest('base64url')}
function getSession(req,s){
 const cookie=req.headers.get('cookie')?.match(/(?:^|;\s*)__Secure-ed-sec=([A-Za-z0-9._-]+)/)?.[1];
 const m=cookie?.match(/^([0-9]{10})\.([a-f0-9]{32})\.([A-Za-z0-9_-]{43})$/);
 return !!m&&Number(m[1])>Date.now()/1000&&equals(m[3],sig(m[1]+'.'+m[2],s));
}
const cookie=(value,ttl)=>NAME+'='+value+'; Path=/api/secretaria; Max-Age='+ttl+'; HttpOnly; Secure; SameSite=Strict';
export default { async fetch(req) {
 const u=new globalThis.URL(req.url);
 if(u.hostname!==HOST)return json({error:'not_found'},404);
 const passwordHash=process.env.EDUCART_SEC_PASSWORD_HASH, bridge=process.env.EDUCART_SEC_RPC, signing=process.env.EDUCART_SEC_SIGN;
 if(![passwordHash,bridge,signing].every(x=>/^[a-f0-9]{64}$/.test(x||'')))return json({error:'unavailable'},503);
 if(req.method==='POST'){
   if(req.headers.get('origin')!==ORIGIN)return json({error:'forbidden'},403);
   if(!/^application\/json(?:;|$)/i.test(req.headers.get('content-type')||''))return json({error:'invalid_request'},415);
   if(Number(req.headers.get('content-length')||0)>512)return json({error:'too_large'},413);
   let body;try{const raw=await req.text();if(raw.length>512)return json({error:'too_large'},413);body=JSON.parse(raw);}catch{return json({error:'invalid_request'},400);}
   if(body?.action==='logout')return json({ok:true},200,{'Set-Cookie':cookie('',0)});
   if(body?.action==='payment_read'||body?.action==='payment_save'){
     if(!getSession(req,signing))return json({error:'authentication_required'},401);
     const write=body.action==='payment_save';
     if(typeof body.student!=='string'||!/^T[1-5]-[0-9]{2}$/.test(body.student)||body.student==='T5-99'||typeof body.competencia!=='string'||!/^2027-(0[1-9]|1[0-2])$/.test(body.competencia))return json({error:'invalid_request'},400);
     const args={p_secret:bridge,p_action:write?'save':'read',p_student:body.student,p_comp:body.competencia};
     if(write){
       const validAmount=x=>x===null||(typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=1000000&&Math.abs(x*100-Math.round(x*100))<0.000001);
       if(!Number.isSafeInteger(body.version)||body.version<0||!['unknown','paid','pending','partial','waived','late'].includes(body.status)||!validAmount(body.due)||!validAmount(body.received)||(body.date!==null&&(typeof body.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(body.date))))return json({error:'invalid_request'},400);
       Object.assign(args,{p_version:body.version,p_status:body.status,p_due:body.due,p_received:body.received,p_date:body.date});
     }
     try{
       const response=await fetch(URL.replace(/educart_secretaria_preview_v1$/,'educart_secretaria_mensalidade_v1'),{method:'POST',cache:'no-store',signal:AbortSignal.timeout(10000),headers:{apikey:PUBLIC,'Accept-Profile':'secretaria_app','Content-Profile':'secretaria_app','Content-Type':'application/json'},body:JSON.stringify(args)});
       if(!response.ok){const e=await response.json().catch(()=>({}));return json({error:e.code==='40001'?'conflict':e.code==='22023'||e.code==='23514'||e.code==='22007'?'invalid_payment':'data_unavailable'},e.code==='40001'?409:e.code==='22023'||e.code==='23514'||e.code==='22007'?422:502);}
       const result=await response.json();
       if(write?result?.ok!==true:!Number.isSafeInteger(result?.version))return json({error:'invalid_upstream'},502);
       return json(result);
     }catch{return json({error:'data_unavailable'},502);}
   }
   if(body?.action!=='login'||typeof body.password!=='string'||body.password.length>128)return json({error:'invalid_request'},400);
   const ip=(req.headers.get('x-vercel-forwarded-for')||'shared').slice(0,80);
   if(limit(ip))return json({error:'try_later'},429,{'Retry-After':'300'});
   if(!equals(createHash('sha256').update(body.password).digest('hex'),passwordHash))return json({error:'invalid'},401);
   attempts.delete(ip);
   const session=Math.floor(Date.now()/1000+TTL)+'.'+randomBytes(16).toString('hex');
   return json({ok:true},200,{'Set-Cookie':cookie(session+'.'+sig(session,signing),TTL)});
 }
 if(req.method!=='GET')return json({error:'method'},405,{Allow:'GET, POST'});
 if(!getSession(req,signing))return json({error:'authentication_required'},401);
 const year=u.searchParams.get('year');
 if(!['2026','2027'].includes(year))return json({error:'invalid_year'},400);
 try{
   const response=await fetch(URL,{method:'POST', cache:'no-store',signal:AbortSignal.timeout(7000),headers:{apikey:PUBLIC,'Accept-Profile':'secretaria_app','Content-Profile':'secretaria_app','Content-Type':'application/json'},body:JSON.stringify({p_secret:bridge,p_year:Number(year)})});
   if(!response.ok)return json({error:'data_unavailable'},502);
   const p=await response.json();
   if(!p||!['student','teachers','monthly','hours'].every(k=>Array.isArray(p[k])))return json({error:'invalid_upstream'},502);
   return json({student:p.student,teachers:p.teachers,monthly:p.monthly,hours:p.hours});
 }catch{return json({error:'data_unavailable'},502);}
}};
