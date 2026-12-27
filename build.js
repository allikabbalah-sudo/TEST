const fs = require('fs');
const path = require('path');

const root = __dirname;
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of ['index.html', 'privacy.html', 'thankyou.html']) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(dist, file));
  }
}

const pub = path.join(root, 'public');
if (fs.existsSync(pub)) {
  fs.cpSync(pub, dist, { recursive: true });
}

console.log('Static site built successfully into dist/');
