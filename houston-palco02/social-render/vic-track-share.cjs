'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { Resvg } = require('@resvg/resvg-js');
const sharp = require('sharp');
const root = path.join(__dirname, '..', 'site');
const profile = '/artistas/perfil/vic-ribeiro/';
const origin = 'https://educart.pro';
const directory = path.join(root, profile.slice(1));
const credit = (label, source, card = label) => ({label, source, card});
const tracks = [
 ['o-meu-amor','O Meu Amor','#40244a',credit('Canção de Chico Buarque · gravação de Marieta Severo e Elba Ramalho','https://www.chicobuarque.com.br/obra/album/118','Marieta Severo e Elba Ramalho · Chico Buarque')],
 ['deixa-acontecer','Deixa Acontecer','#23433f',credit('Versão de “We’ll Go From There”, de Anastasia. Gravação de referência: John Bolton, Christy Altomare, Derek Klena e elenco da Broadway','https://music.apple.com/us/song/1664564559','“We’ll Go From There” · Anastasia')],
 ['lar','Lar','#463425',credit('Versão de “Home”, de The Wiz. Gravação original da Broadway: Stephanie Mills','https://music.apple.com/us/album/the-wiz-original-cast-recording/79029098','“Home” · The Wiz · Stephanie Mills')],
 ['acorda-amor','Acorda Amor','#412737',credit('Gravação de referência: Chico Buarque, em Sinal Fechado','https://www.chicobuarque.com.br/obra/album/16','Gravação de referência: Chico Buarque')],
 ['bom-dia-como-esta','Bom dia, como está?','#253d5b',null],
 ['como-os-nossos-pais','Como os Nossos Pais','#444329',credit('Canção de Belchior · gravação de referência: Elis Regina','https://www.youtube.com/watch?v=gdgj1kYqiFI','Canção de Belchior · gravação de Elis Regina')],
];
const esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const route = slug => profile+'musica/'+slug+'/';
const publicUrl = slug => origin+route(slug);
const audioFile = i => profile+'media/audio/faixa-'+(i+1)+'.mp3';
const shareActions = (title,slug) => '<div class="vic-track-links"><a href="https://wa.me/?text='+encodeURIComponent('Vic Ribeiro interpreta “'+title+'”. Ouça no EducART: '+publicUrl(slug))+'" target="_blank" rel="noopener noreferrer" aria-label="Enviar '+esc(title)+' pelo WhatsApp">WhatsApp</a><button type="button" data-vic-copy="'+esc(publicUrl(slug))+'" aria-label="Copiar link de '+esc(title)+'">Copiar link</button><a class="vic-track-open" href="'+route(slug)+'">Abrir faixa</a><p class="vic-copy-note" role="status" hidden></p><label class="vic-copy-manual" hidden>Link da faixa<input type="url" readonly></label></div>';
const shareCss = '.vic-track-links{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.vic-track-links>a,.vic-track-links>button{display:inline-flex;align-items:center;justify-content:center;gap:6px;width:auto;min-height:44px;padding:6px 10px;background:#25334d;color:#fff;border:1px solid #8a7756;border-radius:9px;text-decoration:none;font:700 .82rem system-ui;text-align:center;cursor:pointer}.vic-track-links>a:first-child{background:#166045}.vic-track-open{background:#19243a!important}.vic-copy-note,.vic-copy-manual{width:100%;font-size:.85rem;color:#f2d18f;margin:3px 0}.vic-copy-manual input{display:block;width:100%;max-width:100%;font:inherit;padding:7px;border:1px solid #8a7756;border-radius:6px;background:#101929;color:#fff}.vic-track-links [hidden]{display:none!important}.vic-track-links :focus-visible,.vic-track-share summary:focus-visible{outline:3px solid #f3ca87;outline-offset:2px}';
function setupCopy(){
 document.addEventListener('click',async e=>{
  const button=e.target.closest('[data-vic-copy]');if(!button)return;
  const url=button.dataset.vicCopy, actions=button.closest('.vic-track-links'), status=actions.querySelector('[role=status]'), manual=actions.querySelector('.vic-copy-manual');
  manual.hidden=true;status.hidden=true;
  try{await navigator.clipboard.writeText(url);status.hidden=false;status.textContent='Link copiado.';}
  catch{manual.hidden=false;const input=manual.querySelector('input');input.value=url;input.focus();input.select();}
 });
}
const clientPath=profile+'media/compartilhar-faixa.js';
const portraitUrl=profile+'media/fotos/foto-01.webp';
const trackCss='*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#0b1121;color:#fff4e5;font:16px/1.55 system-ui,sans-serif}main{max-width:750px;padding:18px;margin:0 auto}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}header a{color:#f3ca87;min-height:44px;display:inline-flex;align-items:center;text-decoration:none;font-weight:750}.track-card{background:#152039;border:1px solid #8a7756;border-radius:20px;overflow:hidden}.track-art{display:block;width:100%;height:auto}.track-body{padding:clamp(16px,4vw,28px)}h1{margin:2px 0 5px;line-height:1.13;font-size:clamp(1.6rem,6vw,3rem)}p{margin:0 0 12px}.kicker{font-size:.83rem;color:#f3ca87;font-weight:800;letter-spacing:.04em}.credit,.credit a{color:#ded7ce}.track-body audio{display:block;width:100%;margin:18px 0}.track-card .vic-track-open{display:none}.actions{margin-top:10px}';
function trackPage(t,i){
 const [slug,title,,credit]=t, url=publicUrl(slug), cover=origin+route(slug)+'capa.jpg';
 const heading=esc(title+' · Vic Ribeiro | EducART'), desc=esc('Vic Ribeiro interpreta “'+title+'”.'+(credit?' '+credit.label+'.':'')+' Ouça no EducART.');
 return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+heading+'</title><meta name="description" content="'+desc+'"><link rel="canonical" href="'+url+'"><meta property="og:site_name" content="EducART"><meta property="og:type" content="music.song"><meta property="og:title" content="'+heading+'"><meta property="og:description" content="'+desc+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+cover+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="'+esc(title+' · Interpretação de Vic Ribeiro')+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+cover+'"><style>'+trackCss+shareCss+'</style><script defer src="'+clientPath+'"></script></head><body><main><header><a href="'+profile+'#musica">‹ Outras faixas do Vic</a><a href="/">EducART</a></header><article class="track-card"><img class="track-art" src="./capa.jpg" width="1200" height="630" alt=""><div class="track-body"><p class="kicker">FAIXA '+String(i+1).padStart(2,'0')+' / 06</p><h1>'+esc(title)+'</h1><p>Interpretação de Vic Ribeiro</p>'+(credit?'<p class="credit"><a href="'+esc(credit.source)+'">'+esc(credit.label)+'</a></p>':'')+'<audio controls preload="none" src="'+audioFile(i)+'" aria-label="'+esc(title+' na voz de Vic Ribeiro')+'"></audio><div class="actions">'+shareActions(title,slug)+'</div></div></article></main></body></html>';
}
function wrap(title,limit){
 let lines=[''];for(const word of title.split(' ')){let last=lines.at(-1);if(last&&last.length+1+word.length>limit)lines.push(word);else lines[lines.length-1]=last?last+' '+word:word;}if(lines.length===2&&!lines[1].includes(' ')){const first=lines[0].split(' '),tail=first.pop();if(first.length&&tail.length+1+lines[1].length<=limit){lines[0]=first.join(' ');lines[1]=tail+' '+lines[1];}}return lines;
}
function drawCard(t,i,portrait){
 const [,title,accent,credit]=t,lines=wrap(title,18);
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#10192d"/><stop offset="1" stop-color="'+accent+'"/></linearGradient><clipPath id="crop"><rect x="790" y="54" width="354" height="518" rx="26"/></clipPath></defs><rect width="1200" height="630" fill="url(#bg)"/><circle cx="904" cy="320" r="317" fill="none" stroke="#fff4cb" stroke-opacity=".13" stroke-width="2"/><circle cx="904" cy="320" r="293" fill="none" stroke="#fff4cb" stroke-opacity=".10"/><image x="790" y="54" width="354" height="518" clip-path="url(#crop)" xlink:href="data:image/jpeg;base64,'+portrait+'"/><rect x="790" y="54" width="354" height="518" rx="26" fill="none" stroke="#e9c482" stroke-opacity=".8" stroke-width="2"/><g font-family="DejaVu Sans, sans-serif"><text x="60" y="99" font-size="35" font-weight="700" fill="#fff6ea">EducART</text><text x="263" y="99" font-size="21" font-weight="700" fill="#e8c386" letter-spacing="2">ACERVO MUSICAL</text><path d="M60 122H720" stroke="#e8c386" stroke-opacity=".55"/><text x="60" y="207" font-size="23" font-weight="700" fill="#e8c386" letter-spacing="2">VIC RIBEIRO INTERPRETA</text>'+lines.map((line,n)=>'<text x="60" y="'+(300+n*73)+'" font-size="62" font-weight="700" fill="#fff9ee">'+esc(line)+'</text>').join('')+(credit?'<text x="60" y="462" font-size="23" fill="#e4d8c7">'+esc(credit.card)+'</text>':'')+'<rect x="60" y="522" width="266" height="47" rx="23" fill="#10192d" stroke="#e8c386"/><path d="M80 535L80 555L98 545Z" fill="#e8c386"/><text x="110" y="553" font-size="20" font-weight="700" fill="#fff6ea">OUÇA NO PORTAL</text><text x="742" y="554" text-anchor="end" font-size="20" fill="#e8c386">FAIXA '+String(i+1).padStart(2,'0')+' / 06</text></g></svg>';
}
(async()=>{
 if(new Set(tracks.map(x=>x[0])).size!==6)throw Error('Links musicais duplicados');
 const portrait=(await sharp(path.join(root,portraitUrl.slice(1))).rotate().resize(354,518,{fit:'cover',position:sharp.strategy.attention}).jpeg({quality:86}).toBuffer()).toString('base64');
 const filename=path.join(directory,'index.html');
 let html=fs.readFileSync(filename,'utf8');
 let n=0;
 html=html.replace(/(<li>)(<button type="button" data-src="\.\/media\/audio\/faixa-(\d)\.mp3" data-track="([^"]+)"[\s\S]*?<\/button>)<\/li>/g,(original,li,button,num,title)=>{
   const item=tracks[Number(num)-1];
   if(!item||item[1]!==title)throw Error('Faixa divergente: '+num+' '+title);
   n++;return li+button+'<details class="vic-track-share"><summary aria-label="Compartilhar '+esc(title)+'">Compartilhar</summary>'+shareActions(title,item[0])+'</details></li>';
 });
 if(n!==tracks.length)throw Error('Faixas não integradas: '+n);
 html=html.replace('</head>','<style>'+shareCss+'.vic-tracks>li{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:5px 8px}.vic-tracks>li>button{grid-column:1;min-height:44px;min-width:0}.vic-track-share{display:contents}.vic-track-share summary{grid-column:2;min-height:44px;display:grid;place-items:center;padding:4px 8px;border:1px solid #8a7756;border-radius:9px;background:#24334d;color:#fff;font:700 .78rem system-ui;cursor:pointer}.vic-track-share summary::-webkit-details-marker{display:none}.vic-track-share[open] summary{background:#35476a}.vic-track-share .vic-track-links{grid-column:1/-1;padding:5px 0 8px}.vic-tracks .vic-track-links button{width:auto;font:700 .82rem system-ui;gap:6px}.vic-tracks>li>button .track-no,.vic-tracks>li>button .track-mark{flex:none}@media(max-width:420px){.vic-tracks>li>button{padding:7px;gap:7px}.vic-track-share summary{padding-inline:6px}}</style></head>').replace('</body>','<script defer src="'+clientPath+'"></script></body>');
 fs.writeFileSync(filename,html);
 fs.writeFileSync(path.join(root,clientPath.slice(1)),'('+setupCopy.toString()+')();');
 for(const [i,t] of tracks.entries()){
   if(!fs.existsSync(path.join(root,audioFile(i).slice(1))))throw Error('Áudio ausente: '+t[0]);
   const dir=path.join(root,route(t[0]).slice(1));fs.mkdirSync(dir,{recursive:true});
   fs.writeFileSync(path.join(dir,'index.html'),trackPage(t,i));
   const png=new Resvg(drawCard(t,i,portrait)).render().asPng();
   await sharp(png).jpeg({quality:85,mozjpeg:true}).toFile(path.join(dir,'capa.jpg'));
 }
 console.log('Vic Ribeiro: '+n+' faixas, links e capas de compartilhamento individuais.');
})().catch(e=>{console.error(e);process.exitCode=1;});
