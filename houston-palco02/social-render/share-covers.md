## Capas de compartilhamento

Depois de gerar o build da EducART, execute `python3 houston-palco02/social-render/share-covers.py <pasta-do-build>`. O ambiente precisa de Pillow e fonte DejaVu em `/usr/share/fonts/truetype/dejavu` ou `EDUCART_FONT_DIR`. O script preserva capas locais distintas e a capa da home, gera JPEG 1200 × 630 para as lacunas, e monta `og/links/cards.json` a partir da Agenda publicada. O alias antigo da Interpretação Teatral representa o mesmo conteúdo.

Nos Workers de prévia e produção, inclua `share-metadata.mjs`. Importe `shareLookup` e `shareMetadata`, remova `if-none-match`/`if-modified-since` do pedido ao asset nas rotas identificadas por `shareLookup`, e antes do retorno chame `shareMetadata(request, env, out)`. Preserve autenticação na prévia e exclusões da Secretaria/rotas administrativas. O módulo coloca os metadados na resposta HTML dos links com parâmetros, mantendo as rotas e o JavaScript do Radar intactos. Não altere o ambiente público sem aprovação.
