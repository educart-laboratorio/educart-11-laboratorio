(() => {
  'use strict';
  const root=document.getElementById('fotografias');
  if(!root) return;
  const grid=root.querySelector('#preta-grid');
  const button=root.querySelector('#preta-more');
  const count=root.querySelector('#preta-count');
  if(!grid||!button||!count) return;
  const initial=grid.children.length+1;
  const total=Number(root.dataset.pretaCount);
  const fmt=(n)=>n+' de '+total+' fotos nesta galeria';
  const batch=24;
  let offset=0, manifest=null;
  count.textContent=fmt(initial);
  button.hidden=false;
  function makeCard(row,n,prefix,key) {
    const [id,source,w,h]=row;
    const li=document.createElement('li'), a=document.createElement('a'), img=document.createElement('img');
    a.className='preta-thumb'; a.target='_blank'; a.rel='noopener noreferrer';
    a.href=prefix+id+'?key='+encodeURIComponent(key);
    a.setAttribute('aria-label','Abrir fotografia '+n+' de Preta no Google Fotos');
    img.alt='Registro de Preta, foto '+n;
    img.width=w; img.height=h; img.loading='lazy'; img.decoding='async';
    img.addEventListener('error',()=>{
      img.remove();
      const fallback=document.createElement('span');
      fallback.className='preta-unavailable';
      fallback.textContent='Abrir foto '+n+' ↗';
      a.append(fallback);
    },{once:true});
    img.src=source+'=w360-h260';
    a.append(img); li.append(a); return li;
  }
  button.addEventListener('click',async()=>{
    button.disabled=true;
    button.textContent='Carregando…';
    try {
      if(!manifest){
        const r=await fetch('/espetaculos/preta/galeria.json');
        if(!r.ok)throw Error('Sem galeria');
        const m=await r.json();
        if(!/^https:\/\/photos\.google\.com\/share\/[\w-]+\/photo\/$/.test(m.prefix)||!/^[\w-]+$/.test(m.key)||
          !Array.isArray(m.rows)||m.rows.length!==total-initial||
          m.rows.some(row=>!Array.isArray(row)||!/^[\w-]+$/.test(row[0])||!/^https:\/\/lh3\.googleusercontent\.com\/pw\/[\w-]+$/.test(row[1])||
            !Number.isInteger(row[2])||row[2]<1||!Number.isInteger(row[3])||row[3]<1))throw Error('Galeria inválida');
        manifest=m;
      }
      const n=Math.min(batch,manifest.rows.length-offset), frag=document.createDocumentFragment();
      for(let i=0;i<n;i++)frag.append(makeCard(manifest.rows[offset+i],initial+offset+i+1,manifest.prefix,manifest.key));
      const first=frag.firstElementChild;
      grid.append(frag);offset+=n;
      count.textContent=fmt(initial+offset);
      button.textContent='Carregar mais fotos';
      if(offset===manifest.rows.length)button.hidden=true;
      first?.firstElementChild.focus({preventScroll:true});
      first?.scrollIntoView({block:'nearest'});
    } catch {
      count.textContent='Não deu para carregar mais fotos. Tente de novo ou abra o álbum completo.';
      button.textContent='Tentar novamente';
    } finally {
      button.disabled=false;
    }
  });
})();
