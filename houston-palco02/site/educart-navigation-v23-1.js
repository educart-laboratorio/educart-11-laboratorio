/* EducART V23.1: navegação aditiva, preserva a Houston */
(function(){'use strict';
try{if(window.frameElement?.matches('#educart-catalog-dialog .catalog-frame'))return;}catch(_){}
if(document.querySelector('.educart-areas-v231'))return;
const school=['/','/index.html','/escola','/escola/','/escola/index.html'].includes(location.pathname);
const welcome=document.getElementById('educartWelcomeScreen');
const schoolPath=(path)=>/^\/escola(?:\/index\.html|\/)?$/.test(path);
function syncSectionMeta(isSchool){
 const title=isSchool?'Escola | EducART':'EducART | Núcleo de Formação de Atores';
 const url='https://educart.pro'+(isSchool?'/escola':'/');
 document.title=title;
 document.querySelector('link[rel="canonical"]')?.setAttribute('href',url);
 document.querySelector('meta[property="og:url"]')?.setAttribute('content',url);
 document.querySelector('meta[property="og:title"]')?.setAttribute('content',title);
}
function setSectionUrl(isSchool,mode='push'){
 const u=new URL(location.href);
 u.pathname=isSchool?'/escola':'/';
 u.searchParams.delete('area');
 if(!isSchool){u.searchParams.delete('formacao');u.hash='';}
 if(u.href!==location.href)history[mode==='replace'?'replaceState':'pushState'](history.state,'',u.pathname+u.search+u.hash);
}
const here=school?(document.body.classList.contains('welcome-pending')?'inicio':'escola'):location.pathname.startsWith('/agenda')?'agenda':location.pathname.startsWith('/espetaculos')?'espetaculos':location.pathname.startsWith('/artistas')?'artistas':'';
const s=document.createElement('style');s.id='educart-navigation-v231';
s.textContent=".educart-areas-v231{position:fixed;z-index:19990;bottom:max(10px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(560px,calc(100% - 16px));box-sizing:border-box;display:flex;align-items:stretch;gap:3px;padding:5px;border:1px solid rgba(232,206,159,.26);border-top-color:rgba(255,240,209,.55);border-radius:20px;background:linear-gradient(166deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.045) 38%,rgba(17,23,36,.16) 72%,rgba(0,0,0,.18) 100%),radial-gradient(115% 100% at 50% 0%,rgba(232,179,57,.13),transparent 76%),rgba(22,25,33,.68);box-shadow:0 20px 42px -8px rgba(0,0,0,.72),0 6px 15px rgba(0,0,0,.40),inset 0 2px 2px rgba(255,255,255,.20),inset 0 -3px 5px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(24px) saturate(165%);backdrop-filter:blur(24px) saturate(165%)}.educart-areas-v231::before{content:\"\";position:absolute;top:0;left:18px;right:18px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.42),transparent);pointer-events:none}.educart-areas-v231 a{position:relative;flex:1;min-width:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:44px;text-align:center;padding:8px 0;color:#b3bdcf;text-decoration:none;border:1px solid transparent;border-radius:14px;font:600 11px/1.3 system-ui,sans-serif;white-space:nowrap;transition:transform .18s cubic-bezier(.22,1,.36,1),background .22s ease,border-color .22s ease,color .22s ease,box-shadow .22s ease;-webkit-tap-highlight-color:transparent}.educart-areas-v231 a[aria-current=\"page\"]{color:#fff;background:radial-gradient(85% 90% at 50% 100%,rgba(232,179,57,.26),transparent 75%),linear-gradient(172deg,rgba(255,255,255,.21),rgba(232,179,57,.11) 48%,rgba(0,0,0,.14));border-color:rgba(232,179,57,.43);border-top-color:rgba(255,232,172,.72);box-shadow:0 5px 10px -2px rgba(0,0,0,.62),0 0 18px -4px rgba(232,179,57,.36),inset 0 2px 2px rgba(255,255,255,.34),inset 0 -3px 4px rgba(0,0,0,.28);text-shadow:0 1px 3px rgba(0,0,0,.65)}.educart-areas-v231 a[aria-current=\"page\"]::after{content:\"\";position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:16px;height:2px;border-radius:999px;background:#e8b339;box-shadow:0 0 8px #e8b339,0 0 14px rgba(232,179,57,.55);pointer-events:none}@media(hover:hover){.educart-areas-v231 a:hover:not([aria-current=\"page\"]){color:#f3f5f8;background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.02));border-color:rgba(255,255,255,.09);box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}}.educart-areas-v231 a:active{transform:scale(.96)}.educart-areas-v231 a:focus-visible,.experienceBar .expBrand--nine:focus-visible{outline:3px solid #ffc56f;outline-offset:3px}body:not(.welcome-pending){padding-bottom:max(84px,calc(env(safe-area-inset-bottom) + 76px))!important}body.welcome-pending .educart-areas-v231{display:flex!important}nav.dock[aria-label=\"Navegação rápida\"]{display:none!important}.educart-areas-v231 a{gap:4px}.educart-areas-v231 a .area-icon{font-size:14px;line-height:1}.educart-areas-v231 a .area-label{line-height:1.15}@media(max-width:560px){.educart-areas-v231 a{flex-direction:column;gap:2px;padding:4px 0 6px;font-size:clamp(9px,2.5vw,11px)}.educart-areas-v231 a .area-icon{font-size:13px}.educart-areas-v231 a[aria-current=\"page\"]::after{bottom:2px}}.experienceBar .expBrand--nine{cursor:pointer!important}@media(max-width:360px){.educart-areas-v231 a{font-size:10px}.educart-areas-v231{gap:2px;padding:4px}}@media(prefers-reduced-motion:reduce){.educart-areas-v231 a{transition:none}.educart-areas-v231 a:active{transform:none}}";
document.head.appendChild(s);
const n=document.createElement('nav');n.className='educart-areas-v231';n.setAttribute('aria-label','Áreas da EducART');
for(const x of [['inicio','Início','/','⌂'],['escola','Escola','/escola','▣'],['artistas','Artistas','/artistas/','🎭'],['espetaculos','Espetáculos','/espetaculos/','✦'],['agenda','Agenda','/agenda/','▦'],['oportunidades','Oportunidades','#educart-oportunidades','✧']]){
 const a=document.createElement('a');a.href=x[2];const icon=document.createElement('span');icon.className='area-icon';icon.setAttribute('aria-hidden','true');icon.textContent=x[3];const label=document.createElement('span');label.className='area-label';label.textContent=x[1];a.append(icon,label);a.dataset.educartArea=x[0];if(here===x[0])a.setAttribute('aria-current','page');n.appendChild(a);}
document.body.appendChild(n);
const reserve=document.createElement('div');reserve.className='educart-dock-reserve';reserve.setAttribute('aria-hidden','true');document.body.insertBefore(reserve,n);
reserve.style.cssText='width:100%;height:0;pointer-events:none;flex:none';
// Estes três índices têm uma área de leitura que termina acima do dock, não atrás dele.
const contained=/^\/(agenda|artistas|espetaculos)(?:\/index\.html|\/)?$/.test(location.pathname);
if(contained){
 const css=document.createElement('style');css.id='educart-dock-contained';
 css.textContent='html.educart-dock-contained{overflow:hidden!important;scrollbar-gutter:auto}html.educart-dock-contained>body{box-sizing:border-box;height:calc(100dvh - var(--educart-dock-space,84px));min-height:0;overflow-y:auto;overflow-x:hidden;scrollbar-gutter:stable;scroll-padding-block:12px;padding-bottom:12px!important}html.educart-dock-contained .educart-dock-reserve{display:none}';
 document.head.append(css);document.documentElement.classList.add('educart-dock-contained');
 window.educartPageScroller=()=>document.body;
}
const fitDock=()=>{
 const box=n.getBoundingClientRect(), height=window.innerHeight;
 const gap=getComputedStyle(n).display==='none'?0:Math.ceil(Math.max(0,height-box.top)+10);
 if(contained)document.documentElement.style.setProperty('--educart-dock-space',gap+'px');
 else reserve.style.height=gap+'px';
};
new ResizeObserver(fitDock).observe(n);window.addEventListener('resize',fitDock,{passive:true});fitDock();
function syncArea(){const active=school?(document.body.classList.contains('welcome-pending')?'inicio':'escola'):here;n.querySelectorAll('a').forEach(a=>{if(a.dataset.educartArea===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});}
if(school){new MutationObserver(syncArea).observe(document.body,{attributes:true,attributeFilter:['class']});syncArea();}
function enterSchool(){if(!school||!welcome)return;
 syncSectionMeta(true);
 const portal=document.getElementById('portalView'),form=document.getElementById('formacaoView'),bar=document.querySelector('body > .experienceBar');
 if(portal){portal.hidden=false;portal.inert=false;}if(form){form.hidden=true;form.inert=false;}if(bar)bar.inert=false;
 const expanded=document.getElementById('expandedJourney');if(expanded&&'open' in expanded)expanded.open=false;
 welcome.hidden=true;document.body.classList.remove('welcome-pending');document.getElementById('educart-school-entry-gate')?.remove();window.scrollTo(0,0);}
function enterHome(){if(!school||!welcome)return;
 document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(_){}});
 const portal=document.getElementById('portalView'),form=document.getElementById('formacaoView'),bar=document.querySelector('body > .experienceBar');
 if(portal)portal.inert=true;if(form)form.inert=true;if(bar)bar.inert=true;
 welcome.hidden=false;document.body.classList.add('welcome-pending');
 syncSectionMeta(false);
 window.scrollTo(0,0);}
if(school&&welcome){
 const logo=document.querySelector('.experienceBar .expBrand--nine');
 if(logo){logo.setAttribute('role','link');logo.tabIndex=0;logo.setAttribute('aria-label','EducART — voltar ao início');
 const goHome=()=>{setSectionUrl(false);enterHome();};
 logo.addEventListener('click',goHome);logo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goHome();}});}
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 if(a.matches('.card-escola,[data-educart-area="escola"],#educartWelcomeScreen [data-educart-start]')){e.preventDefault();setSectionUrl(true);enterSchool();}
 else if(a.matches('[data-educart-area="inicio"]')){e.preventDefault();setSectionUrl(false);enterHome();}
 },true);
 function applySectionFromUrl(){
  if(schoolPath(location.pathname)||new URLSearchParams(location.search).get('area')==='escola'){setSectionUrl(true,'replace');enterSchool();}
  else enterHome();
 }
 window.addEventListener('popstate',applySectionFromUrl);
 if(schoolPath(location.pathname)||new URLSearchParams(location.search).get('area')==='escola')applySectionFromUrl();
}else{
 document.addEventListener('click',e=>{const b=e.target.closest('button[data-artists-school],button[data-artists-welcome]');if(!b)return;
 e.preventDefault();e.stopImmediatePropagation();location.assign(b.hasAttribute('data-artists-school')?'/escola':'/');},true);
}
})();

/* EducART · destaque de experiência docente: Eloquence, 2025. */
(function(){'use strict';
  const person=Array.from(document.querySelectorAll('.conhecaPerson')).find(el=>el.querySelector('h3')?.textContent.trim()==='Aline Nepomuceno');
  const bio=person?.querySelector('.conhecaBio');
  if(!bio||bio.querySelector('.educart-docente-destaque'))return;
  const style=document.createElement('style');
  style.id='educart-docente-destaque-estilo';
  style.textContent='.educart-docente-destaque{box-sizing:border-box;min-width:0;margin:14px 0;padding:13px;border:1px solid rgba(233,200,143,.36);border-radius:14px;background:linear-gradient(135deg,rgba(233,200,143,.09),rgba(10,18,34,.28));color:inherit}.educart-docente-destaque .ed-kicker{display:block;font:800 10px/1.4 system-ui,sans-serif;letter-spacing:.08em;color:#f7d79d}.educart-docente-destaque .ed-title{display:block;font:800 18px/1.25 system-ui,sans-serif;color:inherit;margin-top:6px}.educart-docente-destaque .ed-sub{display:block;margin-top:4px;font:700 12px/1.4 system-ui,sans-serif;color:#f7d79d}.educart-docente-destaque .ed-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:11px 0}.educart-docente-destaque .ed-grid a{box-sizing:border-box;display:block;min-width:0;margin:0;padding:9px 8px;border:1px solid rgba(233,200,143,.25);border-radius:10px;background:rgba(255,255,255,.045);text-decoration:none;font:700 12px/1.4 system-ui,sans-serif;overflow-wrap:anywhere;color:#f0c985}.educart-docente-destaque .ed-grid small{display:block;margin-top:4px;font-weight:400;color:#cbd3e2}.educart-docente-destaque .ed-total{font:600 12px/1.4 system-ui,sans-serif;color:#cbd3e2}.educart-docente-destaque a.ed-cta{display:block;margin:10px 0 0;padding:10px;text-align:center;border:1px solid #d8b474;border-radius:10px;color:#f7d79d;text-decoration:none;font:800 12px/1.4 system-ui,sans-serif}.educart-docente-destaque a:focus-visible{outline:2px solid #f7d79d;outline-offset:2px}@media(max-width:340px){.educart-docente-destaque .ed-grid{grid-template-columns:1fr}}';
  document.head.append(style);
  const section=document.createElement('section');
  section.className='educart-docente-destaque';
  section.setAttribute('aria-label','Experiência docente em destaque: EducART e Eloquence');
  section.innerHTML='<span class="ed-kicker">EXPERIÊNCIAS EM DESTAQUE · 2025</span><strong class="ed-title">EducART &amp; Eloquence</strong><span class="ed-sub">Teatro na prática</span><p>Uma experiência de formação teatral com Aline Nepomuceno, reunindo ensaios, construção de personagens e apresentação cênica.</p>';
  const grid=document.createElement('div');grid.className='ed-grid';
  const records=[
    ['Falas da professora','5 registros','1qOUWky3mdsN-vWv4cV3KZICp82L08cKw'],
    ['Construção de personagens','4 registros','1GzXEtzHOGxxWsAA9nwQV_7LeGYliEJO-'],
    ['Ensaios e processos','1 registro','1Y7-nM-IYlgTbFZxPkGo7lhPzz3Js5AD8'],
    ['Apresentação final','1 registro','1GiQ2abnb-IJthibcZ1a4W1z7t3OBViVe']
  ];
  function link(label,id,cls){const a=document.createElement('a');a.textContent=label;a.href='https://drive.google.com/drive/folders/'+id;a.target='_blank';a.rel='noopener noreferrer';if(cls)a.className=cls;return a}
  records.forEach(([label,count,id])=>{const a=link(label,id);const small=document.createElement('small');small.textContent=count+' · acervo';a.append(small);grid.append(a)});
  section.append(grid);
  const total=link('26 registros fotográficos','1fpdDjkwmah24_wsCvxJXjlI1nhEag8sD','ed-total');section.append(total);
  section.append(link('Conhecer a formação ↗','1MFBkQavSuk0yhqtIm2XDepa0wHFw4Bg-','ed-cta'));
  const intro=bio.querySelector('p');if(intro)intro.after(section);else bio.append(section);
})();

