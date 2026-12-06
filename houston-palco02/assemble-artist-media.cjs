const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

// Preserve the approved master byte-for-byte despite the connector's per-file limit.
const dir = path.join(__dirname, 'media-parts', 'vic-ribeiro');
const files = ['dublagem-2.part-0', 'dublagem-2.part-1'];
const video = Buffer.concat(files.map(name => fs.readFileSync(path.join(dir, name))));
const checksum = createHash('sha256').update(video).digest('hex');
if (checksum !== '531b1b5e6ba1ba5368f3f09947a41205b5d18e1740e26f45fe1b9b6880fdd87b') {
  throw new Error('Vídeo de dublagem do Vic: arquivo incompleto');
}
fs.writeFileSync(path.join(__dirname, 'site/artistas/perfil/vic-ribeiro/media/video/dublagem-2.mp4'), video);
