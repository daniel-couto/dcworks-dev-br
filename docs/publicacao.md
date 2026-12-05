# Publicação — 05/12/2026

## Configuração

- Repositório: `daniel-couto/dcworks-dev-br`.
- Branch: `main`.
- Pages: publicação por GitHub Actions, somente com os arquivos estáticos em `dist/`.
- O plano atual foi recusado para Pages em repositório privado pela API (HTTP 422). O proprietário autorizou a mudança para público; somente o repositório do site foi alterado.
- Código e binários do Asno não foram tornados públicos. O mostruário apresenta o aplicativo e anuncia download em preparação.

## Domínio próprio pendente

Domínio previsto: `danielcouto.dev.br`, confirmado nos documentos do projeto de referência.

O domínio já aponta para os quatro endereços A do GitHub Pages. `www` é CNAME para `daniel-couto.github.io`. A consulta ao resolvedor público retornou validação DNSSEC para os registros A do domínio e CNAME de `www`. Nenhum registro DNS foi alterado.

A API recusou associar o domínio, com a mensagem de que ele já está tomado. Uma consulta HTTPS retornou conteúdo de apostas, não o site deste projeto. Nenhum dos repositórios Pages consultados na conta tinha esse domínio configurado.

É necessário verificar o domínio em https://github.com/settings/pages, cadastrar no DNS o TXT fornecido pelo GitHub e concluir a verificação. Depois, repetir a associação ao Pages deste repositório e conferir certificado e redirecionamentos antes de impor HTTPS.

Não alterar o Pages de `daniel-couto/daniel-couto.github.io`: ele mantém o domínio `www.danielcouto.me`. O endereço padrão do novo projeto pode herdar esse domínio até a recuperação do `.dev.br`.

## Verificação local

- Links e 15 âncoras válidos.
- Teste do artefato público aprovado: apenas HTML, CSS, JS, imagem, favicon e `.nojekyll`.
- ZIP original local com tamanho e SHA-256 conferidos; excluído do Git e de `dist/`.
- Artefato sem links de download indisponíveis, documentação ou logs locais.
- Dependências externas de runtime: nenhuma. Actions oficiais fixadas em commits.

Estado do deploy e verificações HTTP remotas serão registrados após a execução do workflow.

## Deploy concluído

Workflow de publicação aprovado para o commit `354d7da67e5c98c8561f10e23a7c0d4a1d5288ec`: https://github.com/daniel-couto/dcworks-dev-br/actions/runs/47500612229.

O Pages informou o endereço herdado `http://www.danielcouto.me/dcworks-dev-br/`, ainda sem domínio próprio nem HTTPS imposto neste projeto. A publicação no domínio final permanece pendente de verificação de titularidade.

O proprietário obteve o desafio TXT em suas configurações do GitHub. A consulta pública ao nome `_github-pages-challenge-daniel-couto.danielcouto.dev.br` retornou NXDOMAIN nos resolvedores Google e Cloudflare; o registro precisa ser cadastrado no DNS antes de clicar Verify. Nenhum DNS foi alterado pelo agente.
