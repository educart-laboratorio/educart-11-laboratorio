// Distinct metadata for existing query links, without redirecting or duplicating the UI.
const toCanon = path => path.replace(/\/(?:index\.html)?$/, '') || '/';
const known = {'/agenda': 1, '/escola/catalogo': 1, '/': 1};
export function shareLookup(request) {
  const u = new URL(request.url);
  const path = toCanon(u.pathname);
  if (!Object.hasOwn(known, path)) return null;
  if (path === '/agenda') {
    if (u.searchParams.has('sessao')) return ['sessions', u.searchParams.get('sessao')];
    if (u.searchParams.has('evento')) return ['events', u.searchParams.get('evento')];
    if (u.searchParams.get('radar') === '1') return ['views', 'radar'];
  } else if (path === '/' && u.searchParams.get('oportunidades') === '1') return ['views', 'opportunities'];
  else if (path === '/escola/catalogo' && u.searchParams.get('ver') === 'servicos') return ['views', 'services'];
  return null;
}

const escapeHTML = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export async function shareMetadata(request, env, response) {
  const wanted = shareLookup(request);
  if (!wanted || request.method !== 'GET' || response.status !== 200 || !response.headers.get('content-type')?.includes('text/html')) return response;
  const url = new URL('/og/links/cards.json', request.url);
  const result = await env.ASSETS.fetch(new Request(url));
  if (!result.ok) return response;
  let db;
  try { db = await result.json(); } catch { return response; }
  const [kind,key] = wanted;
  const table = db[kind];
  if (!table || !Object.hasOwn(table,key)) return response;
  const record = kind==='events' ? db.sessions[table[key]] : table[key];
  if (!record || !record['og:image'] || !record['og:url']) return response;
  const elements = Object.entries(record).map(([name,value])=>'<meta '+(name.startsWith('twitter:')?'name':'property')+'="'+name+'" content="'+escapeHTML(value)+'">').join('\n');
  const h = new Headers(response.headers);
  h.delete('etag'); h.delete('last-modified');
  return new HTMLRewriter()
    .on('meta', {element(el){const key=el.getAttribute('property')??el.getAttribute('name');if(key&&Object.hasOwn(record,key))el.remove();}})
    .on('link[rel="canonical"]', {element(el){el.remove();}})
    .on('head',{element(el){el.append('\n'+elements+'\n<link rel="canonical" href="'+escapeHTML(record['og:url'])+'">\n',{html:true});}})
    .transform(new Response(response.body,{status:response.status,statusText:response.statusText,headers:h}));
}
