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
  assert.deepEqual(await list(join(root,'dist')), ['.nojekyll','app.js','asno/asno.css','asno/index.html','assets/asno-mark.jpg','assets/dcworks-monogram-light.svg','assets/favicon.svg','index.html','styles.css']);
  const html = await readFile(join(root,'dist/index.html'),'utf8');
  assert.ok(html.includes('Download em preparação'));
  assert.doesNotMatch(html, /href="[^"#]*downloads\//);
  assert.doesNotMatch(html, /prévia local|D:\\dev|LICENSE.proposed/);
});
