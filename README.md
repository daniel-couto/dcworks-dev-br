# DC Works — aplicativos

Site de aplicativos de Daniel Couto, com identidade baseada no novo danielcouto.me.

## Desenvolvimento

Node 22 ou superior, sem dependências externas.

- `npm run dev`: prévia em http://127.0.0.1:4180. Use a variável `PORT` para outra porta.
- `npm run check`: valida links, âncoras e a disponibilidade anunciada do download.
- `npm test`: verifica que o artefato público contém somente o site, sem arquivos internos ou binários locais.
- `npm run build:public`: gera `dist/` com HTML, CSS, JS, ícones e a imagem do Asno.
- `npm run check:archive`: opcional, confere tamanho e SHA-256 do pacote local do Asno.

A demonstração de renomeação é ilustrativa e opera apenas sobre texto no navegador. Não acessa arquivos, não envia dados e não usa rastreamento, fontes externas ou serviços de terceiros.

## Publicação

Repositório: https://github.com/daniel-couto/dcworks-dev-br.

O GitHub Pages recebe apenas `dist/` pelo workflow de publicação. Os arquivos do repositório, logs, documentação interna e pacotes locais não são incluídos no site. Configuração de domínio e estado da publicação são registrados em `docs/publicacao.md`.

O proprietário autorizou tornar este repositório público em 05/12/2026 caso o plano não permitisse Pages privado. A API do GitHub confirmou essa limitação.

## ASNO

Asno - Sanitize Names Only tem download portátil **0.3.1 alpha** em GitHub Releases deste repositório, com checksum e avisos experimentais no site. Os fontes atuais do aplicativo estão na **0.3.2** em `daniel-couto/asno-sanitizes-names-only`; a tag de distribuição deste site não é uma tag dos fontes do aplicativo.

Somente os três artefatos públicos preparados no projeto Asno foram enviados à pré-release: ZIP, checksum e metadados. O pacote não foi recompacotado. Licença do código próprio MIT, avisos separados para dependências e identidade visual. Não distribuir a pasta `out/` inteira.

`release.json` descreve o download; o ZIP local continua ignorado pelo Git e excluído de `dist/`. O site aponta aos assets de Releases. Assinatura de produção, Microsoft Store e menu moderno continuam pendentes. Não importar certificados nem desativar proteções.

## Verificações

A versão local inicial teve SHA-256 e CRC dos 586 arquivos do ZIP conferidos. Demonstração validada para três perfis e entrada vazia. As novas verificações de publicação e evidências remotas são registradas no documento de publicação.
