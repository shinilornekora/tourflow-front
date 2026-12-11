// GitHub Pages: 404.html = index.html, чтобы глубокие ссылки SPA открывались,
// и .nojekyll, чтобы Pages не прятал файлы. Кроссплатформенно (Windows тоже).
const fs = require('fs');
const path = require('path');

const dist = path.resolve(__dirname, '..', 'dist');
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'));
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
