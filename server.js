const http = require('http');
http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello from Linux on Android - NEXT Nexus\n');
}).listen(3000, () => console.log('Running on http://localhost:3000'));
