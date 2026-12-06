(()=>{
  'use strict';
  const categories=document.getElementById('categories');
  if(!categories)return;
  const url='/escola/formacoes-adicionais/curso-de-expressao/';
  const dialog=document.createElement('dialog');
  dialog.id='educart-expressao-guia';
  dialog.setAttribute('aria-labelledby','expressao-title');
  dialog.innerHTML='<div class="exp-head"><span>FORMAÇÃO ESPECIAL</span><button type="button" aria-label="Fechar" autofocus>×</button></div><img src="'+url+'visual.svg" width="900" height="520" alt=""><h2 id="expressao-title">Curso de Expressão</h2><p>Encontro Inaugural com <strong>Felipe Bispo</strong>.</p><p><strong>R$ 50 · 2 horas · 10 vagas</strong><br>10 de janeiro de 2027, previsto. Casa Gameleira e horário a confirmar.</p><a href="'+url+'">Ver detalhes da formação</a><p class="exp-note">Inscrições ainda não abertas.</p>';
  const css=document.createElement('style');
  css.textContent='#educart-expressao-guia{position:fixed;inset:0;margin:auto;width:min(480px,calc(100vw - 24px));max-height:calc(100dvh - 24px);padding:16px;border:1px solid #7899ef;border-radius:18px;background:linear-gradient(145deg,#153c9e,#0a1335);color:#fff;box-shadow:0 20px 70px #000b}#educart-expressao-guia::backdrop{background:#070e25d9;backdrop-filter:blur(6px)}#educart-expressao-guia .exp-head{display:flex;align-items:center;justify-content:space-between;color:#ffca6d;font-weight:800}#educart-expressao-guia button{min-width:44px;min-height:44px;border-radius:50%;border:1px solid #ffffff66;background:#ffffff15;color:white;font-size:23px;cursor:pointer}#educart-expressao-guia img{display:block;width:100%;height:auto;max-height:160px;object-fit:contain;margin-top:8px}#educart-expressao-guia p,#educart-expressao-guia h2{margin:8px 0}#educart-expressao-guia a{display:inline-flex;align-items:center;min-height:44px;color:#ffe0a1}#educart-expressao-guia .exp-note{color:#ffe0a1}#categories .schoolExpressaoCard{min-height:230px;text-decoration:none;border-radius:18px;overflow:hidden;isolation:isolate}#categories .schoolExpressaoCard .catBg{--pic:linear-gradient(145deg,#164bc366,#0a1230aa),url(/escola/formacoes-adicionais/curso-de-expressao/visual.svg)}';
  document.head.append(css);
  document.body.append(dialog);
  let opener;
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>opener?.focus());
  const insert=()=>{
    if(categories.querySelector('.schoolExpressaoCard'))return;
    const first=categories.querySelector('[data-formation-profile]');
    if(!first)return;
    const card=document.createElement('a');
    card.className='catBtn schoolExpressaoCard';card.href=url;card.setAttribute('aria-haspopup','dialog');card.setAttribute('aria-label','Conhecer Curso de Expressão, encontro inaugural com Felipe Bispo');
    card.innerHTML='<span class="catBg"></span><span class="catIndex">FORMAÇÃO ESPECIAL</span><span class="catTxt"><b>Curso de Expressão</b><span class="catDescription">Encontro Inaugural · Felipe Bispo</span><span class="catFoot"><small>10 JAN · DATA PREVISTA</small><span class="catArrow">Conhecer formação</span></span></span>';
    card.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||typeof dialog.showModal!=='function')return;event.preventDefault();event.stopPropagation();opener=card;if(!dialog.open)dialog.showModal();});
    (categories.querySelector('.schoolCourseCard')||first).after(card);
  };
  insert();new MutationObserver(insert).observe(categories,{childList:true});
})();
