import { cp, mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { root, check } from './check.mjs';
await check();
const output = resolve(root, 'dist');
const staging = await mkdtemp(join(root, '.site-build-'));
try {
  // An explicit allowlist prevents local ZIPs, credentials, docs and logs from being published.
  for (const name of ['index.html', 'asno/asno.css', 'asno/index.html', 'asno/documentacao/index.html', 'asno/documentacao/docs.css', 'asno/documentacao/images/01-previa.png', 'asno/documentacao/images/02-configuracao.png', 'styles.css', 'app.js', 'assets/favicon.svg', 'assets/wish2friends-mark.svg', 'assets/wish2friends-logo.svg', 'assets/dcworks-monogram-light.svg', 'assets/asno-mark.jpg', 'assets/legal.css', 'realprice/index.html', 'realprice/realprice.css', 'realprice/images/icon.png', 'realprice/images/resultado.png', 'realprice/images/produto.png', 'realprice/privacidade/index.html', 'amarelin/privacidade/index.html']) {
    await mkdir(resolve(staging, name, '..'), {recursive: true});
    await cp(resolve(root, name), resolve(staging, name));
  }
  await writeFile(join(staging, '.nojekyll'), '');
  await check({directory: staging});
  // Only the fixed generated directory inside this checkout may be replaced.
  if (output !== join(root, 'dist')) throw new Error('Invalid output path');
  await rm(output, {recursive: true, force: true});
  await rename(staging, output);
  console.log(`Public static site built at ${output}; no application downloads included.`);
} finally {
  await rm(staging, {recursive: true, force: true});
}
