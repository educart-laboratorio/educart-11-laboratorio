from pathlib import Path
import re,sys
root=Path(sys.argv[1])
p=root/'educart-navigation-v23-1.js'
s=p.read_text()
start=s.index('/* EducART · Oportunidades — painel de embarque profissional. */')
end=s.index('\n})();',start)+len('\n})();')
code=s[start:end]
folder=root/'__familia';folder.mkdir(exist_ok=True)
(folder/'opportunities.js').write_text(code.replace("if(!link||document.getElementById('educart-oportunidades'))return;","if(!link||document.getElementById('educart-oportunidades'))return;\n  link.href='#educart-oportunidades';"))
stub="""/* A lista e o conteúdo de Oportunidades ficam no módulo reservado. */
(()=>{'use strict';const link=document.querySelector('[data-educart-area="oportunidades"]');if(!link)return;
link.href='/oportunidades/';
const old=new URLSearchParams(location.search).get('oportunidade');
if(old&&/^[a-z0-9-]{1,64}$/.test(old)){location.replace('/oportunidades/'+old+'/');return;}
fetch('/__familia/estado',{credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(r=>{
 if(!r?.acesso)return;const module=document.createElement('script');module.src='/__familia/opportunities.js';
 document.head.append(module);
}).catch(()=>{});
})();"""
p.write_text(s[:start]+stub+s[end:])
# The same direct URLs used by the catalogue, with no redirect to a public equivalent.
links=re.findall(r"""title:'([^']+)',label:'[^']*',cover:'[^']*',url:'(/oportunidades/[a-z0-9-]+/)'""",code)
assert links
import html
items=''.join('<li><a href="'+url+'">'+html.escape(title)+'</a></li>' for title,url in links)
(root/'oportunidades'/'index.html').write_text('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Oportunidades | EducART</title><link rel="stylesheet" href="/educart-pages.css"><main class="shell"><h1>Oportunidades EducART</h1><ul>'+items+'</ul><a href="/">Voltar ao portal</a></main></html>')
assert 'NordesteLAB' not in p.read_text()
