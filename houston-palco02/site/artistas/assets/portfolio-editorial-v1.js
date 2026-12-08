(() => {
  'use strict';
  const main = document.querySelector('main.shell');
  const profile = main?.querySelector(':scope > .profile');
  const head = profile?.querySelector(':scope > .profile-head');
  const names = head?.querySelector(':scope > .names');
  const headline = names?.querySelector('h1');
  const tabs = main?.querySelector('.u-tabs');
  const overview = main?.querySelector('#u-overview,#u-geral');
  if (!headline || !tabs || !overview) return; // Preserve redirects or pages that aren't profiles.
  const institutional = Boolean(main.dataset.educartInstitutionalProfile) || location.pathname.includes('/escola/docentes/');
  const norm = text => (text || '').replace(/\s+/g, ' ').trim();
  const placeholder = /^(?:a complementar|aguard(?:a|ando)|(?:biografia|perfil|release|fotografias|v[ií]deos) (?:ainda )?n[aã]o (?:cadastrad[oa]s?|informad[oa]s?|dispon[ií]ve[il]s?))/i;
  const ownPilot = profile.classList.contains('ped-editor-hero');
  const shortBio = text => {
    text = norm(text);
    if (!text || placeholder.test(text)) return '';
    const first = text.match(/^.{32,150}?[.!?](?:\s|$)/u)?.[0]?.trim() || text;
    return first.length <= 147 ? first : first.slice(0, 143).replace(/\s+\S*$/, '').trimEnd() + '…';
  };
  const paragraph = overview.querySelector('.cast-overview-bio');
  const label = names.querySelector(':scope > .note,:scope > .eyebrow');
  const role = names.querySelector(':scope > p:not(.u-intro):not(.lead)');
  const moveToPanel = (href, callback) => {
    const pane = main.querySelector(href);
    const activeTab = tabs.querySelector('[aria-controls="' + pane?.id + '"]');
    if (!pane || !activeTab) return;
    activeTab.click();
    const heading = pane.querySelector('h2');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
    pane.scrollIntoView({block:'start'});
    if (callback) callback();
  };
  const hasMaterial = (id) => {
    const pane = main.querySelector('#u-' + id);
    if (!pane) return false;
    if (pane.querySelector('img:not([src=""]),iframe,a[href]:not([href="#"]),[data-youtube],[data-drive],[data-play-video]')) return true;
    return [...pane.children].some(el => !el.matches('h2,.cast-curriculum-pending') && norm(el.textContent).length >= 24 && !placeholder.test(norm(el.textContent)));
  };
  document.body.classList.add('ped-editorial');
  profile.classList.add('ped-editor-hero');
  if (!profile.id) profile.id = 'ped-editor-hero';
  if (!tabs.id) tabs.id = 'ped-editor-tabs';

  if (!ownPilot) {
    const name = norm(headline.textContent);
    if (!label) {
      const kicker = document.createElement('span');
      kicker.className = 'note ped-editor-kicker';
      kicker.textContent = institutional ? 'Formação teatral · EducART' : 'Portfólio artístico · EducART';
      headline.before(kicker);
    } else label.classList.add('ped-editor-kicker');
    if (role) role.classList.add('ped-editor-role');
    const summary = shortBio(paragraph?.textContent);
    if (summary && summary !== norm(role?.textContent)) {
      const p = document.createElement('p');
      p.className = 'ped-editor-summary';
      p.textContent = summary;
      (role || headline).after(p);
    }
    const cover = profile.previousElementSibling;
    if (cover?.classList.contains('cover') && !cover.querySelector('img,video,iframe,a')) cover.hidden = true;
    let portrait = head.querySelector(':scope > .avatar');
    if (!portrait) {
      portrait = document.createElement('figure');
      portrait.className = 'avatar';
      names.before(portrait);
    }
    const img = portrait.querySelector('img');
    let initials = portrait.querySelector('.initials');
    if (!initials) {
      initials = document.createElement('span');
      initials.className = 'initials';
      initials.textContent = name.split(/\s+/).filter(Boolean).slice(0,2).map(x => [...x][0]).join('').toUpperCase();
      portrait.append(initials);
    }
    initials.setAttribute('aria-label','Retrato individual não disponível');
    initials.hidden = Boolean(img?.getAttribute('src'));
    if (img) {
      const onError = () => { img.hidden = true; initials.hidden = false; };
      img.addEventListener('error', onError, {once:true});
      if (img.complete && img.naturalWidth === 0) onError();
    }
    let actions = profile.querySelector(':scope > .profile-actions');
    if (!actions) { actions = document.createElement('div'); actions.className = 'profile-actions'; }
    const share = actions.querySelector('button#share') || Array.from(actions.querySelectorAll('button')).find(button => /compartilhar/i.test(button.textContent));
    if (share) {
      if (!share.id && !document.getElementById('share')) share.id = 'share';
      share.classList.remove('btn','btn-primary','btn-secondary');
      share.classList.add('ped-editor-share'); share.textContent='Compartilhar';
    }
    for (const back of actions.querySelectorAll('a[href="/artistas/"],a[href="/artistas/todos/"],a[href="/?area=escola"]')) {
      back.classList.remove('btn','btn-primary','btn-secondary');
      back.classList.add('ped-editor-back');
      back.textContent = back.getAttribute('href') === '/?area=escola' ? 'Voltar à Escola' : 'Ver outros artistas';
    }
    const available = institutional ? [['historico','Ver qualificações'],['videos','Ver vídeos'],['creditos','Ver trabalhos']] :
      [['creditos','Ver trabalhos'],['videos','Ver vídeos'],['photos','Ver fotos'],['historico','Ver currículo']];
    const pick = available.find(([id]) => main.querySelector('#u-tab-' + id) && hasMaterial(id));
    if (pick) {
      const [id, text] = pick;
      const cta = document.createElement('a');
      cta.className='ped-editor-work-link';
      cta.href='#'+id;
      cta.textContent=text+' ↓';
      cta.addEventListener('click', e => { e.preventDefault(); moveToPanel('#u-'+id); });
      actions.prepend(cta);
    }
    if (actions.children.length) names.append(actions);
    const badges = profile.querySelector(':scope > .u-badges');
    if (badges) {
      badges.classList.add('u-portfolio-meta');
      overview.append(badges);
    }
  }
  // Same visual slots for the editorial pilot, full and legacy profiles.
  profile.classList.add('edu-profile-standard');
  profile.id = 'ped-editor-hero';
  if (paragraph && placeholder.test(norm(paragraph.textContent))) paragraph.textContent = '';
  if (role && placeholder.test(norm(role.textContent))) role.textContent = '';
  const topPortrait = head.querySelector(':scope > .avatar');
  if (topPortrait) {
    topPortrait.querySelector('.initials')?.setAttribute('aria-hidden','true');
    const img = topPortrait.querySelector('img');
    if (img && !norm(img.getAttribute('src'))) img.hidden = true;
  }

  // Uniform artist header. A release survives only in its own section.
  if (!institutional && /^\/artistas\/perfil\/[^/]+/.test(location.pathname)) {
    profile.dataset.educartArtistHeader = 'compact';
    const slug=location.pathname.split('/')[3];
    const portraitY={
      'laura-assis':'1%', 'mateus-de-jesus':'4%', 'gabriel-da-matta':'2%',
      'vani-bia':'3%', 'liliana-falcao':'0%', 'wlamir-mattos':'13%'
    };
    if(Object.prototype.hasOwnProperty.call(portraitY,slug)){
      profile.style.setProperty('--educart-portrait-y',portraitY[slug]);
      profile.dataset.educartPortraitFocus='adjusted';
    }

    names.querySelectorAll(':scope > .u-intro,:scope > .ped-editor-summary').forEach(p => {
      const bio=norm(p.textContent), rest=norm(overview.textContent+' '+(main.querySelector('#u-release')?.textContent||''));
      if(bio && !placeholder.test(bio) && !rest.includes(bio) && !overview.querySelector('.cast-overview-bio,.ped-archival-intro')){
        const intro=document.createElement('p');intro.className='ped-archival-intro';intro.textContent=bio;overview.querySelector('h2')?.after(intro);
      }
      p.remove();
    });
    const onFelipe = /^\/artistas\/perfil\/felipe-bispo(?:\/|$)/.test(location.pathname);
    if (onFelipe && role) {
      role.textContent = 'Ator · Comunicador · Rapper · Narrador';
      profile.dataset.portraitCrop = 'felipe-bispo';
    }
    let row=profile.querySelector('.profile-actions');
    if (!row) { row=document.createElement('div'); row.className='profile-actions'; }
    const share=row.querySelector('#share,#vic-share,#ps-share,.ped-editor-share') || document.createElement('button');
    if(!share.isConnected) {
      share.addEventListener('click',async()=>{
        const url=new URL(location.pathname,location.origin).href;
        try{if(navigator.share){await navigator.share({title:document.title,url});return;}
          await navigator.clipboard.writeText(url);share.textContent='Copiado';setTimeout(()=>share.textContent='Compartilhar',1800);
        }catch(err){if(err?.name==='AbortError')return;let notice=profile.querySelector('[data-share-fallback]');if(!notice){notice=document.createElement('p');notice.dataset.shareFallback='';notice.setAttribute('role','status');row.after(notice);}notice.textContent=url;}
      });
    }
    share.type='button';share.hidden=false;share.className='ped-editor-share';share.textContent='Compartilhar';
    let work=row.querySelector('.ped-editor-work-link');
    if(!work){
      const findWork=['creditos','videos','musica','photos','fotos','historico'].find(id=>main.querySelector('#u-tab-'+id)&&hasMaterial(id));
      if(findWork){work=document.createElement('a'); work.href='#'+findWork;work.addEventListener('click',e=>{e.preventDefault();moveToPanel('#u-'+findWork);});}
      else {work=document.createElement('button');work.type='button';work.disabled=true;work.title='Nenhum trabalho publicado neste perfil';}
      work.className='ped-editor-work-link';
    }
    work.textContent='Ver trabalhos';
    let back=main.querySelector(':scope > a.ps-back,:scope > a[data-profile-top-return]');
    if(!back){back=document.createElement('a');profile.before(back);}
    back.href='/artistas/todos/';back.textContent='‹ Voltar para todos os artistas';back.classList.add('profile-top-return');
    back.setAttribute('data-profile-top-return','');
    row.replaceChildren(work,share);names.append(row);
    const highlights = profile.querySelector(':scope > .vic-highlights');
    if(highlights) overview.append(highlights);
  }
  if (!institutional) {
    // Move only a confirmed, working individual introduction, never a monologue or generic clip.
    const video = overview.querySelector('.cast-overview-videos');
    if (video) overview.prepend(video);
  }
})();