/* EducART · insígnia de coordenadora, no padrão de insígnias dos perfis. */
(function(){'use strict';
  const person=Array.from(document.querySelectorAll('.conhecaPerson')).find(el=>el.querySelector('h3')?.textContent.trim()==='Aline Nepomuceno');
  const title=person?.querySelector('h3');
  if(!title||person.querySelector('[data-educart-coordenadora]'))return;
  const style=document.createElement('style');
  style.textContent='.conhecaPerson .u-badges[data-educart-coordenadora]{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}.conhecaPerson .u-badges[data-educart-coordenadora] span{border:1px solid #ffffff30;color:#f5d49f;border-radius:20px;padding:4px 10px;font-size:12px}';
  document.head.append(style);
  const badges=document.createElement('div');badges.className='u-badges';badges.setAttribute('data-educart-coordenadora','');
  const badge=document.createElement('span');badge.textContent='Coordenadora';badges.append(badge);title.after(badges);
})();

/* EducART · Agenda Cultural Lote 02: terceira posição, Artistas e Espetáculos na segunda linha. */
(function(){'use strict';
  const nav=document.querySelector('#educartWelcomeScreen .educart-nav-cards');
  const artists=nav?.querySelector('a.card-artistas');
  const shows=nav?.querySelector('a.card-espetaculos');
  if(!artists||!shows||nav.querySelector('.card-agenda'))return;
  const style=document.createElement('style');style.id='educart-agenda-home';
  style.textContent=`
    #educartWelcomeScreen .educart-nav-cards .educart-door-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;min-width:0;width:100%}
    #educartWelcomeScreen .educart-door-pair .educart-card{min-width:0}
    #educartWelcomeScreen .educart-door-pair .card-content{grid-template-columns:clamp(18px,5vw,35px) minmax(0,1fr);gap:5px;padding:5px 7px}
    #educartWelcomeScreen .educart-door-pair .icon-wrapper{width:clamp(18px,5vw,35px);height:clamp(18px,5vw,35px)}
    #educartWelcomeScreen .educart-door-pair .arrow-wrapper{display:none}
    #educartWelcomeScreen .educart-nav-cards .educart-card .card-title{font-size:clamp(16px,4.9vw,20px);font-weight:800;line-height:1.12;letter-spacing:-.025em}
    @media(min-width:601px){#educartWelcomeScreen .educart-nav-cards .educart-card .card-title{font-size:24px}}
    #educartWelcomeScreen .educart-door-pair .card-title{white-space:normal;overflow-wrap:normal}
    #educartWelcomeScreen .educart-door-pair .card-subtitle{font-size:clamp(8px,2vw,10px)}
    #educartWelcomeScreen .card-agenda{--ref-left:rgba(255,255,255,.88);--ref-right:rgba(255,255,255,.88);--ref-border:rgba(255,255,255,.78);--ref-glow:rgba(223,171,74,.24);--ref-subtitle:#394150;background:rgba(255,255,255,.88)!important;color:#172033!important;border-color:rgba(255,255,255,.78)!important;animation:educart-agenda-glow 4s ease-in-out infinite alternate}
    #educartWelcomeScreen .educart-nav-cards .card-agenda .card-title{color:#172033!important;text-shadow:none!important}
    #educartWelcomeScreen .educart-nav-cards .card-agenda .card-subtitle{color:#394150!important;text-shadow:none!important}
    @keyframes educart-agenda-glow{from{box-shadow:0 0 10px 1px rgba(226,174,75,.18),0 0 1px 0 rgba(248,205,120,.23),inset 0 2px 4px rgba(255,231,173,.18),0 7px 14px rgba(0,0,0,.20)}to{box-shadow:0 0 16px 2px rgba(242,187,81,.32),0 0 2px 0 rgba(255,216,137,.34),inset 0 2px 6px rgba(255,223,153,.28),0 7px 14px rgba(0,0,0,.20)}}
    #educartWelcomeScreen .card-agenda:after{content:'';position:absolute;inset:1px;border-radius:inherit;pointer-events:none;background:linear-gradient(115deg,transparent 35%,rgba(255,226,155,.16) 48%,rgba(255,245,211,.24) 50%,transparent 62%);background-size:260% 100%;animation:educart-agenda-sheen 8s ease-in-out infinite}
    @keyframes educart-agenda-sheen{0%,65%{background-position:120% 0;opacity:0}69%{opacity:1}88%{background-position:-120% 0;opacity:1}92%,100%{background-position:-120% 0;opacity:0}}
    @media(prefers-reduced-motion:reduce){#educartWelcomeScreen .card-agenda{animation:none}#educartWelcomeScreen .card-agenda:after{animation:none;opacity:0}}
    #educartWelcomeScreen .card-agenda .icon-wrapper{display:grid;place-items:center;color:#172033!important;background:#eef0f3!important;border-color:#d7dce3!important}
    #educartWelcomeScreen .card-agenda .icon-wrapper svg{opacity:1;width:68%;height:68%}
    #educartWelcomeScreen .card-agenda .arrow-wrapper{color:#172033!important}
    @media(max-width:600px){
      #educartWelcomeScreen .educart-door-pair{gap:7px}
      #educartWelcomeScreen .educart-door-pair .educart-card{height:68px;min-height:68px}
      #educartWelcomeScreen .educart-door-pair .card-content{height:100%;min-height:0;padding:5px 5px;gap:4px}
      #educartWelcomeScreen .educart-door-pair .card-subtitle{display:block;font-size:clamp(9px,2.35vw,11px);line-height:1.15;white-space:normal;overflow-wrap:normal}
    }
    @media(max-width:480px){
      #educartWelcomeScreen .educart-door-pair .educart-card{height:auto;min-height:68px;overflow:visible}
      #educartWelcomeScreen .educart-door-pair .card-content{display:flex;flex-direction:column;justify-content:center;align-items:center;height:auto;min-height:66px;gap:2px;padding:4px 3px}
      #educartWelcomeScreen .educart-door-pair .icon-wrapper{flex:0 0 auto;width:17px;height:17px}
      #educartWelcomeScreen .educart-door-pair .text-group{width:100%;align-items:center;text-align:center}
      #educartWelcomeScreen .educart-door-pair .card-title{max-width:100%;white-space:normal}
      #educartWelcomeScreen .educart-door-pair .card-subtitle{text-align:center}
    }
  `;
  document.head.append(style);
  const agenda=shows.cloneNode(true);agenda.classList.remove('card-espetaculos');agenda.classList.add('card-agenda');
  agenda.href='/agenda/';agenda.setAttribute('aria-label','Acessar Agenda Cultural: programação teatral de Salvador');
  agenda.querySelector('.card-title').textContent='Agenda Cultural';
  agenda.querySelector('.card-subtitle').textContent='Programação teatral de Salvador';
  agenda.querySelector('.icon-wrapper').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path stroke-linecap="round" d="M16 3v4M8 3v4M3 10h18M8 14h2m4 0h2m-8 3h2m4 0h2"/></svg>';
  const pair=document.createElement('div');pair.className='educart-door-pair';
  artists.before(pair);pair.append(artists,shows);pair.after(agenda);
})();

/* EducART · HOME: elevação de 15% do conjunto slogan, título e portas. */
(function(){'use strict';
  const home=document.getElementById('educartWelcomeScreen');
  const content=home?.querySelector('.welcomeContent');
  const kicker=content?.querySelector('.welcomeKicker');
  const title=content?.querySelector('.welcomeTitle');
  const cards=content?.querySelector('.educart-nav-cards');
  if(!content||!kicker||!title||!cards||content.querySelector('.educart-hero-stack'))return;
  if([kicker,title,cards].some(el=>el.parentElement!==content))return;
  const style=document.createElement('style');
  style.id='educart-hero-stack-position';
  style.textContent='#educartWelcomeScreen .educart-hero-stack{display:flex;flex-direction:column;align-items:center;gap:0;width:100%;min-width:0;flex:0 0 auto;transform:translateY(-15%)}';
  document.head.append(style);
  const stack=document.createElement('div');
  stack.className='educart-hero-stack';
  kicker.before(stack);
  stack.append(kicker,title,cards);
})();

