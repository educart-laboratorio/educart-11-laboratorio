const fs = require('node:fs');
const path = require('node:path');
const root = process.argv[2] || path.join(__dirname, '..', 'site');
if (!root) throw new Error('Informe a pasta de saída.');
const profiles = {
  'ainda-somos': ['Fotos em destaque', 'Crislan Valente'],
  'isopor': ['Fotos em destaque', 'Crislan Valente'],
  'o-rico-avarento': ['Fotografias do espetáculo', 'Adson Almeida'],
  'mesmo-que-a-chama-se-apague': ['Acervo e registros', 'Tarcísio Ivo', '/artistas/perfil/tarciso-ivo/'],
  'reuniao-de-condominio': ['Acervo e registros', 'Danilo Barreto']
};
const result = [];
for (const [slug, [heading, name, href]] of Object.entries(profiles)) {
  const file = path.join(root, 'espetaculos', slug, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes('data-photo-credit')) continue;
  const label = href ? '<a href="' + href + '" style="color:inherit;text-decoration:underline;text-underline-offset:.2em">' + name + '</a>' : name;
  const credit = '<p data-photo-credit style="margin:.35rem 0 .7rem"><strong>Fotografia:</strong> ' + label + '</p>';
  const title = '<h2>' + heading + '</h2>';
  const marker = heading === 'Fotos em destaque' ? '</div><div class="photos">' : title;
  const offset = html.indexOf(marker, html.indexOf(title));
  if (!html.includes(title) || offset === -1) throw new Error('Cabeçalho de galeria ausente: ' + slug);
  const point = offset + (heading === 'Fotos em destaque' ? '</div>'.length : marker.length);
  result.push([file, html.slice(0, point) + credit + html.slice(point)]);
}
for (const [file, html] of result) {
  const temp = file + '.credit-' + process.pid;
  fs.writeFileSync(temp, html);
  fs.renameSync(temp, file);
}
