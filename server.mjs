import http from 'http';
import fs from 'fs';
import path from 'path';

const PORT = 3000;
const PUBLIC_DIR = path.resolve('public');
const UPSTREAM = 'https://wedence.in';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
};

function getMime(filePath) {
  return MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url, `http://localhost:${PORT}`);
    let pathname = decodeURIComponent(reqUrl.pathname);

    // Handle /_next/image?url=... by serving the underlying local/upstream asset
    if (pathname === '/_next/image') {
      const target = reqUrl.searchParams.get('url');
      if (target && target.startsWith('/')) {
        pathname = target;
      }
    }

    // Resolve local file path
    let localPath = path.join(PUBLIC_DIR, pathname);
    if (fs.existsSync(localPath) && fs.statSync(localPath).isDirectory()) {
      localPath = path.join(localPath, 'index.html');
    } else if (!fs.existsSync(localPath) && !path.extname(localPath)) {
      const htmlDirect = localPath + '.html';
      const htmlAlt = path.join(localPath, 'index.html');
      if (fs.existsSync(htmlDirect)) localPath = htmlDirect;
      else if (fs.existsSync(htmlAlt)) localPath = htmlAlt;
    }

    if (fs.existsSync(localPath) && fs.statSync(localPath).isFile()) {
      let mime = getMime(localPath);
      if (mime === 'application/octet-stream' && !path.extname(localPath)) {
        const head = fs.readFileSync(localPath, { encoding: 'utf8', flag: 'r' }).slice(0, 64).trimStart();
        if (head.startsWith('<')) mime = 'text/html; charset=utf-8';
      }
      res.writeHead(200, { 'Content-Type': mime });
      fs.createReadStream(localPath).pipe(res);
      return;
    }

    // Auto-fetch and cache missing static chunks/assets from upstream
    if (
      pathname.startsWith('/_next/static/') ||
      pathname.startsWith('/assets/') ||
      pathname.startsWith('/themes/') ||
      pathname.startsWith('/landing/') ||
      pathname.startsWith('/demos/') ||
      pathname.startsWith('/videos/') ||
      pathname.startsWith('/audio/') ||
      pathname.startsWith('/images/')
    ) {
      const upstreamRes = await fetch(UPSTREAM + reqUrl.pathname + reqUrl.search);
      if (upstreamRes.ok) {
        const buf = Buffer.from(await upstreamRes.arrayBuffer());
        const savePath = path.join(PUBLIC_DIR, pathname);
        fs.mkdirSync(path.dirname(savePath), { recursive: true });
        fs.writeFileSync(savePath, buf);
        const ct = upstreamRes.headers.get('content-type') || getMime(savePath);
        res.writeHead(200, { 'Content-Type': ct });
        res.end(buf);
        return;
      }
    }

    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end(err.message);
  }
});

server.listen(PORT, () => {
  console.log(`Wedence local server running at http://localhost:${PORT}`);
});
