#!/usr/bin/env bash
set -euo pipefail
npm install --prefix houston-palco02/social-render --no-audit --no-fund --ignore-scripts
node houston-palco02/social-render/render.cjs
node houston-palco02/site/assets/prepare-drive-gallery.cjs
node houston-palco02/assemble-artist-media.cjs
node houston-palco02/site/crop-profile-frames.cjs
node houston-palco02/site/build-social-metadata.cjs
node houston-palco02/social-render/vic-track-share.cjs
node houston-palco02/social-render/fernando-formation-share.cjs
node houston-palco02/social-render/formacoes-share.cjs
node houston-palco02/social-render/formacoes-listas.cjs
node houston-palco02/social-render/formacoes-fichas.cjs
node houston-palco02/social-render/formacoes-guias.cjs
node houston-palco02/social-render/formacoes-guia-compacto.cjs
node houston-palco02/social-render/formacoes-precos-padrao.cjs
node houston-palco02/social-render/navegacao-respiro.cjs

node houston-palco02/social-render/expressao-edicao-voz.cjs

node houston-palco02/social-render/revisar-linguagem-publica.cjs

node houston-palco02/social-render/radar-cultural-dezembro.cjs

node houston-palco02/social-render/creditos-fotograficos.cjs

node houston-palco02/social-render/pe-de-riso-corpoetico.cjs
