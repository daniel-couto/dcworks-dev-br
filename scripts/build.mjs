import { cp, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { root, check } from './check.mjs';
const release = await check();
if (process.argv.includes('--public') && !release.publicApproved) {
  throw new Error('Public distribution is not approved: review license, package contents, outdated binaries and download hosting first. Local build remains available.');
}
const output = resolve(root, 'dist');
await mkdir(output, {recursive: true});
for (const name of ['index.html', 'styles.css', 'app.js', 'assets', 'downloads', '_headers']) {
  await cp(resolve(root, name), resolve(output, name), {recursive: true});
}
console.log(`Local review build: ${output}. Not published.`);
