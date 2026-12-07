'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=process.env.EDUCART_DOCK_SITE||path.join(__dirname,'../site');
for(const area of ['artistas','agenda','espetaculos']){
 const file=path.join(root,area,'index.html');
 let html=fs.readFileSync(file,'utf8');
 html=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,script=>script
  .replace(/\bwindow\.scrollTo\(/g,'(window.educartPageScroller?.()||window).scrollTo(')
  .replace(/\bwindow\.scrollY\b/g,'(window.educartPageScroller?.()?.scrollTop??window.scrollY)')
  .replace(/\bwindow\.scrollX\b/g,'(window.educartPageScroller?.()?.scrollLeft??window.scrollX)'));
 if(area!=='espetaculos'&&!html.includes('window.educartPageScroller'))throw Error('Referência de rolagem ausente: '+area);
 if(!html.includes('/educart-navigation-v23-1.js'))html=html.replace('</body>','<script defer src="/educart-navigation-v23-1.js"></script></body>');
 html=html.replaceAll('/educart-navigation-v23-1.js"', '/educart-navigation-v23-1.js?v=dock-20261207"');
 fs.writeFileSync(file,html);
}
const index=path.join(root,'index.html');
fs.writeFileSync(index,fs.readFileSync(index,'utf8').replaceAll('/educart-navigation-v23-1.js"', '/educart-navigation-v23-1.js?v=dock-20261207"'));
console.log('Dock com área própria em Artistas, Espetáculos e Agenda.');
