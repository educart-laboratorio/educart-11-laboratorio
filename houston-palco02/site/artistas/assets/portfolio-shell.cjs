'use strict';
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('./portfolio-catalog.json');
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe = s => typeof s === 'string' && (/^\/(?!\/)[^\s\\]+$/.test(s) || /^https:\/\/[^/\s\\]+(?:\/[^\s\\]*)?$/.test(s));
const url = s => { if (!safe(s)) throw Error('URL inválida no portfólio'); return esc(s); };
const route = slug => '/artistas/perfil/' + slug + '/';
const blocks = [
  ['portrait','Retrato individual','Uma foto aprovada para o topo do perfil.'],
  ['bio','Minibio','Um parágrafo curto de apresentação.'],
  ['gallery','Galeria','Duas ou mais fotos diferentes do retrato.'],
  ['introVideo','Vídeo de apresentação','Um vídeo curto falando sobre si.'],
  ['workVideos','Vídeo de trabalho','Uma cena, monólogo ou trabalho identificado.'],
  ['trajectory','Trajetória e formação','Cursos, experiências e outros marcos relevantes.'],
  ['release','Release','Um texto mais completo, diferente da minibio.'],
  ['credits','Créditos de trabalhos','Obras com a função ou a participação identificada.'],
];
function render(p) {
  const name = esc(p.name), has = key => Array.isArray(p[key]) ? p[key].length >= (key==='gallery'?2:1) : Boolean(p[key]);
  const total = blocks.filter(([key]) => has(key)).length;
  const initials = p.name.split(/\s+/).slice(0,2).map(n=>Array.from(n)[0]).join('').toLocaleUpperCase('pt-BR');
  const pic = (m, fallback) => '<img src="'+url(m.src)+'" alt="'+esc(m.alt||fallback)+'">';
  const videos = (items, fallback) => '<ul class="ps-media">'+items.map(m=>'<li><a href="'+url(m.href)+'">'+esc(m.title||fallback)+'</a></li>').join('')+'</ul>';
  const band = (title, html, id) => !html ? '' : '<section class="ps-card"'+(id?' id="'+id+'"':'')+'><h2>'+title+'</h2>'+html+'</section>';
  const credits = p.credits.length ? '<ul class="ps-media">'+p.credits.map(c=>'<li><a href="'+url(c.href)+'">'+esc(c.title)+'</a><span>'+esc(c.role)+'</span></li>').join('')+'</ul>' : '';
  const portrait = p.portrait ? pic(p.portrait,'Retrato de '+p.name) : '<span aria-hidden="true">'+esc(initials)+'</span>';
  const check = blocks.map(([key,label,hint])=>'<li><span>'+esc(label)+'</span><small>'+esc(has(key)?'Adicionado':hint)+'</small></li>').join('');
  return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+name+' | Portfólio EducART</title><meta name="description" content="Portfólio de '+name+' no acervo da EducART.">'+(total<8?'<meta name="robots" content="noindex, follow">':'')+
    (p.portrait?'<meta property="og:image" content="'+url(p.portrait.src)+'">':'')+'<link rel="stylesheet" href="/artistas/assets/portfolio-shell-v1.css"><script defer src="/artistas/assets/portfolio-shell-v1.js"></script></head><body class="ps-body"><main class="ps-main">'+
    '<a class="ps-back" href="/espetaculos/">‹ Mostras e espetáculos</a><header class="ps-hero"><div class="ps-portrait">'+portrait+'</div><div class="ps-names"><p class="ps-kicker">Portfólio artístico · EducART</p><h1>'+name+'</h1>'+(p.bio?'<p class="ps-bio">'+esc(p.bio)+'</p>':p.credits.length?'<p class="ps-bio">Crédito no acervo da EducART</p>':'')+
    '<button id="ps-share" type="button" hidden>Compartilhar perfil</button><p id="ps-share-status" role="status"></p></div></header>'+
    band('Apresentação',p.introVideo?videos([p.introVideo],'Vídeo de apresentação'):'','apresentacao')+band('Trabalhos',credits+(p.workVideos.length?videos(p.workVideos,'Vídeo de trabalho'):''),'trabalhos')+
    band('Fotos',p.gallery.length?'<div class="ps-gallery">'+p.gallery.map(g=>pic(g,p.name)).join('')+'</div>':'','fotos')+
    band('Trajetória',p.trajectory?'<p>'+esc(p.trajectory)+'</p>':'','trajetoria')+band('Release',p.release?'<p>'+esc(p.release)+'</p>':'','release')+
    (total<8?'<details class="ps-card ps-check"><summary>O que falta no perfil <span>'+total+'/8</span></summary><p>A régua mede o material disponível no portfólio.</p><ul>'+check+'</ul></details>':'')+'</main></body></html>\n';
}
function generate(root) {
  for(const p of catalog.profiles) {
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) throw Error('Slug de perfil inválido');
    const dir=path.join(root, 'artistas','perfil',p.slug);
    const file=path.join(dir,'index.html');
    if(fs.existsSync(file)) {
      if(!fs.readFileSync(file,'utf8').includes('portfolio-shell-v1.css')) continue; // A later full profile always takes precedence.
    }
    fs.mkdirSync(dir,{recursive:true});
    fs.writeFileSync(file,render(p),'utf8');
  }
}
function linkCast(html, rel, root) {
  const show = /^espetaculos\/([^/]+)\/index\.html$/.exec(rel)?.[1];
  if (!show || !Object.hasOwn(catalog.shows,show)) return html;
  for (const row of catalog.shows[show]) {
    const href=route(row.slug);
    if (!fs.existsSync(path.join(root,href,'index.html'))) throw Error('Perfil ausente para '+row.name);
    if(show==='o-homem-ajuda-o-homem'){
      if(html.includes('href="'+href+'">'+esc(row.name)+'</a>')) continue;
      const before=' e '+row.name+'.</p>';
      if(html.split(before).length!==2) throw Error('Crédito mudou: '+row.name);
      html=html.replace(before, ' e <a class="cast-credit-profile" href="'+href+'">'+esc(row.name)+'</a>.</p>');
      continue;
    }
    html=html.replace(/<section\b[^>]*\bid="elenco"[^>]*>[\s\S]*?<\/section>/i,section=>{
      const marker='<div class="cast"><span><strong>'+row.name+'</strong>';
      if(section.includes('href="'+href+'"')) return section;
      const pattern=/<div class="cast"><span><strong>[^<]+<\/strong>(?:<small>[^<]*<\/small>)?<\/span><\/div>/g;
      if(section.split(marker).length!==2) throw Error('Cartão de elenco mudou: '+row.name);
      return section.replace(pattern,card=>card.startsWith(marker)?card.replace('<div class="cast">','<a class="cast" href="'+href+'">').replace('</span></div>','<small class="has">Ver perfil</small></span></a>'):card);
    });
    if(!html.includes('href="'+href+'"')) throw Error('Cartão não ligado: '+row.name);
  }
  return html;
}
module.exports={generate,linkCast};
