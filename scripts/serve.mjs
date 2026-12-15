import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { root } from './check.mjs';
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.zip':'application/zip'};
const allowed = new Set(['index.html','asno/index.html','asno/asno.css','realprice/index.html','realprice/realprice.css','realprice/privacidade/index.html','styles.css','app.js']);
const server = createServer(async (request,response) => {
  if (!['GET','HEAD'].includes(request.method)) {response.writeHead(405, {Allow:'GET, HEAD'}).end(); return;}
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname === '/asno/' || pathname === '/asno' ? 'asno/index.html' : pathname === '/realprice/' || pathname === '/realprice' ? 'realprice/index.html' : pathname === '/realprice/privacidade/' ? 'realprice/privacidade/index.html' : pathname.slice(1);
    const path = resolve(root, relative);
    if (!path.startsWith(root + sep) || (!allowed.has(relative) && !['assets/','downloads/','realprice/images/'].some(prefix => relative.startsWith(prefix)))) {response.writeHead(404).end();return;}
    const info = await stat(path);
    if (!info.isFile()) {response.writeHead(404).end();return;}
    const headers = {'Content-Type':types[extname(path)] || 'application/octet-stream','Content-Length':info.size,'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"};
    if (extname(path) === '.zip') headers['Content-Disposition'] = `attachment; filename="${relative.split('/').at(-1)}"`;
    response.writeHead(200,headers);
    if(request.method === 'HEAD') response.end();
    else createReadStream(path).on('error', () => response.destroy()).pipe(response);
  } catch {response.writeHead(404).end();}
});
const port = Number(process.env.PORT || 4180);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT deve ser uma porta entre 1 e 65535.');
server.on('error', error => { console.error(error.code === 'EADDRINUSE' ? 'Porta ' + port + ' em uso. Defina PORT para usar outra porta.' : error.message); process.exit(1); });
server.listen(port,'127.0.0.1',()=>console.log('DC Works .dev.br: http://127.0.0.1:' + port));
