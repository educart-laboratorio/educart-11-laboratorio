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
