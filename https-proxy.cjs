
const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const cert = fs.readFileSync(
  path.join(__dirname, 'certs', 'server-cert.pem'),
);

const key = fs.readFileSync(
  path.join(__dirname, 'certs', 'server-key.pem'),
);

const server = https.createServer({ key, cert }, (req, res) => {
  const proxyReq = http.request(
    {
      hostname: '127.0.0.1',
      port: 3000,
      path: req.url,
      method: req.method,
      headers: {
        ...req.headers,
        host: '127.0.0.1:3000',
        'x-forwarded-proto': 'https',
        'x-forwarded-host': req.headers.host,
      },
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(res);
    },
  );

  proxyReq.on('error', (error) => {
    console.error('Proxy error:', error.message);

    if (!res.headersSent) {
      res.writeHead(502, { 'Content-Type': 'application/json' });
    }

    res.end(JSON.stringify({
      message: 'Cannot connect to NestJS backend',
    }));
  });

  req.pipe(proxyReq);
});

server.listen(3443, '0.0.0.0', () => {
  console.log('HTTPS proxy is running at https://0.0.0.0:3443');
  console.log('Forwarding requests to http://127.0.0.1:3000');
});

server.on('error', (error) => {
  console.error('HTTPS server error:', error.message);
});
