import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { root } from './check.mjs';

test('public artifact excludes local archives and internal files', async () => {
  execFileSync(process.execPath, ['scripts/build.mjs', '--public'], {cwd:root});
  async function list(directory, prefix='') {
    const entries = await readdir(directory, {withFileTypes:true});
    return (await Promise.all(entries.map(entry => entry.isDirectory() ? list(join(directory,entry.name), prefix+entry.name+'/') : prefix+entry.name))).flat().sort();
  }
  assert.deepEqual(await list(join(root,'dist')), ['.nojekyll','amarelin/privacidade/index.html','app.js','asno/asno.css','asno/documentacao/docs.css','asno/documentacao/images/01-previa.png','asno/documentacao/images/02-configuracao.png','asno/documentacao/index.html','asno/index.html','assets/asno-mark.jpg','assets/dcworks-monogram-light.svg','assets/favicon.svg','assets/legal.css','assets/wish2friends-logo.svg','assets/wish2friends-mark.svg','index.html','realprice/images/icon.png','realprice/images/produto.png','realprice/images/resultado.png','realprice/index.html','realprice/privacidade/index.html','realprice/realprice.css','styles.css']);
  const asno = await readFile(join(root,'dist/asno/index.html'),'utf8');
  const docs = await readFile(join(root,'dist/asno/documentacao/index.html'),'utf8');
  assert.match(asno, /href="documentacao\/"/);
  assert.doesNotMatch(asno + docs, /readthedocs\.io/);
  assert.match(docs, /id="tutorial"/);
  assert.match(docs, /id="seguranca"/);
  assert.match(docs, /id="disponibilidade"/);
  const html = await readFile(join(root,'dist/index.html'),'utf8');
  const release = JSON.parse(await readFile(join(root,'release.json'),'utf8'));
  assert.equal(release.publicApproved, true);
  assert.match(html, /Versão experimental/);
  assert.ok(html.includes(release.downloadUrl));
  assert.ok(asno.includes(release.checksumUrl));
  assert.match(asno, /fontes públicos são|fontes públicos atuais são/);
  assert.match(asno, /0\.3\.2/);
  assert.doesNotMatch(html, /href="[^"#]*downloads\//);
  assert.doesNotMatch(html, /prévia local|D:\\dev|LICENSE.proposed/);
});
