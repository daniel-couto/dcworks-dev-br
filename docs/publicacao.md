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


## Domínio recuperado e publicação concluída

Após o proprietário salvar o TXT no Registro.br e verificar o domínio no GitHub, a API passou a aceitar a associação de `danielcouto.dev.br` a este repositório (HTTP 204). O estado retornado foi `protected_domain_state: verified`, com certificado aprovado para o domínio e `www`. HTTPS obrigatório ativado com sucesso.

Republicação aprovada: https://github.com/daniel-couto/dcworks-dev-br/actions/runs/47501346944.

Verificações externas: domínio principal responde 200 com o conteúdo correto; `www` redireciona ao principal por HTTPS; HTTP redireciona a HTTPS. CSS e JavaScript coincidem com o build após normalização de finais de linha e BOM entre Windows e Linux; imagem coincide por SHA-256 binário. Download do Asno continua explicitamente em preparação.

O conteúdo de apostas observado anteriormente é compatível com uma associação indevida em Pages enquanto o DNS permanecia apontado ao serviço sem domínio verificado. Não foi realizada perícia das contas nem demonstrado acesso indevido ao Registro.br. A associação antiga foi liberada e o domínio está protegido pela verificação da conta. Manter o TXT publicado para preservar a verificação. Nenhuma configuração do danielcouto.me foi alterada.


## Real Price no mostruário

Em 05/12/2026, o proprietário solicitou incluir o Real Price, cujo desenvolvimento será realizado separadamente. Adicionado ao catálogo como em desenvolvimento, com disponibilidade em breve. Funcionalidades, plataforma e datas não foram presumidas; nenhum link de acesso ou download foi inventado. O catálogo passa a indicar dois aplicativos. O Asno e sua demonstração foram preservados.

## Página dedicada do Asno — 13/12/2026

Publicada em https://danielcouto.dev.br/asno/ com apresentação, regras e ordem, underscores, duplicatas, limpeza protegida, segurança e disponibilidade. Catálogo atualizado para fontes 0.3.2; download binário continua em preparação. Imagem sem rédea preservada. Guias no repositório público do Asno, preparados para Read the Docs. Artefato continua sem arquivos internos ou ZIPs. Links locais, âncoras, allowlist e build/teste passaram. Deploy do commit 730427c1d493da6761c381cb17b2c540bc4e1e3d concluído: https://github.com/daniel-couto/dcworks-dev-br/actions/runs/49123875774. Página e CSS confirmados por HTTPS 200. Nenhum DNS ou configuração do Pages alterado.


## Real Price em teste fechado — 15/12/2026

Solicitação do proprietário: substituir o aviso em desenvolvimento pela apresentação do aplicativo Android em teste fechado. Conteúdo baseado no convite fornecido e no README/ficha de loja do projeto Real Price. Página própria em `/realprice/`, com porcentagem do orçamento, horas de trabalho, câmera, código de barras e NFC-e descritos conforme as limitações documentadas. Ícone e duas capturas copiadas dos materiais da loja, sem modificar o projeto do aplicativo.

Links de participação fornecidos pelo proprietário: grupo `https://groups.google.com/g/testadores-realprice` e inscrição `https://play.google.com/apps/testing/br.dev.danielcouto.realprice`. A página orienta usar a mesma conta Google e manter a participação por 14 dias. Não anuncia lançamento público, iOS ou download direto de APK. Capturas contêm valores e produto ilustrativos. A política de privacidade existente foi preservada.


## ASNO portátil alpha — 15/12/2026

O proprietário autorizou disponibilizar o aplicativo para testes da comunidade, com aviso alpha/beta. Escolhido o rótulo prévia alpha. Conferidos os fontes públicos 0.3.2, licença MIT e ausência de releases binárias no repositório do app.

Distribuição: pacote público portátil 0.3.1 preparado na conversa do Asno em 05/12, conforme DISTRIBUICAO_PUBLICA_0.3.1.md. SHA-256 a8663468d762a437a8bf2bc6140d0319d9a868da4983f61d1616dfc19bdeaa94, 121896718 bytes, 579 arquivos; CRC e todos os hashes internos conferidos novamente. Sem certificados, MSIX de teste ou LICENSE.proposed. ZIP preservado sem recompactar.

Pré-release de distribuição no repositório do site: tag asno-0.3.1-alpha. Ela identifica a entrega binária e não uma revisão dos fontes do aplicativo. Assets permitidos: ZIP, checksum e manifesto público original. Site, página Asno e documentação distinguem portátil 0.3.1 de fontes 0.3.2, exibem aviso experimental/backup/ausência de assinatura e mantêm Microsoft Store e menu moderno como pendentes. Nenhuma confiança de certificados ou instalação foi alterada.

Pre-release publicada: https://github.com/daniel-couto/dcworks-dev-br/releases/tag/asno-0.3.1-alpha. Download remoto completo conferido: 121896718 bytes e SHA-256 idêntico ao original.


## ASNO: âncora de download e Wish2Friends — 15/12/2026

Adicionado atalho `#downloads` tanto no destaque inicial quanto na apresentação do ASNO no mostruário, preservando o link para a página explicativa e a rolagem suave existente.

Wish2Friends incluído como projeto web, com domínio fornecido pelo proprietário. Descrição baseada no README e na decisão de nome ADR-0033 do projeto `daniel-couto/wishlist2friends`: listas compartilhadas, reservas discretas e acompanhamento de preços, gratuito e sem anúncios. O domínio retornou HTTP 403 à consulta automática; não foi afirmado lançamento estável ou disponibilidade Android na loja. Nenhum arquivo do projeto Wish2Friends foi alterado.

Proposta vetorial de logo em `assets/wish2friends-logo.svg` e símbolo em `assets/wish2friends-mark.svg`, preservando o motivo do presente e o magenta #b4235a encontrados no projeto. O laço representa dois desejos que se encontram. A composição com o nome e a frase proposta “Desejos que aproximam” fica disponível como material para revisão; só o símbolo é usado na entrada do catálogo. A identidade não foi aplicada ao site/app externo.
