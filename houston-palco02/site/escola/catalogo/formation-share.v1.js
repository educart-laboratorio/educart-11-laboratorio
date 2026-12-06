(() => {
  const button = document.getElementById('share-formation');
  const status = document.getElementById('formation-share-status');
  const fallback = document.getElementById('formation-share-fallback');
  const input = fallback?.querySelector('input');
  if (!button || !status || !fallback || !input) return;
  button.addEventListener('click', async () => {
    status.hidden = true;
    fallback.hidden = true;
    const url = input.value;
    if (typeof navigator.share === 'function') {
      try { await navigator.share({title: button.dataset.formationTitle, url}); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copiado.';
      status.hidden = false;
    } catch {
      fallback.hidden = false;
      input.focus();
      input.select();
    }
  });
})();