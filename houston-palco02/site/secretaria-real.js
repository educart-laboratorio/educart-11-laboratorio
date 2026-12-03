(() => {
'use strict';
const host = location.hostname;
const $=id=>document.getElementById(id);
if (host!=='educart-houston-v95-staging.vercel.app' && !(host.startsWith('educart-houston-v95-staging-')&&host.endsWith('.vercel.app'))) { $('access').hidden=true; $('err').textContent='Disponível apenas na Candidata Oficial.'; return; }
const months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const groups=['T1','T2','T3','T4','T5'];
const money=v=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const statusLabel={pago:'Pago',pendente:'Pendente',parcial:'Parcial',bolsa:'Bolsa',paid:'Pago',pending:'Pendente',partial:'Parcial',scholarship:'Bolsa',waived:'Isento',unknown:'Situação não informada'};
const symbols={Pago:'✓',Pendente:'!',Parcial:'◐',Bolsa:'B',Isento:'B','Em atraso':'!'};
statusLabel.late='Em atraso';statusLabel.waived='Bolsa';
let token='',student=[],teachers=[],monthly=[],hours=[], authTimer, loadSeq=0, busy=false, payment=null, paymentSeq=0, savingPayment=false, yearLoaded=false;
let artistProfiles=[],artistLinks=[],artistsLoaded=false,artistSeq=0,artistStudent=null,artistChoice=null,artistSaving=false;
let lessons=[],lessonsLoaded=false,lessonSeq=0,lessonEdit=null,lessonSaving=false;
let teacherPayments=[],teacherPaymentsLoaded=false,teacherPaymentSeq=0,teacherPayment=null,teacherPaymentSaving=false,teacherReceiptText='';
const nowParts=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'numeric',timeZone:'America/Bahia'}).formatToParts(new Date());
const yearNow=Number(nowParts.find(x=>x.type==='year').value), monthNow=Number(nowParts.find(x=>x.type==='month').value);
$('year').innerHTML=[2026,2027].map(y=>'<option>'+y+'</option>').join('');
$('year').value=yearNow===2026?'2026':'2027';
const visibleMonths=()=> $('year').value==='2026'?[11]:months.map((_,i)=>i);
const editablePayment=term=>/^(2026-12|2027-(0[1-9]|1[0-2]))$/.test(term);
function syncMonth(preferred){
 const valid=visibleMonths(),p=Number(preferred);
 $('month').innerHTML=valid.map(i=>'<option value="'+i+'">'+months[i]+'</option>').join('');
 $('month').value=String(valid.includes(p)?p:valid[0]);
}
syncMonth(yearNow===2026?11:yearNow===2027?monthNow-1:0);
for(const id of ['paygroup','studentfilter'])$(id).innerHTML=groups.map(g=>'<option>'+g+'</option>').join('');
function stat(label,value){return '<div class="stat"><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong></div>'}
function fail(e){return e.status===401?'Sua sessão expirou. Entre de novo.':e.status===403?'Esta conta não tem acesso de Direção.':'Não consegui consultar a base agora. Tente novamente.';}
async function req(path, options={}) {
 const response=await fetch(path,{...options,cache:'no-store',credentials:'same-origin',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json',...(options.headers||{})}});
 if(!response.ok){const e=new Error('Request failed');e.status=response.status;throw e;}
 return response.json();
}
function rows(a){if(!Array.isArray(a))throw Error('Invalid response');return a;}
function tab(id){
 document.querySelectorAll('.section').forEach(s=>s.hidden=s.id!==id);
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===id)));
}
function reset(message=''){
 ++loadSeq;++paymentSeq;++artistSeq;++lessonSeq;++teacherPaymentSeq;teacherPayments=[];teacherPaymentsLoaded=false;teacherPayment=null;teacherReceiptText='';if($('teacher-payment-dialog').open)$('teacher-payment-dialog').close();$('teacher-payment-state').textContent='';if($('receipt-dialog').open)$('receipt-dialog').close();clearReceipt();lessons=[];lessonsLoaded=false;lessonEdit=null;if($('lesson-dialog').open)$('lesson-dialog').close();$('lesson-state').textContent='';artistProfiles=[];artistLinks=[];artistsLoaded=false;artistStudent=null;artistChoice=null;if($('artist-dialog').open)$('artist-dialog').close();$('artist-options').replaceChildren();$('artist-list-state').textContent='';payment=null;yearLoaded=false;if($('payment-dialog').open)$('payment-dialog').close();token='';clearTimeout(authTimer);student=[];teachers=[];monthly=[];hours=[];
 for(const id of ['summary','paytable','studentlist','teacherlist','reportdate','reportbody','load-state'])$(id).replaceChildren();
 $('app').hidden=true;$('lock').hidden=true;$('login').hidden=false;$('err').textContent=message;
}
const comp=(i)=>$('year').value+'-'+String(i+1).padStart(2,'0');
const lessonTotal=items=>Math.round(items.reduce((n,x)=>n+Number(x.horas),0)*100)/100;
const classHours=(id,term)=>lessonTotal(lessons.filter(x=>x.estudantes_ids.includes(id)&&(!term||x.data_aula.startsWith(term))));
const showLessonDate=s=>s.split('-').reverse().join('/');

