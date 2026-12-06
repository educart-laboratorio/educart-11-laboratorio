(()=>{"use strict";if(document.querySelector(".u-content"))return;const main=document.querySelector("main.shell"),hero=main?.querySelector(".intro.person-hero");if(!main||!hero)return;const name=hero.querySelector("h1"),portrait=hero.querySelector(".portrait"),names=portrait?.nextElementSibling;if(!name||!portrait||!names)return;document.body.classList.add("cast-legacy");const make=(tag,cl,txt)=>{const el=document.createElement(tag);if(cl)el.className=cl;if(txt)el.textContent=txt;return el};const oldSections=[...main.children].filter(x=>x.tagName==="SECTION"),notice=[...main.children].filter(x=>x.matches(".notice"));const cover=make("div","cover");cover.append(make("div","cover-waves"));const profile=make("section","profile");profile.setAttribute("aria-labelledby","name");const head=make("div","profile-head");name.id="name";portrait.className="avatar";if(!portrait.querySelector("img")){const initials=make("span","initials",portrait.textContent.trim());initials.setAttribute("aria-label","Retrato individual não cadastrado");portrait.replaceChildren(initials)}names.classList.add("names");const lead=names.querySelector(".lead");if(lead)lead.classList.add("u-intro");head.append(portrait,names);profile.append(head);const actions=make("div","profile-actions"),share=make("button","btn btn-primary","↗ Compartilhar perfil"),catalog=make("a","btn btn-secondary","← Outros artistas");share.type="button";catalog.href="/artistas/todos/";share.addEventListener("click",async()=>{try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);share.textContent="✓ Link copiado"}}catch(e){if(e.name!=="AbortError")share.textContent="Compartilhe o endereço deste perfil"}});actions.append(share,catalog);profile.append(actions);hero.replaceWith(cover,profile);
const tabs=make("nav","u-tabs");tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label","Seções do portfólio");const layout=make("div","u-layout"),content=make("div","u-content");layout.append(content);profile.after(tabs,layout);const ids=[["videos","Vídeos","Apresentação e atuação"],["photos","Fotos","Fotografias"],["historico","Currículo","Formação e trajetória"],["release","Release","Release profissional"],["creditos","Trabalhos","Trabalhos e créditos"]],panes={};for(const [id,label,title] of ids){const tab=make("button","",label);tab.type="button";tab.id="u-tab-"+id;tab.dataset.pane=id;tab.setAttribute("role","tab");tab.setAttribute("aria-controls","u-"+id);tabs.append(tab);const pane=make("section","u-pane");pane.id="u-"+id;pane.setAttribute("role","tabpanel");pane.setAttribute("aria-labelledby",tab.id);pane.append(make("h2","",title));content.append(pane);panes[id]=pane}for(const sec of oldSections){const label=(sec.querySelector("h2")?.textContent||"")+" "+(sec.querySelector(".eyebrow")?.textContent||"");const id=/fotograf|foto|retrato|galeria/i.test(label)?"photos":/monólogo|audiovisual|vídeo|apresentação/i.test(label)?"videos":/espetáculo|trabalho|crédito/i.test(label)?"creditos":"historico";sec.classList.add("u-block");for(const grid of sec.querySelectorAll(".photos")){grid.classList.add("u-grid-photos");for(const f of grid.querySelectorAll("figure"))f.classList.add("u-photo")}panes[id].append(sec)}for(const n of notice)panes.historico.append(n);if(lead)panes.historico.append(make("p","lead",lead.textContent));const fallback={videos:"Vídeos individuais ainda não vinculados.",photos:"Fotografias individuais ainda não cadastradas.",historico:"Formação e trajetória aguardam complementação.",release:"Release profissional ainda não cadastrado.",creditos:"Trabalhos aguardam complementação."};for(const [id,p] of Object.entries(panes))if(p.children.length===1)p.append(make("p","u-muted",fallback[id]));
})();
(()=>{"use strict";const root=document.querySelector(".u-content"),tabs=document.querySelector(".u-tabs");if(!root||!tabs)return;
/* Native profiles already own their overview tab and its panel controller. */
const ownOverview=[...tabs.querySelectorAll('[role="tab"],button[data-pane]')].find(button=>{
 const id=button.getAttribute("aria-controls")||"u-"+button.dataset.pane;
 const label=button.textContent.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase();
 return (id==="u-geral"||id==="u-overview"||label==="visao geral")&&root.contains(document.getElementById(id));
});
if(ownOverview)return;
/* Participações em festivais pertencem exclusivamente a Trabalhos. */
const institutional=!!document.querySelector("[data-educart-institutional-profile]");
const creditsPane=document.getElementById("u-creditos");
if(creditsPane){
 const festivalBlocks=[...document.querySelectorAll("main.shell .ed-festival")];
 for(const block of festivalBlocks){if(!creditsPane.contains(block))creditsPane.append(block)}
 if(festivalBlocks.length){for(const p of creditsPane.querySelectorAll(":scope > p.u-muted"))if(p.textContent.trim()==="Trabalhos aguardam complementação.")p.remove()}
}

/* Estrutura curricular comum baseada no portfólio profissional de Michele.
   Dados individuais existentes são preservados; nunca inferir dados faltantes. */
const curriculum=document.getElementById("u-historico"),releasePane=document.getElementById("u-release");
if(curriculum&&!institutional){
 const title=curriculum.querySelector(":scope > h2");if(title)title.textContent="Formação e trajetória";
 const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const labels=[...curriculum.querySelectorAll("h3,h4,li>strong,dt")].map(n=>normalize(n.textContent));
 const sections=[
  {label:"Oficinas e formação complementar",match:/oficina|formacao complementar|cursos complementares/},
  {label:"Certificados",match:/certificad/},
  {label:"Habilidades corporais e artísticas",match:/habilidade|competencia|aptidao/},
  {label:"Dados informados no portfólio",match:/dados informados|dados de casting|medidas|altura|peso|idade/}
 ];
 const missing=sections.filter(s=>!labels.some(l=>s.match.test(l)));
 if(missing.length){
  const block=document.createElement("article");block.className="u-block cast-curriculum-pending";block.setAttribute("aria-label","Campos de complementação curricular");
  for(const item of missing){
   const group=document.createElement("div");group.className="cast-curriculum-field";
   const h=document.createElement("h3");h.textContent=item.label;
   const p=document.createElement("p");p.className="u-muted";p.textContent="A complementar";
   group.append(h,p);block.append(group);
  }
  curriculum.append(block);
 }
}
if(releasePane&&!institutional){
 const original=[...releasePane.querySelectorAll("a[href]")].find(a=>/portf[oó]lio/i.test(a.textContent)&&(/\.pdf(?:[?#]|$)/i.test(a.href)||a.hasAttribute("data-portfolio-pdf")));
 if(!original){
  const block=document.createElement("article");block.className="u-block cast-portfolio-document";
  const h=document.createElement("h3");h.textContent="Portfólio artístico em PDF";
  const p=document.createElement("p");p.className="u-muted";p.textContent="Documento ainda não disponibilizado.";
  block.append(h,p);releasePane.append(block);
 }
}
/* Formação existente no início de Trabalhos, sem campos vazios. */
if(creditsPane){
 const norm=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
 const match=t=>/^(?:formacao(?: academica| adicional| complementar)?|oficinas e formacao complementar|especialidades e qualificacoes|certificados|cursos complementares)$/.test(norm(t));
 const blocks=[...document.querySelectorAll("main.shell .u-block,main.shell .cast-curriculum-field")].filter(b=>match(b.querySelector(":scope > h3")?.textContent||"")&&!b.closest(".cast-curriculum-pending")&&!b.closest("#u-videos,#u-photos"));
 if(blocks.length){
  const group=document.createElement("section");group.className="u-block";group.setAttribute("aria-label","Formações e qualificações");const h=document.createElement("h3");h.textContent="Formações e qualificações";group.append(h);
  for(const b of blocks){const title=b.querySelector(":scope > h3");if(title){const sub=document.createElement("h4");sub.textContent=title.textContent;title.replaceWith(sub)}group.append(b)}
  const head=creditsPane.querySelector(":scope > h2");if(head)head.after(group);else creditsPane.prepend(group);
 }
}
const overview=document.createElement("section");overview.id="u-overview";overview.className="u-pane";overview.setAttribute("role","tabpanel");overview.setAttribute("aria-labelledby","u-tab-overview");
const heading=document.createElement("h2");heading.textContent=institutional?"Formação e atuação pedagógica":"Biografia";overview.append(heading);
const bio=document.querySelector(".profile .names .u-intro");
const bioText=(bio?.textContent||document.querySelector(".u-sidebar p")?.textContent||"").trim();
if(bioText){const p=document.createElement("p");p.className="cast-overview-bio";p.textContent=bioText;overview.append(p);if(bio)bio.remove()}else{const p=document.createElement("p");p.className="cast-overview-bio";overview.append(p)}
const videoPane=document.getElementById("u-videos");
function previewImg(img){const clone=img.cloneNode(false);clone.removeAttribute("id");clone.removeAttribute("width");clone.removeAttribute("height");clone.removeAttribute("style");clone.loading="lazy";return clone}
const videos=[...videoPane?.querySelectorAll(".u-video img[data-video-cover],.poster img[data-video-cover],.video img[data-video-cover]")||[]];
/* Visão geral: somente apresentação pessoal confirmada e biografia. */
const overviewPlayers=[];
function isSamePresentation(control, record){
 const yt=control.dataset.youtube||control.dataset.playVideo||"";
 const gd=control.dataset.drive||"";
 return !!((record.yt&&yt===record.yt)||(record.gd&&gd===record.gd));
}
function removeCopiedPresentation(pane, record) {
 const selector="[data-youtube],[data-drive],[data-play-video]";
 const boxes=new Set([...pane.querySelectorAll(selector)]
   .filter(c=>isSamePresentation(c,record))
   .map(c=>c.closest(".u-video,.poster,.video"))
   .filter(Boolean));
 for(const box of boxes){
  const block=box.closest("article,.u-block");
  const hasOther=block&&[...block.querySelectorAll(selector)].some(c=>!isSamePresentation(c,record));
  if(block&&!hasOther&&block!==pane)block.remove();
  else box.remove();
 }
 const title=pane.querySelector(":scope > h2");
 if(title&&/apresenta/i.test(title.textContent))title.textContent="Vídeos";
 const lead=pane.querySelector(":scope > .lead");
 if(lead&&/conheça a pessoa|apresenta/i.test(lead.textContent))lead.remove();
 if(!pane.querySelector(selector)&&!pane.querySelector("iframe,video")){
  const empty=document.createElement("p");empty.className="u-detail";
  empty.textContent="O vídeo de apresentação está na Visão geral. Nenhum outro vídeo foi cadastrado.";
  pane.append(empty);
 }
}
const records=videos.map((img,index)=>{
 const box=img.closest(".u-video,.poster,.video"),block=box?.closest("article,.u-block")||box?.parentElement;
 const control=box?.querySelector("[data-youtube],[data-drive],[data-play-video]");
 const title=(block?.querySelector("h3")?.textContent||control?.textContent||"Registro audiovisual").trim();
 const yt=control?.dataset.youtube||control?.dataset.playVideo||"",gd=control?.dataset.drive||"";
 const validYT=/^[A-Za-z0-9_-]{11}$/.test(yt),validGD=/^[A-Za-z0-9_-]{15,}$/.test(gd);
 const kind=/apresenta/i.test(title)?"intro":/mon[oó]logo/i.test(title)?"monologue":"other";
 return {img,title,kind,index,yt:validYT?yt:"",gd:validGD?gd:""};
}).filter(v=>v.kind==="intro"&&(v.yt||v.gd)).slice(0,1);
if(institutional){const section=document.createElement("article");section.className="u-block";section.innerHTML='<h3>Qualificações e atuação pedagógica</h3><p>Conheça a formação, especialidades e trajetória do profissional, bem como sua prática com alunos.</p><div class="u-action"><a href="#creditos" data-institutional-pane="creditos">Consultar qualificações ↗</a><a href="#videos" data-institutional-pane="videos">Experiências com alunos ↗</a><a href="#photos" data-institutional-pane="photos">Acervo pedagógico ↗</a></div>';overview.append(section);section.addEventListener("click",e=>{const a=e.target.closest("[data-institutional-pane]");if(!a)return;e.preventDefault();tabs.querySelector("[data-pane="+a.dataset.institutionalPane+"]")?.click()});}
if(records.length&&!institutional){
 const section=document.createElement("section");section.className="cast-overview-videos";section.setAttribute("aria-label","Vídeo de apresentação");
 
 const stack=document.createElement("div");stack.className="cast-video-stack";section.append(stack);
 const stopPlayers=()=>overviewPlayers.forEach(p=>p.stop());
 for(const v of records){
  const article=document.createElement("article");article.className="cast-overview-video";article.dataset.kind=v.kind;
  const h=document.createElement("h4");h.textContent=v.kind==="intro"?"Vídeo de apresentação":v.title.replace(/^\s*[🎭🎬]\s*/u,"");article.append(h);
  const box=document.createElement("div");box.className="cast-overview-player";article.append(box);
  const button=document.createElement("button");button.type="button";button.className="cast-overview-play";if(v.gd&&!v.yt)button.dataset.drive=v.gd;button.setAttribute("aria-label","Reproduzir "+h.textContent);
  const img=previewImg(v.img);img.alt="";const glyph=document.createElement("span");glyph.className="cast-overview-play-icon";glyph.setAttribute("aria-hidden","true");glyph.textContent="▶";button.append(img,glyph);box.append(button);
  const fallback=document.createElement("a");fallback.className="cast-overview-source";fallback.href=v.yt?"https://www.youtube.com/watch?v="+v.yt:"https://drive.google.com/file/d/"+v.gd+"/view";fallback.target="_blank";fallback.rel="noopener noreferrer";fallback.textContent="Se não reproduzir, abrir vídeo original ↗";fallback.hidden=true;article.append(fallback);
  const stop=()=>{if(box.querySelector("iframe")){box.replaceChildren(button);fallback.hidden=true}};
  overviewPlayers.push({stop});
  button.addEventListener("click",()=>{stopPlayers();const frame=document.createElement("iframe");frame.title=h.textContent;frame.src=v.yt?"https://www.youtube.com/embed/"+v.yt+"?autoplay=1&rel=0":"https://drive.google.com/file/d/"+v.gd+"/preview";frame.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";frame.allowFullscreen=true;box.replaceChildren(frame);fallback.hidden=false;frame.focus()});
  stack.append(article);
 }
 overview.append(section);
 removeCopiedPresentation(videoPane,records[0]);
}

root.prepend(overview);
const tab=document.createElement("button");tab.type="button";tab.id="u-tab-overview";tab.dataset.pane="overview";tab.setAttribute("role","tab");tab.setAttribute("aria-controls","u-overview");tab.textContent="Visão geral";tabs.prepend(tab);
const tabLabels=institutional?{videos:"Vídeos",photos:"Fotos",historico:"Qualificações",release:"Release",creditos:"Trabalhos"}:{videos:"Vídeos",photos:"Fotos",historico:"Currículo",release:"Release",creditos:"Trabalhos"};for(const b of tabs.querySelectorAll("[data-pane]"))if(tabLabels[b.dataset.pane])b.textContent=tabLabels[b.dataset.pane];
function show(id){root.closest(".u-layout")?.classList.toggle("cast-overview-active",id==="overview");if(id!=="overview")overviewPlayers.forEach(p=>p.stop());for(const b of tabs.querySelectorAll("[data-pane]")){const active=b.dataset.pane===id;b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;const pane=document.getElementById("u-"+b.dataset.pane);if(pane)pane.hidden=!active}}
tabs.addEventListener("click",e=>{const b=e.target.closest("[data-pane]");if(!b)return;show(b.dataset.pane);history.replaceState(null,"",location.pathname+location.search+"#"+b.dataset.pane)});
show(document.getElementById("u-"+location.hash.slice(1))?location.hash.slice(1):"overview");
for(const block of document.querySelectorAll("#u-videos .u-block")){if(!block.querySelector(".u-video"))continue;const label=document.createElement("span");label.className="cast-video-type";label.textContent=institutional?"Prática e trajetória docente":block.querySelector("[data-drive]")&&/apresenta/i.test(block.querySelector("h3")?.textContent||"")?"Apresentação pessoal":/apresenta/i.test(block.querySelector("h3")?.textContent||"")?"Apresentação pessoal":"Atuação";block.prepend(label)}
if(videoPane&&!institutional){
 const tiles=[...videoPane.children].filter(block=>
  block.matches("article,.u-block,section")&&block.querySelector(".u-video,.poster,.video"));
 if(tiles.length){
  videoPane.classList.add("cast-video-grid");
  for(const tile of tiles){
   tile.classList.add("cast-video-tile");
   const title=tile.querySelector("h3,h4")?.textContent?.trim()||"vídeo";
   const media=tile.querySelector(".u-video,.poster,.video");
   const badge=tile.querySelector(":scope > .cast-video-type");
   if(badge&&media){badge.classList.add("cast-video-cover-tag");tile.classList.add("cast-video-labeled");}

   for(const control of tile.querySelectorAll(":is(.u-video,.poster,.video) button")){
    if(!control.getAttribute("aria-label"))control.setAttribute("aria-label","Reproduzir "+title);
   }
  }
 }
}
for(const grid of document.querySelectorAll("#u-photos .u-grid-photos")){const photos=[...grid.querySelectorAll(".u-photo")];if(!photos.length)continue;const group=grid.closest(".u-block"),name=group?.querySelector("h3")?.textContent||"Retratos e fotografias";const b=document.createElement("button");b.type="button";b.className="cast-album";b.setAttribute("aria-haspopup","dialog");const stack=document.createElement("span");stack.className="cast-album-stack";stack.setAttribute("aria-hidden","true");for(const p of photos.slice(0,3)){const im=p.querySelector("img")?.cloneNode();if(im){im.alt="";stack.append(im)}}const h=document.createElement("strong"),s=document.createElement("small");h.textContent=name;s.textContent=photos.length+" fotos · Abrir álbum ↗";b.append(stack,h,s);grid.before(b);grid.hidden=true;
const d=document.createElement("dialog");d.className="cast-album-dialog";d.setAttribute("aria-label",name);const head=document.createElement("header"),title=document.createElement("strong"),close=document.createElement("button");title.textContent=name;close.type="button";close.textContent="← Voltar aos álbuns";head.append(title,close);const body=document.createElement("div");body.className="cast-gallery-body";const clone=grid.cloneNode(true);clone.hidden=false;body.append(clone);d.append(head,body);document.body.append(d);close.addEventListener("click",()=>d.close());d.addEventListener("close",()=>b.focus({preventScroll:true}));b.addEventListener("click",()=>{d.showModal();close.focus();if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.animate([{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"scale(1)"}],{duration:220,easing:"ease-out"})})}
})();