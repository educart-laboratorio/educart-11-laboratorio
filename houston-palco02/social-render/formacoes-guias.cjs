'use strict';
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const root=process.env.EDUCART_GUIDE_SITE||path.join(__dirname,'../site');
const escola=path.join(root,'educart-base.html');
const standalone=['interpretacao-teatral','palhaco-para-cena'].map(slug=>path.join(root,'escola/catalogo',slug,'index.html'));
const canonical='https://educart.pro/escola/catalogo/interpretacao-teatral/';
const host=fs.readFileSync(escola,'utf8'),fernando=fs.readFileSync(standalone[0],'utf8');
if(host.includes('id="fernando-guide"'))throw Error('O guia já foi incorporado a este arquivo.');
const source=host.match(/<dialog id="formation-guide"[\s\S]*?<\/dialog>/)?.[0];
const sheet=fernando.match(/<section class="formation-summary-sheet[^"]*"[^>]*>[\s\S]*?<\/section>/)?.[0];
if(!source||!sheet)throw Error('Não encontrei o guia da Aline e a ficha do Fernando.');
const interest=sheet.match(/<a\b[^>]*class="[^"]*\binterest\b[^"]*"[^>]*>/)?.[0]?.match(/\bhref="([^"]+)"/)?.[1];
if(!interest)throw Error('Inscrição do Fernando não encontrada.');
const ico='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.7 10.5l6.6-4m-6.6 7l6.6 4"/></svg>';
const intro=sheet.replaceAll('formation-sheet-name','fernando-guide-sheet')
 .replace(/<button\b[^>]*id="share-formation"[^>]*>[\s\S]*?<\/button>/,'<button class="btn btn-secondary" data-fss-corpo-share type="button" aria-label="Compartilhar formação" title="Compartilhar formação">'+ico+'</button>')
 .replace(/<p id="formation-share-status"[^>]*>[\s\S]*?<\/p>/,'').replace(/<label id="formation-share-fallback"[^>]*>[\s\S]*?<\/label>/,'');