/* EducART · HOME: artistas formadores, com os cartões docentes já existentes. */
(function(){'use strict';
  const team=document.querySelector('#conhecaNos .conhecaGrid');
  const trigger=document.querySelector('#rebornStage .rebornStageActions [data-houston-course-details]');
  if(!team||!trigger||document.getElementById('educart-formadores-modal'))return;
  trigger.removeAttribute('data-houston-course-details');
  trigger.id='educart-school-about';
  trigger.textContent='Quem somos';
  trigger.title='Quem somos';
  trigger.setAttribute('aria-label','Quem somos');
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-controls','educart-formadores-modal');
  trigger.style.setProperty('background-color','#084498','important');
  const style=document.createElement('style');
  style.textContent=    '#educart-formadores-modal{position:fixed;inset:0;margin:auto;width:min(960px,calc(100% - 24px));max-width:none;max-height:min(86vh,820px);max-height:min(86dvh,820px);box-sizing:border-box;padding:18px;overflow:auto;overscroll-behavior:contain;border:1px solid #b9a78380;border-radius:20px;background:#10192a;color:#f9fbff;box-shadow:0 20px 70px #0009;text-align:left;font:14px/1.5 system-ui,sans-serif}'+
    '#educart-formadores-modal::backdrop{background:#050913bd;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}'+
    '#educart-formadores-modal .formadores-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}'+
    '#educart-formadores-modal h2{margin:0;color:#fff9f0;font:700 clamp(21px,4.5vw,32px)/1.2 Georgia,serif}'+
    '#educart-formadores-modal .formadores-close{width:44px;height:44px;flex:0 0 44px;display:grid;place-items:center;border:1px solid #b9a78380;border-radius:50%;background:#202d43;color:#fff9f0;font-size:25px;cursor:pointer}'+
    '#educart-formadores-modal .conhecaFonte{display:inline-block;margin-top:9px;color:#edca83}'+
    '@media(max-width:620px){#educart-formadores-modal{padding:12px}#educart-formadores-modal .conhecaGrid{grid-template-columns:1fr}}';
  document.head.append(style);
  const dialog=document.createElement('dialog');dialog.id='educart-formadores-modal';
  dialog.setAttribute('aria-labelledby','educart-formadores-title');
  dialog.innerHTML='<header class="formadores-header"><h2 id="educart-formadores-title">Quem somos</h2><button type="button" class="formadores-close" aria-label="Fechar" autofocus>×</button></header><div class="formadores-content"></div>';
  document.body.append(dialog);
  const content=dialog.querySelector('.formadores-content');
  const close=dialog.querySelector('.formadores-close');
  const storiesStyle=document.createElement('style');
  storiesStyle.textContent=`
    #educart-formadores-modal{border-color:#e8c98675;border-radius:24px;padding:clamp(14px,3vw,28px);background:radial-gradient(ellipse at top,#26334a 0%,#111b2d 40%,#080f1b 100%);box-shadow:0 28px 90px #000c,inset 0 1px 0 #fff3}
    #educart-formadores-modal .formadores-header{margin-bottom:16px;gap:12px}
    #educart-formadores-modal .formadores-close{background:linear-gradient(145deg,#536079,#1b2639);box-shadow:0 5px 12px #0008,inset 0 1px 1px #fff5}
    #educart-formadores-modal .stories-panel{display:grid;gap:13px;margin:0 0 24px;padding:clamp(10px,2.5vw,20px);border-radius:19px;border:1px solid #eacb8640;background:linear-gradient(155deg,#ffffff0e,#0b1323b8);box-shadow:0 9px 26px #0006,inset 0 1px 0 #fff2}
    #educart-formadores-modal .stories-panel h3,#educart-formadores-modal .stories-team-title{margin:0;color:#f7d893;font:700 clamp(21px,4.5vw,30px)/1.2 system-ui,sans-serif}
    #educart-formadores-modal .stories-heading{display:grid;gap:5px}
    #educart-formadores-modal .stories-kicker{color:#e7cb93;font:700 10px/1.4 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase}
    #educart-formadores-modal .stories-panel p{margin:0;color:#eef1fa;font-size:clamp(14px,2.8vw,16px);line-height:1.45}
    #educart-formadores-modal .stories-video{width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#080b13;position:relative;box-shadow:0 7px 18px #0009,0 0 0 1px #f7d89338}
    #educart-formadores-modal .stories-video button{display:grid;place-items:center;width:100%;height:100%;border:0;padding:0;background:#090d16;cursor:pointer;position:relative}
    #educart-formadores-modal .stories-video img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    #educart-formadores-modal .stories-video button::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#050a1414 48%,#050a1459);pointer-events:none}
    #educart-formadores-modal .stories-play{z-index:1;display:grid;place-items:center;width:clamp(44px,11vw,56px);aspect-ratio:1;border:1px solid #fff9;border-radius:50%;background:linear-gradient(145deg,#f9e1a7,#b78740);color:#162032;font-size:20px;text-indent:2px;box-shadow:0 5px 18px #000b}
    #educart-formadores-modal .stories-video iframe{display:block;width:100%;height:100%;border:0}
    #educart-formadores-modal .stories-credits{display:grid;gap:2px;font-size:12px;color:#d3d8e6;line-height:1.4}
    #educart-formadores-modal .stories-credits strong{color:#eef1fa;font-weight:600}
    #educart-formadores-modal .stories-actions{display:grid;gap:6px;border-top:1px solid #e5c78e30;padding-top:9px}
    #educart-formadores-modal .stories-chapters summary,#educart-formadores-modal .stories-external{color:#f7d893;font-size:13px;font-weight:700;cursor:pointer;padding:11px 8px;min-height:44px;line-height:22px;box-sizing:border-box;border-radius:9px}
    #educart-formadores-modal .stories-external{display:flex;align-items:center;justify-content:space-between;text-decoration:none}
    #educart-formadores-modal .stories-actions :is(summary,a,button):focus-visible{outline:2px solid #f7d893;outline-offset:2px}
    #educart-formadores-modal .stories-video button:focus-visible{outline:2px solid #f7d893;outline-offset:-4px}
    #educart-formadores-modal .stories-chapter-list{display:grid;gap:6px;margin-top:6px}
    #educart-formadores-modal .stories-chapter-list button{display:flex;align-items:center;text-align:left;gap:10px;min-height:44px;padding:8px 12px;border:1px solid #e5c78e38;border-radius:11px;background:linear-gradient(145deg,#ffffff14,#ffffff05);color:#f4f6ff;font:inherit;cursor:pointer}
    #educart-formadores-modal .stories-chapter-list time{color:#f7d893;font-variant-numeric:tabular-nums;flex:none}
    #educart-formadores-modal .stories-team-title{margin:0 0 14px}
    #educart-formadores-modal .conhecaPerson{border:1px solid #e5c78e38;border-radius:16px;background:linear-gradient(145deg,#ffffff0d,#ffffff04);box-shadow:0 6px 18px #0005}
    #educart-formadores-modal .conhecaBio summary{color:#f7d893}
    #educart-formadores-modal .stories-team-catalog{display:inline-flex;align-items:center;min-height:44px;margin-top:8px;color:#f7d893}

    @media(max-width:620px){#educart-formadores-modal{width:calc(100% - 16px);max-height:90dvh;padding:12px;border-radius:19px}#educart-formadores-modal .stories-panel{margin-bottom:20px}}
  `;
  document.head.append(storiesStyle);
  function createStories(){
    const section=document.createElement('section');
    section.className='stories-panel';section.setAttribute('aria-labelledby','educart-stories-title');
    section.innerHTML='<div class="stories-heading"><span class="stories-kicker">Documentário institucional · 10 min</span><h3 id="educart-stories-title">Nossas Histórias</h3></div><div class="stories-video"><button type="button" aria-label="Assistir ao documentário Nossas Histórias"><img src="https://i.ytimg.com/vi/m5fMsdnDP0s/mqdefault.jpg" width="320" height="180" alt="" loading="lazy"><span class="stories-play" aria-hidden="true">▶</span></button></div><p>Mais do que aulas e ensaios: encontros que transformam pessoas dentro e fora dos palcos.</p><div class="stories-credits"><span><strong>Coordenação:</strong> Aline Nepomuceno</span><span><strong>Captação e edição:</strong> Daiane Dias (EducART)</span></div><div class="stories-actions"><details class="stories-chapters"><summary>Explorar capítulos</summary><div class="stories-chapter-list"></div></details><a class="stories-external" href="https://youtu.be/m5fMsdnDP0s" target="_blank" rel="noopener noreferrer">Assistir no YouTube <span aria-hidden="true">↗</span></a></div>';
    const video=section.querySelector('.stories-video');
    function play(seconds){
      const frame=document.createElement('iframe');
      frame.title='Nossas Histórias — Oficina de Atores de Salvador';
      frame.src='https://www.youtube-nocookie.com/embed/m5fMsdnDP0s?rel=0&autoplay=1&start='+seconds;
      frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';video.replaceChildren(frame);
    }
    video.querySelector('button').addEventListener('click',()=>play(0));
    const chapters=[[0,'00:00','Aline Nepomuceno — abertura'],[70,'01:10','Eric Flávio'],[112,'01:52','Taiana Lemos'],[159,'02:39','Fernando Santana'],[213,'03:33','Antônio Marques'],[260,'04:20','Marcelo Jardim'],[342,'05:42','Vinícius Neres'],[515,'08:35','Laura'],[554,'09:14','Aline Nepomuceno — encerramento']];
    for(const [seconds,time,name] of chapters){
      const button=document.createElement('button');button.type='button';
      const stamp=document.createElement('time');stamp.textContent=time;
      const label=document.createElement('span');label.textContent=name;
      button.append(stamp,label);button.addEventListener('click',()=>{play(seconds);video.scrollIntoView({block:'nearest'});});section.querySelector('.stories-chapter-list').append(button);
    }
    return section;
  }
  function populate(){
    const grid=team.cloneNode(true);
    grid.querySelectorAll('.conhecaNumber,[data-conheca-catalogo]').forEach(item=>item.remove());
    grid.querySelectorAll('details').forEach(d=>d.open=false);
    const existing=Array.from(grid.querySelectorAll('.conhecaPerson')).find(card=>card.querySelector('h3')?.textContent.trim()==='Felipe Bispo');
    if(existing){
      const role=existing.querySelector('.conhecaRole');if(role)role.textContent='Ator, cantor e professor';
    }else{
      // Retrato, nome, apresentação e perfil reutilizados do portfólio artístico da mesma base.
      const card=document.createElement('article');card.className='conhecaPerson';
      card.innerHTML='<img class="conhecaFace" src="/artistas/assets/perfis-enquadrados/felipe-bispo.svg" alt="Retrato de Felipe Bispo" loading="lazy" width="106" height="106"><div class="conhecaPersonContent"><h3>Felipe Bispo</h3><p class="conhecaRole">Ator, cantor e professor</p><p class="conhecaDesc">Ator, diretor e criador em Salvador (BA), com atuação voltada para investigação expressiva, lucidez cênica e formação de atores.</p><a class="conhecaFonte" data-educart-full-profile href="/artistas/perfil/felipe-bispo/">Ver portfólio artístico ↗</a></div>';
      grid.append(card);
    }
    const leader=Array.from(grid.querySelectorAll('.conhecaPerson')).find(card=>card.querySelector('h3')?.textContent.trim()==='Aline Nepomuceno');
    if(leader)grid.prepend(leader);
    const teamTitle=document.createElement('h3');teamTitle.className='stories-team-title';teamTitle.textContent='Conheça os artistas formadores';
    content.replaceChildren(createStories(),teamTitle,grid);
    const catalog=team.querySelector('a[data-conheca-catalogo]')?.cloneNode(true);
    if(catalog){
      catalog.className='conhecaFonte stories-team-catalog';
      catalog.textContent='Explorar áreas e formações ↗';
      content.append(catalog);
    }
    dialog.scrollTop=0;
  }
  trigger.addEventListener('click',()=>{if(dialog.open)return;populate();dialog.showModal();});
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{content.querySelector('.stories-video iframe')?.remove();trigger.focus({preventScroll:true});});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();return;}
    const link=e.target.closest('a[data-conheca-catalogo]');
    if(link){e.preventDefault();dialog.close();window.educartOpenCatalog?.(trigger);}
  });
})();