function render(){
 if(!token)return;
 const term=comp(Number($('month').value)), p=monthly.filter(x=>x.competencia===term), h=hours.filter(x=>x.competencia===term), selectedYear=$('year').value;
 const monthLessons=lessons.filter(x=>x.data_aula.startsWith(term));
 const newH=lessonTotal(monthLessons),newCost=newH*80;
 const amounts=p.filter(x=>x.valor_recebido!=null).map(x=>Number(x.valor_recebido)), costs=h.filter(x=>x.valor_calculado!=null).map(x=>Number(x.valor_calculado));
 const sum=a=>a.reduce((n,v)=>n+v,0), received=amounts.length?money(sum(amounts)):'Sem registros', cost=!lessonsLoaded?'Consultando aulas…':costs.length||monthLessons.length?money(sum(costs)+newCost):'Sem registros', hsum=!lessonsLoaded?'Consultando aulas…':h.length||monthLessons.length?(Math.round((sum(h.map(x=>Number(x.horas)||0))+newH)*100)/100)+' h':'Sem registros';
 $('summary').innerHTML=stat('Alunos cadastrados',student.length)+stat('Lançamentos no mês',p.length)+stat('Recebido registrado',received)+stat('Custo docente registrado',cost);
 const lookup=new Map(monthly.map(x=>[x.estudante_id+'|'+x.competencia,x]));
 const list=student.filter(s=>s.turma_codigo===$('paygroup').value);
 $('paytable').innerHTML='<thead><tr><th>Aluno</th>'+visibleMonths().map(i=>'<th scope="col">'+months[i]+'</th>').join('')+'</tr></thead><tbody>'+list.map(s=>'<tr><th scope="row">'+esc(s.nome_exibicao)+'</th>'+visibleMonths().map(i=>{
   const m=months[i],entry=lookup.get(s.id+'|'+comp(i)), label=entry?(statusLabel[entry.situacao]||'Registro existente'):'Sem registro';
   const mark=symbols[label]||(entry?'◦':'–'),status=entry&&['paid','pending','partial','waived','late'].includes(entry.situacao)?entry.situacao:'';
   const title=esc(s.nome_exibicao+' · '+m+'/'+$('year').value+' · '+label);
   return editablePayment(comp(i))?'<td><button type="button" class="mark '+status+'" data-payment-student="'+esc(s.id)+'" data-payment-month="'+i+'" aria-label="'+title+'" title="'+title+'"'+(yearLoaded?'':' disabled')+'>'+mark+'</button></td>':'<td><span title="'+title+'" aria-label="'+title+'">'+mark+'</span></td>';
 }).join('')+'</tr>').join('')+'</tbody>';
 $('studentlist').innerHTML=student.filter(s=>s.turma_codigo===$('studentfilter').value).map(s=>{
   const link=artistLinks.find(v=>v.student===s.id),p=artistProfiles.find(v=>v.slug===link?.slug);
   const detail=link?.slug?'<small class="artist-linked">✓ Perfil vinculado</small><br><a href="/artistas/perfil/'+esc(link.slug)+'/" target="_blank" rel="noopener noreferrer">'+esc(p?.name||link.slug)+' ↗</a>':'<small>'+esc(s.turma_codigo)+' · Sem vínculo</small>';
   return '<div class="person student-artist"><div><strong>'+esc(s.nome_exibicao)+'</strong>'+detail+(lessonsLoaded?'<br><small class="lesson-hours">'+classHours(s.id,term)+' h neste mês · '+classHours(s.id,selectedYear)+' h em '+selectedYear+'</small>':'')+'</div><button type="button" class="gold" data-artist-student="'+esc(s.id)+'"'+(yearLoaded&&artistsLoaded?'':' disabled')+'>'+ (link?.slug?'Alterar vínculo':'Vincular perfil')+'</button></div>';
 }).join('')||'<p class="muted">Nenhum aluno nesta turma.</p>';
 const hoursBy=new Map(h.map(x=>[x.docente_codigo,x]));
 $('teacherlist').innerHTML=teachers.map(t=>{
   const entry=hoursBy.get(t.codigo),items=monthLessons.filter(x=>x.docente_codigo===t.codigo),total=lessonTotal(items),oldHours=Number(entry?.horas||0),oldCost=Number(entry?.valor_calculado||0);
   const subtitle=!lessonsLoaded?'Consultando aulas…':entry||items.length?(Math.round((oldHours+total)*100)/100)+' h · '+money(oldCost+total*80):'Sem registro nesta competência';
   const paidItems=teacherPayments.filter(x=>x.docente_codigo===t.codigo&&x.competencia===term),paid=paidItems.reduce((n,x)=>n+Number(x.valor),0),owed=Math.round((oldCost+total*80-paid)*100)/100;
   const paymentSummary=teacherPaymentsLoaded&&lessonsLoaded?'<small class="lesson-hours">Pago: '+money(paid)+' · '+(owed<0?'Crédito a conciliar: '+money(-owed):'Saldo: '+money(owed))+'</small>':'<small>Consultando pagamentos…</small>';
   const paymentHistory=paidItems.map(x=>'<div class="lesson-record"><small>Pagamento · '+esc(showLessonDate(x.data_pagamento))+' · '+money(Number(x.valor))+'</small></div>').join('');
   const history=items.map(x=>'<div class="lesson-record"><div class="row"><div><strong>'+esc(showLessonDate(x.data_aula))+' · '+esc(x.turma_codigo)+'</strong><small>'+esc(x.horas)+' h · '+money(Number(x.horas)*80)+' · '+x.estudantes_ids.length+' alunos</small></div><div class="actions"><button type="button" class="ghost" data-lesson-edit="'+esc(x.id)+'">Editar</button><button type="button" class="danger" data-lesson-cancel="'+esc(x.id)+'">Cancelar</button></div></div></div>').join('');
   return '<div class="person"><div class="teacher-head"><div><strong>'+esc(t.nome_docente)+'</strong><small>'+esc(subtitle)+'</small></div>'+'<button type="button" class="green" data-lesson-teacher="'+esc(t.codigo)+'"'+(yearLoaded&&lessonsLoaded?'':' disabled')+'>+ Registrar aula</button></div>'+paymentSummary+'<div class="actions" style="margin-top:8px"><button type="button" class="gold" data-teacher-payment="'+esc(t.codigo)+'"'+(yearLoaded&&lessonsLoaded&&teacherPaymentsLoaded?'':' disabled')+'>Registrar pagamento</button></div>'+history+paymentHistory+'</div>';
 }).join('')||'<p class="muted">Nenhum docente cadastrado.</p>';
 $('reportdate').textContent=months[Number($('month').value)]+'/'+$('year').value+' · Consulta da base real';
 $('reportbody').innerHTML='<div class="grid">'+stat('Alunos cadastrados',student.length)+stat('Recebido registrado',received)+stat('Horas docentes',hsum)+stat('Custo docente registrado',cost)+'</div><p class="sub">Ausência de registro não comprova pendência, quitação ou ausência de atividade.</p>'+(lessonsLoaded?'<h3>Horas por professor</h3>'+teachers.map(t=>{const x=monthLessons.filter(l=>l.docente_codigo===t.codigo),n=lessonTotal(x),old=hoursBy.get(t.codigo);return '<div class="row person"><strong>'+esc(t.nome_docente)+'</strong><span>'+esc(Math.round((n+Number(old?.horas||0))*100)/100)+' h · '+money(n*80+Number(old?.valor_calculado||0))+'</span></div>'}).join('')+'<h3>Carga horária dos alunos</h3>'+groups.map(g=>'<h3 class="sub">'+g+'</h3>'+student.filter(s=>s.turma_codigo===g).map(s=>'<div class="row person"><span>'+esc(s.nome_exibicao)+'</span><span>'+classHours(s.id,term)+' h no mês · '+classHours(s.id,selectedYear)+' h em '+selectedYear+'</span></div>').join('')).join(''):'');
}
async function loadYear(){
 const seq=++loadSeq, y=$('year').value;
 yearLoaded=false;$('load-state').textContent='Lendo a competência…';monthly=[];hours=[];render();
 try{
   const data=await req('/api/secretaria?year='+encodeURIComponent(y));
   if(seq!==loadSeq||!token)return;
   student=rows(data.student);teachers=rows(data.teachers);monthly=rows(data.monthly);hours=rows(data.hours);
   yearLoaded=true;$('load-state').textContent='';render();await Promise.all([!artistsLoaded?loadArtists():Promise.resolve(true),loadLessons(),loadTeacherPayments()]);
 }catch(e){if(seq!==loadSeq)return;if(e.status===401||e.status===403){reset(fail(e));return;}$('load-state').textContent='Não consegui carregar os lançamentos desta competência.';}
}
$('access').addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;busy=true;$('enter').disabled=true;$('err').textContent='Entrando…';
 try{
   await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'login',password:$('pass').value.trim()})});
   $('pass').value='';token=true;
   clearTimeout(authTimer);authTimer=setTimeout(()=>{reset('Sua sessão expirou. Entre de novo.');},30*60*1000);
   $('login').hidden=true;$('app').hidden=false;$('lock').hidden=false;tab('payments');await loadYear();
 }catch(error){reset(error.status===401?'Senha incorreta.':error.status===429?'Muitas tentativas. Aguarde alguns minutos.':fail(error));}
 finally{$('pass').value='';$('enter').disabled=false;busy=false;}
});
$('lock').addEventListener('click',()=>{reset();req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'logout'})}).catch(()=>{});});
$('year').addEventListener('change',()=>{syncMonth($('year').value==='2026'?11:yearNow===2027?monthNow-1:0);loadYear()});
for(const id of ['month','paygroup','studentfilter'])$(id).addEventListener('change',render);
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));