if(!intro.includes('data-fss-corpo-share'))throw Error('Botão de compartilhamento do guia ausente.');
const slide=(i,tag,title,body)=>'<section class="guide-slide" data-guide-slide="'+i+'"'+(i?' hidden':'')+'>'+(tag?'<span class="guide-kicker">'+tag+'</span><h3>'+title+'</h3>':'')+body+'</section>';
const list=fernando.match(/<section class="formation-list-public"[^>]*>[\s\S]*?<\/section>/)?.[0]?.replaceAll('formation-list-title','fernando-guide-list-title')||'';
const open='<a class="btn interest" href="'+interest+'">Tenho interesse</a>';
const borrowed=(i)=>{
 const section=source.match(new RegExp('<section class="guide-slide" data-guide-slide="'+i+'"[^>]*>[\\s\\S]*?<\\/section>'))?.[0];
 const photo=section?.match(/<img\b[^>]*\bsrc="(\/escola\/formacoes-adicionais\/corpoetico\/media\/[^"]+)"[^>]*>/)?.[1];
 return photo?'<figure class="guide-image guide-secondary-image"><img src="'+photo+'" alt="Registro do acervo EducART" loading="lazy"></figure>':'';
};
const panels=[
 slide(0,'','',intro),
 slide(1,'02 · QUANDO E ONDE','Reserve a manhã de domingo.',
   borrowed(1)+'<div class="guide-fact"><small>DOMINGO</small><strong>24 JAN 2027</strong><span>9h às 13h · 4 horas</span></div><p>Local a confirmar. São até 20 vagas, a partir de 16 anos, com ou sem experiência em teatro.</p>'),
 slide(2,'03 · INVESTIMENTO','Escolha o valor que se aplica a você.',
   borrowed(2)+'<div class="guide-price-grid"><article class="guide-price"><small>PÚBLICO GERAL</small><strong>R$ 400</strong><span>Quatro horas de prática de cena.</span></article><article class="guide-price internal"><small>VALOR DA CASA</small><strong>R$ 200</strong><span>Estudantes da Oficina de Atores e Amigos da EducART pagam meia.</span></article></div>'),
 slide(3,'04 · COMO PARTICIPAR','Manifeste seu interesse.',
   '<div class="guide-process"><p><b>1</b><span>Abra o grupo da formação no WhatsApp.</span></p><p><b>2</b><span>Peça para entrar e aguarde a aprovação.</span></p><p><b>3</b><span>Fale com a equipe para confirmar a inscrição.</span></p></div><p class="guide-small">Manifestar interesse não reserva vaga nem confirma pagamento.</p><div class="fernando-final-action">'+open+'</div>'+list)
].join('');
const boundary='<div class="guide-pages">',foot='<footer class="guide-footer">';
const i=source.indexOf(boundary),j=source.indexOf(foot);
if(i<0||j<=i)throw Error('Estrutura de navegação ausente.');
const guide=(source.slice(0,i+boundary.length)+panels+'</div>'+source.slice(j)).replaceAll('formation-guide','fernando-guide').replaceAll('guide-title','fernando-guide-title');
const script=`(()=>{'use strict';
const guide=document.getElementById('fernando-guide');if(!guide)return;
const slides=[...guide.querySelectorAll('[data-guide-slide]')],prev=guide.querySelector('[data-guide-prev]'),next=guide.querySelector('[data-guide-next]'),progress=guide.querySelector('.guide-progress'),count=guide.querySelector('.guide-count'),pages=guide.querySelector('.guide-pages'),close=guide.querySelector('[data-guide-close]');
let step=0,opener=null,overflow='';
function render(n){step=Math.max(0,Math.min(slides.length-1,n));slides.forEach((el,i)=>el.hidden=i!==step);[...progress.children].forEach((el,i)=>el.classList.toggle('is-done',i<=step));progress.setAttribute('aria-valuenow',String(step+1));count.textContent='0'+(step+1)+' / 04';prev.disabled=step===0;next.textContent=step===slides.length-1?'Concluir ✓':'Próximo →';pages.scrollTop=0;}
window.openFernandoGuide=function(trigger){if(guide.open)return;opener=trigger;overflow=document.body.style.overflow;render(0);guide.showModal();document.body.style.overflow='hidden';close.focus({preventScroll:true});};
close.addEventListener('click',()=>guide.close());guide.addEventListener('close',()=>{document.body.style.overflow=overflow;if(opener?.isConnected)opener.focus({preventScroll:true});});
guide.addEventListener('click',e=>{if(e.target!==guide)return;const r=guide.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guide.close();});
prev.addEventListener('click',()=>render(step-1));next.addEventListener('click',()=>step===slides.length-1?guide.close():render(step+1));
guide.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if(e.key==='ArrowRight'&&step<slides.length-1){e.preventDefault();render(step+1)}else if(e.key==='ArrowLeft'&&step>0){e.preventDefault();render(step-1)}});
const share=guide.querySelector('[data-fss-corpo-share]');share.addEventListener('click',async()=>{const url=${JSON.stringify(canonical)};if(navigator.share){try{await navigator.share({title:'Interpretação Teatral | EducART',url});return;}catch(e){if(e.name==='AbortError')return;}}try{await navigator.clipboard.writeText(url);share.setAttribute('aria-label','Link copiado');setTimeout(()=>share.setAttribute('aria-label','Compartilhar formação'),1600);}catch{window.prompt('Copie o link da formação:',url);}});
const params=new URLSearchParams(location.search);if(params.get('formacao')==='fernando'){params.delete('formacao');history.replaceState(null,'',location.pathname+(params.size?'?'+params.toString():'')+location.hash);window.openFernandoGuide();}
})();`;
new vm.Script(script);
const extra='<style id="fernando-guide-cohesion">#fernando-guide .fernando-final-action a{display:inline-grid;place-items:center;min-height:46px;padding:8px 16px;border:1px solid #78c5a0;border-radius:11px;color:#fff;text-decoration:none;font-weight:800;background:linear-gradient(#578f7b,#216b53 38%,#105039);box-shadow:inset 0 1px #ffffff60,0 4px 9px #0008}#fernando-guide .fernando-final-action a:focus-visible{outline:2px solid #ffcf66;outline-offset:3px}#fernando-guide:has(.fss-actions) .guide-header .houston-guide-share{display:none}</style>';
const styled=host.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g,s=>s.replaceAll('#formation-guide',':is(#formation-guide,#fernando-guide)'));
fs.writeFileSync(escola,styled.replace('</head>',extra+'</head>').replace('</body>',guide+'<script id="fernando-guide-logic">'+script+'</script></body>'));
for(const file of standalone){const s=fs.readFileSync(file,'utf8');const next=s.replace(/(<section class="formation-summary-sheet[^"]*"[^>]*>[\s\S]*?<\/section>)/,'$1<p class="formation-guide-entry"><a class="btn btn-secondary" href="/?area=escola&amp;formacao=fernando">Ver o guia em quatro etapas ↗</a></p>');if(next!==s)fs.writeFileSync(file,next);}
console.log('Guias: quatro etapas em CorPoÉtico e Interpretação Teatral.');
