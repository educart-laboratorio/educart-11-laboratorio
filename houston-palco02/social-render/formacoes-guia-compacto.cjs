'use strict';
const fs=require('node:fs'), path=require('node:path');
const root=process.env.EDUCART_GUIDE_SITE||path.join(__dirname,'../site');
const file=path.join(root,'educart-base.html');
let html=fs.readFileSync(file,'utf8');
if(html.includes('id="guias-respiro-educart"'))throw Error('A diagramação compacta já foi incorporada.');
for(const id of ['formation-guide','fernando-guide']){
 const re=new RegExp('<dialog id="'+id+'"[\\s\\S]*?<\\/dialog>');
 const old=html.match(re)?.[0];
 if(!old)throw Error('Guia ausente: '+id);
 let guide=old;
 const offer=guide.indexOf('<div class="fss-investment"');
 const actions=guide.indexOf('<div class="formation-cta fss-actions"',offer);
 const stepTwo=guide.indexOf('<section class="guide-slide" data-guide-slide="1"');
 if(offer<0||actions<=offer||actions>=stepTwo)throw Error('Preço fora do resumo: '+id);
 guide=guide.slice(0,offer)+guide.slice(actions);
 if(id==='formation-guide'){
  const list=guide.match(/<section class="formation-list-public"[^>]*>[\s\S]*?<\/section>/)?.[0];
  const end='</section></div><footer class="guide-footer">';
  if(!list||!guide.includes(end))throw Error('Lista CorPoÉtico não encontrada.');
  guide=guide.replace(list,'').replace(end,list+end);
 }
 if(id==='fernando-guide'){
  guide=guide.replace('Fale com a equipe para confirmar a inscrição.','Confirme a inscrição com a equipe.')
   .replace('Manifestar interesse não reserva vaga nem confirma pagamento.','Interesse não reserva vaga.');
 }
 html=html.replace(old,()=>guide);
}
const css=`
:is(#formation-guide,#fernando-guide) .guide-frame{padding:clamp(12px,3.8vw,20px)!important;gap:0!important}
:is(#formation-guide,#fernando-guide) .guide-header{gap:8px!important;margin:0 0 8px!important;padding:0!important}
:is(#formation-guide,#fernando-guide) .guide-header h2{font-size:clamp(1.2rem,5.7vw,1.65rem)!important;margin:4px 0 0!important;line-height:1.12}
:is(#formation-guide,#fernando-guide) .guide-close{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}
:is(#formation-guide,#fernando-guide) .guide-progress{margin:2px 0 3px!important}
:is(#formation-guide,#fernando-guide) .guide-count{margin:0 0 6px!important;line-height:1.15}
:is(#formation-guide,#fernando-guide) .guide-pages{padding:0 1px 4px!important;scroll-padding:6px}
:is(#formation-guide,#fernando-guide) .guide-slide{padding:0!important}
:is(#formation-guide,#fernando-guide) .guide-slide>h3{font-size:clamp(1.2rem,5vw,1.65rem)!important;line-height:1.16!important;margin:4px 0 8px!important}
:is(#formation-guide,#fernando-guide) .guide-slide>p{margin:6px 0 8px!important;line-height:1.35}
:is(#formation-guide,#fernando-guide) .formation-summary-sheet{padding:10px!important;gap:7px 10px!important;margin:0!important;grid-template-columns:minmax(0,1fr) minmax(72px,30%)!important}
:is(#formation-guide,#fernando-guide) .formation-summary-sheet .fss-photo{grid-area:1/2!important;width:100%!important;height:auto!important;aspect-ratio:1 / 1!important;max-height:118px!important;object-fit:cover!important}
:is(#formation-guide,#fernando-guide) .formation-summary-sheet .fss-copy{align-self:center}
:is(#formation-guide,#fernando-guide) .formation-summary-sheet .fss-lead-wide{margin:0 0 2px!important;font-size:clamp(.88rem,3.8vw,1.04rem)!important;line-height:1.36}
:is(#formation-guide,#fernando-guide) .formation-summary-sheet .fss-meta{gap:4px!important}
:is(#formation-guide,#fernando-guide) .formation-summary-sheet .fss-meta li{padding:2px 6px!important;font-size:.72rem!important}
:is(#formation-guide,#fernando-guide) .guide-secondary-image{margin:0 0 8px!important;width:100%!important;height:clamp(76px,14dvh,120px)!important;aspect-ratio:auto!important;max-width:none!important}
:is(#formation-guide,#fernando-guide) .guide-fact{padding:9px 11px!important;gap:3px!important;margin:0 0 7px!important}
:is(#formation-guide,#fernando-guide) .guide-fact strong{font-size:clamp(1.35rem,6.4vw,1.9rem)!important}
:is(#formation-guide,#fernando-guide) .guide-price-grid{gap:7px!important;margin:5px 0 7px!important}
:is(#formation-guide,#fernando-guide) .guide-price,
:is(#formation-guide,#fernando-guide) [data-guide-slide="2"] .guide-price{gap:5px!important;padding:8px!important;min-height:0!important;grid-template-rows:auto auto auto!important}
:is(#formation-guide,#fernando-guide) .guide-price strong{font-size:clamp(1.18rem,5.5vw,1.75rem)!important}
:is(#formation-guide,#fernando-guide) .guide-price span{font-size:clamp(.68rem,3vw,.84rem)!important;line-height:1.2}
:is(#formation-guide,#fernando-guide) [data-guide-slide="2"] .fss-investment .fss-offer{padding:8px 10px!important;gap:4px!important}
:is(#formation-guide,#fernando-guide) [data-guide-slide="2"] .fss-investment .fss-house{margin-top:5px!important}
:is(#formation-guide,#fernando-guide) .guide-process{margin:5px 0 6px!important;gap:4px!important}
:is(#formation-guide,#fernando-guide) .guide-process p{margin:0!important;gap:7px!important;font-size:.89rem;line-height:1.24}
:is(#formation-guide,#fernando-guide) .guide-process p b{width:25px!important;height:25px!important;min-width:25px!important;font-size:.78rem}
:is(#formation-guide,#fernando-guide) .formation-list-public{padding:8px!important;margin:6px 0 3px!important}
:is(#formation-guide,#fernando-guide) .formation-list-public h2{font-size:.94rem!important;margin:0 0 3px!important}
:is(#formation-guide,#fernando-guide) .formation-list-public p{margin:0 0 4px!important;line-height:1.2}
:is(#formation-guide,#fernando-guide) .formation-list-public small{display:block;line-height:1.2;font-size:.71rem}
:is(#formation-guide,#fernando-guide) .formation-list-public ol{grid-template-columns:repeat(10,minmax(0,1fr))!important;gap:3px!important;margin:3px 0 5px!important}
:is(#formation-guide,#fernando-guide) .formation-list-public li{min-height:24px!important;font-size:.68rem!important;padding:1px!important}
:is(#formation-guide,#fernando-guide) .guide-footer{padding:7px 0 0!important;margin:5px 0 0!important;gap:7px!important}
:is(#formation-guide,#fernando-guide) .guide-footer button{min-height:44px!important;height:auto!important;padding:5px 7px!important}
@media(max-height:620px){
 :is(#formation-guide,#fernando-guide) .guide-secondary-image{height:clamp(62px,12dvh,86px)!important}
 :is(#formation-guide,#fernando-guide) .guide-frame{padding:10px!important}
 :is(#formation-guide,#fernando-guide) .guide-header h2{font-size:1.18rem!important}
}
@media(max-width:380px){
 :is(#formation-guide,#fernando-guide) [data-guide-slide="2"] .guide-secondary-image{height:55px!important;margin-bottom:5px!important}
 :is(#formation-guide,#fernando-guide) [data-guide-slide="2"] .fss-investment{margin:1px 0 4px!important}
 :is(#formation-guide,#fernando-guide) [data-guide-slide="2"] .fss-house{padding-left:7px}
 :is(#formation-guide,#fernando-guide) [data-guide-slide="2"] .fss-investment button{margin-top:3px!important}
}

`;
fs.writeFileSync(file,html.replace('</head>',()=>'<style id="guias-respiro-educart">'+css+'</style></head>'));
console.log('Diagramação mais compacta; preços só no passo de investimento dos guias.');
