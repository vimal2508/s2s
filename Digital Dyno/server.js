const http = require('http');
const fs = require('fs');
const path = require('path');

const hostname = '127.0.0.1';
const port = 3000;
const rootDir = __dirname;

const server = http.createServer((req, res) => {
  if (req.url === '/api/translate' && req.method === 'POST') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const gesture = (data.gesture || 'hello').toLowerCase();

        let textOutput = 'Hello, I am using Sign2Speech.';
        if (gesture.includes('hello')) {
          textOutput = 'Hello, I am using Sign2Speech.';
        } else if (gesture.includes('thanks')) {
          textOutput = 'Thank you very much.';
        } else if (gesture.includes('help')) {
          textOutput = 'I need help.';
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, textOutput }));
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Invalid JSON' }));
      }
    });

    return;
  }

  let filePath = rootDir + req.url;
  if (filePath === rootDir + '/') {
    filePath = path.join(rootDir, 'index.html');
  }

  const extname = path.extname(filePath);
  let contentType = 'text/html';

  switch (extname) {
    case '.js':
      contentType = 'text/javascript';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    default:
      contentType = 'text/html';
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('File not found');
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}`);
});
