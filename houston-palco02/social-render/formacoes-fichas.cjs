'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=process.env.EDUCART_SHEET_TEST_ROOT||path.join(__dirname,'../site');
const css='<style id="educart-formations-sheet-v1">'+
'.formation-summary-sheet{display:grid;grid-template-columns:minmax(0,1fr) clamp(72px,24vw,148px);align-items:start;gap:12px;padding:clamp(12px,3vw,25px);margin:0 0 14px;border:1px solid #86795e;border-radius:15px;background:linear-gradient(140deg,#202942,#111b2d 72%);color:#f8f2e8;min-width:0;box-sizing:border-box}'+
'.formation-summary-sheet .fss-copy{min-width:0}.formation-summary-sheet.fss-wide-intro .fss-copy{grid-area:1/1;align-self:center}.formation-summary-sheet.fss-wide-intro .fss-photo{grid-area:1/2;align-self:start}.formation-summary-sheet.fss-wide-intro .fss-lead-wide{grid-column:1/-1;font-size:clamp(15px,1.8vw,18px);line-height:1.48;margin:0 0 6px;text-align:start;max-width:68ch;text-wrap:pretty}.formation-summary-sheet .fss-kicker{display:block;color:#f2cf8e;font:750 clamp(10px,2.8vw,13px)/1.25 system-ui;letter-spacing:.03em;margin:0 0 6px}'+
'.formation-summary-sheet .fss-title{color:#fff8ed;font:750 clamp(22px,5vw,38px)/1.1 system-ui;margin:0 0 5px;overflow-wrap:break-word}'+
'.formation-summary-sheet .fss-educator{margin:0 0 8px;color:#ffe1a6;font:700 clamp(12px,3.2vw,16px)/1.3 system-ui}'+
'.formation-summary-sheet .fss-lead{font:400 clamp(12px,3.2vw,15px)/1.43 system-ui;margin:0 0 9px;color:#e1e7f2}'+
'.formation-summary-sheet .fss-photo{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 36%;border:1px solid #ad8959;border-radius:10px;background:#222f49;display:block;box-sizing:border-box}'+
'.formation-summary-sheet .fss-meta{grid-column:1/-1;margin:0;list-style:none;padding:0;display:flex;gap:5px;flex-wrap:wrap}'+
'.formation-summary-sheet .fss-meta li{margin:0;border:1px solid #807253;border-radius:99px;background:#121d31;color:#ffe1ae;padding:3px 8px;font:650 12px/1.4 system-ui}'+
".fss-investment{grid-column:1/-1;width:100%;min-width:0;box-sizing:border-box;margin:4px 0 7px}"+
".fss-investment .fss-offer{display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px clamp(12px,3vw,24px);align-items:center;position:relative;box-sizing:border-box;padding:clamp(12px,3.4vw,24px);border:1px solid #dab579;border-radius:16px;background:radial-gradient(ellipse at 5% 0%,#365281 0%,transparent 70%),linear-gradient(140deg,#253655,#101b2d 88%);color:#fff2d6;box-shadow:inset 0 1px 0 #ffe7b63b,0 7px 21px #080e1c59}"+
".fss-offer-authority{display:grid;gap:5px;min-width:0}.fss-offer-label{color:#f6d799;font:800 clamp(10px,2.8vw,12px)/1.2 system-ui;letter-spacing:.07em;text-transform:uppercase}.fss-offer-authority strong{display:flex;align-items:baseline;gap:3px;color:#fff0c7;font:800 clamp(32px,8.6vw,54px)/1 system-ui;letter-spacing:-.06em;white-space:nowrap}.fss-offer-authority strong b{font-size:.40em;letter-spacing:0;font-weight:750}"+
".fss-offer-details{color:#eaf0fa;font:550 clamp(12px,3vw,15px)/1.4 system-ui;padding-left:clamp(9px,2vw,16px);border-left:1px solid #c0a77970}.fss-offer-details strong{display:block;font-weight:750;margin-bottom:3px;color:#fff1d6}"+
".fss-investment .fss-house{border-left:2px solid #b78d58;padding:2px 0 2px 10px;margin:9px 0 0 1px;color:#e1e8f4;font:500 clamp(11px,2.7vw,13px)/1.4 system-ui}.fss-house strong{color:#f8dc9f;font-weight:780}.fss-house span{display:block;margin-top:2px}"+
".fss-investment .fss-offer button{grid-column:1/-1;justify-self:start}.fss-investment button{border:1px solid #b39868;background:#182640;border-radius:8px;padding:7px 10px;margin-top:5px;min-height:40px;color:#fff2d7;font:700 12px/1.2 system-ui}"+
"@media(max-width:520px){.fss-investment .fss-offer{grid-template-columns:1fr}.fss-offer-details{padding-left:0;border-left:none}.fss-investment button{background:linear-gradient(170deg,#526789,#243854 45%,#182641);box-shadow:inset 0 1px #ffffff39,0 3px 7px #0006}.fss-investment button:active{transform:translateY(1px)}}@media(min-width:720px){.formation-summary-sheet .fss-investment{grid-column:1}}"+
'.formation-summary-sheet .fss-actions{grid-column:1/-1;margin:0;display:flex;flex-wrap:wrap;align-items:center;gap:7px}'+
'.formation-summary-sheet .fss-actions a,.formation-summary-sheet .fss-actions button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;box-sizing:border-box;font:750 13px/1.25 system-ui;text-align:center;text-decoration:none;padding:9px 12px;border-radius:9px}'+
'.formation-original-poster{display:grid;grid-template-columns:minmax(122px,188px) minmax(0,1fr);gap:clamp(10px,3vw,22px);align-items:center;margin:0 0 14px;padding:clamp(10px,2vw,16px);border:1px solid #556582;border-radius:15px;background:linear-gradient(145deg,#152743,#111b2d);color:#f8f2e8}'+
'.formation-original-poster a:first-child{display:block;min-width:0}.formation-original-poster img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:contain;border-radius:9px}.formation-original-poster figcaption{min-width:0;font:650 clamp(13px,3.5vw,17px)/1.35 system-ui}.formation-original-poster figcaption strong{display:block;margin-bottom:6px;color:#fff4df}.formation-original-poster figcaption a{color:#ffe0a4;text-decoration:underline;display:inline-block;padding:8px 0;font-size:13px}'+
'.formation-summary-sheet .fss-actions .interest{background:#176747;color:#fff;border:1px solid #73cda5}.formation-summary-sheet .fss-kicker:empty{display:none}'+
'.formation-summary-sheet .formation-feedback{grid-column:1/-1}.formation-summary-sheet .fss-actions+label input{max-width:100%}'+
'@media(min-width:720px){.formation-summary-sheet{grid-template-columns:minmax(0,1fr) 144px;align-items:start;gap:12px 19px}.formation-summary-sheet .fss-photo{grid-column:2;grid-row:1/4}.formation-summary-sheet .fss-meta,.formation-summary-sheet .fss-actions{grid-column:1}}'+
'.formation-summary-sheet .fss-actions[data-fss-shared-actions] :is(a.btn,button.btn),#formation-guide button.interest-cta[data-guide-interest]{display:inline-flex!important;justify-content:center!important;align-items:center!important;gap:8px!important;box-sizing:border-box;min-height:46px!important;max-width:100%;padding:9px 12px!important;border-radius:11px!important;font:750 13px/1.25 system-ui,sans-serif!important;text-align:center;white-space:normal;text-decoration:none;cursor:pointer;box-shadow:inset 0 1px 2px #ffffff56,inset 0 -3px 7px #06122266,0 4px 7px #050d18ad!important}'+
'html body .formation-summary-sheet .fss-actions[data-fss-shared-actions] a.btn.interest,html body #formation-guide button.interest-cta[data-guide-interest]{border:1px solid #78c5a0!important;background:linear-gradient(180deg,#578f7b,#216b53 30%,#105039)!important;color:#fbfffd!important}'+
'html body .formation-summary-sheet .fss-actions[data-fss-shared-actions] button.btn-secondary{border:1px solid #748aa4!important;background:linear-gradient(180deg,#56637a,#2a3a51 30%,#1a273d)!important;color:#fff4df!important}'+
'.formation-summary-sheet .fss-actions[data-fss-shared-actions] .formation-whatsapp-mark,#formation-guide [data-guide-interest] .formation-whatsapp-mark{width:20px;height:20px;color:#0a3d2d;filter:drop-shadow(0 1px 0 #89d1b37a);flex:none;pointer-events:none}'+
'.formation-summary-sheet .fss-actions[data-fss-shared-actions] :is(a,button):focus-visible,#formation-guide button.interest-cta[data-guide-interest]:focus-visible{outline:2px solid #ffbc32;outline-offset:3px}'+
'@media(max-width:440px){html body .formation-summary-sheet .fss-actions[data-fss-shared-actions]{display:grid!important;grid-template-columns:minmax(0,1fr);justify-items:start}}'+
"#formation-guide .formation-summary-sheet .fss-actions[data-fss-shared-actions]{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:8px!important}#formation-guide .fss-actions a.btn.interest{min-width:0;flex:0 1 auto;white-space:normal}html body #formation-guide .fss-actions[data-fss-shared-actions] button[data-fss-corpo-share]{display:inline-grid!important;place-items:center;flex:0 0 46px;min-width:46px;width:46px;height:46px;padding:0!important}#formation-guide [data-fss-corpo-share] svg{width:19px;height:19px;pointer-events:none}"+
'#formation-guide .formation-summary-sheet.fss-wide-intro .fss-photo{aspect-ratio:1 / 1;object-position:center 36%}' +
'#formation-guide:has([data-guide-slide="0"]:not([hidden]) [data-fss-corpo-share]) .guide-header .houston-guide-share{display:none!important}'+
'</style>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const details={
 expressao:['100','50','2 horas de prática','Um encontro para explorar corpo, voz, mente e emoção.','Alunos regulares do Curso Formador ou quem já fez Autoconhecimento com Felipe Bispo na Gnosis.'],
 fernando:['400','200','4 horas de interpretação teatral','Prática de cena para quem está começando ou já tem experiência.','Estudantes da Oficina de Atores e Amigos da EducART pagam meia.'],
 corpoetico:['400','200','4 horas com Aline Nepomuceno','Escuta, presença e expressão a partir das suas vivências.','Estudantes da Oficina de Atores e Amigos da EducART pagam meia.']
};
const prices=(kind,guide=false)=>{
 const offer=details[kind];if(!offer)return '';
 const [general,house,headline,body,eligibility]=offer;
 const button=(id,label)=>guide?'<button type="button" data-guide-plan="'+id+'">'+label+'</button>':'';
 return '<div class="fss-investment" aria-label="Investimento na formação"><div class="fss-offer"><div class="fss-offer-authority"><span class="fss-offer-label">Investimento</span><strong aria-label="'+general+' reais"><b>R&#36;</b> '+general+'</strong></div><div class="fss-offer-details"><strong>'+esc(headline)+'</strong>'+esc(body)+'</div>'+button('geral','Inscrever-se')+'</div><div class="fss-house"><strong>Valor da casa: R&#36;&nbsp;'+house+'</strong><span>'+esc(eligibility)+'</span>'+button('educart','Inscrever com valor da casa')+'</div></div>';
};
const sheet=(o)=>'<section class="formation-summary-sheet'+((['fernando','corpoetico'].includes(o.pricing))?' fss-wide-intro':'')+'" aria-labelledby="formation-sheet-name"><div class="fss-copy"><span class="fss-kicker">'+esc(o.status)+'</span><'+o.tag+' class="fss-title" id="formation-sheet-name">'+esc(o.title)+'</'+o.tag+'><p class="fss-educator">'+esc(o.name)+'</p>'+((['fernando','corpoetico'].includes(o.pricing))?'':'<p class="fss-lead">'+esc(o.lead)+'</p>')+'</div><img class="fss-photo" alt="Retrato de '+esc(o.name)+'" src="'+esc(o.photo)+'" width="144" height="180">'+((['fernando','corpoetico'].includes(o.pricing))?'<p class="fss-lead fss-lead-wide">'+esc(o.lead)+'</p>':'')+'<ul class="fss-meta" aria-label="Ficha da formação">'+o.meta.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+prices(o.pricing)+o.cta+(o.feedback||'')+'</section>';
const reviewing=process.env.VERCEL_ENV==='preview' && process.env.VERCEL_GIT_COMMIT_REF==='houston/perfis-coesao-20261207';
const production=process.env.VERCEL_ENV==='production';
const groupInvite=kind=>{
 if(!production&&!reviewing)return '';
 const link=process.env[(production?'EDUCART_':'EDUCART_PREVIEW_')+kind+'_GROUP']||'';
 return /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]{16,64}(?:\?[A-Za-z0-9.=&_-]+)?$/.test(link)?link:'';
};
const fernandoGroup=groupInvite('FERNANDO');
const corpoGroup=groupInvite('CORPOETICO');
if(production&&(!fernandoGroup||!corpoGroup||fernandoGroup===corpoGroup))throw Error('A publicação exige dois convites de WhatsApp válidos e distintos.');
const routeInterestToGroup=(actions,link)=>{
 const interest=/(<a\b[^>]*\bclass="[^"]*\binterest\b[^"]*"[^>]*\bhref=")[^"]*(")/g;
 if([...actions.matchAll(interest)].length!==1)throw Error('Esperado um único botão Tenho interesse');
 return actions.replace(interest,(_,start,end)=>start+esc(link)+end);
};
const groupNote='<p class="fss-lead">A entrada no grupo depende de aprovação e não reserva vaga.</p>';
const sharedActions=markup=>markup.replace('class="formation-cta fss-actions"','class="formation-cta fss-actions" data-fss-shared-actions');
let fernandoActions='';
const rows=[
 {routes:['curso-de-expressao'],title:'Curso de Expressão',name:'Felipe Bispo',photo:'/artistas/perfil/felipe-bispo/galeria/fotos/1aMRLMC8cBjoxookEkCzbElIaOzmQGKW7.webp',
 status:'ENCONTRO INAUGURAL · EM BREVE',lead:'Encontro inaugural que integra corpo, voz, mente e emoção para explorar a expressão e o autoconhecimento.',meta:['2 horas','10 vagas','Data a confirmar'],pricing:'expressao'},
 {routes:['interpretacao-teatral','palhaco-para-cena'],title:'Interpretação Teatral',name:'Fernando Santana',photo:'/escola/catalogo/media/fernando-santana.webp',
 status:'FORMAÇÃO ESPECIAL · ATIVA',lead:'Uma vivência de interpretação teatral a partir da prática de Fernando Santana como ator. Aberta a pessoas com ou sem experiência em teatro.',meta:['Domingo, 24/01/2027','9h às 13h','Casa Gameleira','20 vagas','A partir de 16 anos'],pricing:'fernando'}
];
for(const o of rows)for(const slug of o.routes){
 const file=path.join(root,'escola/catalogo',slug,'index.html');
 let s=fs.readFileSync(file,'utf8');
 const old=/<div class="formation-editorial">[\s\S]*?<\/label><\/div><\/div>/;
 const block=s.match(old)?.[0];
 const cta=block?.match(/<div class="formation-cta">[\s\S]*?<\/div>/)?.[0];
 const feedback=block?.match(/<p id="formation-share-status"[\s\S]*?<\/label>/)?.[0];
 if(!block||!cta||!feedback)throw Error('Ficha anterior divergente: '+slug);
 s=s.replace(old,'<!-- formation-summary-sheet-slot -->');
 s=s.replace(/<p class="lead">[^<]*<\/p>/,'').replace(/<p class="catalog-soon-note">[^<]*<\/p>/,'');
 let actions=cta.replace('class="formation-cta"','class="formation-cta fss-actions"');
 if(o.pricing==='fernando'){
  const msg=encodeURIComponent('Olá, EducART! Tenho interesse em Interpretação Teatral com Fernando Santana, dia 24/01/2027, das 9h às 13h. Como faço para participar?');
  actions=actions.replace(/href="https:\/\/wa\.me\/5571996824505\?text=[^"]+"/,'href="https://wa.me/5571996824505?text='+msg+'"');
  fernandoActions=sharedActions(actions);
  actions=fernandoActions;
  if(fernandoGroup)actions=routeInterestToGroup(actions,fernandoGroup)+groupNote;
 }
 s=s.replace('<!-- formation-summary-sheet-slot -->',sheet({...o,tag:'h1',cta:actions,feedback}));
 if(slug==='curso-de-expressao'){
  const art="<figure class=\"formation-original-poster\" aria-labelledby=\"original-poster-caption\"><a href=\"/escola/catalogo/media/curso-de-expressao-cartaz-oficial.jpg\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Ampliar o cartaz do Curso de Expressão\"><img src=\"/escola/catalogo/media/curso-de-expressao-cartaz-oficial.jpg\" width=\"1080\" height=\"1350\" loading=\"lazy\" decoding=\"async\" alt=\"Cartaz azul original do encontro inaugural do Curso de Expressão\"></a><figcaption id=\"original-poster-caption\"><strong>Cartaz do encontro inaugural</strong><a href=\"/escola/catalogo/media/curso-de-expressao-cartaz-oficial.jpg\" target=\"_blank\" rel=\"noopener noreferrer\">Ampliar cartaz ↗</a></figcaption></figure>";
  const records='<section class="formation-front"';
  if(!s.includes(records))throw Error('Registros do Curso de Expressão não encontrados');
  s=s.replace(records,art+records).replace(/<a\b[^>]*>Ver flyer original ↗<\/a>/,'');
 }
 s=s.replace('</head>',css+'</head>');
 fs.writeFileSync(file,s);
}
{
 const file=path.join(root,'educart-base.html');
 let s=fs.readFileSync(file,'utf8');
 const group=s.match(/\bconst invite="(https:\/\/chat\.whatsapp\.com\/[^"]+)"/)?.[1];
 const guide=/<dialog\b[^>]*id="formation-guide"[^>]*>[\s\S]*?<\/dialog>/;
 const slide=/<section\b[^>]*data-guide-slide="0"[^>]*>[\s\S]*?<\/section>/;
 if(!group||!guide.test(s)||!slide.test(s.match(guide)[0]))throw Error('Guia vivo do CorPoético não encontrado');
 const corpoActions=routeInterestToGroup(fernandoActions,corpoGroup||group).replace('id="share-formation"','data-fss-corpo-share')
   .replace(/(<button\b[^>]*\bdata-fss-corpo-share\b[^>]*>)[\s\S]*?<\/button>/,(_,open)=>open.replace(/\s(?:aria-label|title)="[^"]*"/g,'').slice(0,-1)+' aria-label="Compartilhar formação" title="Compartilhar formação">'+"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"M8.7 10.5l6.6-4m-6.6 7l6.6 4\"/></svg>"+'</button>');
 const icon=corpoActions.match(/<svg class="formation-whatsapp-mark"[\s\S]*?<\/svg>/)?.[0];
 if(!icon||!corpoActions.includes('data-fss-corpo-share'))throw Error('Ações da ficha do Fernando não encontradas');
 s=s.replace(/(<button[^>]*\bdata-guide-interest[^>]*>)[\s\S]*?<\/button>/,(_,open)=>open+'<span>Tenho interesse</span>'+icon+'</button>');
 const intro=sheet({tag:'h3',title:'CorPoÉtico',name:'Aline Nepomuceno',photo:'/artistas/assets/perfis-album/aline-nepomuceno-retrato-colorido.webp',status:'FORMAÇÃO ESPECIAL · ATIVA',
 lead:'Investigue a poética do corpo a partir das suas vivências e memórias, em uma oficina para atores e não atores.',
 meta:['13 de dezembro','Casa Gameleira','4 horas'],pricing:'corpoetico',cta:corpoActions+(corpoGroup?groupNote:'')});
 if(corpoGroup)s=s.replaceAll(group,corpoGroup);
 const oldPlans=/<div class="guide-price-grid">[\s\S]*?<\/div><p class="guide-motto">/;
 if(!oldPlans.test(s.match(guide)[0]))throw Error('Etapa de investimento do guia não encontrada');
 s=s.replaceAll('Opção escolhida: Atores EducART · R\u0024 200 (benefício sujeito à validação).','Opção escolhida: Valor da casa · R\u0024 200 (a equipe confirma o vínculo).');
 s=s.replace(guide,g=>g.replace(oldPlans,()=>prices('corpoetico',true)+'<p class="guide-motto">').replace('id="guide-title">Guia CorPoético','id="guide-title">Guia da formação').replace(slide,h=>{
   const listAt=h.indexOf('<section class="formation-list-public"');
   if(listAt<0)throw Error('Lista pública do guia não encontrada');
   const start=h.indexOf('>')+1;
   return h.slice(0,start)+intro+h.slice(listAt);
 }));
 s=s.replace('</head>',css+'</head>');
 const sharedScript='<script id="fss-corpo-shared-actions">(()=>{const action=document.querySelector("#formation-guide [data-fss-corpo-share]");if(!action)return;action.addEventListener("click",async()=>{const url="https://educart.pro/escola/formacoes-adicionais/corpoetico/?capa=2";if(navigator.share){try{await navigator.share({title:"CorPoÉtico com Aline Nepomuceno | EducART",url});return;}catch(e){if(e?.name==="AbortError")return;}}try{await navigator.clipboard.writeText(url);action.setAttribute("aria-label","Link copiado");action.title="Link copiado";setTimeout(()=>{action.setAttribute("aria-label","Compartilhar formação");action.title="Compartilhar formação";},1600);}catch(e){window.prompt("Copie o link da formação:",url);}});})();</script>';
 s=s.replace('</body>',sharedScript+'</body>');
 fs.writeFileSync(file,s);
}
console.log('Ficha programável de Expressão, Interpretação Teatral e CorPoÉtico, sem títulos em imagens na abertura.');