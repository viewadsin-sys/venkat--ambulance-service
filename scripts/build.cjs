// Runs after `vite build`.
// 1. Writes dist/404.html, so hosts with no rewrite rule still serve the app.
// 2. Mirrors dist/ into build/, because some hosts expect that folder name.
const fs = require('fs');
const path = require('path');

const dist = path.resolve(__dirname, '..', 'dist');
const build = path.resolve(__dirname, '..', 'build');

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('build: dist/index.html is missing. Did vite build run?');
  process.exit(1);
}

// Fallback page for static hosts without a rewrite rule.
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'));

// Same output under the folder name some hosts ask for.
fs.rmSync(build, { recursive: true, force: true });
fs.cpSync(dist, build, { recursive: true });

console.log('build: wrote dist/ (with 404.html) and build/ (same files)');
