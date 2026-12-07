'use strict';
const fs=require('node:fs'),path=require('node:path');
const {render}=require('../site/artistas/assets/portfolio-shell.cjs');
if(process.env.VERCEL_ENV==='preview' && process.env.VERCEL_GIT_COMMIT_REF==='houston/perfis-coesao-20261207'){
 const name=(process.env.EDUCART_PREVIEW_ARTIST_NAME||'').trim();
 if(/^[\p{L}\p{M}][\p{L}\p{M} .'’-]{0,54}$/u.test(name)){
  const dir=path.join(__dirname,'../site/artistas/perfil/perfil-em-preparacao');
  fs.mkdirSync(dir,{recursive:true});
  const page=render({name,credits:[],gallery:[],workVideos:[]})
   .replace('noindex, follow','noindex, nofollow, noarchive')
   .replace('<h2>Visão geral</h2>','<h2>Visão geral</h2><article class="u-block"><p>Perfil em preparação. Abra o checklist 📈 para ver o que falta.</p></article>');
  fs.writeFileSync(path.join(dir,'index.html'),page);
 }
}