/* A mesma entrada para portfólios completos e iniciais, sem inventar material. */
(() => {
  'use strict';
  if (!/^\/artistas\/perfil\/[^/]+/.test(location.pathname)) return;
  function compactVideos(pane, tab) {
    if(!pane || !tab || tab.disabled || !window.HTMLDialogElement?.prototype.showModal)return;
    // Prefer the existing groups for Vic and shell profiles. Consolidate legacy cards into one real grid.
    const existing=[...pane.querySelectorAll(':scope > .vic-video-grid,:scope > .ps-video-grid')];
    const groups=existing.map(grid=>({grid,cards:[...grid.children].filter(x=>x.matches('.vic-media,.ps-video-tile'))}));
    const cardSelector='.cast-video-tile,article.u-block';
    const hasVideo=x=>x.matches(cardSelector)&&x.querySelector('.u-video,.poster,.video,video');
    for(const host of [pane,...pane.querySelectorAll(':scope > section,:scope > details,:scope > div:not(.ps-video-grid,.vic-video-grid)')]){
      const cards=[...host.children].filter(hasVideo);
      if(cards.length){
        const grid=document.createElement('div');cards[0].before(grid);groups.push({grid,cards});
      }
    }
    if(!groups.some(g=>g.cards.length))return;
    pane.classList.remove('cast-video-grid','profile-video-grid-pane');
    pane.classList.add('profile-videos-compact');
    const dialog=document.createElement('dialog');dialog.className='profile-video-dialog';
    dialog.setAttribute('aria-labelledby','profile-video-dialog-title');
    const bar=document.createElement('header'), heading=document.createElement('h3'), close=document.createElement('button');
    heading.id='profile-video-dialog-title';
    close.type='button';close.className='profile-video-close';close.setAttribute('aria-label','Fechar vídeo');close.textContent='×';
    const content=document.createElement('div');content.className='profile-video-dialog-content';
    bar.append(heading,close);dialog.append(bar,content);pane.append(dialog);
    const vault=document.createElement('div');vault.hidden=true;pane.append(vault);
    const routes=new Map();
    let current=null;
    function show(card,button,title){
      if(dialog.open)return;
      current={card,button,overflow:document.body.style.overflow};
      heading.textContent=title;
      content.append(card);
      for(const iframe of card.querySelectorAll('iframe[data-profile-paused-src]')){
        iframe.src=iframe.dataset.profilePausedSrc;delete iframe.dataset.profilePausedSrc;
      }
      dialog.showModal();document.body.style.overflow='hidden';close.focus({preventScroll:true});
    }
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    dialog.addEventListener('close',()=>{
      if(!current)return;
      const {card,button,overflow}=current;
      for(const v of card.querySelectorAll('video,audio'))v.pause();
      for(const f of card.querySelectorAll('iframe[src]')){
        const src=f.getAttribute('src');if(src && src!=='about:blank'){f.dataset.profilePausedSrc=src;f.src='about:blank';}
      }
      vault.append(card);document.body.style.overflow=overflow;button.focus({preventScroll:true});current=null;
    });
    for(const {grid,cards} of groups){
      if(!cards.length)continue;
      grid.classList.add('profile-clip-grid');
      for(const card of cards){
        const title=(card.querySelector('h3,h4,strong')?.textContent||card.querySelector('video')?.getAttribute('aria-label')||'Vídeo').trim();
        const a=card.matches('a[href]')?card:document.createElement('button');
        if(a!==card){a.type='button';a.setAttribute('aria-haspopup','dialog');}
        a.classList.add('profile-clip-tile');
        const thumb=document.createElement('span');thumb.className='profile-clip-thumb';thumb.setAttribute('aria-hidden','true');
        const oldImage=card.querySelector('.u-video img,.poster img,.video img,.ps-video-cover img,video[poster]');
        const src=oldImage?.getAttribute('src')||oldImage?.getAttribute('poster');
        if(src){
          const img=document.createElement('img');img.alt='';img.loading='lazy';img.decoding='async';img.src=src;
          const fallback=oldImage.getAttribute('data-cover-fallback');
          if(fallback&&fallback!==src)img.addEventListener('error',()=>{img.src=fallback;},{once:true});
          thumb.append(img);
        }
        const play=document.createElement('span');play.className='profile-clip-play';play.textContent='▶︎';thumb.append(play);
        const label=document.createElement('strong');label.className='profile-clip-title';label.textContent=title;
        if(a!==card){
          const id=card.id;
          if(id){card.removeAttribute('id');a.id=id;routes.set(id,a);}
          card.classList.add('profile-clip-original');vault.append(card);
          a.addEventListener('click',()=>show(card,a,title));
        }else{a.replaceChildren();}
        a.append(thumb,label);grid.append(a);
      }
      if(cards.length===1)grid.classList.add('profile-clip-single');
    }
    const followClip=()=>{
      let hash;try{hash=decodeURIComponent(location.hash.slice(1));}catch{return;}
      if(routes.has(hash)){tab.click();routes.get(hash).click();}
    };
    window.addEventListener('hashchange',followClip);
    followClip();
  }


  function addProfileArrows(hero,tabs,primaryTabs) {
    const slugOf=pathname=>pathname.match(/^\/artistas\/perfil\/([a-z0-9-]+)(?:\/index\.html|\/)?$/)?.[1];
    const current=slugOf(location.pathname),portrait=hero.querySelector('.profile-head > .avatar');
    if(!current||!portrait)return;
    const keys=['visao-geral','fotos','videos','trabalhos'];
    const incoming=new URL(location.href);
    const requested=keys.indexOf(incoming.searchParams.get('aba'));
    if(requested>=0){
      primaryTabs[requested].click();
      const normalized=new URL(location.href);
      normalized.searchParams.delete('aba');
      history.replaceState(history.state,'',normalized);
    }
    fetch('/artistas/todos/',{credentials:'same-origin'})
      .then(response=>{if(!response.ok)throw Error('Lista indisponível');return response.text();})
      .then(html=>{
        const template=document.createElement('template');
        template.innerHTML=html;
        const seen=new Set(),profiles=[];
        for(const card of template.content.querySelectorAll('[data-profile-ranking] a[data-artist-card][href]')){
          const url=new URL(card.getAttribute('href'),location.origin);
          const slug=slugOf(url.pathname);
          if(url.origin!==location.origin||!slug||seen.has(slug))continue;
          seen.add(slug);
          profiles.push({url:'/artistas/perfil/'+slug+'/',slug,name:card.dataset.artistCard.trim()});
        }
        const i=profiles.findIndex(p=>p.slug===current);
        if(i<0)return;
        const nav=document.createElement('nav');
        nav.className='profile-neighbor-nav';
        nav.setAttribute('aria-label','Navegar entre perfis de artistas');
        const links=[];
        for(const [profile,direction,label,symbol] of [[profiles[i-1],'prev','Perfil anterior','‹'],[profiles[i+1],'next','Próximo perfil','›']]){
          if(!profile)continue;
          const link=document.createElement('a');
          const title=label+': '+profile.name;
          link.dataset.direction=direction;
          link.setAttribute('aria-label',title);
          link.title=title;
          const icon=document.createElement('span');
          icon.setAttribute('aria-hidden','true');
          icon.textContent=symbol;
          link.append(icon);
          links.push({link,profile});
          nav.append(link);
        }
        if(!links.length)return;
        function sync(){
          const index=primaryTabs.findIndex(t=>t.getAttribute('aria-selected')==='true');
          const key=keys[index]||keys[0];
          for(const {link,profile} of links){
            const url=new URL(profile.url,location.origin);
            url.searchParams.set('aba',key);
            link.href=url.pathname+url.search;
          }
        }
        sync();
        const state=new MutationObserver(sync);
        for(const tab of primaryTabs)state.observe(tab,{attributes:true,attributeFilter:['aria-selected']});
        portrait.append(nav);
      })
      .catch(()=>{}); // Os perfis continuam navegáveis pela lista quando ela estiver indisponível.
  }

  function refine() {
    const main=document.querySelector('main.shell'), tabs=main?.querySelector('.u-tabs');
    const overview=main?.querySelector('#u-overview,#u-geral');
    const hero=main?.querySelector('#ped-editor-hero');
    if (!tabs || !overview || !hero) return;
    const clean=x=>(x||'').replace(/\s+/g,' ').trim();
    const isPlaceholder=x=>/^(?:a complementar|em breve[.!]?$|em constru[cç][aã]o|(?:nenhum[a]?[^.!]*|n[aã]o [^.!]*) (?:cadastrad|disponibiliz|encontrad)|(?:[\p{L}\s]+) (?:aguard\w* complementa|(?:ainda )?n[aã]o (?:cadastrad|informad|dispon[ií]v|vinculad|disponibiliz))|o v[ií]deo de apresenta[cç][aã]o est[aá] na)/iu.test(x);
    function hasContent(el) {
      if (!el || el.matches('[hidden],h2,h3,h4,.cast-curriculum-pending,.profile-empty-message,script,style')) return false;
      if(el.matches('img[src],video[poster],video source[src],audio source[src],iframe[src],a[href]:not([href="#"]):not([href=""]),[data-youtube],[data-drive],[data-play-video],.cast-album,[data-educart-player]')) return true;
      if([...el.children].some(hasContent)) return true;
      const direct=clean([...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' '));
      return direct.length>=2&&!isPlaceholder(direct);
    }
    const tabSet=[...tabs.querySelectorAll('[role="tab"]')];
    const panel=tab=>document.getElementById(tab?.getAttribute('aria-controls')||'u-'+tab?.dataset.pane);
    const overTab=tabSet.find(t=>panel(t)===overview);
    if(!overTab)return;
    const useful=p=>!!p&&[...p.children].some(hasContent);
    const work=main.querySelector('#u-creditos,#u-trabalhos');
    const release=main.querySelector('#u-release');
    // O mesmo quadro de Biografia do Rivonei, sem misturar release e créditos.
    const bioCard=overview.querySelector(':scope > .profile-overview-bio');
    const originalBio=overview.querySelector(':scope > .cast-overview-bio, :scope > .vic-overview-bio');
    const archivalIntro=overview.querySelector(':scope > .ped-archival-intro');
    const releaseParagraphs=[...release?.querySelectorAll('p')||[]].filter(p=>clean(p.textContent).length>=24 && !isPlaceholder(clean(p.textContent)));
    const introClips=overview.querySelector(':scope > .cast-overview-videos,:scope > .vic-intro-video,:scope > .ps-video-tile');
    if(!bioCard){
      const directBio=[originalBio,archivalIntro].find(p=>p&&clean(p.textContent).length>=24&&!isPlaceholder(clean(p.textContent)));
      if(directBio||releaseParagraphs.length){
        const card=document.createElement('article');card.className='u-block profile-overview-bio';
        const heading=document.createElement('h3');heading.textContent='Biografia';card.append(heading);
        if(directBio){
          directBio.before(card);card.append(directBio);
        }else{
          // Preserve paragraphs and inline credits/links; the Release remains available.
          for(const p of releaseParagraphs)card.append(p.cloneNode(true));
          const anchor=introClips||overview.querySelector(':scope > h2');if(anchor)anchor.after(card);else overview.prepend(card);
        }
      }
    }
    const title=overview.querySelector(':scope > h2');
    title?.classList.add('profile-pane-title');
    if(title&&introClips)title.after(introClips);
    const releaseText=releaseParagraphs.length>0;
    if(!useful(overview)&&useful(work)) {
      const creditLinks=[...work.querySelectorAll('a[href^="/espetaculos/"]')];
      if(creditLinks.length){
        const section=document.createElement('article');section.className='u-block profile-overview-credits';
        const heading=document.createElement('h3');heading.textContent='Trabalhos no acervo';
        const list=document.createElement('ul');list.className='ps-media';
        for(const item of creditLinks.slice(0,3)){
          const row=document.createElement('li'),a=document.createElement('a');a.href=item.getAttribute('href');
          a.textContent=clean(item.textContent);row.append(a);
          const label=item.closest('li,.u-credit')?.querySelector('span,small');
          if(label && clean(label.textContent)){const s=document.createElement('span');s.textContent=clean(label.textContent);row.append(s);}
          list.append(row);
        }
        section.append(heading,list);overview.append(section);
      }
    }
    for(const node of main.querySelectorAll('.cast-curriculum-pending'))node.hidden=true;
    const curriculum=main.querySelector('#u-historico,#u-curriculo');
    if(curriculum){
      const paragraphs=[...curriculum.querySelectorAll(':scope > p')].filter(hasContent);
      if(paragraphs.length && !curriculum.querySelector('article,ul,ol,dl')){
        const list=document.createElement('ul');list.className='profile-curriculum-list';
        paragraphs[0].before(list);for(const p of paragraphs){const li=document.createElement('li');li.append(...p.childNodes);list.append(li);p.remove();}
      }
    }
    const originallySelected=tabSet.find(b=>b.getAttribute('aria-selected')==='true');
    const photosPanel=main.querySelector('#u-photos,#u-fotos'), videosPanel=main.querySelector('#u-videos');
    const kicker=hero.querySelector('.ped-editor-kicker');
    if(kicker)kicker.textContent='Portfólio artístico · EducART';
    for(const p of main.querySelectorAll('[role="tabpanel"]'))p.classList.add('profile-content-pane');
    const overviewHost=overview.parentElement;
    if(overviewHost!==main)overviewHost.classList.add('profile-content-host');

    const musicPane=main.querySelector('#u-musica'), versionsPane=main.querySelector('#u-versoes');
    const workPane=work||musicPane||versionsPane;
    const panelFor=(p)=>p&&tabSet.find(b=>panel(b)===p);
    const four=[
      [overview,'Visão geral','overview',true,''],
      [photosPanel,'Fotos','photos',useful(photosPanel),'Ainda não há fotos publicadas.'],
      [videosPanel,'Vídeos','videos',useful(videosPanel),'Ainda não há vídeos publicados.'],
      [workPane,'Trabalhos','creditos',useful(workPane)||useful(musicPane)||useful(versionsPane),'Ainda não há trabalhos publicados.']
    ];
    const primaryTabs=[];
    for(const [source,label,key,hasMaterial,emptyText] of four){
      let view=source,tab=panelFor(source);
      if(!view){
        view=document.createElement('section');view.id='u-'+key;view.className='u-pane profile-content-pane';
        view.setAttribute('role','tabpanel');view.hidden=true;overviewHost.append(view);
      }
      if(!tab){
        tab=document.createElement('button');tab.type='button';tab.setAttribute('role','tab');
        tab.id='u-tab-'+key;tab.dataset.pane=key;tab.setAttribute('aria-controls',view.id);
        tab.setAttribute('aria-selected','false');tab.tabIndex=-1;view.setAttribute('aria-labelledby',tab.id);
        const target=view;
        tab.addEventListener('click',()=>{
          for(const t of [...tabSet,...primaryTabs]){
            t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1;
          }
          for(const p of main.querySelectorAll('[role="tabpanel"]'))p.hidden=p!==target;
          history.replaceState(null,'',location.pathname+location.search+'#'+key);
        });
      }
      if(!hasMaterial){
        const heading=document.createElement('h2');heading.textContent=label;
        const note=document.createElement('p');note.className='u-muted profile-empty-message';note.textContent=emptyText;
        view.replaceChildren(heading,note);
      }
      tab.textContent=label;tab.hidden=false;tab.disabled=false;
      tab.removeAttribute('aria-disabled');tab.removeAttribute('title');
      tab.style.setProperty('--profile-tab-mobile-span',6);tabs.append(tab);primaryTabs.push(tab);
    }
    for(const tab of tabSet)if(!primaryTabs.includes(tab))tab.hidden=true;
    tabs.classList.add('profile-tab-panel');
    tabs.style.setProperty('--profile-tab-count',4);
    let releaseDetails,curriculumDetails,versionsDetails;
    function followTab(tab){
      if(!tab||primaryTabs.includes(tab)&&!tab.disabled)return;
      const p=panel(tab);
      if(p && p===versionsPane && !primaryTabs[3].disabled){primaryTabs[3].click();if(versionsDetails)versionsDetails.open=true;return;}
      overTab.click();
      if(p && p===release && releaseDetails)releaseDetails.open=true;
      if(p && p===curriculum && curriculumDetails)curriculumDetails.open=true;
    }
    tabs.addEventListener('click',e=>{
      const tab=e.target.closest('[role="tab"]');
      if(tab && tabSet.includes(tab) && tab.hidden){e.preventDefault();e.stopImmediatePropagation();followTab(tab);}
    },true);
    let checklist=main.querySelector('details.ps-check,details.profile-completion');
    if(!checklist){
      const gallery=main.querySelector('#u-photos,#u-fotos');
      const vids=main.querySelector('#u-videos');
      const cred=main.querySelector('#u-creditos,#u-trabalhos');
      const introduction=overview.querySelector('.cast-overview-video[data-kind="intro"],.ps-video-tile,.vic-intro-video');
      const portraits=hero.querySelector('.avatar img[src]:not([src=""])');
      const bio=overview.querySelector('.profile-overview-bio p,.cast-overview-bio,.ped-archival-intro');
      const photoSources=new Set([...gallery?.querySelectorAll('img[src]:not([src=""])')||[]].map(img=>img.getAttribute('src')));
      const conditions=[
        ['Retrato individual',!!portraits,'Uma foto de rosto aprovada para o perfil.'],
        ['Minibio',!!bio&&hasContent(bio),'Um parágrafo curto de apresentação.'],
        ['Galeria',photoSources.size>=2,'Duas ou mais fotos diferentes do retrato.'],
        ['Vídeo de apresentação',!!introduction,'Um vídeo em que você se apresenta.'],
        ['Vídeo de trabalho',!!vids?.querySelector('video,.u-video,.poster iframe,.ps-video-tile,[data-play-video],[data-youtube],[data-drive]'),'Uma cena, monólogo ou outro registro de atuação.'],
        ['Trajetória e formação',useful(curriculum),'Cursos e experiências, com datas quando souber.'],
        ['Release',!!releaseText,'Um texto corrido para divulgação do seu trabalho.'],
        ['Créditos de trabalhos',useful(cred)||!!vids?.querySelector('a[href^="/espetaculos/"]'),'Nome das obras e sua função em cada uma.']
      ];
      checklist=document.createElement('details');checklist.className='u-block profile-completion';
      const summary=document.createElement('summary');summary.textContent='Checklist do perfil';
      const meter=document.createElement('span');meter.textContent=conditions.filter(x=>x[1]).length+'/8';summary.append(meter);
      const list=document.createElement('ul');
      for(const [title,available,hint] of conditions){
        const li=document.createElement('li'),label=document.createElement('strong'),detail=document.createElement('span');
        label.textContent=title;detail.textContent=available?'Adicionado':hint;li.append(label,detail);list.append(li);
      }
      checklist.append(summary,list);
    }
    function placeDetails(source,destination,title){
      if(!source||!destination||!useful(source))return null;
      const section=document.createElement('details');section.className='profile-secondary-details';
      const heading=document.createElement('summary');heading.textContent=title;section.append(heading);
      for(const child of [...source.children])if(!child.matches('h2,.cast-curriculum-pending'))section.append(child);
      destination.append(section);return section;
    }
    curriculumDetails=placeDetails(curriculum,overview,'Currículo');
    releaseDetails=placeDetails(release,overview,'Release');
    if(versionsPane!==workPane)versionsDetails=placeDetails(versionsPane,workPane,'Versões');
    if(musicPane!==workPane)placeDetails(musicPane,workPane,'Música');
    if(workPane===musicPane && workPane){
      const heading=workPane.querySelector(':scope > h2');if(heading)heading.textContent='Trabalhos';
      const credit=videosPanel?.querySelector('a[href^="/espetaculos/"]')?.closest('p.u-muted');
      if(credit)heading?.after(credit.cloneNode(true));
    }
    const summary=checklist.querySelector('summary');
    if(typeof HTMLDialogElement!=='undefined' && HTMLDialogElement.prototype.showModal){
      const toolRow=document.createElement('div');toolRow.className='profile-top-tools';
      let back=main.querySelector(':scope > .profile-top-return');
      if(!back){
        back=document.createElement('a');back.className='profile-top-return';
        back.href='/artistas/todos/';back.textContent='‹ Voltar para todos os artistas';
        hero.before(back);
      }
      const trail=main.querySelector(':scope > nav.trail');
      if(trail?.querySelector('a[href="/artistas/todos/"]') && trail.querySelectorAll('a').length===2 && trail.querySelector('a[href="/"]')) trail.hidden=true;
      back.before(toolRow);toolRow.append(back);
      const trigger=document.createElement('button');trigger.type='button';trigger.className='profile-completion-trigger';
      trigger.textContent='📈';trigger.setAttribute('aria-label','Abrir checklist do perfil');trigger.title='Checklist do perfil';
      trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls','profile-completion-dialog');
      const icons=document.createElement('div');icons.className='profile-top-icons';toolRow.append(icons);
      const share=hero.querySelector('.profile-actions .ped-editor-share');
      if(share){
        share.classList.add('profile-completion-trigger','profile-share-trigger');
        share.setAttribute('aria-label','Compartilhar perfil');share.title='Compartilhar perfil';
        const live=document.createElement('span');live.className='profile-icon-status';live.setAttribute('role','status');toolRow.after(live);
        new MutationObserver(()=>{
          const label=clean(share.textContent);
          if(label && !/^compartilhar(?: perfil)?$/i.test(label))live.textContent=label;
        }).observe(share,{childList:true,characterData:true,subtree:true});
        icons.append(share);
      }
      icons.append(trigger);
      const dialog=document.createElement('dialog');dialog.id='profile-completion-dialog';dialog.className='profile-completion profile-completion-dialog';
      dialog.setAttribute('aria-labelledby','profile-completion-title');dialog.setAttribute('tabindex','-1');
      const title=document.createElement('h2');title.id='profile-completion-title';title.textContent='Checklist do perfil';
      const header=document.createElement('header');const count=summary?.querySelector('span');
      const close=document.createElement('button');close.type='button';close.className='profile-completion-close';close.setAttribute('aria-label','Fechar checklist');close.textContent='×';
      header.append(title);if(count)header.append(count);header.append(close);dialog.append(header);
      for(const node of [...checklist.children])if(node!==summary)dialog.append(node);
      checklist.remove();main.append(dialog);
      trigger.addEventListener('click',()=>{if(!dialog.open){dialog.showModal();close.focus({preventScroll:true});}});
      close.addEventListener('click',()=>dialog.close());
      dialog.addEventListener('close',()=>trigger.focus({preventScroll:true}));
    }else{checklist.classList.add('profile-completion');tabs.after(checklist);}
    followTab(originallySelected);
    window.addEventListener('hashchange',()=>{
      const requested=location.hash.slice(1);
      const prior=tabSet.find(tab=>tab.dataset.pane===requested);
      queueMicrotask(()=>{
        if(prior?.hidden||prior?.disabled)followTab(prior);
        else followTab(tabSet.find(tab=>tab.getAttribute('aria-selected')==='true'));
      });
    });
    tabs.addEventListener('keydown',e=>{
      const visible=primaryTabs.filter(t=>!t.disabled), i=visible.indexOf(e.target);
      if(i<0||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();e.stopImmediatePropagation();
      const next=e.key==='Home'?0:e.key==='End'?visible.length-1:(i+(e.key==='ArrowLeft'?-1:1)+visible.length)%visible.length;
      visible[next].click();visible[next].focus();
    },true);
    hero.querySelector('.ped-editor-work-link')?.remove();
    const heroActions=hero.querySelector('.profile-actions');
    if(heroActions && !heroActions.children.length)heroActions.hidden=true;
    const v=main.querySelector('#u-videos');
    if(v){
      const intro=overview.querySelector('.cast-overview-video[data-kind="intro"] [data-youtube],.cast-overview-video[data-kind="intro"] [data-drive]');
      if(intro)for(const item of v.querySelectorAll('[data-youtube],[data-drive]')){
        if((intro.dataset.youtube&&item.dataset.youtube===intro.dataset.youtube)||(intro.dataset.drive&&item.dataset.drive===intro.dataset.drive)){
          const box=item.closest('.u-video,.poster,.video');const unit=box?.closest('article,.u-block');
          if(unit && unit!==v && unit.querySelectorAll('.u-video,.poster,.video').length===1)unit.remove();else box?.remove();
        }
      }
      v.classList.toggle('profile-video-grid-pane',!!v.querySelector(':scope > .cast-video-tile'));
      compactVideos(v,primaryTabs[2]);
    }

    const contacts=document.createElement('section');
    contacts.className='profile-casting-contact';contacts.setAttribute('aria-label','Contato de casting pela EducART');
    const castingLabel=document.createElement('strong');castingLabel.textContent='Casting pela EducART';contacts.append(castingLabel);
    const name=clean(hero.querySelector('h1')?.textContent);
    const message=encodeURIComponent('Olá, EducART! Gostaria de falar sobre casting'+(name?' para '+name:'')+'.');
    const castingSubject=encodeURIComponent('Casting'+(name?' · '+name:''));
    for(const [title,url] of [['WhatsApp','https://wa.me/5571996824505?text='+message],['E-mail','mailto:educart.ssa@gmail.com?subject='+castingSubject],['Instagram','https://www.instagram.com/oficinadeatores.ssa/']]){
      const link=document.createElement('a');link.href=url;link.textContent=title;contacts.append(link);
    }
    overview.append(contacts);
    main.dataset.portfolioRefined='true';
    addProfileArrows(hero,tabs,primaryTabs);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refine,{once:true});else if(document.readyState==='interactive')window.addEventListener('DOMContentLoaded',refine,{once:true});else refine();
})();