const dialog=$('payment-dialog'),fields=$('payment-fields'),message=$('payment-message'),statusInput=$('payment-status'),dueInput=$('payment-due'),receivedInput=$('payment-received'),dateInput=$('payment-date');

const receiptDialog=$('receipt-dialog');
const receiptFields=['receipt-value','receipt-student','receipt-group','receipt-term','receipt-status','receipt-date','receipt-time','receipt-protocol','receipt-message'];
let receiptText='';
function clearReceipt(){receiptText='';for(const id of receiptFields)$(id).textContent='';}
function showReceipt(r){
 const ts=new Date(r.registered_at);
 if(!Number.isFinite(ts.getTime()))throw Error('Invalid receipt timestamp');
 const term=new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(r.competencia+'-01T12:00:00Z'));
 const recorded=new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'medium',timeZone:'America/Bahia'}).format(ts);
 const date=r.date?r.date.split('-').reverse().join('/'):'Não informada';
 const status=r.status==='partial'?'Pagamento parcial':'Pago';
 const value=money(Number(r.received)),protocol=r.student+' / '+r.competencia+' / v'+r.version;
 const fields={'receipt-value':value,'receipt-student':r.name,'receipt-group':r.group,'receipt-term':term,'receipt-status':status,'receipt-date':date,'receipt-time':recorded,'receipt-protocol':protocol};
 for(const [id,val] of Object.entries(fields))$(id).textContent=val;
 $('receipt-heading').textContent=r.status==='partial'?'Pagamento parcial registrado!':'Pagamento registrado!';
 $('receipt-message').textContent='';
 receiptText=['EducART · Secretaria','Comprovante de lançamento salvo no sistema','Estudante: '+r.name,'Turma: '+r.group,'Referência: '+term,'Situação: '+status,'Total recebido na competência: '+value,'Data do pagamento: '+date,'Registrado em: '+recorded+' (Salvador/BA)','Protocolo interno: '+protocol,'Não substitui comprovante bancário.'].join('\n');
 receiptDialog.showModal();
}
$('receipt-close').addEventListener('click',()=>receiptDialog.close());
receiptDialog.addEventListener('close',clearReceipt);
$('receipt-copy').addEventListener('click',async()=>{
 if(!receiptText)return;
 try{await navigator.clipboard.writeText(receiptText);if(receiptDialog.open)$('receipt-message').textContent='Comprovante copiado.'}
 catch{if(receiptDialog.open)$('receipt-message').textContent='Não foi possível copiar. Você pode fazer uma captura de tela.'}
});

