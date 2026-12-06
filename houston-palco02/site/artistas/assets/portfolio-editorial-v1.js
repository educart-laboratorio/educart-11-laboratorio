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
    const share=row.querySelector('#share,#vic-share,.ped-editor-share') || document.createElement('button');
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
    const back=document.createElement('a');back.className='ped-editor-back';back.href='/artistas/todos/';back.textContent='Ver outros artistas';
    row.replaceChildren(work,share,back);names.append(row);
    const highlights = profile.querySelector(':scope > .vic-highlights');
    if(highlights) overview.append(highlights);
  }
  if (!institutional) {
    // Move only a confirmed, working individual introduction, never a monologue or generic clip.
    const video = overview.querySelector('.cast-overview-videos');
    if (video) overview.prepend(video);
  }
})();
