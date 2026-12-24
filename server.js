'use strict';
/*
 * Elshaddai Schools — public website server.
 * Zero dependencies: Node built-in http only, so Altare free hosting
 * needs no npm install, no build step and no paid add-ons.
 * Public pages only. No admin, no results, no fees, no stored data.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 10000;
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

function securityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; " +
      "font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self' https://wa.me; frame-ancestors 'self'"
  );
}

function send(res, status, body, contentType, extraHeaders) {
  securityHeaders(res);
  res.writeHead(status, Object.assign({ 'Content-Type': contentType }, extraHeaders || {}));
  res.end(body);
}

const NOT_FOUND = [
  '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  '<title>Page not found — Elshaddai Schools</title>',
  '<link rel="stylesheet" href="/styles.css"></head><body>',
  '<main class="not-found"><p class="eyebrow">Elshaddai Schools · Likke Iheaka</p>',
  '<h1>Page not found</h1>',
  '<p>The page you asked for is not here. Please return to the home page, ',
  'or call the school on <a href="tel:+2348068686217">0806 868 6217</a>.</p>',
  '<p><a class="btn btn-primary" href="/">Back to home</a></p>',
  '</main></body></html>'
].join('');

const server = http.createServer((req, res) => {
  let url;
  try {
    url = new URL(req.url, 'http://localhost');
  } catch (err) {
    return send(res, 400, 'Bad request', 'text/plain; charset=utf-8');
  }

  const pathname = decodeURIComponent(url.pathname);

  if (pathname === '/health') {
    return send(
      res,
      200,
      JSON.stringify({ status: 'ok', service: 'elshaddai-schools', time: new Date().toISOString() }),
      'application/json; charset=utf-8',
      { 'Cache-Control': 'no-store' }
    );
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, 'Method not allowed', 'text/plain; charset=utf-8', { Allow: 'GET, HEAD' });
  }

  const requested = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.normalize(path.join(PUBLIC_DIR, requested));

  // Block path traversal outside the public folder.
  if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {
    return send(res, 404, NOT_FOUND, 'text/html; charset=utf-8', { 'Cache-Control': 'no-store' });
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      return send(res, 404, NOT_FOUND, 'text/html; charset=utf-8', { 'Cache-Control': 'no-store' });
    }
    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const isHtml = ext === '.html';
    securityHeaders(res);
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': stats.size,
      'Cache-Control': isHtml ? 'no-cache' : 'public, max-age=86400'
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log('Elshaddai Schools website listening on http://' + HOST + ':' + PORT);
});
