/* EducART — navegação comum, preservação do acervo e dos componentes originais. */
(function(){"use strict";function init(){
const main=document.querySelector("main");if(!main||main.dataset.epReady)return;const hero=main.querySelector(".community-cover,section.hero,section.intro");if(!hero||!hero.querySelector("h1"))return;
main.dataset.epReady="1";main.classList.add("educart-stage-portfolio");hero.classList.add("ep-hero");const title=hero.querySelector("h1").textContent.trim();
/* Fonte editorial: EducART_Catalogo_Festivais_Consolidado_V3_2026-11-22.json (programas 2025/2026). */
const slug=location.pathname.split("/").filter(Boolean).pop(),programa=({"o-que-e-teatro":{"history":"21/09/2025 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 01","synopsis":"","credits":"","direction":""},"entre-mundos-e-vozes":{"history":"21/09/2025 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 02","synopsis":"","credits":"","direction":""},"ainda-somos":{"history":"21/09/2025 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 03","synopsis":"","credits":"","direction":""},"isopor":{"history":"21/09/2025 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 04","synopsis":"","credits":"","direction":""},"vamo-pula-o-musical":{"history":"05/09/2026 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 01","synopsis":"É uma comédia infantojuvenil repleta de música e humor. Em uma divertida tentativa de homenagear seus pais, um grupo de adolescentes decide criar um espetáculo inspirado nas canções de Sandy & Junior.","credits":"Texto: Antônio Marques, autor do infantojuvenil Dandara na Terra dos Palmares.","direction":"Aline Nepomuceno"},"a-falecida":{"history":"05/09/2026 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 02","synopsis":"A partir de fragmentos da obra original de Nelson Rodrigues, a cena preserva o humor, a ironia e a humanidade dos personagens rodriguianos, enquanto incorpora novos encontros e referências que aproximam essa história do universo de Salvador.","credits":"A partir de fragmentos da obra original de Nelson Rodrigues.","direction":"Aline Nepomuceno"},"retalhos":{"history":"05/09/2026 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 03","synopsis":"Retalhos reúne diferentes vozes da dramaturgia e da literatura em uma composição de monólogos. Cada fragmento revela uma história, um desejo, uma memória, uma dor ou um conflito. Costurados pela cena, esses retalhos formam uma colcha de emoções e experiências humanas. Retalhos é sobre aquilo que nos atravessa, nos conecta e, juntos, transforma pequenos pedaços em uma história maior.","credits":"","direction":"Aline Nepomuceno"},"ate-que-a-confusao-nos-separe":{"history":"05/09/2026 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 04","synopsis":"Entre fofocas, acusações, enxovais e beatas em alerta, Padre José tenta impedir o apocalipse matrimonial que tomou conta da cidade. Uma comédia popular sobre amor, escolhas e as surpresas do coração.","credits":"Texto: Jomar Magalhães. Baseado no poema homônimo de Carlos Drummond de Andrade.","direction":"Eric Flávio"},"o-ultimo-ato-de-elizza-falcao":{"history":"05/09/2026 · Teatro Xisto Bahia, Salvador, Brasil · Mostra 05","synopsis":"O Último Ato de Elizza Falcão, uma comédia dramática escrita por Beatriz David e Laura Assis, revela uma trama de mistério e segredos familiares que culmina num assassinato.","credits":"Comédia dramática escrita por Beatriz David e Laura Assis.","direction":"Taiana Lemos"}})[slug]||{};
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();const by=(...ids)=>ids.map(x=>document.getElementById(x)).find(x=>x&&main.contains(x));const section=re=>Array.from(main.querySelectorAll("section")).find(s=>!s.closest("dialog,template")&&s!==hero&&re.test(norm(s.querySelector("h2")?.textContent)));
const editorial=main.hasAttribute("data-stage-editorial");const nav=document.createElement("nav");nav.className="ep-nav";nav.setAttribute("aria-label","Seções do portfólio teatral");const overview=document.createElement("section");overview.className="ep-overview";overview.id="ep-visao-geral";const h=document.createElement("h2");h.textContent="Visão geral";overview.append(h);const p=document.createElement("p");p.textContent=(editorial&&main.dataset.stageSummary)||"Portfólio teatral EducART · "+title+". Consulte os registros e as informações disponíveis por seção.";overview.append(p);if(programa.synopsis){const hh=document.createElement("h3");hh.textContent="Sinopse";const pp=document.createElement("p");pp.textContent=programa.synopsis;overview.append(hh,pp)}if(programa.history){const pp=document.createElement("p");pp.textContent=programa.history;overview.append(pp)}const actions=document.createElement("div");actions.className="ep-actions";overview.append(actions);hero.after(nav,overview);
const holder=document.createElement("div");holder.className="ep-supplements";const back=Array.from(main.children).find(e=>e.tagName==="P"&&e.querySelector('a[href^="/espetaculos/"]'));if(back)main.insertBefore(holder,back);else main.append(holder);
const supplement=(id,label,desc,items=[])=>{const s=document.createElement("section");s.className="ep-supplement";s.id="ep-"+id;const hh=document.createElement("h2");hh.textContent=label;const pp=document.createElement("p");pp.textContent=desc;s.append(hh,pp);if(items.length){const ul=document.createElement("ul");for(const item of items){const li=document.createElement("li");if(item.href){const a=document.createElement("a");a.href=item.href;a.target="_blank";a.rel="noopener noreferrer";a.textContent=item.text;li.append(a)}else li.textContent=item.text;ul.append(li)}s.append(ul)}holder.append(s);return s};
const allLinks=Array.from(main.querySelectorAll("a[href]")).filter(a=>!a.closest("template,dialog,.ep-nav,.ep-actions"));const media=kind=>{const used=new Set();return allLinks.filter(a=>{const href=a.getAttribute("href")||"";const label=(a.getAttribute("aria-label")||"")+" "+a.textContent+" "+href;return /^https?:\/\//.test(href)&&kind.test(norm(label))&&!used.has(href)&&(used.add(href),true)}).map(a=>({href:a.href,text:(a.querySelector(".media-label")?.textContent||a.getAttribute("aria-label")||a.textContent).trim()||"Abrir original no Drive"}))};
const videos=media(/\.mp4\b|\.mov\b|\.avi\b|\.mkv\b|\bvideo\b|youtube\.com|youtu\.be/);const docs=media(/\.pdf\b|\bpdf\b|cartaz|programa do espetaculo|roteiro/);const info=Array.from(hero.querySelectorAll("p,.eyebrow,.stats")).map(x=>x.textContent.trim()).filter(Boolean);const direction=info.filter(x=>/dire[cç][aã]o|dramaturgia|produ[cç][aã]o|adapta[cç][aã]o/i.test(x));const history=info.filter(x=>/\b20\d{2}\b|\bteatro\b|\bespaço\b/i.test(x));if(programa.history&&!history.includes(programa.history))history.unshift(programa.history);if(programa.direction&&!direction.some(x=>x.includes(programa.direction)))direction.unshift("Direção: "+programa.direction);if(programa.credits)direction.push(programa.credits);
const videoTarget=by("video","registro")||section(/^(video|espetaculo completo)/);const photoTarget=by("album","fotografias","gallery","acervo-albuns")||section(/acervo|fotografias|fotos em destaque/);const castTarget=by("elenco")||section(/^elenco/);const fichaTarget=by("ficha-tecnica")||main.querySelector(".facts")||section(/ficha tecnica|creditos/);const docsTarget=by("cartaz","documentos");const historicTarget=by("historico","apresentacoes");
if(fichaTarget&&programa.credits){const cr=document.createElement("p");cr.textContent=programa.credits;fichaTarget.after(cr)}if(slug==="ate-que-a-confusao-nos-separe"&&castTarget){const links={"Rhanna Borges":"/artistas/perfil/rhanna-borges/","Wlamir Mattos":"/artistas/perfil/wlamir-mattos/","Vicky Vargas":"/artistas/perfil/vicky-vargas/"};for(const name of castTarget.querySelectorAll(".cast strong")){const href=links[name.textContent.trim()];if(href&&!name.closest("a")){const a=document.createElement("a");a.href=href;a.textContent=name.textContent;name.replaceChildren(a)}}}const entries=[["overview","Visão geral",overview,true],["videos","Vídeos",videoTarget||supplement("videos","Vídeos",videos.length?"Registros audiovisuais disponíveis no acervo.":"Registro audiovisual a complementar.",videos),!!videoTarget||videos.length>0],["fotos","Fotografias",photoTarget||supplement("fotos","Fotografias","Registros fotográficos a complementar."),!!photoTarget],["elenco","Elenco",castTarget||supplement("elenco","Elenco","Elenco a complementar com informações confirmadas."),!!castTarget&&!!castTarget.querySelector(".cast,.cast-grid [data-cast-entry]")],["ficha","Ficha técnica",fichaTarget||supplement("ficha","Ficha técnica",direction.length?"Créditos disponíveis no cadastro original.":"Ficha técnica a complementar.",direction.map(text=>({text}))),!!fichaTarget||direction.length>0],["historico","Histórico",historicTarget||supplement("historico","Histórico",history.length?"Informações registradas no cadastro original.":"Datas, apresentações e histórico a complementar.",history.map(text=>({text}))),!!historicTarget||history.length>0],["documentos","Documentos",docsTarget||supplement("documentos","Documentos",docs.length?"Materiais disponíveis no acervo original.":"Cartaz, programa e demais documentos a complementar.",docs),!!docsTarget||docs.length>0]];
/* Abas reais, com a mesma semântica e seleção do portfólio artístico. Nenhum registro é descartado. */
nav.setAttribute("role","tablist");actions.remove();
const groups=new Map(entries.map(([key,label,target])=>[key,[target]]));
const add=(key,node)=>{if(node&&main.contains(node)&&!groups.get(key).includes(node))groups.get(key).push(node)};
add("overview",by("sinopse"));if(slug==="o-rico-avarento"){add("fotos",photoTarget?.nextElementSibling);add("fotos",by("outros-registros"));add("overview",main.querySelector(".content > .ux-obra-resumo"))}if(slug==="o-homem-ajuda-o-homem"){add("fotos",photoTarget?.previousElementSibling);add("fotos",photoTarget?.nextElementSibling);add("overview",main.querySelector(".content > .lead"))}
if(programa.credits&&fichaTarget?.nextElementSibling?.tagName==="P")add("ficha",fichaTarget.nextElementSibling);
// Photography is part of Overview, not an extra tab. Credits, history and documents share one tab.
const galleryNodes=(photoTarget?groups.get("fotos"):[]).filter(n=>n===photoTarget||!entries.some(([key,,target])=>key!=="fotos"&&target===n));
const overviewNotes=groups.get("overview").slice(1).filter(n=>!galleryNodes.includes(n));
if(galleryNodes.length)overview.after(...galleryNodes);
hero.classList.add("ep-compact-hero");
nav.classList.add("ep-nav-compact");
const controls=new Map();let current="";
const canonical={fotos:"overview",historico:"ficha",documentos:"ficha"};
const available=new Map(entries.map(([key,,,has])=>[key,has]));
const isAvailable=key=>key==="ficha"?["ficha","historico","documentos"].some(k=>available.get(k)):available.get(key);
const panes=new Map([["overview",[overview,...galleryNodes,...overviewNotes]],["videos",groups.get("videos")],["elenco",groups.get("elenco")]]);
const technical=["ficha","historico","documentos"].filter(k=>available.get(k)).flatMap(k=>groups.get(k)).filter(n=>!galleryNodes.some(g=>g===n||g.contains(n)||n.contains(g))&&!overviewNotes.includes(n));
panes.set("ficha",technical);
const originalNodes=new Set([...groups.values()].flat());
const representatives=new Map();
for(const key of ["overview","videos","elenco","ficha"]){
 if(!isAvailable(key))continue;
 const nodes=panes.get(key);
 if(!nodes?.length)continue;
 // A wrapper keeps photographed and related sections within the overview tab panel.
 const panel=document.createElement("div");panel.id="ep-pane-"+key;
 nodes[0].before(panel);
 for(const n of [...new Set(nodes)])panel.append(n);
 panel.dataset.epAnchor="1";panel.setAttribute("role","tabpanel");panel.setAttribute("aria-labelledby","ep-tab-"+key);
 representatives.set(key,panel);
 const b=document.createElement("button");b.type="button";b.id="ep-tab-"+key;b.dataset.epKey=key;
 b.textContent=key==="ficha"?"Ficha e acervo":entries.find(e=>e[0]===key)[1];
 b.setAttribute("role","tab");b.setAttribute("aria-controls",panel.id);nav.append(b);controls.set(key,b);
}
for(const n of originalNodes)if(![...representatives.values()].some(p=>p.contains(n)))n.hidden=true;
nav.classList.toggle("ep-single-tab",controls.size===1);
const show=(key,write=false)=>{if(!controls.has(key))key="overview";for(const [k,panel] of representatives){panel.hidden=k!==key;panel.classList.add("ep-pane")}for(const [k,b] of controls){const active=k===key;b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1}if(current==="videos"&&key!=="videos"){for(const frame of groups.get("videos").flatMap(n=>Array.from(n.querySelectorAll("iframe")))){const src=frame.getAttribute("src");if(src&&/autoplay=1/.test(src)){frame.setAttribute("src",src.replace(/autoplay=1/g,"autoplay=0"))}else if(src&&/youtube\.com\/embed|drive\.google\.com\/file/.test(src))frame.setAttribute("src",src)}}current=key;if(write)try{history.replaceState(null,"",location.pathname+location.search+"#"+entries.find(e=>e[0]===key)[2].id)}catch(e){}};
for(const [key,b] of controls)b.addEventListener("click",()=>show(key,true));nav.addEventListener("keydown",e=>{const keys=[...controls.keys()];const i=keys.indexOf(e.target?.dataset?.epKey);if(i<0)return;let next;if(e.key==="ArrowRight"||e.key==="ArrowDown")next=(i+1)%keys.length;else if(e.key==="ArrowLeft"||e.key==="ArrowUp")next=(i-1+keys.length)%keys.length;else if(e.key==="Home")next=0;else if(e.key==="End")next=keys.length-1;else return;e.preventDefault();show(keys[next],true);controls.get(keys[next]).focus()});
const profileActions=document.createElement("div");profileActions.className="ep-profile-actions";const share=document.createElement("button");share.type="button";share.className="ep-share";share.textContent="↗ Compartilhar espetáculo";share.addEventListener("click",async()=>{const url=location.origin+location.pathname;try{if(navigator.share)await navigator.share({title:document.title,url});else if(navigator.clipboard){await navigator.clipboard.writeText(url);share.textContent="✓ Link copiado"}else share.textContent="Copie o endereço da página"}catch(e){if(e.name!=="AbortError")share.textContent="Copie o endereço da página"}});const catalog=document.createElement("a");catalog.className="ep-catalog";catalog.href="/espetaculos/";catalog.textContent="← Outros espetáculos";profileActions.append(share,catalog);if(editorial)(hero.querySelector(".stage-feature-copy")||hero).append(profileActions);else hero.after(profileActions);
/* Capa real do acervo, sem substituir capas existentes; legendas sem nomes técnicos. */
const filename=/^(?:.*?[\\/])?(?:DAN[_ -]?\d+|IMG[_ -]?[\w-]+|DSC[_ -]?[\w-]+|PXL[_ -]?[\w-]+|WhatsApp Image[\w .-]*|\S+)[.](?:jpe?g|png|webp|heic)$/i;
const photoLink=a=>{if(!a||!a.matches('a[href*="drive.google.com/file/d/"]')||!a.querySelector("img"))return false;const str=[a.getAttribute("aria-label"),a.querySelector(".media-label")?.textContent,a.querySelector("img")?.alt,a.querySelector(".media-kind")?.textContent].filter(Boolean).join(" ");return !/\.pdf\b|\.mp4\b|\.mov\b|\.avi\b|\bpdf\b|\bvídeo\b|\bvideo\b|\bcartaz\b/i.test(str)&&(/\.(jpe?g|png|webp|heic)\b|\bfoto\b|fotografia|registro fotográfico/i.test(str)||a.matches(".drive-thumbnail"))};
function cover(){if(hero.querySelector("img"))return;let url="",original="";if(slug==="inventa-desinventa"){original="https://drive.google.com/file/d/1FwwJ23eTp2102SEggeXhePkzK8LvLxUN/view";url="https://drive.google.com/thumbnail?id=1FwwJ23eTp2102SEggeXhePkzK8LvLxUN&sz=w1200"}else{const links=Array.from(main.querySelectorAll('a.photo,a.drive-thumbnail')).filter(a=>!a.closest("template,dialog")&&photoLink(a));const a=links[0];if(a){const id=a.href.match(/\/file\/d\/([\w-]+)/)?.[1];if(id){url="https://drive.google.com/thumbnail?id="+id+"&sz=w1200";original=a.href}}}if(!url)return;const a=document.createElement("a");a.className="ep-cover";a.href=original;a.target="_blank";a.rel="noopener noreferrer";a.setAttribute("aria-label","Abrir fotografia de capa no Google Drive");const im=document.createElement("img");im.alt="Registro fotográfico de "+title;im.decoding="async";im.addEventListener("error",()=>a.remove(),{once:true});im.src=url;a.append(im);hero.prepend(a)}
function cleanLabels(){const labels=main.querySelectorAll("a.photo .media-label,a.drive-thumbnail figcaption");for(const el of labels){if(el.dataset.epClean)continue;const a=el.closest("a");if(!photoLink(a))continue;const raw=el.textContent.trim();if(!filename.test(raw))continue;el.dataset.epClean="1";el.title=raw;const siblings=Array.from(a.parentElement.children).filter(x=>x.matches("a.photo,a.drive-thumbnail")&&photoLink(x));const n=siblings.indexOf(a)+1;el.textContent=n?"Fotografia "+String(n).padStart(2,"0")+" · abrir original ↗":"Fotografia · abrir original ↗"}}

// Editorial shells use each work's own cover from the catalogue, never another work's image.
const editorialCovers={"nos":["https://drive.google.com/thumbnail?id=1G6iMEbvZ0W6KESwp86aqiL7yYMPJzo0C&sz=w220","Mostra cênica",0],"o-que-e-teatro":["/artistas/assets/educart/festival-2025/mostra-01/24.webp","Mostra cênica",1],"entre-mundos-e-vozes":["/artistas/assets/educart/festival-2025/mostra-02/01.webp","Mostra cênica",2],"ainda-somos":["/artistas/assets/educart/festival-2025/mostra-03/01.webp","Mostra cênica",3],"isopor":["/artistas/assets/educart/festival-2025/mostra-04/02.webp","Mostra cênica",0],"vamo-pula-o-musical":[null,"Mostra cênica",1],"a-falecida":["https://i.ytimg.com/vi/S8JOaDgiat8/mqdefault.jpg","Mostra cênica",2],"retalhos":["https://i.ytimg.com/vi/knSJH87QKgk/mqdefault.jpg","Mostra cênica",3],"ate-que-a-confusao-nos-separe":[null,"Mostra cênica",0],"o-ultimo-ato-de-elizza-falcao":["https://drive.google.com/thumbnail?id=18bTD3qYJKQGlbZ7XQ-GMRO8cXvd4-ydr&sz=w220","Mostra cênica",1],"o-homem-ajuda-o-homem":["/espetaculos/o-homem-ajuda-o-homem/media/cena/DAN_2599.webp","Espetáculo",2],"preta":["https://lh3.googleusercontent.com/pw/AP1GczPXmrkF4tBv6YrHoJ8ffjG1JFHWaDU_9HxD7eCA_S1dzRegsHVBkpuVAG8l_cBqzS0IoYDpM4KYqmo-p0zp6F_QRJKUEqHLWZpqdfV_J3NdNy2Ssn3y=w360","Espetáculo",3],"o-rico-avarento":["https://drive.google.com/thumbnail?id=1itZm-y36-FH2RaMizPn-9iYOBWvcGVnD&sz=w220","Espetáculo",0],"mesmo-que-a-chama-se-apague":["https://drive.google.com/thumbnail?id=1LIGXdOnYeYZEQSaSzr0dkhlhBtSWA-w1&sz=w220","Espetáculo",1],"reuniao-de-condominio":["https://drive.google.com/thumbnail?id=1uW2gAhdF3MgkxplpJm2V27hdGIKxCQnR&sz=w220","Espetáculo",2],"inventa-desinventa":["https://drive.google.com/thumbnail?id=1FwwJ23eTp2102SEggeXhePkzK8LvLxUN&sz=w220","Espetáculo",3],"teatro-lambe-lambe":["https://drive.google.com/thumbnail?id=1nAQ2CWcVXOuZ025Zdr3hb7l3SEf_SALv&sz=w220","Acervo EducART",0]};
function stageCover(){
 const source=editorialCovers[slug];
 if(!source||editorial){cover();return;}
 const [catalogImage,kind,tone]=source;
 const figure=document.createElement("figure");figure.className="stage-feature-image stage-feature-media tone-"+tone;
 const stage=document.createElement("div");stage.className="stage-feature-fallback";stage.setAttribute("aria-hidden","true");
 const brand=document.createElement("small");brand.textContent=kind+" · EducART";
 const type=document.createElement("span");type.textContent=title;
 stage.append(brand,type);figure.append(stage);
 const original=hero.querySelector("img");
 const imageSrc=original?.getAttribute("src");
 const originalSrc=imageSrc&&!/logo|placeholder|default|^data:/i.test(imageSrc)?imageSrc:"";
 function large(url){
   if(!url)return "";
   if(/^https:\/\/drive\.google\.com\/thumbnail\?/.test(url)){
     const u=new URL(url);u.searchParams.set("sz","w1080");return u.href;
   }
   return url;
 }
 const urls=[...new Set([originalSrc,large(catalogImage),catalogImage].filter(Boolean))];
 if(!urls.length)hero.classList.add("stage-feature-no-media");
 if(urls.length){
   const image=document.createElement("img");image.className="stage-feature-art";image.alt=original?.alt||"Capa de "+title;image.decoding="async";image.fetchPriority="high";
   const videoFrame=urls.some(u=>/^https:\/\/i\.ytimg\.com\//.test(u));
   if(videoFrame)figure.classList.add("stage-video-frame");
   let i=0;
   image.addEventListener("error",()=>{i++;if(i<urls.length)image.src=urls[i];else {const button=image.closest('.stage-feature-original');if(button)button.remove();else image.remove();hero.classList.add("stage-feature-no-media")}});
   const oldLink=original?.closest("a[href]");
   if(oldLink&&hero.contains(oldLink)){
     const a=document.createElement("a");a.href=oldLink.href;a.target=oldLink.target;a.rel=oldLink.rel||"noopener noreferrer";a.className="stage-feature-original";a.setAttribute("aria-label","Abrir imagem original de "+title);a.append(image);figure.append(a);
   }else figure.append(image);
   image.src=urls[0];
 }
 if(original){
   const enclosing=original.closest("a,figure");
   if(enclosing&&hero.contains(enclosing)&&!enclosing.textContent.trim())enclosing.remove();else original.remove();
 }
 const copy=document.createElement("div");copy.className="stage-feature-copy";
 if(!hero.querySelector(".eyebrow,.stage-feature-kind")){
   const kicker=document.createElement("span");kicker.className="stage-feature-kind";kicker.textContent=kind;
   copy.append(kicker);
 }
 while(hero.firstChild)copy.append(hero.firstChild);
 if(photoTarget){
   if(!photoTarget.id)photoTarget.id="ep-fotos";
   const open=document.createElement("a");open.href="#"+photoTarget.id;open.className="stage-feature-cta";open.textContent="Ver fotografias ↓";
   copy.append(open);
 }
 main.setAttribute("data-stage-editorial","");
 hero.classList.add("intro","stage-feature","stage-feature-adapted");
 hero.append(figure,copy);
 copy.append(profileActions);
}
stageCover();cleanLabels();const galleryObserver=new MutationObserver(records=>{if(records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches?.("a.photo,a.drive-thumbnail")||n.querySelector?.("a.photo,a.drive-thumbnail")))))cleanLabels()});galleryObserver.observe(main,{childList:true,subtree:true});
const oldNav=main.querySelector(".community-tabs");if(oldNav){oldNav.hidden=true;oldNav.setAttribute("aria-hidden","true")}
const hash=()=>{let id;try{id=decodeURIComponent(location.hash.slice(1))}catch(e){id=""}const el=id?document.getElementById(id):null;const entry=entries.find(e=>e[0]===id||e[2].id===id)||entries.find(e=>el&&groups.get(e[0]).some(n=>n===el||n.contains(el)));const key=entry?.[0]||(id==="ep-fotos"?"fotos":"overview");show(canonical[key]||key);if(key==="fotos"&&galleryNodes.length)requestAnimationFrame(()=>galleryNodes[0].scrollIntoView({block:"start"}));};
window.addEventListener("hashchange",hash);
const galleryLink=main.querySelector(".stage-feature-cta[href^='#']");galleryLink?.addEventListener("click",()=>{if(location.hash===galleryLink.hash)hash()});
hash();
}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();})();