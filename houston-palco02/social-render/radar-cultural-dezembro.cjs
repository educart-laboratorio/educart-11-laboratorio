'use strict';
const fs=require('node:fs');const path=require('node:path');const cp=require('node:child_process');
const root=process.argv[2]||'houston-palco02/site';
const src={
 petiz:'https://www.festivalpetiz.com.br/',
 eco:'https://ecofalante.org.br/competicao/territorios-2027',
 brde:'https://www.brde.com.br/chamada-publica-brde-fsa-concurso-cinema-coproducao-internacional-majoritarios-2026/',
 mare:'https://quartetoradioweb.com.br/noticia/242436/festival-mare-de-marco-abre-inscricoes-gratuitas-para-espetaculos-da-bahia',
 mareForm:'https://www.instagram.com/festivalmaredemarco/',
 pan:'https://panorama-lab-montagem.vercel.app/',
 panOrg:'https://panorama.coisadecinema.com.br/'
};
const entries=[
 {id:'mare-de-marco-mostra-baiana-2027',title:'Festival Maré de Março · Mostra Baiana',lines:['Festival Maré de Março','Mostra Baiana'],place:'Bahia · Artes cênicas',type:'Circulação',end:'2026-12-15',deadline:'15/12/2026',tag:'Cinco espetáculos baianos, com cachê',notice:'Assessoria do festival · formulário na bio',url:src.mare,summary:['Mostra Baiana da 6ª edição, de 17 a 21 de março de 2027.','Artistas, grupos e coletivos baianos de teatro, circo, performance e dança.','Cinco trabalhos selecionados, com cachê, apresentação e rodada de negócios.','Inscrição gratuita até 15/12/2026. O festival indica o formulário na bio do perfil oficial.','Separe vídeo do trabalho, ficha técnica e portfólio da equipe.','Prazo informado pela assessoria do festival. Confira orientações e acesse o perfil oficial a partir da divulgação.']},
 {id:'petiz-mostra-artistica-2027',title:'PETIZ 2027 · Mostra Artística',lines:['PETIZ 2027','Mostra Artística'],place:'Salvador · Arte para infâncias',type:'Circulação',end:'2026-12-20',deadline:'20/12/2026',tag:'Teatro, dança, circo e performance',url:src.petiz,summary:['Convocatória da 6ª edição, de 2 a 16 de maio de 2027, em Salvador.','Artistas, grupos e coletivos profissionais de todo o Brasil com propostas voltadas às infâncias e juventudes.','Categorias: nacional, interior da Bahia e Salvador e Região Metropolitana. Confira valores e condições no edital.','Inscrições de 1º a 20/12/2026. O site oficial reúne regulamento e ficha.','Separe vídeo integral, duas fotos, rider técnico e vídeo de até 3 minutos para o júri infantil.','Consulte os critérios e a documentação da sua categoria no edital.']},
 {id:'ecofalante-territorios-memoria-2027',title:'Ecofalante · Territórios e Memória 2027',lines:['Ecofalante 2027','Territórios e Memória'],place:'Nacional · Mostra em São Paulo',type:'Circulação',end:'2027-01-15',deadline:'15/01/2027',tag:'Cinema brasileiro · recorte socioambiental',url:src.eco,summary:['Competição da Mostra Ecofalante de Cinema de 2027, prevista para São Paulo.','Curtas e longas com produção ou coprodução brasileira, finalizados a partir de 2025.','Prêmios de R$ 20 mil para melhor longa e R$ 7 mil para melhor curta, pelo júri.','Inscrições até 15/01/2027, na página da competição.','Prepare o link do filme e confira os formatos de entrega aceitos.','A chamada é nacional e aceita obras baianas. O recorte exige vínculo entre tema socioambiental e território brasileiro.']},
 {id:'brde-fsa-coproducao-majoritarios-2026',title:'BRDE/FSA · Coprodução Internacional',lines:['BRDE / FSA','Coprodução Internacional'],place:'Nacional · Audiovisual',type:'Fomento',start:'2027-01-18',end:'2027-03-19',deadline:'19/03/2027',tag:'Longas em coprodução · R$ 30 milhões no edital',url:src.brde,summary:['Seleção para investimento em longas com participação brasileira majoritária ou igualitária em coprodução internacional.','Produtoras brasileiras independentes; confira o registro e os requisitos no edital.','R$ 30 milhões de orçamento global da chamada.','Inscrições de 18/01 a 19/03/2027. Consulte o portal do BRDE.','Organize o projeto, a documentação da produtora e os instrumentos da coprodução.','Leia as regras de elegibilidade, distribuição e contratação na fonte oficial.']}
];
const pan={id:'panlab-montagem-2027',title:'PANLAB · 10º Laboratório de Montagem',lines:['PANLAB 2027','Laboratório de Montagem'],place:'Salvador · Audiovisual',deadline:'28/12/2026',end:'2026-12-28',tag:'Curtas e longas em montagem',url:src.pan};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function write(rel,s){const f=path.join(root,rel);fs.mkdirSync(path.dirname(f),{recursive:true});const t=f+'.radar-tmp';fs.writeFileSync(t,s);fs.renameSync(t,f);}
function modify(rel,fn){const old=fs.readFileSync(path.join(root,rel),'utf8');const now=fn(old);if(now!==old)write(rel,now)}
function replace(s,a,b){if(!s.includes(a))throw Error('Âncora ausente: '+a);return s.replace(a,()=>b)}
const card=(e)=>'<article class="radar-card" data-date="'+e.end+'" data-type="'+e.type+'" data-verified="true"'+(e.start?' data-start="'+e.start+'"':'')+(e.notice?' data-announcement="'+esc(e.notice)+'"':'')+'><div class="radar-state"></div><div class="radar-meta">'+esc(e.place+' · '+e.type)+'</div><h3>'+esc(e.title)+'</h3><div class="radar-deadline">'+(e.start?'Inscrições 18/01 a ':'Até ')+e.deadline+'</div><strong>'+esc(e.tag)+'</strong><p>'+esc(e.summary[0])+'</p><a class="btn btn-gold" href="'+esc(e.url)+'" target="_blank" rel="noopener noreferrer">'+(e.notice?'Consultar divulgação ↗':'Consultar fonte oficial ↗')+'</a></article>';
modify('agenda/index.html',s=>{
 if(s.includes('data-radar-cultural-20261208'))return s;
 s=s.replaceAll('Agenda Cultural','Radar Cultural').replaceAll('Agenda de Eventos','Radar de Espetáculos').replace('Atualizado em 04/12/2026','Atualizado em 08/12/2026');
 s=replace(s,'<div class="radar-grid"><article','<div class="radar-grid" data-radar-cultural-20261208>'+entries.map(card).join('')+'<article');
 s=replace(s,'const summaries=new Map([','const summaries=new Map(['+entries.map(e=>JSON.stringify([e.title,[...e.summary,e.url]])).join(',')+',');
 s=replace(s,'const shareIds=new Map([','const shareIds=new Map(['+entries.map(e=>JSON.stringify([e.title,e.id])).join(',')+',');
 s=replace(s,'function filter(){\n    let n=0;','cards.sort((x,y)=>x.dataset.date.localeCompare(y.dataset.date)).forEach(card=>card.parentNode.append(card));\n  function filter(){\n    let n=0;');
 s=replace(s,"card.dataset.date<date?'expired':card.dataset.verified==='true'?'active':'pending'","card.dataset.date<date?'expired':card.dataset.start&&card.dataset.start>date?'upcoming':card.dataset.verified==='true'?'active':'pending'");
 s=s.replace('<option value="pending">A confirmar</option>','<option value="pending">A confirmar</option><option value="upcoming">Inscrições em breve</option>');
 s=replace(s,"state==='active'?'Inscrições anunciadas · fonte oficial':'Prazo e requisitos a confirmar'","state==='upcoming'?'Inscrições em breve':state==='active'?(card.dataset.announcement||'Inscrições anunciadas · fonte oficial'):'Prazo e requisitos a confirmar'");
 return s.replace("source.textContent=card.dataset.verified==='true'?","source.textContent=card.dataset.verified==='true'&&!card.dataset.announcement?");
});
modify('educart-navigation-v23-1.js',s=>{
 if(s.includes('/oportunidades/panlab-montagem-2027/'))return s;
 s=s.replaceAll('Agenda Cultural','Radar Cultural').replace("['agenda','Agenda','/agenda/'","['agenda','Radar Cultural','/agenda/'");
 s=replace(s,'const opportunities=[','const opportunities=[{title:'+JSON.stringify(pan.title)+',label:"Audiovisual · Salvador · até 28/12",cover:"/og/panlab-montagem-2027.png",url:"/oportunidades/panlab-montagem-2027/",deadline:"2026-12-28"},');
 return replace(s,'const archivedOpportunityLinks={','const archivedOpportunityLinks={"panlab-montagem-2027":"/oportunidades/panlab-montagem-2027/",');
});
modify('educart-navigation-v23-1.js',s=>{
 if(s.includes('educart-radar-label-wrap'))return s;
 return s+`
(function(){const style=document.createElement('style');style.id='educart-radar-label-wrap';style.textContent='@media(max-width:680px){html body nav.educart-areas-v231 a[data-educart-area="agenda"] .area-label{white-space:normal!important;line-height:1.03;word-break:normal!important;overflow-wrap:normal!important}}';document.head.append(style);})();
`;
});
for(const rel of ['educart-base.html','artistas/index.html','artistas/todos/index.html','espetaculos/index.html','escola/index.html','index.html']){
 if(fs.existsSync(path.join(root,rel)))modify(rel,s=>s.replaceAll('Agenda Cultural','Radar Cultural').replace(/(href="\/agenda\/"[^>]*>)Agenda(?=<)/g,'$1Radar Cultural'));
}
const layout='body{margin:0;background:#0c1423;color:#f5f1e9;font:16px/1.55 system-ui,sans-serif;padding:24px 16px}main{max-width:720px;margin:auto}a{color:#f3cc82}img{width:100%;height:auto;border-radius:16px;border:1px solid #d3ad674d}h1{line-height:1.15}.actions{display:flex;flex-wrap:wrap;gap:12px;margin:24px 0}.actions a{padding:12px 16px;border:1px solid #daac53;border-radius:11px;background:#342816;color:#ffe2a3;text-decoration:none}.note{color:#bccadd}';
const svg=e=>'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="g" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#182b42"/><stop offset="1" stop-color="#0a111d"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="34" y="34" width="1132" height="562" rx="33" fill="none" stroke="#dcb365" stroke-width="2"/><text x="75" y="119" fill="#edc781" font-family="DejaVu Sans" font-size="26" font-weight="700" letter-spacing="3">'+(e===pan?'EDUCART  /  OPORTUNIDADES':'EDUCART  /  RADAR DE EDITAIS')+'</text><text x="75" y="244" fill="#fff3dc" font-family="DejaVu Sans" font-size="67" font-weight="700">'+esc(e.lines[0])+'</text><text x="75" y="340" fill="#fff3dc" font-family="DejaVu Sans" font-size="62" font-weight="700">'+esc(e.lines[1])+'</text><text x="75" y="449" fill="#c8d7eb" font-family="DejaVu Sans" font-size="34">'+esc(e.place)+'</text><text x="75" y="533" fill="#edc781" font-family="DejaVu Sans" font-weight="700" font-size="32">'+esc((e.start?'INSCRIÇÕES 18/01 A ':'PRAZO ')+e.deadline)+'</text></svg>';
async function cover(e){
 const f=path.join(root,'og',e.id+'.png'); fs.mkdirSync(path.dirname(f),{recursive:true});
 const svgBytes=Buffer.from(svg(e));let png;
 try {const sharp=require('sharp');png=await sharp(svgBytes).png().toBuffer()}catch(err){if(err.code!=='MODULE_NOT_FOUND')throw err;png=cp.execFileSync('convert',['-background','none','svg:-','png:-'],{input:svgBytes})}
 write('og/'+e.id+'.png',png);
}
function page(e){
 const isPan=e===pan,p=isPan?'/oportunidades/'+e.id+'/':'/agenda/editais/'+e.id+'.html',url='https://educart.pro'+p,desc=e.place+' · '+(e.start?'Inscrições 18/01 a ':'Prazo ')+e.deadline+' · '+e.tag,coverPath='/og/'+e.id+'.png';
 const headline=esc(e.title),meta=esc(desc),site=isPan?'Oportunidades':'Radar de Editais';
 const a=(u,label)=>'<a href="'+esc(u)+'">'+esc(label)+'</a>';
 const content=isPan?'<p>Laboratório presencial no Cine Glauber Rocha, Salvador, de 17 a 24 de março de 2027, com a montadora Cristina Amaral. Até cinco projetos, com corte já estruturado, de qualquer gênero e de todo o Brasil.</p><p>Consulte na chamada do laboratório os requisitos e condições de participação.</p><div class="actions">'+a(e.url,'Ver chamada e formulário ↗')+a(src.panOrg,'Site do Panorama ↗')+a('https://wa.me/?text='+encodeURIComponent(e.title+' · até '+e.deadline+' '+url),'Compartilhar no WhatsApp')+'</div>':'<p>'+esc(e.summary[0])+'</p><div class="actions">'+a('/agenda/?radar=1&edital='+e.id,'Abrir resumo no Radar')+a(e.url,e.notice?'Ver divulgação ↗':'Abrir fonte oficial ↗')+(e.notice?a(src.mareForm,'Perfil do festival ↗'):'')+'</div>';
 const og='<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="EducART"><meta property="og:title" content="'+headline+'"><meta property="og:description" content="'+meta+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="https://educart.pro'+coverPath+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">';
 return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+headline+' | '+site+' EducART</title><meta name="description" content="'+meta+'"><link rel="canonical" href="'+url+'">'+og+'<style>'+layout+'</style></head><body><main><p class="note">EducART · '+site+'</p><h1>'+headline+'</h1><img src="'+coverPath+'" width="1200" height="630" alt="'+headline+'"><p class="note">'+meta+'</p>'+content+'</main></body></html>';
}
(async()=>{for(const e of [...entries,pan]){
 await cover(e);
 write(e===pan?'oportunidades/'+e.id+'/index.html':'agenda/editais/'+e.id+'.html',page(e));
}
console.log('Radar Cultural: quatro editais e uma oportunidade inseridos');
})().catch(e=>{console.error(e.message);process.exitCode=1});
