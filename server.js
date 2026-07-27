const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.glb': 'model/gltf-binary',
  '.hdr': 'application/octet-stream', // safe fallback
};

const server = http.createServer((req, res) => {
  const decodedUrl = decodeURIComponent(req.url);
  console.log(`[REQUEST] ${new Date().toLocaleTimeString()} - ${req.method} ${decodedUrl}`);
  
  let filePath = '.' + decodedUrl;
  if (filePath === './') {
    filePath = './cat-knight-rpg.html';
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      console.log(`[ERROR] Fail to serve ${filePath}: ${error.code}`);
      if (error.code == 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('File not found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server error: ' + error.code);
      }
    } else {
      console.log(`[SUCCESS] Served ${filePath} (${contentType})`);
      res.writeHead(200, { 
        'Content-Type': contentType, 
        'Access-Control-Allow-Origin': '*' 
      });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`Pawbound Game Server running at http://localhost:${PORT}/`);
});
