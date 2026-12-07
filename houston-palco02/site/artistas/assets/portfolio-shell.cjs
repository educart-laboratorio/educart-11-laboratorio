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
  const name=esc(p.name);
  const has=key=>Array.isArray(p[key])?p[key].length>=(key==='gallery'?2:1):Boolean(p[key]);
  const total=blocks.filter(([key])=>has(key)).length;
  const pic=(m,fallback)=>'<img src="'+url(m.src)+'" alt="'+esc(m.alt||fallback)+'">';
  const media=(m,fallback)=>'<a class="ps-video-tile" href="'+url(m.href)+'"><span class="ps-video-cover">'+(m.thumbnail&&safe(m.thumbnail)?'<img src="'+url(m.thumbnail)+'" alt="">':'')+'<span aria-hidden="true">▶</span></span><strong>'+esc(m.title||fallback)+'</strong></a>';
  const credits=p.credits.length?'<ul class="ps-media">'+p.credits.map(c=>'<li><a href="'+url(c.href)+'">'+esc(c.title)+'</a><span>'+esc(c.role)+'</span></li>').join('')+'</ul>':'';
  const check=blocks.map(([key,label,hint])=>'<li><span>'+esc(label)+'</span><small>'+esc(has(key)?'Adicionado':hint)+'</small></li>').join('');
  const panels=[
    ['overview','Visão geral',(p.introVideo?media(p.introVideo,'Vídeo de apresentação'):'')+
      (p.release||p.bio?'<article class="u-block profile-overview-bio"><h3>Biografia</h3><p>'+esc(p.release||p.bio)+'</p></article>':credits?'<article class="u-block profile-overview-credits"><h3>Trabalhos no acervo</h3>'+credits+'</article>':p.slug==='sammie'?'<article class="u-block"><p>Perfil em preparação. Abra o checklist para ver o que falta.</p></article>':'')],
    ['videos','Vídeos',p.workVideos.length?'<div class="ps-video-grid">'+p.workVideos.map(v=>media(v,'Vídeo de trabalho')).join('')+'</div>':''],
    ['photos','Fotos',p.gallery.length?'<div class="ps-gallery">'+p.gallery.map(g=>pic(g,p.name)).join('')+'</div>':''],
    ['historico','Currículo',p.trajectory?'<p>'+esc(p.trajectory)+'</p>':''],
    ['release','Release',p.release?'<p>'+esc(p.release)+'</p>':''],
    ['creditos','Trabalhos',credits],
  ];
  const tabs=panels.map(([id,label],i)=>'<button type="button" role="tab" id="u-tab-'+id+'" aria-controls="u-'+id+'" aria-selected="'+(i===0)+'" tabindex="'+(i?-1:0)+'" data-pane="'+id+'">'+label+'</button>').join('');
  const views=panels.map(([id,label,content],i)=>'<section class="ps-card u-pane" role="tabpanel" id="u-'+id+'" aria-labelledby="u-tab-'+id+'"'+(i?' hidden':'')+'><h2>'+label+'</h2>'+content+'</section>').join('');
  return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+name+' | Portfólio EducART</title><meta name="description" content="Portfólio de '+name+' no acervo da EducART.">'+(total<8?'<meta name="robots" content="noindex, follow">':'')+
    (p.portrait?'<meta property="og:image" content="'+url(p.portrait.src)+'">':'')+'<link rel="stylesheet" href="/artistas/assets/portfolio-shell-v1.css"><link rel="stylesheet" href="/artistas/assets/portfolio-editorial-v1.css"><script defer src="/artistas/assets/portfolio-shell-v1.js"></script><script defer src="/artistas/assets/portfolio-editorial-v1.js"></script></head><body class="ps-body"><main class="ps-main shell">'+
    '<a class="ps-back" href="/artistas/todos/">‹ Voltar para todos os artistas</a><header class="profile ped-editor-hero edu-profile-standard" id="ped-editor-hero"><div class="profile-head"><div class="avatar">'+(p.portrait?pic(p.portrait,'Retrato de '+p.name):'')+'</div><div class="names"><p class="note ped-editor-kicker">Portfólio artístico · EducART</p><h1 id="name">'+name+'</h1><p class="ped-editor-summary">'+(p.bio?esc(p.bio):'')+'</p>'+
    '<div class="profile-actions"><button id="ps-share" class="ped-editor-share" type="button" hidden>Compartilhar</button></div><p id="ps-share-status" role="status"></p></div></div></header>'+
    '<nav class="ps-tabs u-tabs" id="ped-editor-tabs" role="tablist" aria-label="Seções do portfólio">'+tabs+'</nav>'+views+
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
module.exports={generate,linkCast,render};