const amount=el=>el.value.trim()===''?null:Number(el.value);
function paymentHint(){
 const status=statusInput.value,hasReceipt=status==='paid'||status==='partial';
 $('payment-receipt').hidden=!hasReceipt;
 receivedInput.required=hasReceipt;
 $('payment-hint').textContent=status==='partial'?'Informe o valor devido e o total recebido até agora.':status==='unknown'?'Retira o lançamento da visão mensal, preservando o histórico de auditoria.':status==='paid'?'Informe o valor total recebido para esta competência.':'Não será registrado recebimento neste status.';
}
statusInput.addEventListener('change',paymentHint);
async function openPayment(id,i){
 if(!token||!yearLoaded||!editablePayment(comp(i))||savingPayment||dialog.open)return;
 const s=student.find(x=>x.id===id);if(!s||!Number.isInteger(i)||i<0||i>11)return;
 const seq=++paymentSeq,term=comp(i);
 payment=null;fields.disabled=true;message.textContent='Carregando lançamento…';$('payment-person').textContent=s.nome_exibicao+' · '+s.turma_codigo+' · '+months[i]+'/'+$('year').value;
 dialog.showModal();
 try{
   const data=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'payment_read',student:id,competencia:term})});
   if(seq!==paymentSeq||!token||!dialog.open)return;
   if(!Number.isSafeInteger(data.version)||!['unknown','paid','pending','partial','waived','late'].includes(data.status))throw Error('Invalid response');
   payment={id,term,version:data.version,previous:data.status};
   statusInput.value=data.status;dueInput.value=data.due??'';receivedInput.value=data.received??'';dateInput.value=data.date??'';
   dateInput.max=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'America/Bahia'}).format(new Date());
   message.textContent='';fields.disabled=false;paymentHint();statusInput.focus();
 }catch(e){if(seq!==paymentSeq)return;if(e.status===401||e.status===403){reset(fail(e));return;}message.textContent='Não foi possível abrir este lançamento. Feche e tente novamente.'}
}
$('paytable').addEventListener('click',e=>{const b=e.target.closest('button[data-payment-student]');if(b)openPayment(b.dataset.paymentStudent,Number(b.dataset.paymentMonth))});
$('payment-close').addEventListener('click',()=>{if(!savingPayment)dialog.close()});
dialog.addEventListener('cancel',e=>{if(savingPayment)e.preventDefault()});
dialog.addEventListener('close',()=>{++paymentSeq;payment=null;fields.disabled=true});
$('payment-form').addEventListener('submit',async e=>{
 e.preventDefault();if(!token||!payment||savingPayment)return;
 const p=payment,status=statusInput.value,due=amount(dueInput),isReceipt=status==='paid'||status==='partial',received=isReceipt?amount(receivedInput):0,date=isReceipt?(dateInput.value||null):null;
 if(status==='partial'&&(due===null||received===null||received<=0||received>=due)){message.textContent='Pagamento parcial exige um valor recebido maior que zero e menor que o devido.';return}
 if(status==='paid'&&(received===null||received<=0||(due!==null&&received<due))){message.textContent='Informe o total recebido; se for menor que o devido, selecione Parcial.';return}
 if(status==='unknown'&&p.previous!=='unknown'&&!confirm('Retirar o registro desta competência? O histórico de alterações será preservado.'))return;
 savingPayment=true;fields.disabled=true;$('payment-close').disabled=true;message.textContent='Salvando…';
 try{
   const result=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'payment_save',student:p.id,competencia:p.term,version:p.version,status,due,received,date})});
   if(result.ok!==true)throw Error('Invalid response');
   if(isReceipt){
     const r=result.receipt;
     if(!r||r.student!==p.id||r.competencia!==p.term||r.status!==status||Number(r.received)!==received||!Number.isFinite(Date.parse(r.registered_at)))throw Error('Invalid receipt');
   }
   dialog.close();
   if(token&&isReceipt)showReceipt(result.receipt);
   if(token){await loadYear();if(yearLoaded)$('load-state').textContent='Lançamento salvo na base.';else $('load-state').textContent='Lançamento salvo. Atualize a consulta para conferir.'}
 }catch(error){
   if(error.status===401||error.status===403){reset(fail(error));return}
   if(dialog.open)message.textContent=error.status===409?'Este lançamento foi alterado. Feche e abra novamente antes de salvar.':error.status===422?'Confira os valores, situação e data.':'Não consegui confirmar a gravação. Feche e consulte o registro antes de tentar novamente.';
 }finally{savingPayment=false;$('payment-close').disabled=false;if(dialog.open&&payment)fields.disabled=false}
});


