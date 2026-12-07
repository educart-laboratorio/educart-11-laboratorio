'use strict';
const fs=require('node:fs'), path=require('node:path'), sharp=require('sharp'), {Resvg}=require('@resvg/resvg-js');
const root=process.env.EDUCART_SHARE_TEST_ROOT || path.join(__dirname,'../site');
const origin='https://educart.pro';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list=[
 {slug:'corpoetico',route:'/escola/formacoes-adicionais/corpoetico/',name:'Aline Nepomuceno',title:'CorPoÉtico',lines:['CorPoÉtico'],position:'north',version:2,shareVersion:2,
  badge:'13 DEZ 2026 · 9H ÀS 13H',
  photo:'artistas/assets/perfis-album/aline-nepomuceno-retrato-colorido.webp',
  description:'Domingo, 13 de dezembro de 2026, das 9h às 13h, na Casa Gameleira. Uma formação de escuta, presença e expressão.'},
 {slug:'curso-de-expressao',name:'Felipe Bispo', title:'Curso de Expressão', lines:['Curso de','Expressão'], position:'attention',version:2,shareVersion:3,
  photo:'artistas/perfil/felipe-bispo/galeria/fotos/1aMRLMC8cBjoxookEkCzbElIaOzmQGKW7.webp',
  description:'Encontro inaugural que integra corpo, voz, mente e emoção para explorar a expressão e o autoconhecimento. Em breve.'},
 {slug:'transiluminacao',name:'Aline Nepomuceno', title:'Transiluminação', lines:['Transiluminação'], position:'north',
  photo:'artistas/assets/perfis-album/aline-nepomuceno-retrato-colorido.webp',
  description:'Vivência de investigação do trabalho do ator, inspirada nos estudos de Jerzy Grotowski. Em breve.'}
];
async function render(item){
 const route=item.route||('/escola/catalogo/'+item.slug+'/'), imagePath=item.usePoster?'/'+item.photo:'/og/escola/'+item.slug+'-capa-v'+(item.version||1)+'.jpg';
 const title=item.title+' com '+item.name+' | EducART';
 const {width,height}=item.usePoster?await sharp(path.join(root,item.photo)).metadata():{width:1200,height:630};
 if(!width||!height)throw Error('Imagem inválida: '+item.slug);
 if(!item.usePoster){
 const headline=item.lines.map((line,i)=>'<text x="62" y="'+(item.lines.length===1?307:249+i*88)+'" font-size="'+(item.lines.length===1?68:74)+'" font-weight="700" fill="#fff8ed">'+esc(line)+'</text>').join('');
 const photo=(await sharp(path.join(root,item.photo)).rotate().resize(372,522,{fit:'cover',position:item.position}).jpeg({quality:88}).toBuffer()).toString('base64');
 const badge=esc(item.badge||'Em breve'), badgeWidth=item.badge?383:166;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#111b31"/><stop offset="1" stop-color="#2b1e31"/></linearGradient><clipPath id="crop"><rect x="770" y="54" width="372" height="522" rx="26"/></clipPath></defs><rect width="1200" height="630" fill="url(#bg)"/><circle cx="904" cy="320" r="315" fill="none" stroke="#dfba76" stroke-opacity=".16"/><image x="770" y="54" width="372" height="522" clip-path="url(#crop)" xlink:href="data:image/jpeg;base64,'+photo+'"/><rect x="770" y="54" width="372" height="522" rx="26" fill="none" stroke="#e9c482" stroke-opacity=".83" stroke-width="2"/><g font-family="DejaVu Sans, sans-serif"><text x="62" y="97" font-size="36" font-weight="700" fill="#fff8ed">EducART</text><text x="267" y="96" font-size="20" font-weight="700" fill="#efc582" letter-spacing="2">FORMAÇÃO ESPECIAL</text><path d="M62 121H715" stroke="#dfba76" stroke-opacity=".55"/>'+headline+'<text x="65" y="412" font-size="35" font-weight="600" fill="#efc582">com '+esc(item.name)+'</text><rect x="64" y="476" width="'+badgeWidth+'" height="48" rx="24" fill="#171d32" stroke="#efc582"/><text x="'+(64+badgeWidth/2)+'" y="507" text-anchor="middle" font-size="22" font-weight="700" fill="#fff1d5">'+badge+'</text><text x="65" y="569" font-size="21" fill="#ded8e4">educart.pro</text></g></svg>';
 const imageFile=path.join(root,imagePath.slice(1));fs.mkdirSync(path.dirname(imageFile),{recursive:true});
 await sharp(new Resvg(svg).render().asPng()).jpeg({quality:87,mozjpeg:true}).toFile(imageFile);
 }
 const html=path.join(root,route.slice(1),'index.html'), url=origin+route, img=origin+imagePath;
 const values={'og:type':'website','og:locale':'pt_BR','og:site_name':'EducART','og:title':title,'og:description':item.description,'og:url':url,'og:image':img,'og:image:secure_url':img,'og:image:type':'image/jpeg','og:image:width':String(width),'og:image:height':String(height),'og:image:alt':item.title+' com '+item.name+'. Formação Especial EducART. '+(item.badge||'Em breve.')};
 const tags=Object.entries(values).map(([k,v])=>'<meta property="'+esc(k)+'" content="'+esc(v)+'">').join('')+Object.entries({'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':item.description,'twitter:image':img}).map(([k,v])=>'<meta name="'+esc(k)+'" content="'+esc(v)+'">').join('')+'<link rel="canonical" href="'+url+'">';
 let page=fs.readFileSync(html,'utf8');
 page=page.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i,h=>h.replace(/<meta\b[^>]*(?:property|name)=["'](?:og|twitter):[^>]*>/gi,'').replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi,'').replace(/<meta\b[^>]*name=["']description["'][^>]*>/gi,'').replace('</head>','<meta name="description" content="'+esc(item.description)+'">'+tags+'</head>'));
 const oldValue='value="'+url+'"';
 if((!item.route&&!page.includes(oldValue))||(page.match(/property="og:image"/g)||[]).length!==1)throw Error('Capa ou botão de compartilhar não encontrado: '+item.slug);
 // O primeiro compartilhamento já usa uma URL nova para não reaproveitar a ficha antiga.
 page=page.replace(oldValue,'value="'+url+'?capa='+(item.shareVersion||1)+'"');
 fs.writeFileSync(html,page);
 console.log(item.slug+': capa '+width+'×'+height);
}
(async()=>{for(const item of list)await render(item);})().catch(error=>{console.error(error);process.exitCode=1;});