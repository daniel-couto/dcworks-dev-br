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

Nome oficial: Asno - Sanitize Names Only. Imagem original do projeto. A versão demonstrada é a prévia 0.3.0. O site anuncia **download em preparação**: nenhum pacote é disponibilizado pela publicação atual.

`release.json` e `downloads/SHA256SUMS.txt` documentam o ZIP WinUI original de 22/11/2026. O ZIP local não é versionado nem incluído no build. Ele antecede as atualizações de 30/11 no menu clássico e na interface.

Antes de disponibilizar um aplicativo para download, revisar o pacote e documentação, confirmar a licença atualmente proposta, atualizar os binários e os metadados e definir um endereço público para releases. `publicApproved` não deve ser alterado sem essa revisão. A assinatura reconhecida e o menu moderno continuam adiados, conforme decisão registrada no projeto Asno; não alterar a confiança de certificados.

## Verificações

A versão local inicial teve SHA-256 e CRC dos 586 arquivos do ZIP conferidos. Demonstração validada para três perfis e entrada vazia. As novas verificações de publicação e evidências remotas são registradas no documento de publicação.
