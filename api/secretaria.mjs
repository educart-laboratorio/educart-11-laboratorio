import {createHash, createHmac, randomBytes, timingSafeEqual} from "node:crypto";

const HOST="educart-houston-v95-staging.vercel.app", ORIGIN="https://"+HOST;
const URL="https://gmmrlibtaecpfyfmimia.supabase.co/rest/v1/rpc/educart_secretaria_preview_v1";
const PUBLIC="sb_publishable_kvP0VoWt7AtX2qKXTBWymQ_Q5cETqG0";
const ARTIST_PROFILES=[{"slug":"adilson-passos","name":"Adilson Passos"},{"slug":"aldo-gondim","name":"Aldo Gondim"},{"slug":"alvaro-firmino","name":"Álvaro Firmino"},{"slug":"ana-reis","name":"Ana Reis"},{"slug":"anna-silva","name":"Anna Silva"},{"slug":"arthur-regis","name":"Arthur Regis"},{"slug":"barbara-nunes","name":"Bárbara Nunes","avatar":"/artistas/assets/perfis-enquadrados/barbara-nunes.svg"},{"slug":"beatriz-david","name":"Beatriz David","avatar":"/artistas/assets/perfis-enquadrados/beatriz-david-elizza-2026.svg"},{"slug":"beatriz-montarroyos","name":"Beatriz Montarroyos"},{"slug":"beatriz-sampaio","name":"Beatriz Sampaio"},{"slug":"bia-brandao","name":"Bia Brandão"},{"slug":"bia-montarroyos","name":"Bia Montarroyos","avatar":"/artistas/assets/educart/festival-2025/mostra-02/22.webp"},{"slug":"bia-trabuco","name":"Bia Trabuco","avatar":"/artistas/assets/perfis-enquadrados/bia-trabuco.svg"},{"slug":"bruna-almeida","name":"Bruna Almeida"},{"slug":"caua-marinho","name":"Cauã Marinho"},{"slug":"celso-carvalho","name":"Celso Carvalho"},{"slug":"cibele-bandeira","name":"Cibele Bandeira"},{"slug":"cibele-paranhos","name":"Cibele Paranhos"},{"slug":"clarice-lemos","name":"Clarice Lemos","avatar":"/artistas/assets/educart/festival-2025/mostra-02/13.webp"},{"slug":"clarice-rezende","name":"Clarice Rezende","avatar":"/artistas/assets/perfis-enquadrados/clarice-rezende.svg"},{"slug":"clarisse-lemos","name":"Clarisse Lemos"},{"slug":"dai-dias","name":"Dai Dias"},{"slug":"dai-ferreira","name":"Dai Ferreira"},{"slug":"dan-menezes","name":"Dan Menezes","avatar":"/artistas/assets/educart/festival-2025/mostra-02/12.webp"},{"slug":"darah","name":"Darah"},{"slug":"dayse-correia","name":"Dayse Correia"},{"slug":"dildiana","name":"Dildiana","avatar":"/artistas/assets/educart/festival-2025/mostra-04/09.webp"},{"slug":"diosnara-silva","name":"Diosnara Silva"},{"slug":"duda-santos","name":"Duda Santos"},{"slug":"erica-dantas","name":"Érica Dantas"},{"slug":"evinho-araujo","name":"Evinho Araújo"},{"slug":"felipe-bispo","name":"Felipe Bispo","avatar":"/artistas/assets/perfis-enquadrados/felipe-bispo.svg"},{"slug":"fernando-guerreiro","name":"Fernando Guerreiro","avatar":"/artistas/assets/perfis-enquadrados/fernando-guerreiro-elizza-2026.svg"},{"slug":"gabriel-attano","name":"Gabriel Attano"},{"slug":"gabriel-da-matta","name":"Gabriel da Matta"},{"slug":"gabriela-duarte","name":"Gabriela Duarte"},{"slug":"geovane-eduardo","name":"Geovane Eduardo","avatar":"/artistas/assets/perfis-enquadrados/geovane-eduardo.svg"},{"slug":"germano","name":"Germano"},{"slug":"gideao-nogueira","name":"Gideão Nogueira"},{"slug":"hannah-mel","name":"Hannah Mel"},{"slug":"helena-ramos","name":"Helena Ramos"},{"slug":"henrique-bianchi","name":"Henrique Bianchi","avatar":"/artistas/assets/educart/festival-2025/mostra-04/02.webp"},{"slug":"icaro-moreira","name":"Ícaro Moreira"},{"slug":"icarorocai","name":"Ícaro’rocai"},{"slug":"isabel-jordan","name":"Isabel Jordan"},{"slug":"ivo-gomes","name":"Ivo Gomes"},{"slug":"jaci-magal","name":"Jaci Magal"},{"slug":"jack-rolim","name":"Jack Rolim"},{"slug":"jau-jambeiro","name":"Jau Jambeiro"},{"slug":"jennifer-freittas","name":"Jennifer Freittas"},{"slug":"jesse","name":"Jesse"},{"slug":"joao-toti","name":"João Todt"},{"slug":"jorge-barreto","name":"Jorge Barreto"},{"slug":"jotta-erre","name":"Jotta Erre"},{"slug":"kaio-ribeiro","name":"Kaio Ribeiro"},{"slug":"laira-maissa","name":"Laira Maissa"},{"slug":"larissa-lis","name":"Larissa Lis"},{"slug":"laura-assis","name":"Laura Assis"},{"slug":"laura-rocha","name":"Laura Rocha"},{"slug":"liliana-falcao","name":"Liliana Falcão"},{"slug":"lis-gabrieli","name":"Lis Gabrieli"},{"slug":"liz-moreira","name":"Liz Moreira","avatar":"/artistas/assets/educart/festival-2025/mostra-04/06.webp"},{"slug":"lu-franca","name":"Lu França"},{"slug":"luan-pinto","name":"Luan Pinto","avatar":"/artistas/assets/perfis-enquadrados/luan-pinto.svg"},{"slug":"lucas-s-dias","name":"Lucas S. Dias"},{"slug":"luiz-alberto-leal","name":"Luiz Leal","avatar":"/artistas/assets/perfis-enquadrados/luiz-alberto-leal.svg"},{"slug":"maia-calixto","name":"Maia Calixto"},{"slug":"maise","name":"Maíse"},{"slug":"maju-calderon","name":"Maju Calderon"},{"slug":"maria-flor","name":"Maria Flor"},{"slug":"maria-sotero","name":"Maria Sotero","avatar":"/artistas/assets/educart/festival-2025/mostra-04/11.webp"},{"slug":"mateus-de-jesus","name":"Mateus de Jesus"},{"slug":"mel-cosme","name":"Mel Cosme","avatar":"/artistas/assets/perfis-enquadrados/mel-cosme-elizza-2026.svg"},{"slug":"michele-santana","name":"Michele Santana","avatar":"/artistas/perfil/michele-santana/galeria/fotos/1PNLH39DvEG16EjSm-22t1W-HK2PCvjrJ.webp"},{"slug":"milene-miranda","name":"Milene Miranda"},{"slug":"mirelle-miqueias","name":"Mirelle Miqueias","avatar":"/artistas/assets/educart/festival-2025/mostra-02/22.webp"},{"slug":"mirelly-miqueas","name":"Mirelly Miqueas"},{"slug":"mon-anjos","name":"Mon Anjos","avatar":"/artistas/assets/educart/festival-2025/mostra-04/19.webp"},{"slug":"nadson-eca","name":"Nadson Eça"},{"slug":"nice-santana","name":"Nice Santana","avatar":"/artistas/assets/perfis-enquadrados/nice-santana.svg"},{"slug":"patricia-schoeller","name":"Patricia Schoeller"},{"slug":"paula-barbara","name":"Paula Bárbara"},{"slug":"paulo-guarisco","name":"Paulo Guarisco"},{"slug":"pedro-antonio","name":"Pedro Antônio","avatar":"/artistas/assets/perfis-enquadrados/pedro-antonio.svg"},{"slug":"rafael-lima","name":"Rafael Lima"},{"slug":"ramon-velasquez","name":"Ramón Velásquez"},{"slug":"rebeca-neves","name":"Rebeca Neves"},{"slug":"rhanna-borges","name":"Rhanna Borges","avatar":"/artistas/assets/perfis-enquadrados/rhanna-borges.svg"},{"slug":"rivonei-castro","name":"Rivonei Castro"},{"slug":"ro-barreto","name":"Rô Barreto"},{"slug":"rodrigo-melo","name":"Rodrigo Melo"},{"slug":"silvio-paiva","name":"Silvio Paiva"},{"slug":"suaila-badu","name":"Suaila Badu"},{"slug":"tarciso-ivo","name":"Tarciso Ivo"},{"slug":"thais-magalhaes","name":"Thais Magalhães"},{"slug":"thiago-oliveira","name":"Thiago Oliveira","avatar":"/artistas/assets/perfis-enquadrados/thiago-oliveira.svg"},{"slug":"vani-bia","name":"Vani Bia"},{"slug":"veloso","name":"Veloso"},{"slug":"vic-ribeiro","name":"Vic Ribeiro"},{"slug":"vicky-vargas","name":"Vicky Vargas","avatar":"/artistas/assets/perfis-enquadrados/vicky-vargas.svg"},{"slug":"vinicius-barreto","name":"Vinicius Barreto"},{"slug":"vinicius-machado","name":"Vinícius Machado","avatar":"/artistas/assets/educart/festival-2025/mostra-02/18.webp"},{"slug":"vinicius-neris","name":"Vinicius Neris"},{"slug":"vinicius-ramos","name":"Vinicius Ramos"},{"slug":"wlamir-mattos","name":"Wlamir Mattos","avatar":"/artistas/assets/perfis-enquadrados/wlamir-mattos.svg"},{"slug":"yago-savalla","name":"Yago Savalla","avatar":"/artistas/assets/educart/festival-2025/mostra-03/01.webp"},{"slug":"yaiza-olavo","name":"Yaiza Olavo"},{"slug":"yasmin-nascimento","name":"Yasmin Nascimento"}];
const ARTIST_SLUGS=new Set(ARTIST_PROFILES.map(p=>p.slug));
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
   if(['lesson_list','lesson_save','lesson_cancel'].includes(body?.action)){
     if(!getSession(req,signing))return json({error:'authentication_required'},401);
     const action=body.action.slice(7),args={p_secret:bridge,p_action:action};
     if(action!=='list'){
       if(typeof body.id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.id)||!Number.isSafeInteger(body.version)||body.version<0)return json({error:'invalid_request'},400);
       Object.assign(args,{p_id:body.id,p_version:body.version});
       if(action==='save'){
         if(typeof body.teacher!=='string'||!/^DOC-[1-9][0-9]*$/.test(body.teacher)||!['T1','T2','T3','T4','T5'].includes(body.group)||typeof body.date!=='string'||!/^(2026-12|2027-(0[1-9]|1[0-2]))-(0[1-9]|[12][0-9]|3[01])$/.test(body.date)||typeof body.hours!=='number'||!Number.isFinite(body.hours)||body.hours<=0||body.hours>24||Math.abs(body.hours*100-Math.round(body.hours*100))>0.000001)return json({error:'invalid_request'},400);
         Object.assign(args,{p_docente:body.teacher,p_turma:body.group,p_data:body.date,p_horas:body.hours});
       }
     }
     try{
       const response=await fetch(URL.replace(/educart_secretaria_preview_v1$/,'educart_secretaria_aulas_v1'),{method:'POST',cache:'no-store',signal:AbortSignal.timeout(10000),headers:{apikey:PUBLIC,'Accept-Profile':'secretaria_app','Content-Profile':'secretaria_app','Content-Type':'application/json'},body:JSON.stringify(args)});
       if(!response.ok){const e=await response.json().catch(()=>({}));return json({error:e.code==='40001'?'conflict':e.code==='22023'||e.code==='22007'||e.code==='22008'||e.code==='23514'?'invalid_lesson':'data_unavailable'},e.code==='40001'?409:['22023','22007','22008','23514'].includes(e.code)?422:502);}
       const result=await response.json();return action==='list'?(Array.isArray(result)?json({lessons:result}):json({error:'invalid_upstream'},502)):(result?.ok===true?json({ok:true}):json({error:'invalid_upstream'},502));
     }catch{return json({error:'data_unavailable'},502);}
   }
   if(body?.action==='teacher_payment_list'||body?.action==='teacher_payment_save'){
     if(!getSession(req,signing))return json({error:'authentication_required'},401);
     const write=body.action==='teacher_payment_save',args={p_secret:bridge,p_action:write?'save':'list'};
     if(write){
       if(typeof body.id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.id)||typeof body.teacher!=='string'||!/^DOC-[1-9][0-9]*$/.test(body.teacher)||typeof body.competencia!=='string'||!/^(2026-12|2027-(0[1-9]|1[0-2]))$/.test(body.competencia)||typeof body.value!=='number'||!Number.isFinite(body.value)||body.value<=0||body.value>1000000||Math.abs(body.value*100-Math.round(body.value*100))>0.000001||typeof body.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(body.date))return json({error:'invalid_request'},400);
       Object.assign(args,{p_id:body.id,p_docente:body.teacher,p_comp:body.competencia,p_valor:body.value,p_data:body.date});
     }
     try{
       const response=await fetch(URL.replace(/educart_secretaria_preview_v1$/,'educart_secretaria_docente_pagamento_v1'),{method:'POST',cache:'no-store',signal:AbortSignal.timeout(10000),headers:{apikey:PUBLIC,'Accept-Profile':'secretaria_app','Content-Profile':'secretaria_app','Content-Type':'application/json'},body:JSON.stringify(args)});
       if(!response.ok){const e=await response.json().catch(()=>({}));return json({error:'teacher_payment_unavailable'},e.code==='40001'?409:['22023','22007','22008','23514'].includes(e.code)?422:502);}
       const result=await response.json();
       if(!write)return Array.isArray(result)?json({payments:result}):json({error:'invalid_upstream'},502);
       const r=result?.receipt;
       return result?.ok===true&&r?.id===body.id&&r.docente_codigo===body.teacher&&r.competencia===body.competencia&&Number(r.valor)===body.value&&r.data_pagamento===body.date&&Number.isFinite(Date.parse(r.registrado_em))?json(result):json({error:'invalid_upstream'},502);
     }catch{return json({error:'data_unavailable'},502)}
   }
   if(body?.action==='artist_list'||body?.action==='artist_save'){
     if(!getSession(req,signing))return json({error:'authentication_required'},401);
     const write=body.action==='artist_save',args={p_secret:bridge,p_action:write?'save':'list'};
     if(write){
       if(typeof body.student!=='string'||!/^T[1-5]-[0-9]{2}$/.test(body.student)||body.student==='T5-99'||(body.slug!==null&&!ARTIST_SLUGS.has(body.slug))||!Number.isSafeInteger(body.version)||body.version<0)return json({error:'invalid_request'},400);
       Object.assign(args,{p_student:body.student,p_slug:body.slug,p_version:body.version});
     }
     try{
       const response=await fetch(URL.replace(/educart_secretaria_preview_v1$/,'educart_secretaria_artistas_v1'),{method:'POST',cache:'no-store',signal:AbortSignal.timeout(10000),headers:{apikey:PUBLIC,'Accept-Profile':'secretaria_app','Content-Profile':'secretaria_app','Content-Type':'application/json'},body:JSON.stringify(args)});
       if(!response.ok){const e=await response.json().catch(()=>({}));return json({error:e.code==='23505'||e.code==='40001'?'conflict':e.code==='22023'?'invalid_request':'data_unavailable'},e.code==='23505'||e.code==='40001'?409:e.code==='22023'?422:502);}
       const result=await response.json();
       if(write)return result?.ok===true?json({ok:true}):json({error:'invalid_upstream'},502);
       return Array.isArray(result)?json({profiles:ARTIST_PROFILES,links:result}):json({error:'invalid_upstream'},502);
     }catch{return json({error:'data_unavailable'},502);}
   }
   if(body?.action==='payment_read'||body?.action==='payment_save'){
     if(!getSession(req,signing))return json({error:'authentication_required'},401);
     const write=body.action==='payment_save';
     if(typeof body.student!=='string'||!/^T[1-5]-[0-9]{2}$/.test(body.student)||body.student==='T5-99'||typeof body.competencia!=='string'||!/^(2026-12|2027-(0[1-9]|1[0-2]))$/.test(body.competencia))return json({error:'invalid_request'},400);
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
       if(write&&['paid','partial'].includes(body.status)){
         const r=result.receipt;
         if(!r||r.student!==body.student||r.competencia!==body.competencia||r.status!==body.status||typeof r.name!=='string'||!['T1','T2','T3','T4','T5'].includes(r.group)||!Number.isFinite(Number(r.received))||Number(r.received)<=0||Number(r.received)!==body.received||!Number.isSafeInteger(r.version)||r.version!==body.version+1||typeof r.registered_at!=='string'||!Number.isFinite(Date.parse(r.registered_at)))return json({error:'receipt_unavailable'},502);
       }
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
