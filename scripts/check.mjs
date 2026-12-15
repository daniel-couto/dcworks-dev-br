import { readFile, stat, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const readJson = async path => JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/, ''));
export async function check({ directory = root, verifyArchive = false } = {}) {
  const html = await readFile(resolve(directory, 'index.html'), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) throw new Error('Duplicate HTML IDs');
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith('#')) { if (!ids.includes(target.slice(1))) throw new Error(`Missing anchor: ${target}`); }
    else if (!target.startsWith('https://') && target !== './') {
      const [relative, anchor] = target.split('#');
      const asset = resolve(directory, relative);
      if (!asset.startsWith(directory + (process.platform === 'win32' ? '\\' : '/'))) throw new Error(`Asset outside site: ${target}`);
      await access(asset);
      if (anchor) {
        const page = (await stat(asset)).isDirectory() ? resolve(asset, 'index.html') : asset;
        const content = await readFile(page, 'utf8');
        if (!content.includes(`id="${anchor}"`)) throw new Error('Missing linked page anchor: ' + target);
      }
    }
  }
  const dedicated = await readFile(resolve(directory, 'asno/index.html'), 'utf8');
  const pageIds = [...dedicated.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(pageIds).size !== pageIds.length) throw new Error('Duplicate Asno page IDs');
  for (const [, target] of dedicated.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith('https://')) continue;
    if (target.startsWith('#')) {
      if (!pageIds.includes(target.slice(1))) throw new Error(`Missing Asno anchor: ${target}`);
      continue;
    }
    const [relative, anchor] = target.split('#');
    const asset = resolve(directory, 'asno', relative);
    if (!asset.startsWith(directory + (process.platform === 'win32' ? '\\' : '/')) && asset !== directory) throw new Error('Link outside site');
    await access(asset);
    if (anchor && !ids.includes(anchor)) throw new Error(`Missing home anchor: ${anchor}`);
  }
  const documentation = await readFile(resolve(directory, 'asno/documentacao/index.html'), 'utf8');
  const docIds = [...documentation.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(docIds).size !== docIds.length) throw new Error('Duplicate Asno documentation IDs');
  for (const [, target] of documentation.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith('https://')) continue;
    if (target.startsWith('#')) {
      if (!docIds.includes(target.slice(1))) throw new Error('Missing documentation anchor: ' + target);
      continue;
    }
    const relative = target.split('#')[0];
    const asset = resolve(directory, 'asno/documentacao', relative);
    if (asset !== directory && !asset.startsWith(directory + (process.platform === 'win32' ? '\\' : '/'))) throw new Error('Documentation link outside site');
    await access(asset);
  }
  if (/readthedocs\.io/.test(dedicated + documentation)) throw new Error('External documentation link unexpectedly present');
  const realprice = await readFile(resolve(directory, 'realprice/index.html'), 'utf8');
  const rpIds = [...realprice.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(rpIds).size !== rpIds.length) throw new Error('Duplicate Real Price IDs');
  for (const [, target] of realprice.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith('https://')) continue;
    if (target.startsWith('#')) {
      if (!rpIds.includes(target.slice(1))) throw new Error('Missing Real Price anchor: ' + target);
      continue;
    }
    const [relative, anchor] = target.split('#');
    const asset = resolve(directory, 'realprice', relative);
    if (asset !== directory && !asset.startsWith(directory + (process.platform === 'win32' ? '\\' : '/'))) throw new Error('Real Price link outside site');
    await access(asset);
    if (anchor && !ids.includes(anchor)) throw new Error('Missing home anchor: ' + anchor);
  }
  const release = await readJson(resolve(root, 'release.json'));
  if (release.publicApproved) {
    const expectedBase = 'https://github.com/daniel-couto/dcworks-dev-br/releases/download/asno-0.3.1-alpha/';
    if (release.downloadUrl !== expectedBase + release.file || release.checksumUrl !== release.downloadUrl + '.sha256') throw new Error('Unexpected public release URLs');
    for (const page of [html, dedicated]) {
      if (!page.includes(`href="${release.downloadUrl}"`) || !page.includes(`href="${release.checksumUrl}"`)) throw new Error('Public release links missing');
      if (!/alpha/i.test(page) || !page.includes('Sem assinatura de produção') && !page.includes('sem assinatura de produção')) throw new Error('Experimental release warnings missing');
      if (/href="[^"#]*downloads\//.test(page)) throw new Error('Local archive must not be linked publicly');
    }
  } else if (/href="[^"#]*downloads\//.test(html)) {
    throw new Error('Unapproved release must not have public download links.');
  }
  if (verifyArchive) {
    const archive = resolve(root, 'downloads', release.file);
    if (dirname(archive) !== resolve(root, 'downloads')) throw new Error('Invalid release path');
    if ((await stat(archive)).size !== release.bytes) throw new Error('Release size mismatch');
    const hash = createHash('sha256');
    for await (const chunk of createReadStream(archive)) hash.update(chunk);
    if (hash.digest('hex') !== release.sha256) throw new Error('Release checksum mismatch');
    const sums = await readFile(resolve(root, 'downloads/SHA256SUMS.txt'), 'utf8');
    if (sums.trim() !== `${release.sha256}  ${release.file}`) throw new Error('Checksum file mismatch');
    console.log('Local ASNO archive SHA-256 verified.');
  }
  console.log(`Verified site links, ${ids.length} anchors and release availability.`);
  return release;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await check({verifyArchive: process.argv.includes('--archive')});
}
