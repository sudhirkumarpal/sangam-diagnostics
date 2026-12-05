/**
 * Assembles a self-contained Hostycare cPanel "Setup Node.js App" bundle
 * inside ./deploy-bundle from Next.js `output: "standalone"` output.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const STANDALONE_DIR = path.join(ROOT, '.next', 'standalone');
const STATIC_DIR = path.join(ROOT, '.next', 'static');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, '.data');
const APP_ENTRY = path.join(ROOT, 'app.js');
const OUT_DIR = path.join(ROOT, 'deploy-bundle');

function ensureExists(targetPath, label) {
  if (!fs.existsSync(targetPath)) {
    throw new Error(`Missing ${label} at ${targetPath}. Run "npm run build" first.`);
  }
}

function copyRecursive(src, dest) {
  fs.cpSync(src, dest, { recursive: true, force: true });
}

function pruneBuildMetadata(dir) {
  let removed = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      removed += pruneBuildMetadata(fullPath);
    } else if (entry.name.endsWith('.map') || entry.name.endsWith('.nft.json')) {
      fs.rmSync(fullPath, { force: true });
      removed += 1;
    }
  }
  return removed;
}

function main() {
  ensureExists(STANDALONE_DIR, '.next/standalone build output');
  ensureExists(path.join(STANDALONE_DIR, 'server.js'), 'standalone server.js');
  ensureExists(STATIC_DIR, '.next/static');
  ensureExists(PUBLIC_DIR, 'public');
  ensureExists(APP_ENTRY, 'app.js');

  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // 1. Copy Next.js standalone server + traced node_modules
  copyRecursive(STANDALONE_DIR, OUT_DIR);

  // 2. Copy static chunks and public assets required by standalone server
  copyRecursive(STATIC_DIR, path.join(OUT_DIR, '.next', 'static'));
  copyRecursive(PUBLIC_DIR, path.join(OUT_DIR, 'public'));
  const prunedCount = pruneBuildMetadata(path.join(OUT_DIR, '.next'));

  // 3. Ensure .data seed database is included cleanly
  if (fs.existsSync(DATA_DIR)) {
    copyRecursive(DATA_DIR, path.join(OUT_DIR, '.data'));
  }

  // 4. Copy cPanel Node.js startup file
  fs.copyFileSync(APP_ENTRY, path.join(OUT_DIR, 'app.js'));

  // 5. Write runtime-only package.json (drops heavy devDependencies on shared hosting)
  const rootPkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const deployPkg = {
    name: rootPkg.name || 'sangam-app',
    version: rootPkg.version || '0.1.0',
    private: true,
    main: 'app.js',
    scripts: {
      start: 'node app.js',
    },
    engines: {
      node: '>=20',
    },
    dependencies: rootPkg.dependencies || {},
  };
  fs.writeFileSync(
    path.join(OUT_DIR, 'package.json'),
    JSON.stringify(deployPkg, null, 2) + '\n',
    'utf8'
  );

  // 6. Create Phusion Passenger / cPanel Node.js restart trigger file
  const tmpDir = path.join(OUT_DIR, 'tmp');
  fs.mkdirSync(tmpDir, { recursive: true });
  fs.writeFileSync(
    path.join(tmpDir, 'restart.txt'),
    `Deployed at ${new Date().toISOString()}\n`,
    'utf8'
  );

  console.log(
    `Hostycare Node.js deploy bundle ready at: ${OUT_DIR} (pruned ${prunedCount} .map/.nft.json files)`
  );
}

main();
