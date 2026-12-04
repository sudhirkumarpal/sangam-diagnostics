// Startup entry point for Hostycare cPanel "Setup Node.js App" (Phusion Passenger / LiteSpeed)
const fs = require('fs');
const path = require('path');

// Always run from the application root so .next and .data/db.json resolve reliably
process.chdir(__dirname);

process.env.NODE_ENV = 'production';
process.env.HOSTNAME = process.env.HOSTNAME || '0.0.0.0';
if (!process.env.PORT) {
  process.env.PORT = '3000';
}

const serverEntry = path.join(__dirname, 'server.js');
if (!fs.existsSync(serverEntry)) {
  console.error(
    '[Sangam Diagnostics] Missing standalone server.js. Build with `npm run build:hostycare` before deploying.'
  );
  process.exit(1);
}

require(serverEntry);
