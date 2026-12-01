const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const HTTP_PORT = Number(process.env.PORT || 3000);
const HTTPS_PORT = Number(process.env.HTTPS_PORT || 3443);
const PUBLIC_DIR = path.resolve(__dirname);

const CERT_KEY_PATH = process.env.SSL_KEY_PATH || path.join(PUBLIC_DIR, 'certs', 'server.key');
const CERT_CRT_PATH = process.env.SSL_CERT_PATH || path.join(PUBLIC_DIR, 'certs', 'server.crt');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

// Files/directories that must never be served publicly
const BLOCKED_SEGMENTS = new Set(['certs', 'server.js', 'netlify.toml', 'vercel.json', 'package.json', 'package-lock.json', 'README.md']);

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' https://fonts.googleapis.com https://cdnjs.cloudflare.com 'unsafe-inline'",
    "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com",
    "img-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'self' mailto:",
    'upgrade-insecure-requests'
  ].join('; '),
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin'
};

function sendError(res, statusCode, message, extraHeaders = {}) {
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(message);
}

function handleRequest(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendError(res, 405, '405 Method Not Allowed', { Allow: 'GET, HEAD' });
    return;
  }

  let rawPath = '/';
  try {
    const urlObj = new URL(req.url || '/', 'https://localhost');
    rawPath = decodeURIComponent(urlObj.pathname);
  } catch (e) {
    sendError(res, 400, '400 Bad Request');
    return;
  }

  // Reject null bytes and explicit parent-directory traversal segments
  if (rawPath.includes('\0') || rawPath.split('/').includes('..') || rawPath.includes('\\')) {
    sendError(res, 403, '403 Forbidden');
    return;
  }

  if (rawPath === '/' || rawPath === '') {
    rawPath = '/index.html';
  }

  const normalizedRel = path.posix.normalize(rawPath).replace(/^\/+/, '');
  const segments = normalizedRel.split('/');

  // Block dotfiles (.git, .gitignore, .env, etc.) and internal server/config files
  if (segments.some(seg => seg.startsWith('.') || BLOCKED_SEGMENTS.has(seg))) {
    sendError(res, 403, '403 Forbidden');
    return;
  }

  const filePath = path.resolve(PUBLIC_DIR, normalizedRel);

  // Strict containment check
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) {
    sendError(res, 403, '403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      sendError(res, 404, '404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheHeader = ext === '.html' ? 'no-cache, must-revalidate' : 'public, max-age=3600';

    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': cacheHeader
    });

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) {
        sendError(res, 500, '500 Internal Server Error');
      } else {
        res.destroy();
      }
    });
    stream.pipe(res);
  });
}

// Start HTTPS primary server if TLS cert + key exist
const hasCerts = fs.existsSync(CERT_KEY_PATH) && fs.existsSync(CERT_CRT_PATH);

if (hasCerts) {
  const tlsOptions = {
    key: fs.readFileSync(CERT_KEY_PATH),
    cert: fs.readFileSync(CERT_CRT_PATH),
    minVersion: 'TLSv1.2'
  };

  const httpsServer = https.createServer(tlsOptions, handleRequest);
  httpsServer.listen(HTTPS_PORT, '0.0.0.0', () => {
    console.log(`Portfolio HTTPS server actively listening on https://localhost:${HTTPS_PORT}/`);
  });

  // Redirect all HTTP traffic -> HTTPS cleanly without host-header injection
  const redirectServer = http.createServer((req, res) => {
    let targetPath = '/';
    try {
      const parsed = new URL(req.url || '/', 'http://localhost');
      targetPath = parsed.pathname + parsed.search;
    } catch (e) {
      targetPath = '/';
    }

    const rawHost = (req.headers.host || 'localhost').split(':')[0];
    const safeHost = /^[a-zA-Z0-9.-]+$/.test(rawHost) ? rawHost : 'localhost';
    const location = `https://${safeHost}:${HTTPS_PORT}${targetPath}`;

    res.writeHead(301, {
      Location: location,
      'Strict-Transport-Security': SECURITY_HEADERS['Strict-Transport-Security'],
      'Cache-Control': 'no-store'
    });
    res.end();
  });

  redirectServer.listen(HTTP_PORT, '0.0.0.0', () => {
    console.log(`HTTP-to-HTTPS redirect server listening on http://localhost:${HTTP_PORT}/ -> https://localhost:${HTTPS_PORT}/`);
  });
} else {
  const fallbackServer = http.createServer(handleRequest);
  fallbackServer.listen(HTTP_PORT, '0.0.0.0', () => {
    console.warn('Warning: SSL certificates not found; starting HTTP fallback.');
    console.log(`Portfolio server listening on http://localhost:${HTTP_PORT}/`);
  });
}
