const headers = {"cache-control":"private, no-store","x-robots-tag":"noindex, nofollow, noarchive","x-educart-source":"__SOURCE__","x-content-type-options":"nosniff"};
const cookieName="__Host-educart_familia";
const term=7*24*60*60;
const te=new TextEncoder();
const htmlEsc=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const hex=b=>[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,"0")).join("");
const hash=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",te.encode(s)));
async function eq(a,b){const [x,y]=await Promise.all([hash(a),hash(b)]);let d=0;for(let i=0;i<x.length;i++)d|=x[i]^y[i];return d===0;}
async function sign(payload,env) {
 const key=await crypto.subtle.importKey("raw",te.encode(env.PREVIEW_PASSWORD+"\u0000"+env.FAMILY_PASSPHRASE),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 return hex(await crypto.subtle.sign("HMAC",key,te.encode(payload)));
}
function pathname(url){
 let p=url.pathname;
 try{p=decodeURIComponent(p);}catch{}
 return p.toLowerCase().replace(/\\/g,"/").replace(/\/+/g,"/").replace(/\/index\.html$/,"/");
}
function gated(p){
 return /^\/(agenda|espetaculos|editais|radar(?:-de-editais)?|oportunidades|acervo|acervo-fotografico)(?:\/|\.|$)/.test(p)
 || /^\/og\/(?:agenda-|radar-|nordestelab|bocas-do-inferno|colab-talents|rio-negro|menina|marcela-altberg)/.test(p)
 || p==="/festival-data.json"||p==="/__familia/opportunities.js";
}
function localNext(v,url){
 if(typeof v!=="string"||!v.startsWith("/")||v.startsWith("//")||v.includes("\\"))return "/agenda/";
 try{const dest=new URL(v,url.origin);if(dest.origin===url.origin&&gated(pathname(dest))&&!dest.pathname.startsWith("/__familia/"))return dest.pathname+dest.search;}catch{}
 return "/agenda/";
}
async function session(request,env) {
 if(!env.FAMILY_PASSPHRASE)return false;
 const value=(request.headers.get("cookie")||"").split(/;\s*/).find(x=>x.startsWith(cookieName+"="))?.slice(cookieName.length+1)||"";
 const match=value.match(/^(\d{10})\.([0-9a-f]{32})\.([0-9a-f]{64})$/);
 if(!match)return false;
 const now=Math.floor(Date.now()/1000),expiry=Number(match[1]);
 return expiry>now&&expiry<=now+term&&await eq(match[3],await sign(match[1]+"."+match[2],env));
}
const page=(title,content,status=200)=>new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+htmlEsc(title)+' | EducART</title><style>html{color-scheme:dark}body{font:16px/1.5 system-ui;color:#fff5e5;background:radial-gradient(ellipse at top,#283850,#0d1422 72%);margin:0;min-height:100vh;display:grid;place-items:center}main{box-sizing:border-box;width:min(92%,430px);background:#172135;border:1px solid #c3a26888;border-radius:18px;padding:24px;box-shadow:0 12px 40px #0008,inset 0 1px #ffffff1a}h1{margin:.15em 0;font-size:1.75rem;color:#ffdfa2}label{display:block;font-weight:700}input,button{box-sizing:border-box;font:inherit;width:100%;min-height:46px;border-radius:10px;margin:6px 0 14px;padding:8px 10px}input{border:1px solid #90a1b6;background:#101a2a;color:#fff}button{color:#272015;font-weight:800;border:1px solid #ffe0a2;background:linear-gradient(#fff1bf,#e4af53 58%,#ca8e34);box-shadow:inset 0 1px #fff8,0 3px 8px #0006;cursor:pointer}button:active{transform:translateY(1px)}a{color:#ffdfa2}a:focus-visible,input:focus-visible,button:focus-visible{outline:2px solid #ffdc85;outline-offset:3px}nav{display:flex;flex-wrap:wrap;gap:15px}</style><main>'+content+'</main></html>',{status,headers:{...headers,"content-type":"text/html; charset=utf-8","content-security-policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'self'; base-uri 'none'"}});
function gate(next,error=false){return page("Família EducART",'<h1>Família EducART</h1><p>Esta área é reservada à Família. Use a palavra de acesso do grupo.</p>'+(error?'<p role="alert">A palavra não confere. Tente de novo.</p>':'')+'<form action="/__familia/entrar" method="post"><input type="hidden" name="next" value="'+htmlEsc(next)+'"><label for="palavra">Palavra da Família</label><input id="palavra" type="password" autocomplete="current-password" maxlength="128" name="palavra" required><button>Entrar</button></form><nav><a href="/escola">Escola</a><a href="/artistas/">Artistas</a></nav>',error?401:200);}
export default {async fetch(request,env){
 const got=request.headers.get("authorization")||"";
 if(!env.PREVIEW_PASSWORD||!await eq(got,"Basic "+btoa("bispo:"+env.PREVIEW_PASSWORD)))return new Response("Espelho privado da EducART",{status:401,headers:{...headers,"WWW-Authenticate":'Basic realm="EducART Preview", charset="UTF-8"'}});
 const url=new URL(request.url),route=pathname(url);
 if(route==="/__familia/entrar"&&request.method==="POST"){
  const origin=request.headers.get("origin");if(origin&&origin!==url.origin)return new Response(null,{status:403,headers});
  const size=Number(request.headers.get("content-length")||0);if(size>2048||!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded"))return new Response(null,{status:400,headers});
  const raw=await request.text();if(raw.length>2048)return new Response(null,{status:400,headers});
  const data=new URLSearchParams(raw),next=localNext(data.get("next"),url),value=data.get("palavra")?.trim()||"";
  if(!env.FAMILY_PASSPHRASE||!value||value.length>128||!await eq(value,env.FAMILY_PASSPHRASE))return gate(next,true);
  const rawToken=(Math.floor(Date.now()/1000)+term)+"."+hex(crypto.getRandomValues(new Uint8Array(16)));
  return new Response(null,{status:303,headers:{...headers,Location:next,"Set-Cookie":cookieName+"="+rawToken+"."+await sign(rawToken,env)+"; Path=/; Max-Age="+term+"; Secure; HttpOnly; SameSite=Strict"}});
 }
 if(request.method!=="GET"&&request.method!=="HEAD")return new Response(null,{status:405,headers});
 const active=await session(request,env);
 if(route==="/__familia/estado")return Response.json({acesso:active},{headers});
 if(gated(route)&&!active){
  if(request.headers.get("sec-fetch-dest")==="script"||route.endsWith(".js")||route.endsWith(".json")||/\.(png|svg|jpg|webp|mp4|pdf)$/.test(route))return new Response(null,{status:403,headers});
  return gate(localNext(url.pathname+url.search,url));
 }
 const target=route==="/__previa-interesse/fernando"?env.PREVIEW_FERNANDO_GROUP:route==="/__previa-interesse/corpoetico"?env.PREVIEW_CORPO_GROUP:null;
 if(target)return new Response(null,{status:302,headers:{...headers,Location:target}});
 const h=new Headers(request.headers);h.delete("authorization");h.delete("cookie");
 const response=await env.ASSETS.fetch(new Request(request,{headers:h}));
 const out=new Response(response.body,response);for(const [k,v] of Object.entries(headers))out.headers.set(k,v);return out;
}};
