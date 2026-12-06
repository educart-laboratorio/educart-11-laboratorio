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
".fss-investment{grid-column:1/-1;width:100%;min-width:0;box-sizing:border-box;padding:10px 0 4px;margin:2px 0 4px}"+
".fss-investment-heading{display:flex;align-items:center;gap:9px;margin:0 0 8px;color:#efcf94;font:750 10px/1.2 system-ui;letter-spacing:.10em;text-transform:uppercase}.fss-investment-heading::after{content:\"\";flex:1;height:1px;background:linear-gradient(90deg,#c4a16c80,#c4a16c17)}"+
".fss-pricing{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(7px,1.6vw,14px);align-items:stretch}"+
".fss-pricing .fss-price{position:relative;isolation:isolate;display:flex;min-width:0;flex-direction:column;min-height:128px;gap:5px;padding:clamp(10px,2.5vw,16px);border:1px solid #7f99bd;border-radius:14px;background:radial-gradient(ellipse at 20% 0%,#365481 0%,transparent 58%),linear-gradient(145deg,#253955,#111e34 76%);box-shadow:inset 0 1px 0 #edf4ff24,0 7px 20px #050a1560;color:#f7f8fd;box-sizing:border-box}"+
".fss-price::before{content:\"\";height:2px;width:27px;display:block;margin:0 0 2px;border-radius:4px;background:#afc7ec}"+
".fss-pricing .fss-price--student{border-color:#ffe1a4;background:radial-gradient(ellipse at 15% 1%,#fff1ca 0%,transparent 67%),linear-gradient(147deg,#efcb86,#b9894b);color:#291c10;box-shadow:inset 0 1px 0 #fff9df,0 7px 20px #050a154d}"+
".fss-price--student::before{background:#79501f}.fss-pricing .fss-price-label{font:750 clamp(11px,2.9vw,14px)/1.2 system-ui;letter-spacing:.01em;overflow-wrap:break-word}"+
".fss-pricing .fss-price strong{display:flex;align-items:baseline;gap:3px;font:750 clamp(30px,7.6vw,50px)/.98 system-ui;font-variant-numeric:tabular-nums;letter-spacing:-.055em;white-space:nowrap;color:inherit}.fss-pricing .fss-price strong b{font-size:.42em;font-weight:750;letter-spacing:0}"+
".fss-pricing .fss-price .fss-price-note{display:block;color:#dae7fb;font:550 clamp(11px,2.8vw,13px)/1.35 system-ui;padding-top:7px;margin-top:3px;border-top:1px solid #c5d6f64d;overflow-wrap:break-word}.fss-pricing .fss-price--student .fss-price-note{color:#382513;border-color:#53310e49}.fss-price-note span{display:block}.fss-price-note span+span{margin-top:4px}"+
".fss-investment-caption{display:block;color:#edd8b6;font:550 clamp(11px,2.9vw,13px)/1.35 system-ui;margin-top:8px}"+
".fss-pricing button{display:block;margin-top:auto;padding:7px 5px;min-height:40px;border:1px solid #b5c7e8;border-radius:8px;background:#111b2d;color:#fff;font:700 clamp(11px,2.9vw,13px)/1.2 system-ui}.fss-price--student button{border-color:#4d3115;background:#3f2a18;color:#fff3d3}"+
"@media(min-width:720px){.formation-summary-sheet .fss-investment{grid-column:1}}"+
'.formation-summary-sheet .fss-actions{grid-column:1/-1;margin:0;display:flex;flex-wrap:wrap;align-items:center;gap:7px}'+
'.formation-summary-sheet .fss-actions a,.formation-summary-sheet .fss-actions button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;box-sizing:border-box;font:750 13px/1.25 system-ui;text-align:center;text-decoration:none;padding:9px 12px;border-radius:9px}'+
'.formation-original-poster{display:grid;grid-template-columns:minmax(122px,188px) minmax(0,1fr);gap:clamp(10px,3vw,22px);align-items:center;margin:0 0 14px;padding:clamp(10px,2vw,16px);border:1px solid #556582;border-radius:15px;background:linear-gradient(145deg,#152743,#111b2d);color:#f8f2e8}'+
'.formation-original-poster a:first-child{display:block;min-width:0}.formation-original-poster img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:contain;border-radius:9px}.formation-original-poster figcaption{min-width:0;font:650 clamp(13px,3.5vw,17px)/1.35 system-ui}.formation-original-poster figcaption strong{display:block;margin-bottom:6px;color:#fff4df}.formation-original-poster figcaption a{color:#ffe0a4;text-decoration:underline;display:inline-block;padding:8px 0;font-size:13px}'+
'.formation-summary-sheet .fss-actions .interest{background:#176747;color:#fff;border:1px solid #73cda5}.formation-summary-sheet .fss-kicker:empty{display:none}'+
'.formation-summary-sheet .formation-feedback{grid-column:1/-1}.formation-summary-sheet .fss-actions+label input{max-width:100%}'+
'@media(min-width:720px){.formation-summary-sheet{grid-template-columns:minmax(0,1fr) 144px;align-items:start;gap:12px 19px}.formation-summary-sheet .fss-photo{grid-column:2;grid-row:1/4}.formation-summary-sheet .fss-meta,.formation-summary-sheet .fss-actions{grid-column:1}}'+
'</style>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const prices=(kind,guide=false)=>{
 if(!kind)return '';
 const inaugural=kind==='inaugural', general=inaugural?'100':'400', student=inaugural?'50':'200';
 const eligibility=inaugural?'<span>Alunos regulares do Curso Formador</span><span>ou quem já fez Autoconhecimento com Felipe Bispo na Gnosis.</span>':'<span>Alunos regulares e egressos do Curso Formador.</span>';
 const amount=n=>'<strong aria-label="'+n+' reais"><b>R&#36;</b> '+n+'</strong>';
 const plan=(id,label)=>guide?'<button type="button" data-guide-plan="'+id+'">'+label+'</button>':'';
 return '<div class="fss-investment"><span class="fss-investment-heading">Investimento na formação</span><div class="fss-pricing">'+
 '<article class="fss-price"><span class="fss-price-label">Público geral</span>'+amount(general)+'<small class="fss-price-note">Formação aberta ao público.</small>'+plan('geral','Inscrever-se')+'</article>'+
 '<article class="fss-price fss-price--student"><span class="fss-price-label">Valor de estudante</span>'+amount(student)+'<small class="fss-price-note">'+eligibility+'</small>'+plan('educart','Inscrever como estudante')+'</article>'+
 '</div><small class="fss-investment-caption">Quem investe na própria formação abre novos caminhos.</small></div>';
};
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
 const oldPlans=/<div class="guide-price-grid">[\s\S]*?<\/div><p class="guide-motto">/;
 if(!oldPlans.test(s.match(guide)[0]))throw Error('Etapa de investimento do guia não encontrada');
 s=s.replace(guide,g=>g.replace(oldPlans,()=>prices('standard',true)+'<p class="guide-motto">').replace('id="guide-title">Guia CorPoético','id="guide-title">Guia da formação').replace(slide,h=>{
   const listAt=h.indexOf('<section class="formation-list-public"');
   if(listAt<0)throw Error('Lista pública do guia não encontrada');
   const start=h.indexOf('>')+1;
   return h.slice(0,start)+intro+h.slice(listAt);
 }));
 s=s.replace('</head>',css+'</head>');
 fs.writeFileSync(file,s);
}
console.log('Ficha programável de Expressão, Interpretação Teatral e CorPoÉtico, sem títulos em imagens na abertura.');