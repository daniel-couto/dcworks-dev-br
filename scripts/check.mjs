import { readFile, stat, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const readJson = async path => JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/, ''));
export async function check() {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) throw new Error('Duplicate HTML IDs');
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith('#')) { if (!ids.includes(target.slice(1))) throw new Error(`Missing anchor: ${target}`); }
    else if (!target.startsWith('https://') && target !== './') await access(resolve(root, target));
  }
  const release = await readJson(resolve(root, 'release.json'));
  const archive = resolve(root, 'downloads', release.file);
  if (dirname(archive) !== resolve(root, 'downloads')) throw new Error('Invalid release path');
  if ((await stat(archive)).size !== release.bytes) throw new Error('Release size mismatch');
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(archive)) hash.update(chunk);
  if (hash.digest('hex') !== release.sha256) throw new Error('Release checksum mismatch');
  const sums = await readFile(resolve(root, 'downloads/SHA256SUMS.txt'), 'utf8');
  if (sums.trim() !== `${release.sha256}  ${release.file}`) throw new Error('Checksum file mismatch');
  console.log(`Verified local links, ${ids.length} anchors, release size and SHA-256 (${release.bytes} bytes).`);
  return release;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await check();
