'use strict';
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp'),{Resvg}=require('@resvg/resvg-js');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../site'));
const origin='https://educart.pro';
const route='/oportunidades/pe-de-riso/';
const cover='/og/pe-de-riso.jpg';
const title='Seleção de elenco · Grupo Pé de Riso';
const desc='Novo projeto teatral em Salvador. Perfis de 18 a 30 anos, com inscrições anunciadas até 18/12/2026.';
const group='https://www.instagram.com/grupopederiso/';
const source='https://www.instagram.com/castinguniversitarioba/p/DgiGTv-JtFR/';
const form='https://docs.google.com/forms/d/e/1FAIpQLSeZXDyWaaGgsIqBXq4zfGNgRAjm04g2qyqDdtT9QRdR3C3Zew/viewform?usp=dialog';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function file(rel){return path.join(root,rel)}
function write(rel,data){const f=file(rel),tmp=f+'.pe-riso-tmp';fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(tmp,data);fs.renameSync(tmp,f)}
function update(rel,f){const old=fs.readFileSync(file(rel),'utf8');const s=f(old);if(s!==old)write(rel,s)}
function once(s,from,to){if(s.split(from).length!==2)throw Error('Marcador ausente ou repetido: '+from);return s.replace(from,to)}
async function jpg(svg){return await sharp(new Resvg(svg).render().asPng()).jpeg({quality:89,mozjpeg:true}).toBuffer()}
function peCover(){return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g"><stop stop-color="#102b2a"/><stop offset="1" stop-color="#234e47"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="26" y="26" width="1148" height="578" rx="24" fill="none" stroke="#687d74"/><g font-family="DejaVu Sans" fill="#fff6e4"><text x="70" y="109" font-size="38" font-weight="700">EducART</text><text x="70" y="177" font-size="24" fill="#ffb829" letter-spacing="3">OPORTUNIDADES</text><text x="70" y="291" font-size="65" font-weight="700">Seleção de elenco</text><text x="70" y="372" font-size="58" font-weight="700">Grupo Pé de Riso</text><path d="M70 478H1130" stroke="#6d8a79"/><text x="70" y="540" font-size="26">Salvador · Novo projeto teatral · Até 18/12/2026</text><circle cx="975" cy="322" r="118" fill="none" stroke="#779686"/><circle cx="975" cy="322" r="76" fill="#153530" stroke="#ffb829" stroke-width="2"/><text x="975" y="342" text-anchor="middle" font-size="57" fill="#ffb829" font-weight="700">PR</text></g></svg>'}
const layout='body{margin:0;background:#0c1423;color:#f5f1e9;font:16px/1.55 system-ui,sans-serif;padding:24px 16px}main{max-width:720px;margin:auto}a{color:#f3cc82}img{display:block;width:100%;height:auto;border-radius:16px;border:1px solid #d3ad674d}h1,h2{line-height:1.15}h2{margin-top:28px}.actions{display:flex;flex-wrap:wrap;gap:12px;margin:24px 0}.actions a{padding:12px 16px;border:1px solid #daac53;border-radius:11px;background:#342816;color:#ffe2a3;text-decoration:none}.note{color:#bccadd}.access{border-left:3px solid #ffb829;padding-left:12px}a:focus-visible{outline:3px solid #ffb829;outline-offset:3px}';
function page(){
 const url=origin+route,og={'og:type':'website','og:locale':'pt_BR','og:site_name':'EducART','og:title':title,'og:description':desc,'og:url':url,'og:image':origin+cover,'og:image:secure_url':origin+cover,'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630','og:image:alt':title+' · Salvador · Até 18/12/2026','twitter:card':'summary_large_image','twitter:title':title,'twitter:description':desc,'twitter:image':origin+cover};
 const tags=Object.entries(og).map(([k,v])=>'<meta '+(k.startsWith('twitter:')?'name':'property')+'="'+k+'" content="'+esc(v)+'">').join('\n');
 return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+' | EducART</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+url+'">'+tags+'<style>'+layout+'</style></head><body><main><a href="/?oportunidades=1">← Todas as oportunidades</a><p class="note">EducART · Oportunidades</p><h1>'+esc(title)+'</h1><img src="'+cover+'" width="1200" height="630" alt="Seleção de elenco do Grupo Pé de Riso em Salvador, até 18 de dezembro"><p>O Grupo Pé de Riso está selecionando elenco para um novo projeto teatral em Salvador, Bahia. O prazo anunciado é <strong>18 de dezembro de 2026</strong>.</p><h2>Perfis da chamada</h2><ul><li>Atores negros e baianos, de 18 a 30 anos.</li><li>Atrizes brancas ou pardas, de 18 a 30 anos.</li></ul><h2>Como se inscrever</h2><p>O formulário <strong>Teste de Elenco</strong> fica na bio de <a href="'+group+'">@grupopederiso</a>.</p><p class="access">O Google pede login para abrir o formulário.</p><div class="actions"><a href="'+esc(form)+'">Abrir formulário ↗</a><a href="'+source+'">Ver anúncio original ↗</a><a href="https://wa.me/?text='+encodeURIComponent(title+' · Salvador · até 18/12\n'+url)+'">Compartilhar no WhatsApp</a></div></main></body></html>';
}
async function corpoCover(){
 const photo=(await sharp(file('artistas/assets/perfis-album/aline-nepomuceno-retrato-colorido.webp')).rotate().resize(372,522,{fit:'cover',position:'north'}).jpeg({quality:88}).toBuffer()).toString('base64');
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630"><defs><linearGradient id="bg"><stop stop-color="#111b31"/><stop offset="1" stop-color="#2b1e31"/></linearGradient><clipPath id="crop"><rect x="770" y="54" width="372" height="522" rx="26"/></clipPath></defs><rect width="1200" height="630" fill="url(#bg)"/><circle cx="904" cy="320" r="315" fill="none" stroke="#dfba76" stroke-opacity=".16"/><image x="770" y="54" width="372" height="522" clip-path="url(#crop)" xlink:href="data:image/jpeg;base64,'+photo+'"/><rect x="770" y="54" width="372" height="522" rx="26" fill="none" stroke="#e9c482" stroke-width="2"/><g font-family="DejaVu Sans, sans-serif"><text x="62" y="97" font-size="36" font-weight="700" fill="#fff8ed">EducART</text><text x="267" y="96" font-size="20" font-weight="700" fill="#efc582" letter-spacing="2">FORMAÇÃO ESPECIAL</text><path d="M62 121H715" stroke="#dfba76" stroke-opacity=".55"/><text x="62" y="307" font-size="68" font-weight="700" fill="#fff8ed">CorPoético</text><text x="65" y="412" font-size="35" font-weight="600" fill="#efc582">com Aline Nepomuceno</text><rect x="64" y="476" width="383" height="48" rx="24" fill="#171d32" stroke="#efc582"/><text x="255" y="507" text-anchor="middle" font-size="22" font-weight="700" fill="#fff1d5">13 DEZ 2026 · 9H ÀS 13H</text><text x="65" y="569" font-size="21" fill="#ded8e4">educart.pro</text></g></svg>';
}
(async()=>{
 write(cover.slice(1),await jpg(peCover()));write(route.slice(1)+'index.html',page());
 write('og/escola/corpoetico-capa-v3.jpg',await jpg(await corpoCover()));
 const rels=['educart-base.html','educart-navigation-v23-1.js','escola/catalogo/index.html','escola/formacoes-adicionais/corpoetico/index.html'];
 const op={title,label:'Seleção de elenco · Salvador · até 18/12',cover,url:route,deadline:'2026-12-18'};
 for(const rel of rels)update(rel,s=>{
  s=s.replace(/\bcorpo[\s-]*[éÉ]tico\b/giu,'CorPoético');
  if(rel===rels[1]&&!s.includes(route)){
   s=once(s,'const opportunities=[','const opportunities=['+JSON.stringify(op)+',');
   s=once(s,'const archivedOpportunityLinks={','const archivedOpportunityLinks={"pe-de-riso":"'+route+'",');
  }
  if(rel===rels[3])s=s.replaceAll('corpoetico-capa-v2.jpg','corpoetico-capa-v3.jpg').replaceAll('/corpoetico/?capa=2','/corpoetico/?capa=3');
  return s;
 });
 console.log('Pé de Riso e CorPoético prontos.');
})().catch(e=>{console.error(e.message);process.exitCode=1});
