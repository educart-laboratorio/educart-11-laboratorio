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
const nowParts=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'numeric',timeZone:'America/Bahia'}).formatToParts(new Date());
const yearNow=Number(nowParts.find(x=>x.type==='year').value), monthNow=Number(nowParts.find(x=>x.type==='month').value);
$('year').innerHTML=[...new Set([2026,2027,yearNow])].sort().map(y=>'<option>'+y+'</option>').join('');
$('year').value='2027';
$('month').innerHTML=months.map((m,i)=>'<option value="'+i+'">'+m+'</option>').join('');
$('month').value=yearNow===2027?String(monthNow-1):'0';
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
 ++loadSeq;++paymentSeq;payment=null;yearLoaded=false;if($('payment-dialog').open)$('payment-dialog').close();token='';clearTimeout(authTimer);student=[];teachers=[];monthly=[];hours=[];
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
   const mark=symbols[label]||(entry?'◦':'–'),status=entry&&['paid','pending','partial','waived','late'].includes(entry.situacao)?entry.situacao:'';
   const title=esc(s.nome_exibicao+' · '+m+'/'+$('year').value+' · '+label);
   return $('year').value==='2027'?'<td><button type="button" class="mark '+status+'" data-payment-student="'+esc(s.id)+'" data-payment-month="'+i+'" aria-label="'+title+'" title="'+title+'"'+(yearLoaded?'':' disabled')+'>'+mark+'</button></td>':'<td><span title="'+title+'" aria-label="'+title+'">'+mark+'</span></td>';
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
 yearLoaded=false;$('load-state').textContent='Lendo a competência…';monthly=[];hours=[];render();
 try{
   const data=await req('/api/secretaria?year='+encodeURIComponent(y));
   if(seq!==loadSeq||!token)return;
   student=rows(data.student);teachers=rows(data.teachers);monthly=rows(data.monthly);hours=rows(data.hours);
   yearLoaded=true;$('load-state').textContent='';render();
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
$('year').addEventListener('change',loadYear);
for(const id of ['month','paygroup','studentfilter'])$(id).addEventListener('change',render);
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));

const dialog=$('payment-dialog'),fields=$('payment-fields'),message=$('payment-message'),statusInput=$('payment-status'),dueInput=$('payment-due'),receivedInput=$('payment-received'),dateInput=$('payment-date');
const amount=el=>el.value.trim()===''?null:Number(el.value);
function paymentHint(){
 const status=statusInput.value,hasReceipt=status==='paid'||status==='partial';
 $('payment-receipt').hidden=!hasReceipt;
 receivedInput.required=hasReceipt;
 $('payment-hint').textContent=status==='partial'?'Informe o valor devido e o total recebido até agora.':status==='unknown'?'Retira o lançamento da visão mensal, preservando o histórico de auditoria.':status==='paid'?'Informe o valor total recebido para esta competência.':'Não será registrado recebimento neste status.';
}
statusInput.addEventListener('change',paymentHint);
async function openPayment(id,i){
 if(!token||!yearLoaded||$('year').value!=='2027'||savingPayment||dialog.open)return;
 const s=student.find(x=>x.id===id);if(!s||!Number.isInteger(i)||i<0||i>11)return;
 const seq=++paymentSeq,term=comp(i);
 payment=null;fields.disabled=true;message.textContent='Carregando lançamento…';$('payment-person').textContent=s.nome_exibicao+' · '+s.turma_codigo+' · '+months[i]+'/2027';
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
   dialog.close();
   if(token){await loadYear();if(yearLoaded)$('load-state').textContent='Lançamento salvo na base.';else $('load-state').textContent='Lançamento salvo. Atualize a consulta para conferir.'}
 }catch(error){
   if(error.status===401||error.status===403){reset(fail(error));return}
   if(dialog.open)message.textContent=error.status===409?'Este lançamento foi alterado. Feche e abra novamente antes de salvar.':error.status===422?'Confira os valores, situação e data.':'Não consegui confirmar a gravação. Feche e consulte o registro antes de tentar novamente.';
 }finally{savingPayment=false;$('payment-close').disabled=false;if(dialog.open&&payment)fields.disabled=false}
});

$('print').addEventListener('click',()=>window.print());
window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
})();