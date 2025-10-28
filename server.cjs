// server.cjs (CommonJS version with external access)
const https = require('https');
const fs = require('fs');
const os = require('os');
const path = require('path');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const httpsOptions = {
  key: fs.readFileSync(path.join(__dirname, 'certs', 'localhost-key.pem')),
  cert: fs.readFileSync(path.join(__dirname, 'certs', 'localhost.pem')),
};

const PORT = process.env.PORT || 3000;

// Helper to show local network IPs
function getLocalIPs() {
  const nets = os.networkInterfaces();
  const results = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        results.push(net.address);
      }
    }
  }
  return results;
}

app.prepare().then(() => {
  https.createServer(httpsOptions, (req, res) => handle(req, res))
    .listen(PORT, '0.0.0.0', () => {
      console.log(`HTTPS server running!`);
      console.log(`→ Local access: https://localhost:${PORT}`);
      const ips = getLocalIPs();
      ips.forEach(ip => console.log(`→ LAN access: https://${ip}:${PORT}`));
    });
});