/* EducART · Oportunidades — painel de embarque profissional. */
(function(){'use strict';
  const link=document.querySelector('[data-educart-area="oportunidades"]');
  if(!link||document.getElementById('educart-oportunidades'))return;
  const style=document.createElement('style');
  style.id='educart-oportunidades-style';
  style.textContent='.educart-areas-v231 a[data-educart-area="oportunidades"] .area-label{white-space:normal;overflow-wrap:normal;line-height:1.05;font-size:clamp(7px,2.1vw,11px)}#educart-oportunidades{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(680px,calc(100% - 24px));max-height:85dvh;overflow:auto;padding:20px;border:1px solid #e8ce9f66;border-radius:20px;background:#10192a;color:#f9fbff;box-shadow:0 20px 70px #0009;font:15px/1.5 system-ui,sans-serif}#educart-oportunidades::backdrop{background:#050913bd;backdrop-filter:blur(8px)}#educart-oportunidades header{display:flex;align-items:center;justify-content:space-between;gap:12px}#educart-oportunidades h2{margin:0;color:#fff9f0;font:700 clamp(21px,4.5vw,32px)/1.2 Georgia,serif}#educart-oportunidades .op-close{width:44px;height:44px;flex:0 0 44px;border-radius:50%;border:1px solid #e8ce9f66;background:#202d43;color:#fff;font-size:25px;cursor:pointer}#educart-oportunidades article{margin-top:20px;padding:18px;border:1px solid #e8ce9f55;border-radius:16px;background:linear-gradient(155deg,#ffffff0b,#e8ce9f08)}#educart-oportunidades h3{margin:5px 0 12px;color:#fff9f0;font-size:22px}#educart-oportunidades .op-kicker{font-size:11px;letter-spacing:.08em;color:#edca83;font-weight:700}#educart-oportunidades dl{margin:0;display:grid;gap:8px}#educart-oportunidades dt{color:#edca83;font-weight:700}#educart-oportunidades dd{margin:0 0 8px}#educart-oportunidades .op-close:focus-visible{outline:2px solid #ffe2a4;outline-offset:3px}';
  document.head.append(style);
  const dialog=document.createElement('dialog');
  dialog.id='educart-oportunidades';
  dialog.setAttribute('aria-labelledby','educart-oportunidades-title');
  const opDateParts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bahia',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const opPart=key=>opDateParts.find(item=>item.type===key).value;
  const opDate=opPart('year')+'-'+opPart('month')+'-'+opPart('day');
  const opportunities=[{title:'Bocas do Inferno',label:'Audição · Salvador · até 8/12',cover:'/og/bocas-do-inferno.png',url:'/oportunidades/bocas-do-inferno/',deadline:'2026-12-08'},{title:'NordesteLAB',label:'Masterclasses · Salvador · até 8/12',cover:'/og/nordestelab-masterclasses.png',url:'/oportunidades/nordestelab/',deadline:'2026-12-08'},{title:'MENINA',label:'Elenco e equipe · Salvador · prazo em aberto',cover:'/og/menina.png',url:'/oportunidades/menina/',deadline:null},{title:'Rio Negro',label:'Casting de longa · local não informado',cover:'/og/rio-negro-card.svg',url:'/oportunidades/rio-negro/',deadline:null}].filter(item=>item.deadline===null||item.deadline>=opDate);
  const archivedOpportunityLinks={'rio-negro':'/oportunidades/rio-negro/','menina':'/oportunidades/menina/','bocas-do-inferno':'/oportunidades/bocas-do-inferno/','nordestelab':'/oportunidades/nordestelab/','colab-talents':'/oportunidades/colab-talents/','marcela-altberg':'/oportunidades/marcela-altberg/'};
  dialog.innerHTML='<header><h2 id="educart-oportunidades-title">Oportunidades EducART</h2><button class="op-close" type="button" aria-label="Fechar" autofocus>×</button></header><p>Elenco, audições e formação artística na Bahia, com prioridade para Salvador. Exceção: Rio Negro, cujo cartaz não informa o local da filmagem.</p><div class="op-cards" aria-label="Oportunidades disponíveis"></div>';
  const cards=dialog.querySelector('.op-cards');
  if(!opportunities.length){const note=document.createElement('p');note.textContent='Nenhuma chamada aberta confirmada neste recorte. Novas seleções entram após a conferência da fonte e do prazo.';cards.append(note);}
  for(const opportunity of opportunities){
    const card=document.createElement('a');
    card.className='op-card';card.href=opportunity.url;
    card.setAttribute('aria-label','Ver detalhes: '+opportunity.title);
    const cover=document.createElement('img');cover.src=opportunity.cover;cover.width=1200;cover.height=630;cover.alt=opportunity.label+' — '+opportunity.title;
    const caption=document.createElement('span');caption.className='op-card-caption';caption.textContent='Ver detalhes da oportunidade →';
    card.append(cover,caption);cards.append(card);
  }
  document.body.append(dialog);
  link.setAttribute('aria-haspopup','dialog');
  link.setAttribute('aria-controls',dialog.id);
  const money=document.createElement('button');
  money.type='button';money.id='educart-money-button';
  money.setAttribute('aria-label','Abrir Oportunidades EducART');
  money.setAttribute('aria-haspopup','dialog');money.setAttribute('aria-controls',dialog.id);
  money.title='Oportunidades EducART';
  money.innerHTML='<svg class="op-orbit" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><path id="educart-op-orbit-path" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"/></defs><text><textPath href="#educart-op-orbit-path" startOffset="0%" textLength="228" lengthAdjust="spacing">OPORTUNIDADES BA ✦ </textPath></text></svg><span class="op-money-symbol" aria-hidden="true">$</span>';
  style.textContent+=`
    #educart-oportunidades .op-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;margin-top:18px}
    #educart-oportunidades .op-card{display:block;overflow:hidden;border:1px solid #e8ce9f66;border-radius:16px;background:linear-gradient(155deg,#27364a,#101a29);color:#edca83;text-decoration:none;box-shadow:0 5px 16px #0005;touch-action:manipulation}
    #educart-oportunidades .op-card img{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:contain}
    #educart-oportunidades .op-card-caption{display:block;text-align:center;padding:12px;font:700 13px/1.4 system-ui,sans-serif}
    #educart-oportunidades .op-card:focus-visible{outline:2px solid #ffe2a4;outline-offset:3px}
    @media(hover:hover){#educart-oportunidades .op-card:hover{filter:brightness(1.12)}}
    #educart-money-button{position:fixed!important;left:max(9px,env(safe-area-inset-left));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483000!important;place-items:center;width:92px;height:92px;padding:0;border:0;border-radius:0;appearance:none;background:none;box-shadow:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
    #educart-money-button:not([hidden]){display:grid!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important}
    #educart-money-button[hidden]{display:none!important}
    #educart-money-button .op-money-symbol{display:block;grid-area:1/1;font:900 38px/1 system-ui,sans-serif;color:#54ff82;text-shadow:0 -1px 0 #c4ffd2,0 2px 1px #135c2d,0 0 6px #45f875b3,0 0 14px #39e86b66;pointer-events:none}
    #educart-money-button .op-orbit{grid-area:1/1;width:100%;height:100%;overflow:visible;pointer-events:none;animation:educart-op-orbit 20s linear infinite;transform-origin:center}
    #educart-money-button .op-orbit text{fill:#baffce;font:800 10.5px system-ui,sans-serif;letter-spacing:.5px;filter:drop-shadow(0 0 2px #3ef675)}
    @keyframes educart-op-orbit{to{transform:rotate(360deg)}}
    #educart-money-button:focus-visible{outline:2px solid #7dff9b;outline-offset:2px}
    @media(max-width:680px){#educart-money-button{bottom:calc(72px + env(safe-area-inset-bottom,0px));width:82px;height:82px}}
    @media(hover:hover){#educart-money-button:hover .op-money-symbol{filter:brightness(1.18)}}
    @media(prefers-reduced-motion:reduce){#educart-money-button .op-orbit{animation:none}}
  `;
  style.textContent+=`@media(max-width:680px){#educart-money-button.educart-money-inline{position:relative!important;inset:auto!important;margin:12px auto;z-index:auto!important}}`;
  function syncMoneyVisibility(){
    const pathname=location.pathname.replace(/\/index\.html$/,'').replace(/\/+$/,'')||'/';
    const home=document.getElementById('educartWelcomeScreen');
    const isHome=pathname==='/'&&!!home&&!home.hidden&&(document.body.classList.contains('welcome-pending')||getComputedStyle(home).display!=='none');
    const isArtists=pathname==='/artistas';
    const host=isHome?home:document.body;
    if(money.parentElement!==host)host.append(money);
    money.classList.toggle('educart-money-inline',isArtists&&matchMedia('(max-width: 680px)').matches);
    money.hidden=!(isHome||isArtists);
  }
  money.hidden=true;
  document.body.append(money);
  syncMoneyVisibility();
  new MutationObserver(syncMoneyVisibility).observe(document.body,{attributes:true,attributeFilter:['class']});
  const homeScreen=document.getElementById('educartWelcomeScreen');
  if(homeScreen)new MutationObserver(syncMoneyVisibility).observe(homeScreen,{attributes:true,attributeFilter:['hidden','class']});
  window.addEventListener('popstate',syncMoneyVisibility);
  window.addEventListener('pageshow',syncMoneyVisibility);
  matchMedia('(max-width: 680px)').addEventListener('change',syncMoneyVisibility);
  let opener=link;
  function openOpportunities(event){
    if(event){event.preventDefault();opener=event.currentTarget;}
    if(!dialog.open)dialog.showModal();
  }
  link.addEventListener('click',openOpportunities);
  money.addEventListener('click',openOpportunities);
  dialog.querySelector('.op-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{
    const u=new URL(location.href);
    if(u.searchParams.get('oportunidade')==='colab-talents'){u.searchParams.delete('oportunidade');history.replaceState(history.state,'',u.pathname+u.search+u.hash)}
    if(opener?.isConnected&&!opener.hidden)opener.focus();
  });
  const requestedOpportunity=new URLSearchParams(location.search).get('oportunidade');
  if(Object.hasOwn(archivedOpportunityLinks,requestedOpportunity))location.replace(archivedOpportunityLinks[requestedOpportunity]);
  else{
    const url=new URL(location.href);
    if(url.searchParams.get('oportunidades')==='1'){
      if(url.pathname!=='/oportunidades'&&url.pathname!=='/oportunidades/'&&url.pathname!=='/')return;
      openOpportunities();
      dialog.addEventListener('close',()=>{
        const current=new URL(location.href);
        if(current.searchParams.get('oportunidades')!=='1')return;
        current.searchParams.delete('oportunidades');
        history.replaceState(history.state,'',current.pathname+current.search+current.hash);
      },{once:true});
    }
  }
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
})();

/* EducART · revisão de coesão: navegação, acessibilidade e miniaturas originais. */
(function(){'use strict';
  if(document.getElementById('educart-coesao-visual-v1'))return;
  const style=document.createElement('style');style.id='educart-coesao-visual-v1';
  style.textContent=`
    .educart-areas-v231 a .area-label{min-width:0;max-width:100%;text-align:center;white-space:normal;overflow-wrap:anywhere}
    @media(max-width:560px){
      .educart-areas-v231 a{min-height:48px;line-height:1.15;padding-inline:1px}
      .educart-areas-v231 a[data-educart-area="oportunidades"] .area-label{font-size:clamp(9px,2.25vw,11px);line-height:1.15;overflow-wrap:anywhere}
    }
    @media(max-width:360px){.educart-areas-v231 a{font-size:9px;min-height:50px}.educart-areas-v231 a .area-label{line-height:1.12}}
    /* Correção global de responsividade: centralização independente dos efeitos glass. */
    html body .u-video>button{position:absolute!important;inset:0!important;margin:auto!important;width:max-content!important;height:max-content!important;max-width:calc(100% - 24px)!important;max-height:calc(100% - 24px);min-width:0!important;min-height:44px;box-sizing:border-box;transform:none!important;translate:none!important;white-space:normal!important;overflow-wrap:normal;text-align:center;line-height:1.2!important;padding:9px 16px!important}
    @media(max-width:730px){html body .u-video>button{font-size:clamp(11px,3.2vw,13px)!important;padding:8px 12px!important}}
    @media(max-width:560px){
      html body nav.educart-areas-v231{display:grid!important;grid-template-columns:minmax(0,.85fr) minmax(0,.85fr) minmax(0,.95fr) minmax(0,1.15fr) minmax(0,.85fr) minmax(0,1.4fr);gap:2px;padding-inline:4px}
      html body nav.educart-areas-v231 a{min-width:0;padding-inline:0!important;font-size:clamp(8.5px,2.3vw,11px)!important}
      html body nav.educart-areas-v231 a .area-label{max-width:100%;white-space:nowrap!important;overflow-wrap:normal!important;word-break:normal!important;letter-spacing:-.025em}
      html body nav.educart-areas-v231 a[data-educart-area="oportunidades"] .area-label{font-size:clamp(8px,2.15vw,11px)!important;white-space:nowrap!important;overflow-wrap:normal!important;word-break:normal!important}
    }
    a.photo:focus-visible,a.drive-thumbnail:focus-visible,.educart-media-grid a:focus-visible,.u-tabs button:focus-visible{outline:2px solid #f0c787;outline-offset:3px}
    .educart-media-grid .photo img[hidden],a.photo img[data-educart-unavailable]{display:none!important}
    .educart-media-grid .photo img[hidden]+.media-fallback{display:flex}
    .educart-original-fallback{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:16/11;box-sizing:border-box;padding:12px;text-align:center;font:700 12px/1.35 system-ui,sans-serif;color:#f0c787;background:#17283e}
    @media(max-width:730px){.educart-original-fallback,.educart-media-grid .photo .media-fallback{aspect-ratio:4/3}}
    .educart-media-grid .media-label{line-height:1.35;word-break:break-word}
    @media(prefers-reduced-motion:reduce){.educart-areas-v231 a,.educart-media-grid a{transition:none!important}}
  `;
  document.head.append(style);
  // A imagem falhou: o clique permanece no arquivo exato, sem trocar de fonte.
  function preserveOriginal(img){
    if(!(img instanceof HTMLImageElement))return;
    const a=img.closest('a.photo[href^="https://drive.google.com/file/d/"]');
    if(!a||a.querySelector('.media-fallback,.educart-original-fallback')||img.hasAttribute('data-album-fallback'))return;
    img.hidden=true;img.setAttribute('data-educart-unavailable','');
    const fallback=document.createElement('span');fallback.className='educart-original-fallback';fallback.textContent='Abrir original no Drive ↗';img.after(fallback);
  }
  document.addEventListener('error',event=>preserveOriginal(event.target),true);
  document.querySelectorAll('a.photo[href^="https://drive.google.com/file/d/"] img').forEach(img=>{
    if(img.complete&&img.naturalWidth===0)preserveOriginal(img);
  });
})();

/* EducART — links para os portfólios dos formadores. */
(function(){'use strict';const portal=document.getElementById('portalView');if(!portal)return;
 const oldCatalog=portal.querySelector('#expandedJourney');
 if(oldCatalog?.querySelector('summary')?.textContent.trim()==='Explorar formações, investimentos e detalhes do catálogo'){
   oldCatalog.open=false;
   oldCatalog.hidden=true;
   oldCatalog.style.setProperty('display','none','important');
 }
 const leftover=[...portal.querySelectorAll('footer.footer')].find(node=>node.textContent.includes('DEMONSTRAÇÃO LOCAL'));
 if(leftover)leftover.textContent='EducART · Núcleo de Formação de Atores';
 for(const person of document.querySelectorAll('.conhecaPerson')){const name=person.querySelector('h3')?.textContent.trim();const dest=name&&(/Aline Nepomuceno/i.test(name)?'aline-nepomuceno':/Ant[oô]nio Marques/i.test(name)?'antonio-marques':/Felipe Bispo/i.test(name)?'felipe-bispo':'');if(!dest||person.querySelector('[data-educart-full-profile]'))continue;const a=document.createElement('a');a.dataset.educartFullProfile='1';a.className='conhecaFonte';a.href='/artistas/perfil/'+dest+'/';a.textContent='Portfólio completo ↗';(person.querySelector('.conhecaBio')||person).append(a)}})();

