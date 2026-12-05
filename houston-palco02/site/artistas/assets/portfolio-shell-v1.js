(() => {
  const btn = document.getElementById('ps-share');
  const status = document.getElementById('ps-share-status');
  if (!btn || !status) return;
  btn.hidden = false;
  btn.addEventListener('click', async () => {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      try { await navigator.share({title: document.title, url}); return; } catch (err) { if (err.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); status.textContent = 'Link copiado.'; }
    catch {
      const input = document.createElement('input');
      input.readOnly = true; input.value = url; input.setAttribute('aria-label', 'Link do perfil');
      status.replaceChildren(input); input.focus(); input.select();
    }
  });
})();

(() => {
 const tabs=[...document.querySelectorAll('.ps-tabs [role="tab"]')];if(!tabs.length)return;
 const aliases={apresentacao:'overview',trabalhos:'creditos',fotos:'photos',trajetoria:'historico'};
 function show(id,change){const tab=tabs.find(b=>b.dataset.pane===id)||tabs[0];for(const b of tabs){const active=b===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;const panel=document.getElementById(b.getAttribute('aria-controls'));if(panel)panel.hidden=!active;}if(change)history.replaceState(null,'','#'+tab.dataset.pane);return tab;}
 for(const [i,b] of tabs.entries()){
  b.addEventListener('click',()=>show(b.dataset.pane,true));
  b.addEventListener('keydown',e=>{const len=tabs.length;const k={ArrowLeft:(i+len-1)%len,ArrowRight:(i+1)%len,Home:0,End:len-1}[e.key];if(k===undefined)return;e.preventDefault();show(tabs[k].dataset.pane,true).focus();});
 }
 function route(){const key=location.hash.slice(1);show(aliases[key]||key,false);}
 route();window.addEventListener('hashchange',route);
})();
