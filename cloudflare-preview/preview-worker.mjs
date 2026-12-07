const headers = {
  "cache-control": "private, no-store",
  "x-robots-tag": "noindex, nofollow, noarchive",
  "x-educart-source": "__SOURCE__"
};
export default {
  async fetch(request, env) {
    const got = request.headers.get("Authorization") || "";
    const input = new TextEncoder();
    const hash = (s) => crypto.subtle.digest("SHA-256", input.encode(s)).then((v) => new Uint8Array(v));
    const [expected, actual] = await Promise.all([hash("Basic " + btoa("bispo:" + env.PREVIEW_PASSWORD)), hash(got)]);
    let diff = 0;
    for (let i = 0; i < 32; i++) diff |= expected[i] ^ actual[i];
    if (diff !== 0 || !env.PREVIEW_PASSWORD) return new Response("Espelho privado da EducART", {status:401, headers:{...headers, "WWW-Authenticate":'Basic realm="EducART Preview", charset="UTF-8"'}});
    if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, {status:405,headers});
    const route = new URL(request.url).pathname;
    const target = route === "/__previa-interesse/fernando" ? env.PREVIEW_FERNANDO_GROUP
      : route === "/__previa-interesse/corpoetico" ? env.PREVIEW_CORPO_GROUP : null;
    if (target) return new Response(null, {status:302, headers:{...headers, Location:target}});
    const h = new Headers(request.headers);
    h.delete("Authorization");
    const response = await env.ASSETS.fetch(new Request(request, {headers:h}));
    const out = new Response(response.body, response);
    for (const [k, v] of Object.entries(headers)) out.headers.set(k, v);
    return out;
  }
}