/* Houston · player modal único para vídeos Google Drive. Fotografias e documentos mantêm a navegação original. */
(function(){
 'use strict';
 if(document.getElementById('educart-drive-video-modal'))return;
 const idPattern=/^[A-Za-z0-9_-]{15,}$/;
 function driveId(url){try{const u=new URL(url,location.href);if(u.origin!=='https://drive.google.com')return '';return u.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]{15,})(?:\/(?:view|preview))?\/?$/)?.[1]||''}catch{return ''}}
 const style=document.createElement('style');style.textContent='#educart-drive-video-modal{box-sizing:border-box;width:min(780px,calc(100% - 24px));max-width:none;max-height:calc(100dvh - 24px);margin:auto;padding:14px;border:1px solid #dbc18b80;border-radius:18px;background:#111c2d;color:#fff8eb;box-shadow:0 18px 65px #000a;overflow:auto;font:15px/1.45 system-ui,sans-serif}#educart-drive-video-modal::backdrop{background:#050a13d9;backdrop-filter:blur(5px)}#educart-drive-video-modal header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}#educart-drive-video-modal h2{font:700 clamp(16px,4vw,22px)/1.3 system-ui;margin:0;overflow-wrap:anywhere}#educart-drive-video-modal button{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:1px solid #eacb9366;background:#26364d;color:white;font-size:26px;cursor:pointer}#educart-drive-video-modal .drive-player{width:100%;aspect-ratio:16/9;background:#0c1523;border-radius:10px;overflow:hidden}#educart-drive-video-modal iframe{display:block;width:100%;height:100%;border:0}#educart-drive-video-modal footer{display:flex;flex-wrap:wrap;gap:9px;align-items:center;padding-top:12px}#educart-drive-video-modal a{color:#f1cb88;text-decoration:underline}#educart-drive-video-modal :focus-visible{outline:2px solid #f0c787;outline-offset:3px}';
 document.head.append(style);
 const d=document.createElement('dialog');d.id='educart-drive-video-modal';d.setAttribute('aria-labelledby','educart-drive-video-title');
 d.innerHTML='<header><h2 id="educart-drive-video-title">Vídeo</h2><button type="button" aria-label="Fechar vídeo" title="Fechar vídeo">×</button></header><div class="drive-player"></div><footer><a data-drive-external target="_blank" rel="noopener noreferrer">Abrir original no Drive ↗</a><small>O Drive pode solicitar autorização de acesso.</small></footer>';
 document.body.append(d);const player=d.querySelector('.drive-player'),close=d.querySelector('button'),heading=d.querySelector('h2'),original=d.querySelector('a');
 let opener=null;
 function clear(){player.replaceChildren()}
 function shut(){clear();if(d.open)d.close()}
 d.addEventListener('close',()=>{clear();const el=opener;opener=null;if(el?.isConnected)el.focus({preventScroll:true})});
 d.addEventListener('cancel',e=>{e.preventDefault();shut()});
 close.addEventListener('click',shut);
 d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut()});
 window.addEventListener('pagehide',shut);
 function open(id,title,trigger){if(!idPattern.test(id))return;clear();opener=trigger;heading.textContent=title||'Registro audiovisual';original.href='https://drive.google.com/file/d/'+id+'/view';const f=document.createElement('iframe');f.title=heading.textContent;f.src='https://drive.google.com/file/d/'+id+'/preview';f.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';player.append(f);if(!d.open)d.showModal();close.focus({preventScroll:true})}
 function titleOf(el){return (el.closest('article,.u-block,.cast-overview-video')?.querySelector('h3,h4')?.textContent||el.getAttribute('aria-label')||el.textContent||'Registro audiovisual').trim().replace(/↗/g,'').trim()}
 // Substitui embeds de vídeo explicitamente identificados; não interfere com PDF.
 for(const frame of document.querySelectorAll('iframe[src*="drive.google.com/file/d/"]')){
  const id=driveId(frame.src),label=frame.title||'';if(!id||!/v[ií]deo|audiovisual|filmagem|grava[cç][aã]o/i.test(label))continue;
  const button=document.createElement('button');button.type='button';button.dataset.drive=id;button.className='ux-glass-primary';button.textContent='▶ Assistir ao vídeo';button.setAttribute('aria-label',label);button.style.cssText='margin:12px auto;min-height:44px;padding:10px 16px;display:block';frame.replaceWith(button);
 }
 document.addEventListener('click',e=>{
  const el=e.target instanceof Element?e.target.closest('button[data-drive],a[href]'):null;if(!el||el.closest('#educart-drive-video-modal'))return;
  let id=el.dataset.drive||'';
  if(el.tagName==='BUTTON'&&(el.dataset.youtube||el.dataset.playVideo))return;
  if(el.tagName==='A'){
   if(el.hasAttribute('data-drive-external')||el.querySelector('img')||el.closest('figure,.educart-media-grid,.u-grid-photos')||el.matches('.photo,.drive-thumbnail'))return;
   id=driveId(el.href);if(!id)return;
   const label=el.textContent.trim(),institution=location.pathname.startsWith('/acervo/registros-institucionais/');
   const sameCard=[...el.closest('article,.u-block')?.querySelectorAll('button[data-drive]')||[]].some(b=>b.dataset.drive===id);
   if(!sameCard&&!/v[ií]deo|audiovisual|selftape|filmagem|\.mov\b|\.mp4\b/i.test(label)&&!(institution&&/^Registro\s+\d+/i.test(label)))return;
   if(/\.pdf\b|documento|fotografia|retrato|imagem/i.test(label))return;
  }
  if(!idPattern.test(id))return;
  e.preventDefault();e.stopImmediatePropagation();open(id,titleOf(el),el);
 },true);
})();

/* Formações dos docentes: selos compactos e links do catálogo oficial. */
(function(){'use strict';
 const records = new Map([
  ['aline-nepomuceno', [
    ['active','CorPoÉtico','/escola/formacoes-adicionais/corpoetico/'],
  ]],
  ['fernando-santana',[['active','Interpretação Teatral','/escola/catalogo/interpretacao-teatral/']]],
 ]);
 const style=document.createElement('style');style.id='educart-formacao-status';
 style.textContent=`
    .formacao-status-links{display:flex;flex-wrap:wrap;gap:0 9px;align-items:center;margin-top:3px}
    .formacao-status-link{--badge-ink:#d7ffea;--badge-dot:#56e497;--badge-edge:#6fdba676;--badge-bg:linear-gradient(170deg,#2a684b,#173528);display:inline-flex;align-items:center;min-height:44px;max-width:100%;text-decoration:none;color:var(--badge-ink);border-radius:999px}
    .formacao-status-label{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--badge-edge);border-radius:999px;padding:3px 8px;background:var(--badge-bg);box-shadow:0 3px 6px #0007,inset 0 1px 0 #fff3;font:700 11px/1.45 system-ui,sans-serif;white-space:normal}
    .formacao-status-label::before{content:'';width:6px;height:6px;flex:none;border-radius:50%;background:var(--badge-dot);animation:educart-formacao-pulse 2s ease-in-out 2}
    .formacao-status-link:focus-visible{outline:2px solid var(--badge-ink);outline-offset:2px}
    @keyframes educart-formacao-pulse{0%,100%{box-shadow:0 0 0 0 transparent;opacity:1}50%{box-shadow:0 0 0 3px color-mix(in srgb,var(--badge-dot) 28%,transparent);opacity:.62}}
    @media(prefers-reduced-motion:reduce){.formacao-status-label::before{animation:none}}
  `;
 document.head.append(style);
 const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s*\(alininha\)\s*$/i,'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-');
 function addBadges(card,name,anchor){
  const list=records.get(slug(name));
  if(!list||!anchor||card.querySelector('.formacao-status-links'))return;
  const group=document.createElement('div');group.className='formacao-status-links';
  group.setAttribute('role','group');group.setAttribute('aria-label','Formações especiais');
  for(const [status,title,url] of list){
   if(status!=='active')continue;
   const label='Formação ativa no catálogo';
   const link=document.createElement('a');link.className='formacao-status-link is-active';
   link.href=url;link.title=title;link.setAttribute('aria-label',label+': '+title);
   const pill=document.createElement('span');pill.className='formacao-status-label';pill.textContent=label;
   link.append(pill);group.append(link);
  }
  anchor.after(group);
 }
 function update(){
  for(const card of document.querySelectorAll('.conhecaPerson')){
   const title=card.querySelector('h3');addBadges(card,title?.textContent||'',card.querySelector('.conhecaRole')||title);
  }
 }
 update();
 const target=document.querySelector('#educart-formadores-modal .formadores-content');
 if(target)new MutationObserver(update).observe(target,{childList:true});
 if(/^\/(?:escola\/docentes|artistas\/perfil)\//.test(location.pathname)){
  const profile=document.querySelector('main.shell>.profile');
  if(profile)addBadges(profile,profile.querySelector('h1')?.textContent||'',profile.querySelector('.profile-head,.u-intro')||profile.firstElementChild);
 }
})();

/* EducART · um acesso ao perfil docente por card; trajetória e portfólio são ações distintas. */
(function(){
  'use strict';
  const routes={"aline-nepomuceno":"/artistas/perfil/aline-nepomuceno/","antonio-marques":"/escola/docentes/antonio-marques/","deko-alves":"/escola/docentes/deko-alves/","eric-flavio":"/escola/docentes/eric-flavio/","fernando-santana":"/escola/docentes/fernando-santana/","marcelo-jardim":"/escola/docentes/marcelo-jardim/","marcia-gil-braz":"/escola/docentes/marcia-gil-braz/","taiana-lemos":"/escola/docentes/taiana-lemos/","tassia-gramacho":"/escola/docentes/tassia-gramacho/","felipe-bispo":"/escola/docentes/felipe-bispo/"};
  const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  function update(root){
    for(const card of root.querySelectorAll('.conhecaPerson')){
      const name=card.querySelector('h3')?.textContent.trim()||'';
      const href=routes[slug(name)];
      if(!href)continue;
      const body=card.querySelector('.conhecaPersonContent')||card;
      const summary=body.querySelector('.conhecaBio > summary');
      if(summary)summary.textContent='Ver trajetória';
      const legacy=body.querySelectorAll('a[data-educart-full-profile],a.educart-coordination-profile');
      for(const link of legacy){
        if(link.getAttribute('href')===href||link.classList.contains('educart-coordination-profile'))link.remove();
        else link.textContent='Ver portfólio artístico ↗';
      }
      if(body.querySelector('[data-docente-profile]'))continue;
      const link=document.createElement('a');
      link.className='conhecaFonte';link.dataset.docenteProfile='1';link.href=href;link.textContent='Ver perfil docente ↗';
      link.setAttribute('aria-label','Ver perfil docente de '+name);
      (body.querySelector('.conhecaDesc')||body.querySelector('.conhecaRole')||body.querySelector('h3'))?.after(link);
    }
  }
  const school=document.querySelector('#conhecaNos');
  if(school)update(school);
  const modal=document.querySelector('#educart-formadores-modal .formadores-content');
  if(modal)new MutationObserver(()=>update(modal)).observe(modal,{childList:true});
})();


