# DC Works — aplicativos

Vitrine local do .dev.br, criada em 05/12/2026 em `D:\dev\dcworks-dev-br`.

## Executar

Node 22 ou superior; nenhuma dependência externa.

- `npm run dev`: prévia em http://127.0.0.1:4180.
- `npm run check`: verifica links, âncoras, tamanho e SHA-256 do ZIP.
- `npm run build`: gera `dist/` para revisão local, incluindo o download.
- `npm run build:public`: bloqueado enquanto `release.json` não tiver distribuição aprovada. Não alterar esse campo sem resolver as pendências abaixo.

Identidade baseada na implementação local do danielcouto.me em `D:\dev\dcworks-site-poc`: cores, fontes de sistema, marca tipográfica, linhas finas e espaços amplos. HTML/CSS/JS estáticos, sem rastreamento, formulários remotos, fontes externas ou dependências. A demonstração de renomeação é ilustrativa e opera apenas sobre texto.

## ASNO

Nome oficial: Asno - Sanitize Names Only. Imagem copiada do projeto existente, sem geração ou modificação.

O download é uma cópia exata do ZIP WinUI 0.3.0 de 22/11/2026, não um empacotamento da instalação atualizada de 30/11. Origem: `D:\dev\asno-sanitizes-names-only\out\ASNO-0.3.0-winui-windows-x64-preview.zip`. O checksum é registrado em `release.json` e `downloads/SHA256SUMS.txt`. O ZIP é ignorado pelo Git; deve ser obtido dessa origem e verificado para reproduzir o build local.

## Antes de publicação externa

1. Confirmar a licença: o pacote contém `LICENSE.proposed`, que declara depender de confirmação do proprietário antes de publicação externa.
2. Revisar conteúdo e documentação do pacote para distribuição pública, inclusive referências locais. Preferir uma nova release com os ajustes de 30/11, sem certificados, estado pessoal ou ferramentas de teste.
3. Assinatura reconhecida e menu moderno permanecem adiados conforme decisão registrada no ASNO. Não alterar confiança de certificados.
4. Definir o domínio exato e o destino de hospedagem. Nenhum DNS ou serviço externo foi alterado. O ZIP tem cerca de 115 MiB; verificar o limite por arquivo do provedor e usar hospedagem própria para releases quando necessário.
5. Após a revisão, atualizar os metadados, data, checksum e textos públicos; remover a indicação de revisão local e aprovar a distribuição no manifesto.

Repositório: https://github.com/daniel-couto/dcworks-dev-br (privado). Em 05/12/2026, o proprietário autorizou preservar este projeto no GitHub. Código e documentação são versionados; ZIPs, builds e logs locais ficam fora do Git. Nenhum deploy foi realizado.

## Validação em 05/12/2026

Build local e sintaxe JavaScript aprovados. Links locais e 15 âncoras conferidos. Demonstração validada para três perfis e entrada vazia. Nove verificações HTTP passaram, incluindo resposta do download, tamanho, Content-Disposition e indisponibilidade dos arquivos internos no servidor de prévia. CRC dos 586 arquivos do ZIP sem erros; SHA-256 idêntico ao manifesto original do ASNO. Bloqueio de build público conferido.

Inspeção visual automatizada não concluída: o helper de navegador falhou ao iniciar com a referência antiga de diretório. Não afirmar que desktop/mobile foram observados. O servidor usado nos testes foi encerrado; execute `npm run dev` na pasta nova para abrir a prévia.
