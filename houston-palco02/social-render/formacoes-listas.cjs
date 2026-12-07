'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../site');
// Só totais aprovados. Sem nomes, pagamentos nem dados de WhatsApp em arquivos públicos.
const lists=[
 {paths:['escola/catalogo/curso-de-expressao/index.html'],state:'interest',count:null},
 {paths:['escola/catalogo/palhaco-para-cena/index.html','escola/catalogo/interpretacao-teatral/index.html'],state:'interest',count:null},
 {paths:['educart-base.html'],state:'confirmed',count:4},
];
const css='<style>.formation-list-public{margin:14px 0 18px;padding:12px;border:1px solid #6b624d;border-radius:12px;background:#0b1524;color:#f8f1e6}.formation-list-public h2{font:700 18px/1.25 Georgia,serif;color:#ffe0a4;margin:0 0 5px}.formation-list-public p{font-size:12px;line-height:1.45;margin:0 0 8px;color:#d4dce8}.formation-list-public ol{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin:0;padding:0;list-style:none}.formation-list-public li{display:grid;min-height:33px;place-content:center;border:1px solid #566780;border-radius:7px;font:700 13px system-ui;color:#dce5f2}.formation-list-public li[data-confirmed]{background:#163c2f;border-color:#83c7a3;color:#d9ffe7}.formation-list-public li span{display:inline-block;min-width:10px;text-align:center}.formation-list-public small{display:block;margin-top:6px;font-size:11px;color:#bcc9df}</style>';
for(const e of lists){
 const confirmed=e.state==='confirmed',heading=confirmed?'Acompanhamento das inscrições':'Lista de interesse';
 const planned=e.paths.some(file=>file.includes('interpretacao-teatral')) && process.env.VERCEL_ENV==='preview' && process.env.VERCEL_GIT_COMMIT_REF==='houston/perfis-coesao-20261207';
 const intro=confirmed?e.count+' de 10 vagas ocupadas.':planned?'10 vagas previstas. Horário e local a confirmar.':'10 vagas previstas. A data ainda não foi confirmada.';
 const details=confirmed?'Confirmações informadas pela equipe.':'Use “Tenho interesse” para avisar a equipe pelo WhatsApp. Isso não reserva uma vaga.';
 const items=Array.from({length:10},(_,i)=>'<li'+(confirmed&&i<e.count?' data-confirmed':'')+' aria-label="Posição '+(i+1)+': '+(confirmed?(i<e.count?'ocupada':'sem confirmação publicada'):'sem registro público')+'">'+(i+1)+(confirmed&&i<e.count?' <span aria-hidden="true">✓</span>':'')+'</li>').join('');
 const html='<section class="formation-list-public" aria-labelledby="formation-list-title"><h2 id="formation-list-title">'+heading+'</h2><p>'+intro+'</p><ol aria-label="Dez posições para consulta">'+items+'</ol><small>'+details+'</small></section>';
 for(const file of e.paths){
   const at=path.join(root,file);let s=fs.readFileSync(at,'utf8');
   if(confirmed){
      const guide=/<dialog\b[^>]*id="formation-guide"[^>]*>[\s\S]*?<\/dialog>/;
      const slide=/<section\b[^>]*data-guide-slide="0"[^>]*>[\s\S]*?<\/section>/;
      if(!guide.test(s)||!slide.test(s.match(guide)[0]))throw Error('Capa do guia CorPoético não encontrada');
      s=s.replace(guide,g=>g.replace(slide,h=>h.replace('</section>',html+'</section>')));
   }else{
      const anchor='</label></div></div>';
      if(!s.includes(anchor))throw Error('Perfil de formação mudou: '+file);
      s=s.replace(anchor,anchor+(file.includes('curso-de-expressao')?'':html));
      if(file.includes('curso-de-expressao')){
        // Vídeos e fotos continuam sendo a primeira seção após a apresentação.
        const match=/<section class="formation-front"[\s\S]*?<\/section>/;
        if(!match.test(s))throw Error('Registros da formação ausentes: '+file);
        s=s.replace(match,x=>x+html);
      }
   }
   s=s.replace('</head>',css+'</head>');
   fs.writeFileSync(at,s);
 }
}
 
// A janela Quem somos / Equipe segue o status publicado no catálogo, não uma lista manual.
{
 const catalog=fs.readFileSync(path.join(root,'escola/catalogo/index.html'),'utf8');
 const ranks={active:0,soon:1,formulation:2};
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const byTeacher=new Map();
 for(const m of catalog.matchAll(/<a\b[^>]*data-catalog-status="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)){
   const teacher=m[0].match(/<strong>[^<]+<\/strong>\s*<span>([^<]+)<\/span>/)?.[1];
   const rank=ranks[m[1]];
   if(!teacher||rank===undefined)continue;
   const key=normalize(teacher);
   byTeacher.set(key,Math.min(byTeacher.get(key)??3,rank));
 }
 const file=path.join(root,'educart-base.html');
 const source=fs.readFileSync(file,'utf8');
 const card=/<article\b[^>]*class="conhecaPerson"[^>]*>[\s\S]*?<\/article>/g;
 const matches=[...source.matchAll(card)];
 if(matches.length<3||!byTeacher.size)throw Error('Verifique os cartões e estados dos formadores.');
 const ordered=matches.map((m,i)=>{
   const name=m[0].match(/<h3[^>]*>([^<]+)<\/h3>/)?.[1];
   if(!name)throw Error('Cartão de formador sem nome');
   return {markup:m[0],i,rank:byTeacher.get(normalize(name))??3};
 }).sort((a,b)=>a.rank-b.rank||a.i-b.i);
 let cursor=0;
 const ranked=source.replace(card,()=>{const i=cursor++,e=ordered[i];return e.markup.replace(/NOSSA EQUIPE · \d+/, 'NOSSA EQUIPE · '+String(i+1).padStart(2,'0'));});
 fs.writeFileSync(file,ranked);
 console.log('Formadores ordenados por status de suas formações no catálogo.');
}