/* Escola · destaque do Curso Formador e acesso ao catálogo. */
(function(){'use strict';const portal=document.getElementById('portalView');if(!portal)return;const legacy=portal.querySelector('.catalogLanding');if(legacy){legacy.hidden=true;legacy.style.setProperty('display','none','important');}document.getElementById('educart-experiencias-formativas')?.remove();const stage=portal.querySelector('#rebornStage'),photo=stage?.querySelector('#rebornStagePhoto'),actions=stage?.querySelector('.rebornStageActions');if(stage&&photo&&actions){const coursePic=portal.querySelector('.schoolCourseCard .catBg')?.style.getPropertyValue('--pic');if(coursePic)photo.style.setProperty('background-image',coursePic,'important');else if(photo.style.backgroundImage.includes('corpoetico'))photo.style.removeProperty('background-image');photo.setAttribute('aria-label','Registro fotográfico da formação de atores EducART');stage.setAttribute('aria-label','Curso Formador de Atores — dois anos');stage.querySelector('h1').innerHTML='Formação de <em>Atores</em>';stage.querySelector('.rebornStageKicker').textContent='EDUCART · CURSO FORMADOR';stage.querySelector('.rebornStageContent>p').textContent='Dois anos de formação artística · quatro semestres · corpo docente EducART.';for(const b of actions.querySelectorAll('[data-school-original-cta]')){b.removeAttribute('data-school-original-cta');b.hidden=false;}actions.querySelector('.schoolAdditionalCTA')?.remove();const style=document.createElement('style');style.id='educart-school-catalog-cta';style.textContent="#portalView #rebornStage .school-cta-group{display:contents}\n@media(min-width:921px){#portalView #rebornStage .school-cta-group{display:block;width:max-content;max-width:100%}#portalView #rebornStage .school-cta-group .school-catalog-entry .schoolAdditionalCTA{width:100%}}\n#portalView #rebornStage .schoolAdditionalCTA{position:relative;isolation:isolate;overflow:hidden;display:inline-flex!important;align-items:center;justify-content:center;align-self:center;box-sizing:border-box;width:min(100%,340px);min-height:65px!important;padding:16px 26px!important;margin:12px auto 5px!important;border:1px solid #d99513!important;border-radius:999px!important;background:radial-gradient(ellipse at 28% 80%,#ffe575 0%,#ffd04a 24%,transparent 64%),linear-gradient(112deg,#ffbc32 0%,#de930a 50%,#8b4c04 100%)!important;color:#fff!important;font-size:clamp(16px,4.4vw,19px)!important;font-weight:850!important;letter-spacing:.015em;text-transform:none;text-shadow:0 1px 3px #583003,0 1px 1px #583003;box-shadow:inset 0 2px 4px #fff0c4b0,inset 0 -5px 7px #9d5d0595,0 5px 0 #8f5006,0 10px 23px #0007;animation:schoolCtaGlow 3.2s ease-in-out infinite;transition:filter .2s,transform .2s;cursor:pointer}\n#portalView #rebornStage .schoolAdditionalCTA::before{content:\"\";position:absolute;z-index:-1;pointer-events:none;top:2px;left:2px;right:2px;height:58%;border-radius:999px 999px 54% 45% / 999px 999px 34% 30%;background:linear-gradient(167deg,#fff2c265 0%,#ffd95b60 36%,#c4810960 67%,#67360665 100%);transform:rotate(2deg)}\n#portalView #rebornStage .schoolAdditionalCTA::after{content:\"\";position:absolute;z-index:-1;pointer-events:none;inset:3px 6px auto;height:2px;border-radius:50%;background:linear-gradient(90deg,transparent,#ffefbf9c 26%,#ffdc7290 60%,transparent)}\n#portalView #rebornStage .schoolAdditionalCTA:active{transform:translateY(3px);box-shadow:inset 0 2px 6px #78450480,0 2px 0 #8f5006,0 4px 10px #0006}\n#portalView #rebornStage .schoolAdditionalCTA:focus-visible{outline:3px solid #fff4db;outline-offset:5px}\n@keyframes schoolCtaGlow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.12) drop-shadow(0 0 9px #ffc63c65)}}\n@media(hover:hover){#portalView #rebornStage .schoolAdditionalCTA:hover{animation:none;filter:brightness(1.13)}}\n#portalView #rebornStage .school-catalog-entry{display:flex;justify-content:center;width:100%}#portalView #rebornStage .school-catalog-entry .schoolAdditionalCTA{margin:12px auto 5px!important} @media(prefers-reduced-motion:reduce){#portalView #rebornStage .schoolAdditionalCTA{animation:none;transition:none}}";document.head.append(style);const row=document.createElement('div');row.className='school-catalog-entry';const btn=document.createElement('button');btn.type='button';btn.className='rebornStageCTA schoolAdditionalCTA';btn.textContent='Formações Especiais';btn.dataset.catalogMode='formations';btn.setAttribute('aria-haspopup','dialog');btn.addEventListener('click',()=>window.educartOpenCatalog(btn));
row.append(btn);
style.textContent+=`
#portalView #rebornStage .school-cta-group{display:grid!important;grid-auto-rows:1fr;width:min(100%,610px);gap:clamp(7px,2vw,12px)}
#portalView #rebornStage .school-cta-group .school-catalog-entry .schoolAdditionalCTA{grid-column:1/-1;justify-self:center;width:calc((100% - clamp(7px,2vw,12px)) * .575)!important}
#portalView #rebornStage .school-cta-group .rebornStageActions,#portalView #rebornStage .school-cta-group .school-catalog-entry{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(7px,2vw,12px);width:100%;align-items:stretch!important}
#portalView #rebornStage .school-cta-group .rebornStageCTA{
 --door-top:#fff;--door-mid:#f3f4f6;--door-bottom:#d2d9e4;--door-edge:#fbfcff;--door-foot:#8997ab;--door-ink:#172033;
 position:relative;isolation:isolate;overflow:hidden;box-sizing:border-box;
 display:flex!important;width:100%!important;min-width:0;min-height:58px!important;
 margin:0!important;padding:10px 8px!important;border-radius:13px!important;
 border:1px solid var(--door-edge)!important;background:linear-gradient(167deg,var(--door-top) 0%,var(--door-mid) 42%,var(--door-bottom) 100%)!important;
 color:var(--door-ink)!important;text-shadow:0 -1px 0 var(--door-engrave-shadow,#241820),0 1px 0 var(--door-engrave-light,#ffffff46)!important;text-transform:none!important;letter-spacing:.005em!important;
 font:800 clamp(14px,3.85vw,19px)/1.13 system-ui,sans-serif!important;white-space:normal;text-wrap:balance;text-align:center;
 align-self:stretch;justify-content:center;align-items:center;animation:none!important;
 box-shadow:inset 0 1px 1px #fffc,inset 0 -2px 3px #0002,0 4px 0 var(--door-foot),0 8px 18px #0007!important;
 transition:transform .15s,filter .15s;
}
#portalView #rebornStage .school-cta-group #rebornHeroSignup{--door-top:#cf3446;--door-mid:#b51d31;--door-bottom:#9e1528;--door-edge:#f47480;--door-foot:#65101d;--door-ink:#fffdf9}
#portalView #rebornStage .school-cta-group #educart-school-about{--door-top:#246db4;--door-mid:#164e92;--door-bottom:#123670;--door-edge:#609fe0;--door-foot:#09274e;--door-ink:#fffdf9}
#portalView #rebornStage .school-cta-group .schoolAdditionalCTA{--door-top:#ffe69a;--door-mid:#f3c765;--door-bottom:#dba742;--door-edge:#ffe7a3;--door-foot:#986813;--door-ink:#312309;--door-engrave-shadow:#7d501c;--door-engrave-light:#fff1bb}
#portalView #rebornStage .school-cta-group .rebornStageCTA::before{
 content:"";position:absolute;inset:2px 4px auto;height:44%;z-index:-1;pointer-events:none;
 border-radius:10px 10px 55% 55%;background:linear-gradient(166deg,#fff3,transparent 75%);
 animation:none!important;transform:none;opacity:1;
}
#portalView #rebornStage .school-cta-group .rebornStageCTA::after{content:none!important}
#portalView #rebornStage .school-cta-group .rebornStageCTA:active{transform:translateY(2px);box-shadow:inset 0 1px 1px #fff8,0 2px 0 var(--door-foot),0 4px 10px #0007!important}
#portalView #rebornStage .school-cta-group .rebornStageCTA:focus-visible{outline:3px solid #fff4db;outline-offset:4px}
@media(hover:hover){#portalView #rebornStage .school-cta-group .rebornStageCTA:hover{filter:brightness(1.06)}}
@media(prefers-reduced-motion:reduce){#portalView #rebornStage .school-cta-group .rebornStageCTA{transition:none}}

#portalView #rebornStage .school-cta-group.school-mosaic{display:block!important;position:relative;isolation:isolate;height:clamp(124px,34vw,146px);overflow:hidden;border:1px solid #faf1d47a;border-radius:15px;background:#151926;box-shadow:0 4px 0 #0a0c14,0 9px 20px #0008}
#portalView #rebornStage .school-cta-group.school-mosaic .rebornStageActions,#portalView #rebornStage .school-cta-group.school-mosaic .school-catalog-entry{display:contents!important}
#portalView #rebornStage .school-cta-group.school-mosaic .rebornStageCTA,
#portalView #rebornStage .school-cta-group.school-mosaic .school-catalog-entry .schoolAdditionalCTA{position:absolute!important;inset:0;display:block!important;width:100%!important;height:100%!important;max-width:none!important;min-height:0!important;padding:0!important;border:0!important;border-radius:0!important;transform:none!important;box-shadow:none!important;cursor:pointer;background:radial-gradient(ellipse at var(--mosaic-x) var(--mosaic-y),#fff2 0,transparent 45%),linear-gradient(158deg,var(--door-top),var(--door-mid) 46%,var(--door-bottom))!important}
#portalView #rebornStage .school-cta-group.school-mosaic .rebornStageCTA::before{content:none!important}
#portalView #rebornStage .school-cta-group.school-mosaic #rebornHeroSignup{--mosaic-x:23%;--mosaic-y:27%;clip-path:url(#educart-mosaic-red)}
#portalView #rebornStage .school-cta-group.school-mosaic #educart-school-about{--mosaic-x:76%;--mosaic-y:27%;clip-path:url(#educart-mosaic-blue)}
#portalView #rebornStage .school-cta-group.school-mosaic .schoolAdditionalCTA{--mosaic-x:23%;--mosaic-y:81%;clip-path:url(#educart-mosaic-yellow)}
#portalView #rebornStage .school-cta-group.school-mosaic .rebornStageCTA > .mosaic-label{position:absolute;top:var(--mosaic-y);left:var(--mosaic-x);width:42%;max-width:15em;transform:translate(-50%,-50%);padding:3px 2px;line-height:1.15;pointer-events:none;background:none;box-shadow:none;border:0}
#portalView #rebornStage .school-cta-group.school-mosaic #educart-school-services{--mosaic-x:76%;--mosaic-y:81%;--door-top:#fff;--door-mid:#edf1f6;--door-bottom:#d1d9e5;--door-ink:#172033;--door-engrave-shadow:#687382;--door-engrave-light:#fff;clip-path:url(#educart-mosaic-white)}
#portalView #rebornStage .school-cta-group.school-mosaic .rebornStageCTA:focus-visible > .mosaic-label{outline:2px solid currentColor;outline-offset:1px;border-radius:6px}
#portalView #rebornStage .school-cta-group.school-mosaic .rebornStageCTA:active{filter:brightness(.88)}
#portalView #rebornStage .school-cta-group.school-mosaic .mosaic-seams{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}
`;const group=document.createElement('div');group.className='school-cta-group';actions.before(group);group.append(actions,row);
const service=document.createElement('button');
service.id='educart-school-services';service.type='button';service.className='rebornStageCTA schoolServicesCTA';
service.dataset.catalogMode='service';service.textContent='Serviços';service.setAttribute('aria-haspopup','dialog');
service.addEventListener('click',()=>{if(typeof window.educartOpenCatalog==='function'){window.educartOpenCatalog(service);}else{location.href='/escola/catalogo/?ver=servicos';}});
row.append(service);
const pieces=[actions.querySelector('#rebornHeroSignup'),actions.querySelector('#educart-school-about'),btn,service];
if(pieces.every(Boolean)){
 const colors=['red','blue','yellow','white'];
 const paths=['M0 0L0.5 0C0.492 0.054 0.512 0.135 0.502 0.181C0.497 0.22 0.509 0.236 0.523 0.222C0.56 0.167 0.574 0.228 0.566 0.27C0.58 0.316 0.554 0.375 0.521 0.323C0.505 0.306 0.495 0.339 0.5 0.37C0.51 0.428 0.497 0.508 0.501 0.55C0.439 0.573 0.37 0.539 0.309 0.551C0.286 0.56 0.27 0.547 0.278 0.522C0.307 0.484 0.289 0.437 0.247 0.45C0.207 0.427 0.18 0.455 0.209 0.518C0.217 0.541 0.202 0.554 0.178 0.548C0.131 0.567 0.064 0.525 0 0.55L0 0Z', 'M0.5 0L1 0L1 0.55C0.943 0.531 0.875 0.555 0.817 0.55C0.795 0.543 0.78 0.558 0.79 0.582C0.82 0.628 0.795 0.669 0.751 0.644C0.716 0.671 0.681 0.639 0.711 0.579C0.719 0.553 0.704 0.536 0.678 0.547C0.62 0.576 0.551 0.522 0.501 0.55C0.497 0.508 0.51 0.428 0.5 0.37C0.495 0.339 0.505 0.306 0.521 0.323C0.554 0.375 0.58 0.316 0.566 0.27C0.574 0.228 0.56 0.167 0.523 0.222C0.509 0.236 0.497 0.22 0.502 0.181C0.512 0.135 0.492 0.054 0.5 0Z', 'M0 0.55C0.064 0.525 0.131 0.567 0.178 0.548C0.202 0.554 0.217 0.541 0.209 0.518C0.18 0.455 0.207 0.427 0.247 0.45C0.289 0.437 0.307 0.484 0.278 0.522C0.27 0.547 0.286 0.56 0.309 0.551C0.37 0.539 0.439 0.573 0.501 0.55C0.512 0.597 0.487 0.657 0.498 0.698C0.503 0.726 0.489 0.749 0.477 0.734C0.447 0.683 0.433 0.736 0.438 0.775C0.425 0.818 0.448 0.872 0.476 0.825C0.488 0.81 0.497 0.829 0.499 0.862C0.492 0.901 0.506 0.961 0.5 1L0 1L0 0.55Z', 'M0.501 0.55C0.551 0.522 0.62 0.576 0.678 0.547C0.704 0.536 0.719 0.553 0.711 0.579C0.681 0.639 0.716 0.671 0.751 0.644C0.795 0.669 0.82 0.628 0.79 0.582C0.78 0.558 0.795 0.543 0.817 0.55C0.875 0.555 0.943 0.531 1 0.55L1 1L0.5 1C0.506 0.961 0.492 0.901 0.499 0.862C0.497 0.829 0.488 0.81 0.476 0.825C0.448 0.872 0.425 0.818 0.438 0.775C0.433 0.736 0.447 0.683 0.477 0.734C0.489 0.749 0.503 0.726 0.498 0.698C0.487 0.657 0.512 0.597 0.501 0.55Z'];
 const seam='M0.5 0C0.492 0.054 0.512 0.135 0.502 0.181C0.497 0.22 0.509 0.236 0.523 0.222C0.56 0.167 0.574 0.228 0.566 0.27C0.58 0.316 0.554 0.375 0.521 0.323C0.505 0.306 0.495 0.339 0.5 0.37C0.51 0.428 0.497 0.508 0.501 0.55C0.512 0.597 0.487 0.657 0.498 0.698C0.503 0.726 0.489 0.749 0.477 0.734C0.447 0.683 0.433 0.736 0.438 0.775C0.425 0.818 0.448 0.872 0.476 0.825C0.488 0.81 0.497 0.829 0.499 0.862C0.492 0.901 0.506 0.961 0.5 1M0 0.55C0.064 0.525 0.131 0.567 0.178 0.548C0.202 0.554 0.217 0.541 0.209 0.518C0.18 0.455 0.207 0.427 0.247 0.45C0.289 0.437 0.307 0.484 0.278 0.522C0.27 0.547 0.286 0.56 0.309 0.551C0.37 0.539 0.439 0.573 0.501 0.55C0.551 0.522 0.62 0.576 0.678 0.547C0.704 0.536 0.719 0.553 0.711 0.579C0.681 0.639 0.716 0.671 0.751 0.644C0.795 0.669 0.82 0.628 0.79 0.582C0.78 0.558 0.795 0.543 0.817 0.55C0.875 0.555 0.943 0.531 1 0.55';
 group.insertAdjacentHTML('beforeend','<svg class="mosaic-seams" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs>'+paths.map((path,i)=>'<clipPath id="educart-mosaic-'+colors[i]+'" clipPathUnits="objectBoundingBox"><path d="'+path+'"/></clipPath>').join('')+'</defs><path d="'+seam+'" vector-effect="non-scaling-stroke" fill="none" stroke="#12111b" stroke-width="2" stroke-opacity=".84"/><path d="'+seam+'" vector-effect="non-scaling-stroke" fill="none" stroke="#fff5dd" stroke-width=".65" stroke-opacity=".44"/></svg>');
 pieces.forEach(piece=>{
  const label=document.createElement('span');label.className='mosaic-label';
  label.append(...piece.childNodes);piece.append(label);
 });
 group.classList.add('school-mosaic');
}
}})();

/* EducART · rota canônica de catálogo, mantendo os antigos links do acervo. */
(function(){'use strict';if(/^\/escola\/experiencias-formativas(?:\/index\.html|\/)?$/.test(location.pathname)){location.replace('/escola/catalogo/'+location.search+location.hash);return;}if(!document.getElementById('portalView'))return;document.addEventListener('click',function(e){const a=e.target.closest('a[data-conheca-catalogo]');if(!a)return;e.preventDefault();e.stopImmediatePropagation();window.educartOpenCatalog(a);},true);})();

