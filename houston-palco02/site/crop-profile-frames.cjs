'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=process.argv[2]||__dirname;
const dir=path.join(root,'artistas/assets/perfis-enquadrados');
// Só altera o recorte dos retratos com margem desenhada no SVG. Não altera a foto.
const adjusted=['barbara-nunes','clarice-rezende','geovane-eduardo','luan-pinto','luiz-alberto-leal','nice-santana','pedro-antonio','vicky-vargas','wlamir-mattos'];
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
for(const slug of adjusted){
 const file=path.join(dir,slug+'.svg'),text=fs.readFileSync(file,'utf8');
 const frame=text.match(/viewBox="([^"]+)"/);
 const geometry=text.match(/<image x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)"/);
 if(!frame||!geometry)throw Error('Formato de retrato mudou: '+slug);
 const [x,y,w,h]=geometry.slice(1).map(Number);
 // Keep the previous center horizontally and give a little more headroom vertically.
 const side=Math.floor((Math.min(600,w,h)-.02)*1000)/1000;
 const nx=clamp(300-side/2,x+.01,x+w-side-.01);
 const ny=clamp(slug==='luiz-alberto-leal'?56:(600-side)*.12,y+.01,y+h-side-.01);
 const box=[nx.toFixed(3),ny.toFixed(3),side.toFixed(3),side.toFixed(3)].join(' ');
 if(frame[1]===box)continue;
 if(frame[1]!=='0 0 600 600')throw Error('Enquadramento manual não deve ser sobrescrito: '+slug);
 const out=text.replace(frame[0],'viewBox="'+box+'"');
 // Atomic replacement preserves the immutable baseline when the staging tree uses hardlinks.
 const temp=file+'.tmp';
 fs.writeFileSync(temp,out);
 fs.renameSync(temp,file);
 console.log(slug,box);
}
