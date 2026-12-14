import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, resolve, sep} from 'node:path';

const root = resolve(process.env.SITE_BUILD_DIR ?? 'build');
const prefix = process.env.SITE_BASE_URL ?? '/open_sprite_docs/';
const port = Number(process.env.PORT ?? 4173);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

await stat(resolve(root, 'index.html'));
createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname === '/' || pathname + '/' === prefix) {
      response.writeHead(302, {Location: prefix}).end();
      return;
    }
    if (!pathname.startsWith(prefix)) throw new Error('Outside site');
    let file = resolve(root, pathname.slice(prefix.length));
    if (file !== root && !file.startsWith(root + sep)) throw new Error('Outside build');
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith('/')) {
        response.writeHead(301, {Location: pathname + '/'}).end();
        return;
      }
      file = resolve(file, 'index.html');
    }
    const {size} = await stat(file);
    const contentType = mime[extname(file)] ?? 'application/octet-stream';
    const headers = {'Content-Type': contentType, 'Content-Length': size};
    let range;
    if (contentType === 'video/mp4') {
      headers['Accept-Ranges'] = 'bytes';
      const requested = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '');
      if (requested && (requested[1] || requested[2])) {
        const start = requested[1] ? Number(requested[1]) : Math.max(0, size - Number(requested[2]));
        const end = requested[1] && requested[2] ? Math.min(size - 1, Number(requested[2])) : size - 1;
        if (start >= size || start > end) {
          response.writeHead(416, {'Content-Range': `bytes */${size}`}).end();
          return;
        }
        range = {start, end};
        headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
        headers['Content-Length'] = end - start + 1;
      }
    }
    response.writeHead(range ? 206 : 200, headers);
    if (request.method === 'HEAD') response.end();
    else createReadStream(file, range).on('error', () => response.destroy()).pipe(response);
  } catch {
    response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'}).end('Page not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`OpenSprite preview: http://127.0.0.1:${port}${prefix}`));