const artistDialog=$('artist-dialog'),artistMessage=$('artist-msg'),artistSearch=$('artist-search');
const normArtist=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const safeSlug=s=>typeof s==='string'&&/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);
async function loadArtists(){
 const seq=++artistSeq;$('artist-list-state').textContent='Consultando vínculos…';
 try{
   const data=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'artist_list'})});
   if(seq!==artistSeq||!token)return false;
   if(!Array.isArray(data.profiles)||!Array.isArray(data.links)||!data.profiles.every(p=>safeSlug(p.slug)&&typeof p.name==='string')||!data.links.every(v=>typeof v.student==='string'&&(v.slug===null||safeSlug(v.slug))&&Number.isSafeInteger(v.version)))throw Error('Invalid response');
   artistProfiles=data.profiles;artistLinks=data.links;artistsLoaded=true;$('artist-list-state').textContent='';render();return true;
 }catch(e){
   if(seq!==artistSeq||!token)return false;
   if(e.status===401||e.status===403){reset(fail(e));return false}
   artistsLoaded=false;$('artist-list-state').textContent='Não consegui carregar os vínculos. Reabra a Secretaria para tentar novamente.';render();return false;
 }
}
function drawArtistOptions(){
 if(!artistStudent)return;
 const taken=new Set(artistLinks.filter(v=>v.slug&&v.student!==artistStudent.id).map(v=>v.slug));
 const q=normArtist(artistSearch.value),available=artistProfiles.filter(p=>!taken.has(p.slug)),filtered=available.filter(p=>!q||normArtist(p.name).includes(q));
 $('artist-count').textContent=available.length+' perfis disponíveis'+(q?' · '+filtered.length+' encontrados':'');
 $('artist-options').innerHTML=filtered.map(p=>{
   const initials=p.name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase();
   const avatar=p.avatar&&/^\/artistas\/[a-zA-Z0-9/_.-]+$/.test(p.avatar)?'<img loading="lazy" src="'+esc(p.avatar)+'" alt="">':'<span class="avatar-placeholder" aria-hidden="true">'+esc(initials)+'</span>';
   return '<button type="button" class="artist-choice" data-artist-choice="'+esc(p.slug)+'" aria-pressed="'+(artistChoice===p.slug)+'"'+(artistSaving?' disabled':'')+'>'+avatar+'<span>'+esc(p.name)+'</span></button>';
 }).join('')||'<p class="muted">Nenhum perfil disponível com esse nome.</p>';
 const p=artistProfiles.find(x=>x.slug===artistChoice);
 $('artist-selected').textContent=p?'Selecionado: '+p.name:'Selecione um perfil para confirmar.';
 $('artist-save').disabled=artistSaving||!p||taken.has(p.slug)||p.slug===artistStudent.previous;
 $('artist-unlink').hidden=!artistStudent.previous;$('artist-unlink').disabled=artistSaving;
}
$('studentlist').addEventListener('click',async e=>{
 const b=e.target.closest('button[data-artist-student]');if(!b||artistDialog.open||!token||!artistsLoaded)return;
 const s=student.find(x=>x.id===b.dataset.artistStudent);if(!s)return;
 artistStudent={id:s.id,version:0,previous:null};artistChoice=null;
 $('artist-person').textContent=s.nome_exibicao+' · '+s.turma_codigo;$('artist-current').textContent='';artistSearch.value='';artistSearch.disabled=true;$('artist-options').replaceChildren();$('artist-count').textContent='';$('artist-selected').textContent='';$('artist-save').disabled=true;$('artist-unlink').hidden=true;artistMessage.textContent='Consultando perfis disponíveis…';artistDialog.showModal();
 if(!await loadArtists()||!artistDialog.open||!token){if(artistDialog.open)artistMessage.textContent='Não consegui consultar os perfis. Feche e tente novamente.';return}
 const v=artistLinks.find(x=>x.student===s.id);artistStudent={id:s.id,version:v?.version??0,previous:v?.slug??null};
 const current=artistProfiles.find(x=>x.slug===v?.slug);
 $('artist-current').textContent=v?.slug?'Vínculo atual: '+(current?.name||v.slug):'Nenhum perfil vinculado.';
 artistChoice=v?.slug??null;artistSearch.disabled=false;artistMessage.textContent='';drawArtistOptions();artistSearch.focus();
});
artistSearch.addEventListener('input',drawArtistOptions);
$('artist-options').addEventListener('click',e=>{
 const b=e.target.closest('[data-artist-choice]');if(!b||artistSaving)return;
 artistChoice=b.dataset.artistChoice;const top=$('artist-options').scrollTop;drawArtistOptions();$('artist-options').scrollTop=top;
 $('artist-options').querySelector('[data-artist-choice="'+artistChoice+'"]')?.focus({preventScroll:true});
});
$('artist-close').addEventListener('click',()=>{if(!artistSaving)artistDialog.close()});
artistDialog.addEventListener('cancel',e=>{if(artistSaving)e.preventDefault()});
artistDialog.addEventListener('close',()=>{artistStudent=null;artistChoice=null;$('artist-options').replaceChildren()});
async function saveArtist(slug){
 if(!token||!artistStudent||artistSaving||!artistsLoaded)return;
 if(slug===null&&!confirm('Desvincular o perfil deste aluno? O perfil público não será apagado.'))return;
 if(slug!==null&&!artistProfiles.some(p=>p.slug===slug))return;
 const target={...artistStudent};artistSaving=true;artistSearch.disabled=true;$('artist-close').disabled=true;drawArtistOptions();artistMessage.textContent='Salvando vínculo…';
 try{
   const result=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'artist_save',student:target.id,slug,version:target.version})});
   if(result.ok!==true)throw Error('Invalid response');
   artistDialog.close();
   if(token){const ok=await loadArtists();$('artist-list-state').textContent=ok?(slug?'Perfil vinculado com sucesso.':'Perfil desvinculado.'):'Vínculo salvo. Reabra a Secretaria para conferir.';}
 }catch(e){
   if(e.status===401||e.status===403){reset(fail(e));return}
   artistMessage.textContent=e.status===409?'O vínculo mudou ou esse perfil já foi usado. Feche e abra novamente para atualizar.':'Não consegui confirmar a gravação. Feche e consulte antes de tentar novamente.';
 }finally{artistSaving=false;artistSearch.disabled=false;$('artist-close').disabled=false;if(artistDialog.open&&artistStudent)drawArtistOptions()}
}
$('artist-save').addEventListener('click',()=>saveArtist(artistChoice));
$('artist-unlink').addEventListener('click',()=>saveArtist(null));


