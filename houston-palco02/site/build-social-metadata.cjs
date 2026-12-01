// Generate server-readable social metadata for the full Houston static package.
const fs=require('node:fs'),path=require('node:path');
const root=__dirname, origin='https://educart.pro', fallback='/educart-whatsapp-og.jpg';
if(!fs.existsSync(path.join(root,fallback.slice(1))))throw Error('Missing institutional social cover');
const attr=(tag,key)=>tag.match(new RegExp('\\b'+key+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27)','i'))?.slice(1).find(x=>x!==undefined);
const esc=s=>String(s).replace(/&(?!(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);)/gi,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const tags=s=>s.match(/<img\b[^>]*>/gi)||[];
function usable(src,url){if(!src||/^data:/i.test(src))return null;try{const u=new URL(src.replace(/&amp;/g,'&'),url);if(u.protocol!=='https:')return null;if(u.origin===origin&&!fs.existsSync(path.join(root,decodeURIComponent(u.pathname).replace(/^\/+/,''))))return null;return u.href}catch{return null}}
let count=0,portraits=0,institutional=0;
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(e.name==='index.html')processPage(f)}}
function processPage(f){const rel=path.relative(root,f).split(path.sep).join('/'), url=origin+'/'+rel.replace(/index\.html$/,'');let html=fs.readFileSync(f,'utf8');const head=html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i)?.[0];if(!head||!/<\/html>(?:\s*<script\b[^>]*\bsrc="https:\/\/vercel\.live\/_next-live\/feedback\/feedback\.js"[^>]*><\/script>)*\s*$/i.test(html))throw Error('Invalid HTML '+rel);const brand=s=>String(s).replace(/\beducart\b/gi,m=>m===m.toLowerCase()?m:'EducART');const title=brand(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim()||'');if(!title)throw Error('No title '+rel);
const ms=head.match(/<meta\b[^>]*>/gi)||[], get=(key)=>ms.find(m=>(attr(m,'property')||attr(m,'name')||'').toLowerCase()===key), value=k=>attr(get(k)||'','content');
const desc=brand(value('og:description')||value('description')||title+' — acervo e portfólio da EducART.');
const body=html.slice(html.search(/<body\b/i));let image=null;
if(/^artistas\/perfil\/[^/]+\/index\.html$/.test(rel)){const blocks=body.match(/<(?:div|span|figure)\b[^>]*class=["'][^"']*\b(?:portrait|avatar|profile-avatar|profile-photo)\b[^"']*["'][^>]*>\s*<img\b[^>]*>/gi)||[];for(const b of blocks){image=usable(attr(tags(b)[0]||'','src'),url);if(image)break}if(image)portraits++;}
else if(/^oportunidades\/[^/]+\/index\.html$/.test(rel)){image=usable(value('og:image'),url);if(!image||image===origin+fallback)throw Error('Missing opportunity social cover '+rel)}
else if(/^espetaculos\/[^/]+\/index\.html$/.test(rel)){const blocks=body.match(/<(?:section|div)\b[^>]*class=["'][^"']*\b(?:hero|community-cover|video)\b[^"']*["'][^>]*>[\s\S]{0,500}?<img\b[^>]*>/gi)||[];image=usable(value('og:image'),url);for(const b of blocks){if(image)break;image=usable(attr(tags(b)[0]||'','src'),url)}}
else if(/\/(?:galeria|acervo)\/index\.html$/.test(rel)){for(const tag of tags(body)){image=usable(attr(tag,'src'),url);if(image)break}}
if(rel==='espetaculos/o-homem-ajuda-o-homem/index.html')image=usable('/espetaculos/o-homem-ajuda-o-homem/media/cena/DAN_2599.webp',url)||image;
if(!image){image=origin+fallback;institutional++}
const pairs={'og:type':'website','og:locale':'pt_BR','og:site_name':'EducART','og:title':title,'og:description':desc,'og:url':url,'og:image':image};
let h=head.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i,()=>'<title>'+title+'</title>').replace(/<meta\b[^>]*>/gi,m=>{const k=(attr(m,'property')||attr(m,'name')||'').toLowerCase();return k.startsWith('og:')||k==='twitter:card'||k==='twitter:title'||k==='twitter:description'||k==='twitter:image'?'':k==='description'?'<meta name="description" content="'+esc(brand(attr(m,'content')||''))+'">':m});
if(/^oportunidades\/[^/]+\/index\.html$/.test(rel)){pairs['og:image:width']='1200';pairs['og:image:height']='630';pairs['og:image:type']='image/png';pairs['og:image:alt']='Oportunidades EducART — casting '+title.split(' | ')[0];}
h=h.replace(/<\/head>/i,Object.entries(pairs).map(([k,v])=>'<meta property="'+k+'" content="'+esc(v)+'">').join('\n')+'\n<meta name="twitter:card" content="summary_large_image">\n</head>');
const out=html.replace(head,()=>h);if(out.slice(out.search(/<body\b/i))!==body)throw Error('Body changed '+rel);let publicHtml=out.replace(/<div class="proof">\s*Ficha editorial\s*·\s*NÃO PUBLICADA\s*<\/div>/gi,'');
// A barra pública é compartilhada por todas as páginas; remove somente docks legados de navegação rápida.
publicHtml=publicHtml.replace(/<nav\b(?=[^>]*\bclass=["']dock["'])(?=[^>]*\baria-label=["']Navegação rápida["'])[^>]*>[\s\S]*?<\/nav>/gi,'');
if(!/<script\b[^>]*\bsrc=["']\/educart-navigation-v23-1\.js["']/i.test(publicHtml)){
  const bodyEnd=publicHtml.toLowerCase().lastIndexOf('</body>');
  if(bodyEnd<0)throw Error('Missing body for Houston navigation '+rel);
  publicHtml=publicHtml.slice(0,bodyEnd)+'<script defer src="/educart-navigation-v23-1.js"></script>'+publicHtml.slice(bodyEnd);
}
fs.writeFileSync(f,publicHtml,'utf8');count++;
}
// Padronização pontual da nomenclatura no catálogo de formações adicionais.
const catalogFile=path.join(root,'educart-base.html');
let catalogHtml=fs.readFileSync(catalogFile,'utf8');
if(catalogHtml.includes('"id":"CORPOETICO"')){
 const match=catalogHtml.match(/const items=(\[[^\n]*\]);/);
 if(!match||JSON.parse(match[1]).length!==1||JSON.parse(match[1])[0].id!=='CORPOETICO')throw Error('Unexpected CorPoÉtico catalog');
 const mediaBase='/escola/formacoes-adicionais/corpoetico/media/';
 const cover=mediaBase+'turma.webp';
 const galleryFiles=['registro-5331.jpg','registro-5359.jpg'];
 const oldCover='1yyTaeOeHkc5KinW37I9Vz49LNJTinTWX';
 const items=JSON.parse(match[1]);
 const item=items[0];
 if(typeof item.photo!=='string')throw Error('Unexpected CorPoEtico photo field');
 item.photo=cover;
 catalogHtml=catalogHtml.replace(match[1],()=>JSON.stringify(items));
 // CorPoÉtico: formação direta na Escola, sem hierarquia pública de áreas.
 const profileUrl='/escola/formacoes-adicionais/corpoetico/';
 const replaceOnce=(before,after)=>{if(catalogHtml.split(before).length!==2)throw Error('Unexpected direct formation anchor: '+before.slice(0,100));catalogHtml=catalogHtml.replace(before,()=>after);};
 replaceOnce('CATÁLOGO EDUCART · ÁREAS E FORMAÇÕES','EDUCART · FORMAÇÕES ADICIONAIS');
 replaceOnce('Escolha uma formação adicional.','Formações adicionais');
 const categoryStart=catalogHtml.indexOf('categories.forEach((c,i)=>{const p=items.find(x=>x.category===i);');
 const categoryEnd=catalogHtml.indexOf("$('#courseCards').replaceChildren();",categoryStart);
 if(categoryStart<0||categoryEnd<0)throw Error('Missing School formation card render');
 const directRender="items.forEach(item=>{const b=document.createElement('a');b.className='catBtn';b.href='/escola/formacoes-adicionais/corpoetico/';b.dataset.formationProfile='1';b.style.textDecoration='none';b.setAttribute('aria-label','Conhecer '+item.title);b.innerHTML=\x60<span class=\"catBg\" style=\"--pic:url('\${item.photo}')\"></span><span class=\"catIndex\">FORMAÇÃO ADICIONAL</span><span class=\"catTxt\"><b>\${item.title}</b><span class=\"catDescription\">Mais 4 horas de formação · Aline Nepomuceno</span><span class=\"catFoot\"><small>13/12/2026 · 4 HORAS · R$ 200 EDUCART / R$ 400 GERAL</small><span class=\"catArrow\">Conhecer formação →</span></span></span>\x60;$('#categories').append(b)});";
 catalogHtml=catalogHtml.slice(0,categoryStart)+directRender+catalogHtml.slice(categoryEnd);
 replaceOnce("const extra=element.closest('[data-houston-additional-open],#exploreExtrasModal,[data-conheca-catalogo],#portalView .catalogLanding .catBtn');","const direct=element.closest('[data-formation-profile]');if(direct){event.preventDefault();event.stopImmediatePropagation();location.assign(direct.href);return;}\n  const extra=element.closest('[data-houston-additional-open],#exploreExtrasModal,[data-conheca-catalogo],#portalView .catalogLanding .catBtn');");
 replaceOnce("const jumps=[{id:'haStart',label:'Comece por aqui'},...langs.map((lang,i)=>({id:'haArea'+i,label:'Área 0'+(i+1)}))];","const jumps=[{id:'haStart',label:'Comece por aqui'},{id:'haFormacoes',label:'Formações adicionais'}];");
 const shelfStart=catalogHtml.indexOf('  langs.forEach((lang,i)=>{\n    const selected=all.filter(item=>item.category===i);');
 const shelfEnd=catalogHtml.indexOf('  updateTabs();',shelfStart);
 if(shelfStart<0||shelfEnd<0)throw Error('Missing area shelf');
 catalogHtml=catalogHtml.slice(0,shelfStart)+"  shelves.append(makeShelf('haFormacoes','FORMAÇÕES ADICIONAIS','Formações adicionais','Conheça o perfil de cada formação.',all.map(item=>({item}))));\n"+catalogHtml.slice(shelfEnd);
 replaceOnce("function showDetail(item,origin){assembleDetail({item,origin});}","function showDetail(item,origin){if(item.id==='CORPOETICO'){location.assign('/escola/formacoes-adicionais/corpoetico/');return;}assembleDetail({item,origin});}");
 replaceOnce("const photo=id=>id==='corpoetico-acervo'?","const photo=id=>typeof id==='string'&&id.startsWith('/escola/formacoes-adicionais/corpoetico/media/')?id:id==='corpoetico-acervo'?");

 if(!catalogHtml.includes('</head>'))throw Error('Missing catalog head');
 catalogHtml=catalogHtml.replace('</head>',()=>"<style id=\"formation-card-ux\">#categories [data-formation-profile]{min-height:230px;border-radius:18px!important;overflow:hidden;isolation:isolate;touch-action:manipulation;transition:filter .16s ease,transform .16s ease}#categories [data-formation-profile] .catTxt{display:flex;flex-direction:column;gap:8px}#categories [data-formation-profile] .catDescription{line-height:1.45}#categories [data-formation-profile] .catFoot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:9px}#categories [data-formation-profile] .catArrow{display:inline-flex;align-items:center;justify-content:center;min-height:44px;width:auto;height:auto;padding:9px 13px;border:1px solid #e8c58e99;border-radius:12px;background:#101a29e8;color:#fff4db;font-size:12px;font-weight:800;white-space:normal}#categories [data-formation-profile]:focus-visible{outline:3px solid #f0c787;outline-offset:3px}#categories [data-formation-profile]:active{filter:brightness(1.08)}@media(hover:hover){#categories [data-formation-profile]:hover{filter:brightness(1.08);transform:translateY(-2px)}}@media(prefers-reduced-motion:reduce){#categories [data-formation-profile]{transition:none;transform:none!important}}</style>"+'</head>');
 const profileFile=path.join(root,'escola/formacoes-adicionais/corpoetico/index.html');
 let profile=fs.readFileSync(profileFile,'utf8');
 const hero=profile.match(/<div class="exp-hero">[\s\S]*?<\/div>/);
 if(!hero||!hero[0].includes(oldCover))throw Error('Unexpected CorPoEtico hero');
 profile=profile.replace(hero[0],()=>'<div class="exp-hero"><img src="'+cover+'" alt="Foto coletiva do acervo CorPoÉtico" loading="eager"></div>');
 const gallery=profile.match(/<div class="u-grid-photos">[\s\S]*?<\/div>/);
 if(!gallery||!gallery[0].includes('1iSrRsJkS3sP8EV9czHMYOVPE7wP0aIhf'))throw Error('Unexpected CorPoEtico gallery');
 const figures=galleryFiles.map((file,i)=>'<figure class="u-photo"><a href="'+mediaBase+file+'" target="_blank" rel="noopener noreferrer"><img loading="lazy" alt="Registro fotográfico do acervo CorPoÉtico '+(i+1)+'" src="'+mediaBase+file+'"></a></figure>').join('');
 profile=profile.replace(gallery[0],()=>'<div class="u-grid-photos">'+figures+'</div>');
 profile=profile.replace('Acervo coletivo EducART &amp; Eloquence; imagens de experiências anteriores, não registros desta edição. Seleção editorial preliminar.','Registros fotográficos do acervo da formação, não registros desta edição.');
 for(const file of ['turma.webp',...galleryFiles])if(!fs.existsSync(path.join(root,mediaBase.slice(1),file)))throw Error('Missing CorPoEtico photo '+file);
 const tabCode=profile.match(/<script id="formation-profile-tabs">([\s\S]*?)<\/script>/);
 if(!tabCode)throw Error('Missing formation navigation');
 new (require('node:vm').Script)(tabCode[1]);
 fs.writeFileSync(profileFile,profile,'utf8');
} else for(const [before,after] of [
  ['"id":"SOL-023","title":"Leitura Dramática"','"id":"SOL-023","title":"Leituras dramatizadas"'],
  ['"summary":"Leitura dramática, circunstâncias, subtexto, objetivos e experimentações em dupla."','"summary":"Leituras dramatizadas, circunstâncias, subtexto, objetivos e experimentações em dupla."']
]){
  if(catalogHtml.includes(after)&&!catalogHtml.includes(before))continue;
  if(catalogHtml.split(before).length!==2)throw Error('Unexpected catalog entry: '+before);
  catalogHtml=catalogHtml.replace(before,after);
}
fs.writeFileSync(catalogFile,catalogHtml,'utf8');
new (require('node:vm').Script)(fs.readFileSync(path.join(root,'educart-navigation-v23-1.js'),'utf8'));walk(root);console.log('Houston social metadata: '+count+' pages, '+portraits+' artist portraits, '+institutional+' institutional covers');if(count<70)throw Error('Incomplete Houston package');

require('./build-portfolio-order.cjs');

require('./build-artist-social-covers.cjs')().then(()=>require('./build-video-thumbnails.cjs')()).catch(e=>{console.error(e);process.exitCode=1});
