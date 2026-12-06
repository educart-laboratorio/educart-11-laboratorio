'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=process.env.EDUCART_SHEET_TEST_ROOT||path.join(__dirname,'../site');
const css='<style id="educart-formations-sheet-v1">'+
'.formation-summary-sheet{display:grid;grid-template-columns:minmax(0,1fr) clamp(72px,24vw,148px);align-items:start;gap:12px;padding:clamp(12px,3vw,25px);margin:0 0 14px;border:1px solid #86795e;border-radius:15px;background:linear-gradient(140deg,#202942,#111b2d 72%);color:#f8f2e8;min-width:0;box-sizing:border-box}'+
'.formation-summary-sheet .fss-copy{min-width:0}.formation-summary-sheet .fss-kicker{display:block;color:#f2cf8e;font:750 clamp(10px,2.8vw,13px)/1.25 system-ui;letter-spacing:.03em;margin:0 0 6px}'+
'.formation-summary-sheet .fss-title{color:#fff8ed;font:750 clamp(22px,5vw,38px)/1.1 system-ui;margin:0 0 5px;overflow-wrap:break-word}'+
'.formation-summary-sheet .fss-educator{margin:0 0 8px;color:#ffe1a6;font:700 clamp(12px,3.2vw,16px)/1.3 system-ui}'+
'.formation-summary-sheet .fss-lead{font:400 clamp(12px,3.2vw,15px)/1.43 system-ui;margin:0 0 9px;color:#e1e7f2}'+
'.formation-summary-sheet .fss-photo{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 36%;border:1px solid #ad8959;border-radius:10px;background:#222f49;display:block;box-sizing:border-box}'+
'.formation-summary-sheet .fss-meta{grid-column:1/-1;margin:0;list-style:none;padding:0;display:flex;gap:5px;flex-wrap:wrap}'+
'.formation-summary-sheet .fss-meta li{margin:0;border:1px solid #807253;border-radius:99px;background:#121d31;color:#ffe1ae;padding:3px 8px;font:650 12px/1.4 system-ui}'+
'.formation-summary-sheet .fss-pricing{grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:0;width:100%;min-width:0}'+
'.fss-pricing .fss-price{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:2px;min-height:74px;padding:8px 9px;border:1px solid #7785a2;border-radius:10px;background:linear-gradient(145deg,#233450,#162238);color:#fff8ed;box-sizing:border-box}'+
'.fss-pricing .fss-price--student{border-color:#c9a363;background:linear-gradient(145deg,#4c3b25,#272331);color:#ffe3a6}'+
'.fss-pricing .fss-price span{font:750 clamp(11px,2.9vw,13px)/1.2 system-ui}.fss-pricing .fss-price strong{display:block;font:800 clamp(21px,5.6vw,30px)/1.05 system-ui;white-space:nowrap}.fss-pricing .fss-price small{color:#f4e5ce;font:550 clamp(10px,2.6vw,12px)/1.2 system-ui}'+
'@media(min-width:720px){.formation-summary-sheet .fss-pricing{grid-column:1}}'+
'.formation-summary-sheet .fss-actions{grid-column:1/-1;margin:0;display:flex;flex-wrap:wrap;align-items:center;gap:7px}'+
'.formation-summary-sheet .fss-actions a,.formation-summary-sheet .fss-actions button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;box-sizing:border-box;font:750 13px/1.25 system-ui;text-align:center;text-decoration:none;padding:9px 12px;border-radius:9px}'+
'.formation-original-poster{display:grid;grid-template-columns:minmax(122px,188px) minmax(0,1fr);gap:clamp(10px,3vw,22px);align-items:center;margin:0 0 14px;padding:clamp(10px,2vw,16px);border:1px solid #556582;border-radius:15px;background:linear-gradient(145deg,#152743,#111b2d);color:#f8f2e8}'+
'.formation-original-poster a:first-child{display:block;min-width:0}.formation-original-poster img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:contain;border-radius:9px}.formation-original-poster figcaption{min-width:0;font:650 clamp(13px,3.5vw,17px)/1.35 system-ui}.formation-original-poster figcaption strong{display:block;margin-bottom:6px;color:#fff4df}.formation-original-poster figcaption a{color:#ffe0a4;text-decoration:underline;display:inline-block;padding:8px 0;font-size:13px}'+
'.formation-summary-sheet .fss-actions .interest{background:#176747;color:#fff;border:1px solid #73cda5}.formation-summary-sheet .fss-kicker:empty{display:none}'+
'.formation-summary-sheet .formation-feedback{grid-column:1/-1}.formation-summary-sheet .fss-actions+label input{max-width:100%}'+
'@media(min-width:720px){.formation-summary-sheet{grid-template-columns:minmax(0,1fr) 144px;align-items:start;gap:12px 19px}.formation-summary-sheet .fss-photo{grid-column:2;grid-row:1/4}.formation-summary-sheet .fss-meta,.formation-summary-sheet .fss-actions{grid-column:1}}'+
'</style>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const prices=(kind)=>kind==='standard'?'<div class="fss-pricing" aria-label="Investimento"><div class="fss-price"><span>Público geral</span><strong>R&#36;&nbsp;400</strong></div><div class="fss-price fss-price--student"><span>Aluno regular do Curso Formador</span><strong>R&#36;&nbsp;200</strong><small>Válido também para quem já concluiu</small></div></div>':kind==='inaugural'?'<div class="fss-pricing" aria-label="Investimento no encontro inaugural"><div class="fss-price"><span>Público geral</span><strong>R&#36;&nbsp;100</strong></div><div class="fss-price fss-price--student"><span>Valor reduzido</span><strong>R&#36;&nbsp;50</strong><small>Alunos regulares do Curso Formador ou quem já fez o Curso de Autoconhecimento com Felipe Bispo na Gnosis</small></div></div>':'';
const sheet=(o)=>'<section class="formation-summary-sheet" aria-labelledby="formation-sheet-name"><div class="fss-copy"><span class="fss-kicker">'+esc(o.status)+'</span><'+o.tag+' class="fss-title" id="formation-sheet-name">'+esc(o.title)+'</'+o.tag+'><p class="fss-educator">'+esc(o.name)+'</p><p class="fss-lead">'+esc(o.lead)+'</p></div><img class="fss-photo" alt="Retrato de '+esc(o.name)+'" src="'+esc(o.photo)+'" width="144" height="180"><ul class="fss-meta" aria-label="Ficha da formação">'+o.meta.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+prices(o.pricing)+o.cta+(o.feedback||'')+'</section>';
const rows=[
 {routes:['curso-de-expressao'],title:'Curso de Expressão',name:'Felipe Bispo',photo:'/artistas/perfil/felipe-bispo/galeria/fotos/1aMRLMC8cBjoxookEkCzbElIaOzmQGKW7.webp',
 status:'ENCONTRO INAUGURAL · EM BREVE',lead:'Encontro inaugural que integra corpo, voz, mente e emoção para explorar a expressão e o autoconhecimento.',meta:['2 horas','10 vagas','Data a confirmar'],pricing:'inaugural'},
 {routes:['interpretacao-teatral','palhaco-para-cena'],title:'Interpretação Teatral',name:'Fernando Santana',photo:'/escola/catalogo/media/fernando-santana.webp',
 status:'FORMAÇÃO ESPECIAL · EM BREVE',lead:'Uma vivência de interpretação teatral a partir da prática de Fernando Santana como ator. Aberta a pessoas com ou sem experiência em teatro.',meta:['4 horas','10 vagas','Janeiro de 2027 · data a confirmar'],pricing:'standard'}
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
 s=s.replace('<!-- formation-summary-sheet-slot -->',sheet({...o,tag:'h1',cta:cta.replace('class="formation-cta"','class="formation-cta fss-actions"'),feedback}));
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
 const intro=sheet({tag:'h3',title:'CorPoÉtico',name:'Aline Nepomuceno',photo:'/artistas/assets/perfis-album/aline-nepomuceno-retrato-colorido.webp',status:'FORMAÇÃO ESPECIAL · ATIVA',
 lead:'Investigue a poética do corpo a partir das suas vivências e memórias, em uma oficina para atores e não atores.',
 meta:['13 de dezembro','Casa Gameleira','4 horas'],pricing:'standard',cta:'<div class="fss-actions"><a class="interest" href="'+esc(group)+'" target="_blank" rel="noopener noreferrer">Tenho interesse</a></div>'});
 s=s.replace(guide,g=>g.replace('id="guide-title">Guia CorPoético','id="guide-title">Guia da formação').replace(slide,h=>{
   const listAt=h.indexOf('<section class="formation-list-public"');
   if(listAt<0)throw Error('Lista pública do guia não encontrada');
   const start=h.indexOf('>')+1;
   return h.slice(0,start)+intro+h.slice(listAt);
 }));
 s=s.replace('</head>',css+'</head>');
 fs.writeFileSync(file,s);
}
console.log('Ficha programável de Expressão, Interpretação Teatral e CorPoÉtico, sem títulos em imagens na abertura.');