const lessonDialog=$('lesson-dialog'),lessonFields=$('lesson-fields'),lessonMessage=$('lesson-msg');
async function loadLessons(){
 const seq=++lessonSeq;lessonsLoaded=false;$('lesson-state').textContent='Consultando aulas…';render();
 try{
   const data=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'lesson_list'})});
   if(seq!==lessonSeq||!token)return false;
   if(!Array.isArray(data.lessons)||!data.lessons.every(x=>typeof x.id==='string'&&typeof x.docente_codigo==='string'&&groups.includes(x.turma_codigo)&&/^(2026-12|2027-(0[1-9]|1[0-2]))-\d{2}$/.test(x.data_aula)&&Number(x.horas)>0&&Number(x.horas)<=24&&Array.isArray(x.estudantes_ids)&&Number.isSafeInteger(x.versao)))throw Error('Invalid response');
   lessons=data.lessons;lessonsLoaded=true;$('lesson-state').textContent='';render();return true;
 }catch(e){if(seq!==lessonSeq||!token)return false;if(e.status===401||e.status===403){reset(fail(e));return false}$('lesson-state').textContent='Não consegui consultar aulas. Reabra a Secretaria para tentar novamente.';render();return false}
}
function drawLesson(){
 const n=Number($('lesson-hours').value),g=$('lesson-group').value;
 $('lesson-value').textContent=money(Number.isFinite(n)&&n>0?n*80:0);
 const prev=lessonEdit?.previous;
 const count=prev&&prev.turma_codigo===g?prev.estudantes_ids.length:student.filter(s=>s.turma_codigo===g).length;
 $('lesson-preview').textContent=g?count+' estudantes receberão '+(n>0?n:0)+' h cada. Todos presentes por padrão.':'Selecione a turma para conferir o total de estudantes.';
}
function openLesson(code,id){
 if(!token||!yearLoaded||!lessonsLoaded||lessonSaving||lessonDialog.open)return;
 const old=id?lessons.find(x=>x.id===id):null,t=teachers.find(x=>x.codigo===(old?.docente_codigo||code));if(!t||(id&&!old))return;
 lessonEdit={id:old?.id||crypto.randomUUID(),version:old?.versao??0,teacher:t.codigo,previous:old};
 $('lesson-heading').textContent=old?'Editar aula':'Registrar aula';$('lesson-person').textContent=t.nome_docente;
 $('lesson-date').min=$('year').value==='2026'?'2026-12-01':'2027-01-01';$('lesson-date').max=$('year').value+'-12-31';$('lesson-date').value=old?.data_aula||comp(Number($('month').value))+'-01';
 $('lesson-group').value=old?.turma_codigo||'';$('lesson-hours').value=old?.horas??2;lessonMessage.textContent='';lessonFields.disabled=false;drawLesson();lessonDialog.showModal();
}
$('lesson-group').addEventListener('change',drawLesson);$('lesson-hours').addEventListener('input',drawLesson);
$('lesson-close').addEventListener('click',()=>{if(!lessonSaving)lessonDialog.close()});
lessonDialog.addEventListener('cancel',e=>{if(lessonSaving)e.preventDefault()});
lessonDialog.addEventListener('close',()=>{lessonEdit=null;lessonFields.disabled=false;lessonMessage.textContent=''});
$('teacherlist').addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||lessonSaving)return;
 if(b.dataset.lessonTeacher){openLesson(b.dataset.lessonTeacher);return}
 if(b.dataset.lessonEdit){openLesson(null,b.dataset.lessonEdit);return}
 if(b.dataset.lessonCancel){
   const x=lessons.find(l=>l.id===b.dataset.lessonCancel);if(!x||!token||!lessonsLoaded)return;
   if(!confirm('Cancelar esta aula? As horas e o valor serão descontados do professor e dos alunos, preservando a auditoria.'))return;
   lessonSaving=true;b.disabled=true;$('lesson-state').textContent='Cancelando…';
   try{const r=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'lesson_cancel',id:x.id,version:x.versao})});if(r.ok!==true)throw Error('Invalid response');if(token){const ok=await loadLessons();$('lesson-state').textContent=ok?'Aula cancelada.':'Cancelamento registrado; reabra para conferir.'}}
   catch(err){if(err.status===401||err.status===403){reset(fail(err));return}$('lesson-state').textContent='Não consegui confirmar o cancelamento. Reabra para conferir.'}
   finally{lessonSaving=false;b.disabled=false}
 }
});
$('lesson-form').addEventListener('submit',async e=>{
 e.preventDefault();if(!token||!lessonEdit||lessonSaving)return;
 const l=lessonEdit,group=$('lesson-group').value,date=$('lesson-date').value,h=Number($('lesson-hours').value);
 if(!groups.includes(group)||!date.startsWith($('year').value+'-')||!/^(2026-12|2027-(0[1-9]|1[0-2]))-\d{2}$/.test(date)||!Number.isFinite(h)||h<=0||h>24){lessonMessage.textContent='Confira a data, a turma e as horas.';return}
 if(l.previous&&l.previous.turma_codigo!==group&&!confirm('Alterar a turma recalcula os alunos beneficiados conforme a lista atual. Confirma?'))return;
 lessonSaving=true;lessonFields.disabled=true;$('lesson-close').disabled=true;lessonMessage.textContent='Salvando aula…';
 try{
   const r=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'lesson_save',id:l.id,version:l.version,teacher:l.teacher,group,date,hours:h})});if(r.ok!==true)throw Error('Invalid response');
   lessonDialog.close();
   if(token){$('month').value=String(Number(date.slice(5,7))-1);const ok=await loadLessons();$('lesson-state').textContent=ok?'Aula salva. Horas e valores atualizados.':'Aula salva; reabra a Secretaria para conferir.'}
 }catch(err){
   if(err.status===401||err.status===403){reset(fail(err));return}
   if(lessonDialog.open)lessonMessage.textContent=err.status===409?'Registro alterado. Feche e consulte novamente.':err.status===422?'Confira data, turma e duração.':'Não consegui confirmar a gravação. Consulte antes de tentar novamente.';
 }finally{lessonSaving=false;$('lesson-close').disabled=false;if(lessonDialog.open&&lessonEdit)lessonFields.disabled=false}
});

