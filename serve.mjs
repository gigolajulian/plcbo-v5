// Local preview on http://localhost:4176 (localhost, not 127.0.0.1: the Adobe kit is domain locked).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url)), PORT = +process.env.PORT || 4176;
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png' };
http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split(/[?#]/)[0]), f0 = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u), f = fs.existsSync(f0) ? f0 : path.join(ROOT, '404.html'); // like GitHub Pages
  if (!f.startsWith(ROOT)) { r.statusCode = 403; return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.statusCode = 404; return r.end('not found'); } if (f.endsWith("404.html") && f !== f0) r.statusCode = 404; r.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); r.end(b); });
}).listen(PORT, () => console.log(`http://localhost:${PORT}/`));