/* EducART · catálogo compacto, com detalhe no mesmo diálogo. */
(function(){
'use strict';
const catalogPath='/escola/catalogo/';
let dialog,toolbar,back,close,grid,frame,status,opener,lastCard,bodyOverflow,request,displayedMode,requestedMode='formations',generation=0;
const pathFor=mode=>mode==='service'?catalogPath+'?ver=servicos':catalogPath;
const labelFor=mode=>mode==='service'?'Serviços':'Formações Especiais';
const showcaseCss=`
.educart-showcase{display:grid;gap:16px;max-width:1040px;margin:0 auto;padding-bottom:12px;color:#f8f3ec;font-family:system-ui,sans-serif}
.educart-showcase .showcase-hero{display:grid;align-items:end;position:relative;isolation:isolate;min-height:clamp(230px,30dvh,345px);overflow:hidden;border-radius:14px;border:1px solid #b3925954;background:#11141a}
.educart-showcase .showcase-hero::before,.educart-showcase .showcase-hero::after{content:'';inset:0;position:absolute;z-index:-1}
.educart-showcase .showcase-hero::before{background:url('/og/escola/curso-formador.jpg') center 39% / cover no-repeat}
.educart-showcase .showcase-hero::after{background:linear-gradient(90deg,#090b10fa 0%,#090b10df 30%,#090b1060 68%,#090b100c 100%),linear-gradient(0deg,#090b10dc 0%,transparent 64%)}
.educart-showcase .showcase-content{padding:clamp(16px,4vw,40px);max-width:545px}
.educart-showcase .showcase-kicker{margin:0 0 4px;color:#ffdb91;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.13em}
.educart-showcase .showcase-hero h2{margin:0;color:#fff7e9;font:750 clamp(27px,5.6vw,52px)/1.01 Georgia,serif;text-wrap:balance;text-shadow:0 2px 12px #000}
.educart-showcase .showcase-meta{margin:9px 0 0;color:#ffe0a2;font-size:clamp(11px,2.5vw,14px);font-weight:750}
.educart-showcase .showcase-description{margin:6px 0 11px;max-width:37ch;color:#fff8ef;font-size:clamp(12px,2.6vw,15px);line-height:1.4}
.educart-showcase .showcase-enroll{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:7px 14px;border:1px solid #e2bb6d80;border-radius:9px;background:linear-gradient(164deg,#ffffff21,transparent 52%),linear-gradient(180deg,#272a30db,#10131bea 60%,#0b0e15f0);box-shadow:inset 0 1px 0 #fff4,inset 0 -2px 2px #0008,0 3px 0 #08090e,0 8px 14px #0007;backdrop-filter:blur(12px);color:#ffda7a;text-shadow:0 -1px 0 #000,0 1px 0 #fff1ba55;text-decoration:none;font:800 13px/1.2 system-ui}
.educart-showcase .showcase-enroll:focus-visible{outline:2px solid #ffdb72;outline-offset:3px}
.educart-showcase .showcase-enroll:active{transform:translateY(2px)}
.educart-showcase .showcase-shelf h3{margin:0 0 6px;color:#fff4e4;font:750 clamp(15px,3vw,18px)/1.2 system-ui}
.educart-showcase .showcase-shelf[data-status='active'] h3{margin-bottom:8px;color:#ffdfa1;font:700 clamp(21px,4.3vw,27px)/1.1 Georgia,'Times New Roman',serif;letter-spacing:-.015em}
.educart-showcase .showcase-shelf .exp-index{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0;padding:0}
.educart-showcase .showcase-shelf .exp-cover{position:relative;isolation:isolate;overflow:hidden;height:auto;aspect-ratio:2 / 1}
.educart-showcase .showcase-shelf .exp-cover img{position:absolute;inset:0;height:100%;width:100%;object-fit:cover}
#educart-catalog-dialog .educart-showcase .showcase-shelf:not([data-status="service"]) .exp-cover{display:block;width:100%;min-width:0;height:auto;aspect-ratio:16 / 10}
#educart-catalog-dialog .educart-showcase .showcase-shelf:not([data-status="service"]) .exp-cover img{position:absolute;display:block;inset:0;width:100%!important;max-width:none!important;height:100%!important;max-height:none!important;margin:0!important;padding:0!important;border:0;object-fit:cover!important;object-position:50% var(--catalog-focus,50%)!important}

#educart-catalog-dialog[data-view="grid"]{width:min(1000px,calc(100% - 20px));background:linear-gradient(165deg,#171c27,#080b12 48%)}
#educart-catalog-dialog[data-view="grid"] .catalog-grid{padding-inline:clamp(9px,2vw,22px)}
@media(min-width:620px){.educart-showcase .showcase-shelf .exp-index{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:540px){
 .educart-showcase{gap:13px}
 .educart-showcase .showcase-hero{min-height:310px}
 .educart-showcase .showcase-hero::before{background-position:47% top}
 .educart-showcase .showcase-hero::after{background:linear-gradient(0deg,#090b10 4%,#090b10df 39%,#090b1060 69%,transparent 95%)}
}
.educart-showcase .showcase-shelf[data-status='service'] h3{margin-bottom:8px;color:#ffdfa1;font:700 clamp(21px,4.3vw,27px)/1.1 Georgia,serif}
.educart-showcase .showcase-shelf[data-status='service'] .exp-index{grid-template-columns:repeat(2,minmax(0,1fr))}
.educart-showcase .showcase-shelf .exp-tile-body strong{overflow-wrap:anywhere}

`;
function makeShowcase(nav,mode='formations'){
 if(!nav||nav.classList.contains('educart-showcase'))return nav;
 if(!document.getElementById('educart-showcase-css')){
  const style=document.createElement('style');style.id='educart-showcase-css';style.textContent=showcaseCss;document.head.append(style);
 }
 const tiles=Array.from(nav.querySelectorAll('a.exp-tile'));
 nav.classList.replace('exp-index','educart-showcase');
 const hero=document.createElement('section');hero.className='showcase-hero';hero.setAttribute('aria-labelledby','showcase-formador');
 hero.innerHTML='<div class="showcase-content"><p class="showcase-kicker">Em destaque na EducART</p><h2 id="showcase-formador">Curso Formador de Atores</h2><p class="showcase-meta">2 anos · 4 semestres · Salvador · R$ 320/mês</p><p class="showcase-description">Da sala de aula ao palco: um percurso de formação artística com o corpo docente da EducART.</p><a class="showcase-enroll" href="/escola/curso-formador/">Conhecer o Curso Formador</a></div>';
 hero.querySelector('a').addEventListener('click',e=>{
  const signup=document.getElementById('rebornHeroSignup');
  if(!signup||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(dialog?.open){dialog.addEventListener('close',()=>signup.click(),{once:true});dialog.close();}
  else signup.click();
 });
 const dateOf=tile=>tile.querySelector('time[datetime]')?.dateTime.slice(0,10)||'';
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bahia',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const today=['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-');
 const dateRank=d=>!d?1:d>=today?0:2;
 const byDate=(a,b)=>{
  const x=dateOf(a),y=dateOf(b),rank=dateRank(x)-dateRank(y);
  return rank||(dateRank(x)===2?y.localeCompare(x):x.localeCompare(y));
 };
 const showServices=mode==='service',key=showServices?'service':'active';
 const row=tiles.filter(t=>(t.dataset.catalogStatus==='service')===showServices).sort(byDate);
 const shelf=document.createElement('section');shelf.className='showcase-shelf';shelf.dataset.status=key;
 const h=document.createElement('h3');h.textContent=labelFor(mode);
 const track=document.createElement('div');track.className='exp-index';track.append(...row);
 shelf.append(h,track);
 if(showServices){
  const intro=document.createElement('p');intro.className='showcase-meta';intro.style.margin='0 0 8px';intro.textContent='Dia de Foto e Audiovisual · Oficina de Atores Salvador';h.after(intro);
 }
 const content=showServices?[shelf]:[hero,shelf];
 nav.setAttribute('aria-label',labelFor(mode));nav.replaceChildren(...content);
 return nav;
}
if(/^\/escola\/catalogo(?:\/index\.html|\/)?$/.test(location.pathname))makeShowcase(document.querySelector('nav.exp-index'),new URLSearchParams(location.search).get('ver')==='servicos'?'service':'formations');

const css=`
#educart-catalog-dialog{color:#f8f3ec;background:linear-gradient(150deg,#172235,#101827 54%);border:1px solid #485871;border-radius:16px;padding:0;width:min(674px,calc(100vw - 20px));max-width:none;max-height:92dvh;overflow:hidden;box-shadow:0 24px 88px #000c}
#educart-catalog-dialog::backdrop{background:#050810b8}
#educart-catalog-dialog[open]{display:flex;flex-direction:column}
#educart-catalog-dialog[open][data-view="detail"]{width:min(900px,calc(100vw - 20px));height:min(800px,92dvh)}
#educart-catalog-dialog [hidden]{display:none!important}
#educart-catalog-dialog .catalog-toolbar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 7px;min-height:44px}
#educart-catalog-dialog .catalog-toolbar button{appearance:none!important;color:#f8f3ec;background:transparent!important;border:0!important;border-radius:9px;box-shadow:none!important;height:44px;min-height:44px;padding:0!important;font:700 14px system-ui;cursor:pointer;display:flex;align-items:center;justify-content:center;transform:none!important}
#educart-catalog-dialog .catalog-toolbar button::before,#educart-catalog-dialog .catalog-toolbar button::after{display:none!important;content:none!important}
#educart-catalog-dialog .catalog-toolbar button>span{display:flex;align-items:center;justify-content:center;height:32px;padding:0 10px;border:1px solid #596b86;border-radius:9px;background:linear-gradient(160deg,#33445f,#1c2a40 78%);box-shadow:0 2px 3px #050a12aa,inset 0 1px 0 #ffffff17;box-sizing:border-box;transform:none!important}
#educart-catalog-dialog .catalog-close{margin-left:auto;min-width:44px;width:44px}
#educart-catalog-dialog .catalog-close>span{width:32px;padding:0;font:650 22px/1 system-ui}
#educart-catalog-dialog button:focus-visible,#educart-catalog-dialog a:focus-visible{outline:2px solid #ffdb72;outline-offset:-3px}
#educart-catalog-dialog .catalog-grid{min-height:0;overflow:auto;overscroll-behavior:contain;padding:0 10px 10px}
#educart-catalog-dialog .exp-index{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0;padding:0}
#educart-catalog-dialog .exp-tile{display:grid;grid-template-rows:auto 1fr;color:#f8f3ec;text-decoration:none;min-width:0;border:1px solid #4e5d76;border-radius:10px;background:linear-gradient(160deg,#253650,#18243a);box-shadow:0 1px 3px #060b13aa;overflow:hidden}
#educart-catalog-dialog .exp-cover{background:linear-gradient(145deg,#2b3f5d,#182539);height:clamp(56px,10.4dvh,86px);position:relative;isolation:isolate;overflow:hidden}
#educart-catalog-dialog .exp-cover img{display:block;width:100%;height:100%;object-fit:cover;object-position:center var(--catalog-focus,50%)}
#educart-catalog-dialog .exp-tile[data-catalog-status="formulation"] img{filter:grayscale(1)}
#educart-catalog-dialog .exp-tile[data-catalog-status="soon"] img,#educart-catalog-dialog .exp-tile[data-catalog-status="active"] img{filter:none}
#educart-catalog-dialog .exp-tile-body{display:grid;place-items:center;min-height:43px;padding:4px 6px;text-align:center;font:750 clamp(12px,3.35vw,15px)/1.18 system-ui}
#educart-catalog-dialog .exp-tile-body strong{overflow-wrap:anywhere}
#educart-catalog-dialog .exp-tile-meta{display:grid;gap:2px;margin:2px 0 0;color:#ffe0a2;font:650 clamp(11px,2.7vw,13px)/1.3 system-ui}
#educart-catalog-dialog .exp-tile[data-catalog-status="active"] .exp-tile-body{align-content:start;gap:4px;padding:7px 6px}
#educart-catalog-dialog .exp-cover .catalog-soon{position:absolute;z-index:2;inset:5px 5px auto auto;pointer-events:none;white-space:nowrap;font:750 10px/1.15 system-ui;border:1px solid #8895aa;border-radius:999px;padding:3px 6px;background:#101928f5;color:#e5eaf3;box-shadow:0 1px 5px #0009}
#educart-catalog-dialog .exp-tile[data-catalog-status="active"] .catalog-soon{color:#c0f1c4;border-color:#79b483}
#educart-catalog-dialog .exp-tile[data-catalog-status="soon"] .catalog-soon{color:#ffe3a6;border-color:#dbaf58}
#educart-catalog-dialog .exp-tile[data-catalog-status="formulation"] .catalog-soon{color:#dce3ef}
@media(min-width:680px){
 #educart-catalog-dialog .exp-index{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
 #educart-catalog-dialog .exp-cover{height:82px}
 #educart-catalog-dialog .exp-tile-body{min-height:48px;font-size:14px}
}
#educart-catalog-dialog .catalog-status{margin:4px 6px;color:#f8f3ec;font:14px system-ui}
#educart-catalog-dialog .catalog-frame{flex:1;min-height:0;width:100%;border:0;background:#080d17}
`;
function build(){
 const style=document.createElement('style');style.textContent=css;document.head.append(style);
 dialog=document.createElement('dialog');dialog.id='educart-catalog-dialog';dialog.setAttribute('aria-label','Formações e Serviços');dialog.dataset.view='grid';
 dialog.innerHTML='<div class="catalog-toolbar"><button type="button" class="catalog-back" hidden><span>← Voltar</span></button><button type="button" class="catalog-close" aria-label="Fechar formações e serviços"><span aria-hidden="true">×</span></button></div><div class="catalog-grid"></div><iframe class="catalog-frame" hidden title="Detalhes"></iframe>';
 document.body.append(dialog);toolbar=dialog.querySelector('.catalog-toolbar');back=toolbar.querySelector('.catalog-back');close=toolbar.querySelector('.catalog-close');grid=dialog.querySelector('.catalog-grid');frame=dialog.querySelector('iframe');status=document.createElement('p');status.className='catalog-status';status.setAttribute('role','status');status.hidden=true;status.textContent='Carregando a formação…';toolbar.after(status);
 back.addEventListener('click',()=>showGrid(true));close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog&&e.offsetX<0)dialog.close();});
 dialog.addEventListener('close',()=>{document.body.style.overflow=bodyOverflow||'';showGrid(false);opener?.focus({preventScroll:true});});
 grid.addEventListener('click',e=>{const tile=e.target.closest('a.exp-tile');if(!tile||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();showDetail(tile);});
 frame.addEventListener('load',()=>{
  if(dialog.dataset.view!=='detail'||frame.getAttribute('src')==='about:blank')return;
  let doc;try{doc=frame.contentDocument;}catch{}
  if(!doc?.documentElement){frame.style.visibility='visible';return;}
  doc.documentElement.setAttribute('data-educart-catalog-embed','');
  const style=doc.createElement('style');style.id='educart-catalog-embed-style';style.textContent=`
    [data-educart-catalog-embed]{scroll-behavior:auto!important}
    [data-educart-catalog-embed] body{margin:0!important;padding-bottom:0!important}
    [data-educart-catalog-embed] :is(header.top,nav.educart-areas-v231,nav[aria-label="Áreas da EducART"],.catalog-profile-back,.formation-crumb,footer.footer){display:none!important}
    [data-educart-catalog-embed] main.shell{padding:10px 12px 24px!important;margin:auto!important;max-width:100%!important}
    html[data-educart-catalog-embed] .formation-summary-sheet .fss-actions,html[data-educart-catalog-embed] .formation-summary-sheet .fss-actions[data-fss-shared-actions]{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important}
    [data-educart-catalog-embed] .fss-actions [data-catalog-share]{display:inline-grid!important;place-items:center!important;min-width:44px!important;width:44px!important;height:44px!important;min-height:44px!important;padding:0!important;flex:none!important}
    [data-educart-catalog-embed] .fss-actions [data-catalog-share] svg{display:block!important;width:19px;height:19px;pointer-events:none}
    [data-educart-catalog-embed] .fss-actions :is(.btn.interest,[data-guide-interest]){min-height:44px!important}
    @media(max-width:500px){[data-educart-catalog-embed] .formation-summary-sheet .fss-photo{height:auto!important;aspect-ratio:1 / 1;object-fit:cover!important;object-position:center!important;background:#101827}}
  `;doc.head.append(style);
  for(const button of doc.querySelectorAll('.fss-actions :is(#share-formation,[data-fss-corpo-share])')){
   button.setAttribute('data-catalog-share','');
   button.setAttribute('aria-label','Compartilhar formação');
   button.setAttribute('title','Compartilhar formação');
   button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.7 10.5l6.6-4m-6.6 7l6.6 4"/></svg>';
  }
  try{const child=frame.contentWindow;if(!child.location.hash&&/^\/escola\/catalogo\//.test(child.location.pathname))child.scrollTo(0,0);}catch(_){}
  doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&!doc.querySelector('dialog[open]'))showGrid(true);});
  frame.style.visibility='visible';status.hidden=true;
 });
}
function showGrid(focus){
 dialog.dataset.view='grid';back.hidden=true;status.hidden=true;frame.hidden=true;frame.style.visibility='hidden';frame.src='about:blank';grid.hidden=false;
 if(focus)(lastCard||grid.querySelector('a')||close).focus({preventScroll:true});
}
function showDetail(tile){
 const url=new URL(tile.href,location.href);
 if(url.origin!==location.origin||!url.pathname.startsWith('/escola/'))return;
 const isCorpo=/^\/escola\/formacoes-adicionais\/corpoetico\/?$/.test(url.pathname);
 const isFernando=/^\/escola\/catalogo\/(?:interpretacao-teatral|palhaco-para-cena)\/?$/.test(url.pathname);
 const guide=isCorpo?document.getElementById('formation-guide'):isFernando?document.getElementById('fernando-guide'):null;
 const launch=isCorpo?window.openCorpoEticoGuide:isFernando?window.openFernandoGuide:null;
 if(guide&&typeof launch==='function'){
  const trigger=opener;
  dialog.addEventListener('close',()=>{
   guide.addEventListener('close',()=>{
    window.educartOpenCatalog(trigger);
    tile.focus({preventScroll:true});
   },{once:true});
   launch(trigger);
  },{once:true});
  dialog.close();
  return;
 }
 lastCard=tile;dialog.dataset.view='detail';grid.hidden=true;back.hidden=false;status.hidden=false;frame.hidden=false;frame.style.visibility='hidden';frame.title=tile.querySelector('strong')?.textContent||'Detalhes';frame.src=url.pathname+url.search+url.hash;back.focus({preventScroll:true});
}
async function fill(mode,token){
 const response=await fetch(catalogPath,{credentials:'same-origin'});if(!response.ok)throw Error('catálogo indisponível');
 const doc=new DOMParser().parseFromString(await response.text(),'text/html');const nav=doc.querySelector('nav.exp-index');if(!nav?.querySelector('a.exp-tile'))throw Error('grade indisponível');
 nav.querySelectorAll('.exp-tile').forEach(tile=>{
  const cover=tile.querySelector('.exp-cover'), badge=tile.querySelector('.catalog-soon');
  if(cover&&badge){badge.removeAttribute('style');cover.append(badge);}
  if(tile.dataset.catalogStatus!=='active')tile.querySelectorAll('.exp-tile-body > span').forEach(x=>x.remove());
 });
 nav.querySelectorAll('img').forEach(img=>{img.removeAttribute('onerror');img.loading='eager';});
 const compact=document.importNode(nav,true);compact.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.hidden=true;},{once:true}));
 if(token!==generation)return;grid.replaceChildren(makeShowcase(compact,mode));displayedMode=mode;
}
window.educartOpenCatalog=function(button){
 if(!dialog)build();if(dialog.open)return;opener=button;lastCard=null;bodyOverflow=document.body.style.overflow;
 const mode=button?.dataset?.catalogMode==='service'?'service':'formations';requestedMode=mode;
 dialog.setAttribute('aria-label',labelFor(mode));close.setAttribute('aria-label','Fechar '+labelFor(mode).toLowerCase());
 document.body.style.overflow='hidden';dialog.showModal();close.focus({preventScroll:true});
 if(displayedMode===mode&&grid.querySelector('a.exp-tile'))return;
 const token=++generation;displayedMode=null;
 grid.innerHTML='<p class="catalog-status" role="status">Carregando…</p>';
 request=fill(mode,token).catch(()=>{
  if(token===generation)grid.innerHTML='<p class="catalog-status">Não foi possível carregar. <a href="'+pathFor(mode)+'">Abrir '+labelFor(mode).toLowerCase()+'</a></p>';
 }).finally(()=>{if(token===generation)request=null;});
};
})();