const tpDialog=$('teacher-payment-dialog'),tpForm=$('teacher-payment-form'),tpMsg=$('teacher-payment-msg');
function validTeacherPayment(x){return x&&typeof x.id==='string'&&typeof x.docente_codigo==='string'&&editablePayment(x.competencia)&&Number.isFinite(Number(x.valor))&&Number(x.valor)>0&&/^\d{4}-\d{2}-\d{2}$/.test(x.data_pagamento)&&Number.isFinite(Date.parse(x.registrado_em))}
async function loadTeacherPayments(){
 const seq=++teacherPaymentSeq;teacherPaymentsLoaded=false;$('teacher-payment-state').textContent='Consultando pagamentos docentes…';render();
 try{const r=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'teacher_payment_list'})});if(seq!==teacherPaymentSeq||!token)return false;if(!Array.isArray(r.payments)||!r.payments.every(validTeacherPayment))throw Error('Invalid response');teacherPayments=r.payments;teacherPaymentsLoaded=true;$('teacher-payment-state').textContent='';render();return true}
 catch(e){if(seq!==teacherPaymentSeq||!token)return false;if(e.status===401||e.status===403){reset(fail(e));return false}$('teacher-payment-state').textContent='Não consegui consultar os pagamentos docentes. Atualize a consulta.';render();return false}
}
function localDate(){const p=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'America/Bahia'}).formatToParts(new Date());return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-')}
$('teacherlist').addEventListener('click',e=>{
 const b=e.target.closest('button[data-teacher-payment]');if(!b||!token||!yearLoaded||!lessonsLoaded||!teacherPaymentsLoaded||tpDialog.open||teacherPaymentSaving)return;
 const t=teachers.find(x=>x.codigo===b.dataset.teacherPayment);if(!t)return;
 const term=comp(Number($('month').value)),entry=hours.find(x=>x.docente_codigo===t.codigo&&x.competencia===term);
 const due=Number(entry?.valor_calculado||0)+lessonTotal(lessons.filter(x=>x.docente_codigo===t.codigo&&x.data_aula.startsWith(term)))*80;
 const paid=teacherPayments.filter(x=>x.docente_codigo===t.codigo&&x.competencia===term).reduce((n,x)=>n+Number(x.valor),0),balance=Math.round((due-paid)*100)/100;
 teacherPayment={id:crypto.randomUUID(),teacher:t.codigo,term,name:t.nome_docente};teacherReceiptText='';
 $('teacher-payment-heading').textContent='Registrar pagamento';$('teacher-payment-person').textContent=t.nome_docente+' · '+term;
 $('teacher-payment-summary').textContent='Calculado: '+money(due)+' · Pago: '+money(paid)+' · Saldo: '+money(balance);
 $('teacher-payment-value').value=balance>0?String(balance):'';$('teacher-payment-date').value=localDate();$('teacher-payment-date').max=localDate();$('teacher-payment-fields').disabled=false;tpForm.hidden=false;$('teacher-payment-copy').hidden=true;tpMsg.textContent='';tpDialog.showModal();
});
$('teacher-payment-close').addEventListener('click',()=>{if(!teacherPaymentSaving)tpDialog.close()});
tpDialog.addEventListener('cancel',e=>{if(teacherPaymentSaving)e.preventDefault()});
tpDialog.addEventListener('close',()=>{teacherPayment=null;teacherReceiptText='';tpMsg.textContent=''});
$('teacher-payment-copy').addEventListener('click',async()=>{if(!teacherReceiptText)return;try{await navigator.clipboard.writeText(teacherReceiptText);tpMsg.textContent='Comprovante copiado.'}catch{tpMsg.textContent='Não foi possível copiar. Faça uma captura de tela.'}});
tpForm.addEventListener('submit',async e=>{
 e.preventDefault();if(!token||!teacherPayment||teacherPaymentSaving)return;
 const p=teacherPayment,value=Number($('teacher-payment-value').value),date=$('teacher-payment-date').value;
 if(!Number.isFinite(value)||value<=0||value>1000000||Math.abs(value*100-Math.round(value*100))>0.000001||!date||date>localDate()){tpMsg.textContent='Confira o valor e a data.';return}
 if(!confirm('Confirmar registro de '+money(value)+' pago a '+p.name+' na competência '+p.term+'? O registro não realiza transferência bancária.'))return;
 teacherPaymentSaving=true;$('teacher-payment-fields').disabled=true;$('teacher-payment-close').disabled=true;tpMsg.textContent='Salvando…';
 try{const result=await req('/api/secretaria',{method:'POST',body:JSON.stringify({action:'teacher_payment_save',id:p.id,teacher:p.teacher,competencia:p.term,value,date})});const r=result.receipt;
 if(result.ok!==true||!validTeacherPayment(r)||r.id!==p.id||r.docente_codigo!==p.teacher||r.competencia!==p.term||Number(r.valor)!==value||r.data_pagamento!==date)throw Error('Invalid receipt');
 const recorded=new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'medium',timeZone:'America/Bahia'}).format(new Date(r.registrado_em));
 teacherReceiptText=['EducART · Secretaria','Pagamento docente registrado',p.name,'Competência: '+p.term,'Valor: '+money(value),'Data: '+showLessonDate(date),'Registrado em: '+recorded,'Protocolo: '+r.id,'Não substitui comprovante bancário.'].join('\n');
 if(!token||!tpDialog.open)return;
 $('teacher-payment-heading').textContent='✓ Pagamento registrado!';$('teacher-payment-summary').textContent=money(value)+' · '+showLessonDate(date)+' · Salvo em '+recorded+' · Protocolo '+r.id;tpForm.hidden=true;$('teacher-payment-copy').hidden=false;tpMsg.textContent='Salvo com sucesso no sistema.';await loadTeacherPayments();
 }catch(err){if(err.status===401||err.status===403){reset(fail(err));return}if(tpDialog.open)tpMsg.textContent=err.status===409?'Registro conflitante. Atualize a consulta.':'Não consegui confirmar a gravação. Confira o histórico antes de repetir.'}
 finally{teacherPaymentSaving=false;$('teacher-payment-close').disabled=false;if(tpDialog.open&&!tpForm.hidden)$('teacher-payment-fields').disabled=false}
});
$('print').addEventListener('click',()=>window.print());
window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
})();