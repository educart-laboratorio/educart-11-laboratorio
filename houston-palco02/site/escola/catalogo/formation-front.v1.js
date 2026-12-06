(() => {
  const q = (selector, root = document) => root.querySelector(selector);
  const dialog = q('.formation-media-dialog');
  const close = dialog && q('button', dialog);
  const slot = dialog && q('.formation-player-slot', dialog);
  let trigger;
  document.addEventListener('error', event => {
    const img = event.target;
    if (img instanceof HTMLImageElement && img.closest('.formation-frame')) img.remove();
  }, true);
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-formation-video]');
    if (!link || !dialog?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.dataset.formationVideo;
    if (!/^[A-Za-z0-9_-]+$/.test(id)) return;
    event.preventDefault();
    trigger = link;
    const label = link.getAttribute('aria-label');
    q('h2', dialog).textContent = label;
    q('.formation-original', dialog).href = link.href;
    const player = document.createElement('iframe');
    player.title = label;
    player.src = 'https://drive.google.com/file/d/' + id + '/preview';
    player.allow = 'autoplay; fullscreen';
    player.allowFullscreen = true;
    slot.replaceChildren(player);
    dialog.showModal();
    close.focus();
  });
  close?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('close', () => {
    slot.replaceChildren();
    trigger?.focus();
  });
})();