/* Escola: menos teto no mobile, poltronas ainda na primeira tela. */
(function(){'use strict';
 if(!document.getElementById('rebornStage'))return;
 const style=document.createElement('style');style.id='educart-school-first-screen';
 style.textContent=`@media(max-width:760px){
 #portalView #rebornStage{height:auto!important;min-height:0!important}
 #portalView #rebornStage .rebornStageContent{padding-top:clamp(100px,calc(100svh - 550px),165px)!important;padding-bottom:14px!important}
 #portalView #rebornStage #rebornStagePhoto{background-position:center bottom!important;background-size:auto calc(100% + clamp(54px,15vw,82px))!important}
 #portalView .stageTheaterBreak{height:clamp(68px,12svh,106px)}
 #portalView .stageTheaterSeats{background-position:center,center bottom}
 }`;
 document.head.append(style);
})();

/* Escola: dúvidas após as poltronas, sem atalho na barra do topo. */
(()=>{
 if(!/^\/escola(?:\/index\.html|\/)?$/.test(location.pathname))return;
 const portal=document.getElementById('portalView'),faq=document.getElementById('duvidasInline');
 const seats=portal?.querySelector('.stageTheaterBreak');
 if(!portal||!faq||!seats)return;
 const help=portal.querySelector('.navOrbitTop [data-nav="Dúvidas"]')||document.querySelector('.navOrbitTop [data-nav="Dúvidas"]');
 if(help){help.hidden=true;help.style.setProperty('display','none','important');}
 const orbit=help?.closest('.navOrbitTop');if(orbit&&!Array.from(orbit.querySelectorAll('button,a')).some(x=>x!==help&&x.getClientRects().length)){orbit.hidden=true;orbit.style.setProperty('display','none','important');}
 const footer=document.createElement('section');footer.className='school-faq-end';footer.setAttribute('aria-label','Ajuda sobre a Escola');
 const opener=document.createElement('button');opener.type='button';opener.className='school-faq-toggle';opener.innerHTML='<span aria-hidden="true">?</span> Dúvidas frequentes';
 opener.setAttribute('aria-controls','duvidasInline');opener.setAttribute('aria-expanded','false');
 const data=[
 ['Qual é a diferença entre o Curso Formador e as Formações Especiais?','O Curso Formador de Atores é o percurso de dois anos, dividido em quatro semestres, com vários professores. As Formações Especiais são encontros com tema próprio e têm data, duração, requisitos e valores informados na ficha de cada formação.'],
 ['Quanto custa o Curso Formador?','A mensalidade é de R$ 320, e a matrícula custa R$ 50. A aula experimental custa R$ 50. A equipe confirma os horários e a disponibilidade da turma antes do pagamento.'],
 ['Preciso estar no Curso Formador pra participar de uma Formação Especial?','Não necessariamente. Confira os requisitos de idade, experiência, vagas e valores na ficha da formação. Participar de uma Formação Especial não dá matrícula automática no Curso Formador.'],
 ['Como vejo as próximas Formações Especiais?','Toque no botão amarelo da Escola. As formações aparecem por data, e as que ainda não foram confirmadas são indicadas na ficha. Confira a data, o local e o horário antes de se organizar.'],
 ['Demonstrar interesse já garante vaga?','Não. No Curso Formador, você responde à ficha e segue para atendimento pelo WhatsApp. Nas Formações Especiais, o botão da ficha orienta o próximo passo. Em ambos os casos, é a equipe que confirma a inscrição e a vaga.'],
 ['O curso garante o registro profissional de ator (DRT)?','O registro não é automático. Ele é concedido pelo Ministério do Trabalho e Emprego, mediante solicitação e análise da documentação. Antes de se matricular com esse objetivo, peça à equipe de Salvador a orientação atual sobre o documento entregue e como solicitar o registro.'],
 ['Onde vejo os serviços de fotos e vídeo para portfólio?','Na Escola, toque no botão branco Serviços. Lá você encontra as opções de foto e vídeo para portfólio e o valor de cada atendimento.']
 ];
 faq.replaceChildren();
 const title=document.createElement('h2');title.id='duvidasTitle';title.tabIndex=-1;title.textContent='Dúvidas frequentes';faq.append(title);
 for(const [q,a] of data){const d=document.createElement('details'),qel=document.createElement('summary'),ans=document.createElement('p');qel.textContent=q;ans.textContent=a;d.append(qel,ans);faq.append(d);}
 const sources=document.createElement('p'), official=document.createElement('a');official.href='https://www.gov.br/pt-br/servicos/registrar-se-como-profissional-para-atividades-exigidas-em-lei';official.target='_blank';official.rel='noopener noreferrer';official.textContent='Orientação oficial sobre registro profissional ↗';sources.append(official);faq.append(sources);
 const style=document.createElement('style');
 style.textContent=`
#portalView .school-faq-end{width:min(100%,900px);box-sizing:border-box;margin:18px auto 0;padding:0 14px 22px;text-align:center}
#portalView .school-faq-end .school-faq-toggle{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:50px;padding:9px 17px;color:#fff4df;background:linear-gradient(#29354c,#151e30);border:1px solid #caad77;border-radius:13px;box-shadow:inset 0 1px #ffe4a655,0 4px #0d1120;font:760 15px/1.2 system-ui,sans-serif;cursor:pointer}
.school-faq-toggle span{display:grid;place-items:center;border:1px solid #e4c794;border-radius:50%;height:28px;width:28px;color:#ffe1a4;font-size:21px}
#portalView .school-faq-end .conhecaFAQ{display:block;text-align:left;background:#0e1523;padding:clamp(12px,3vw,25px);border:1px solid #8b714e;border-radius:13px;margin:15px 0 0;scroll-margin-top:12px}
#portalView .school-faq-end .conhecaFAQ[hidden]{display:none!important}
#portalView .school-faq-end .conhecaFAQ h2{font-size:clamp(23px,6vw,39px);margin:0 0 11px}
.school-faq-end a{color:#ffe1a4}
`;
 document.head.append(style);footer.append(opener,faq);seats.parentElement.append(footer);
 opener.addEventListener('click',()=>{faq.hidden=!faq.hidden;opener.setAttribute('aria-expanded',String(!faq.hidden));if(!faq.hidden){title.focus({preventScroll:true});faq.scrollIntoView({block:'nearest'});}});
})();

