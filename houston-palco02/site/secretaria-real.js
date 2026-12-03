(() => {
'use strict';
const host = location.hostname;
const $=id=>document.getElementById(id);
if (host!=='educart-houston-v95-staging.vercel.app' && !(host.startsWith('educart-houston-v95-staging-')&&host.endsWith('.vercel.app'))) { $('access').hidden=true; $('err').textContent='Disponível apenas na Candidata Oficial.'; return; }
const base="https://gmmrlibtaecpfyfmimia.supabase.co", publicKey="sb_publishable_kvP0VoWt7AtX2qKXTBWymQ_Q5cETqG0";
const months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const groups=['T1','T2','T3','T4','T5'];
const money=v=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const statusLabel={pago:'Pago',pendente:'Pendente',parcial:'Parcial',bolsa:'Bolsa',paid:'Pago',pending:'Pendente',partial:'Parcial',scholarship:'Bolsa',waived:'Isento',unknown:'Situação não informada'};
const symbols={Pago:'✓',Pendente:'!',Parcial:'◐',Bolsa:'B',Isento:'I'};
let token='',student=[],teachers=[],monthly=[],hours=[], authTimer, loadSeq=0, busy=false;
const nowParts=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'numeric',timeZone:'America/Bahia'}).formatToParts(new Date());
const yearNow=Number(nowParts.find(x=>x.type==='year').value), monthNow=Number(nowParts.find(x=>x.type==='month').value);
$('year').innerHTML=[...new Set([2026,2027,yearNow])].sort().map(y=>'<option>'+y+'</option>').join('');
$('year').value=String(yearNow);
$('month').innerHTML=months.map((m,i)=>'<option value="'+i+'">'+m+'</option>').join('');
$('month').value=String(monthNow-1);
for(const id of ['paygroup','studentfilter'])$(id).innerHTML=groups.map(g=>'<option>'+g+'</option>').join('');
function stat(label,value){return '<div class="stat"><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong></div>'}
function fail(e){return e.status===401?'Sua sessão expirou. Entre de novo.':e.status===403?'Esta conta não tem acesso de Direção.':'Não consegui consultar a base agora. Tente novamente.';}
async function req(path, options={}, secret=token){
 const response=await fetch(base+path,{...options,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',headers:{apikey:publicKey,...(secret?{Authorization:'Bearer '+secret}:{}),...(options.headers||{})}});
 if(!response.ok){const e=new Error('Request failed');e.status=response.status;throw e;}
 return response.json();
}
function query(table,params,secret=token){return req('/rest/v1/'+table+'?'+new URLSearchParams(params),{headers:{'Accept-Profile':'secretaria_app'}},secret);}
function rows(a){if(!Array.isArray(a))throw Error('Invalid response');return a;}
function tab(id){
 document.querySelectorAll('.section').forEach(s=>s.hidden=s.id!==id);
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===id)));
}
function reset(message=''){
 ++loadSeq;token='';clearTimeout(authTimer);student=[];teachers=[];monthly=[];hours=[];
 for(const id of ['summary','paytable','studentlist','teacherlist','reportdate','reportbody','load-state'])$(id).replaceChildren();
 $('app').hidden=true;$('lock').hidden=true;$('login').hidden=false;$('err').textContent=message;
}
const comp=(i)=>$('year').value+'-'+String(i+1).padStart(2,'0');
function render(){
 if(!token)return;
 const term=comp(Number($('month').value)), p=monthly.filter(x=>x.competencia===term), h=hours.filter(x=>x.competencia===term);
 const amounts=p.filter(x=>x.valor_recebido!=null).map(x=>Number(x.valor_recebido)), costs=h.filter(x=>x.valor_calculado!=null).map(x=>Number(x.valor_calculado));
 const sum=a=>a.reduce((n,v)=>n+v,0), received=amounts.length?money(sum(amounts)):'Sem registros', cost=costs.length?money(sum(costs)):'Sem registros', hsum=h.length?sum(h.map(x=>Number(x.horas)||0))+' h':'Sem registros';
 $('summary').innerHTML=stat('Alunos cadastrados',student.length)+stat('Lançamentos no mês',p.length)+stat('Recebido registrado',received)+stat('Custo docente registrado',cost);
 const lookup=new Map(monthly.map(x=>[x.estudante_id+'|'+x.competencia,x]));
 const list=student.filter(s=>s.turma_codigo===$('paygroup').value);
 $('paytable').innerHTML='<thead><tr><th>Aluno</th>'+months.map(m=>'<th scope="col">'+m+'</th>').join('')+'</tr></thead><tbody>'+list.map(s=>'<tr><th scope="row">'+esc(s.nome_exibicao)+'</th>'+months.map((m,i)=>{
   const entry=lookup.get(s.id+'|'+comp(i)), label=entry?(statusLabel[entry.situacao]||'Registro existente'):'Sem registro';
   return '<td><span title="'+esc(label)+'" aria-label="'+esc(label)+'">'+(symbols[label]||(entry?'◦':'–'))+'</span></td>';
 }).join('')+'</tr>').join('')+'</tbody>';
 $('studentlist').innerHTML=student.filter(s=>s.turma_codigo===$('studentfilter').value).map(s=>'<div class="person"><strong>'+esc(s.nome_exibicao)+'</strong><small>'+esc(s.turma_codigo)+'</small></div>').join('')||'<p class="muted">Nenhum aluno nesta turma.</p>';
 const hoursBy=new Map(h.map(x=>[x.docente_codigo,x]));
 $('teacherlist').innerHTML=teachers.map(t=>{
   const entry=hoursBy.get(t.codigo);
   return '<div class="person"><strong>'+esc(t.nome_docente)+'</strong><small>'+esc(entry?(entry.horas??'–')+' h · '+(entry.valor_calculado!=null?money(Number(entry.valor_calculado)):'Sem valor registrado'):'Sem registro nesta competência')+'</small></div>';
 }).join('')||'<p class="muted">Nenhum docente cadastrado.</p>';
 $('reportdate').textContent=months[Number($('month').value)]+'/'+$('year').value+' · Consulta da base real';
 $('reportbody').innerHTML='<div class="grid">'+stat('Alunos cadastrados',student.length)+stat('Recebido registrado',received)+stat('Horas docentes',hsum)+stat('Custo docente registrado',cost)+'</div><p class="sub">Ausência de registro não comprova pendência, quitação ou ausência de atividade.</p>';
}
async function loadYear(){
 const seq=++loadSeq, y=$('year').value;
 $('load-state').textContent='Lendo a competência…';monthly=[];hours=[];render();
 try{
   const range=['gte.'+y+'-01','lte.'+y+'-12'];
   const opts=(select)=>[['select',select],...range.map(v=>['competencia',v]),['excluido','eq.false']];
   const result=await Promise.all([
     query('sec_lancamentos_mensais',opts('estudante_id,competencia,situacao,valor_recebido')),
     query('sec_docentes_horas',opts('docente_codigo,competencia,horas,valor_calculado')),
   ]);
   if(seq!==loadSeq||!token)return;
   [monthly,hours]=result.map(rows);$('load-state').textContent='';render();
 }catch(e){if(seq!==loadSeq)return;if(e.status===401||e.status===403){reset(fail(e));return;}$('load-state').textContent='Não consegui carregar os lançamentos desta competência.';}
}
$('access').addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;busy=true;$('enter').disabled=true;$('err').textContent='Entrando…';
 try{
   const login=await req('/auth/v1/token?grant_type=password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:$('email').value.trim(),password:$('pass').value})},'');
   $('pass').value='';
   if(!login.access_token)throw Error('Invalid session');
   const t=login.access_token;
   const member=rows(await query('membros_equipe',{select:'papel,ativo',user_id:'eq.'+login.user.id,ativo:'eq.true'},t));
   if(member.length!==1||member[0].papel!=='direcao'){const e=new Error('Not authorized');e.status=403;throw e;}
   const result=await Promise.all([
     query('sec_estudantes',{select:'id,turma_codigo,nome_exibicao',turma_codigo:'in.(T1,T2,T3,T4,T5)',id:'neq.T5-99',order:'turma_codigo,nome_exibicao'},t),
     query('sec_docentes',{select:'codigo,nome_docente',order:'nome_docente'},t),
   ]);
   [student,teachers]=result.map(rows);token=t;
   clearTimeout(authTimer);authTimer=setTimeout(()=>reset('Sua sessão expirou. Entre de novo.'),Math.min(60*60*1000,Math.max(5000,(Number(login.expires_in)||3600)*1000-5000)));
   $('login').hidden=true;$('app').hidden=false;$('lock').hidden=false;tab('payments');render();await loadYear();
 }catch(error){reset(error.status===400||error.status===401?'Não foi possível entrar. Confira seu e-mail e senha.':fail(error));}
 finally{$('pass').value='';$('enter').disabled=false;busy=false;}
});
$('lock').addEventListener('click',()=>{const t=token;reset();if(t)req('/auth/v1/logout?scope=local',{method:'POST'},t).catch(()=>{});});
$('year').addEventListener('change',loadYear);
for(const id of ['month','paygroup','studentfilter'])$(id).addEventListener('change',render);
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));
$('print').addEventListener('click',()=>window.print());
window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
})();