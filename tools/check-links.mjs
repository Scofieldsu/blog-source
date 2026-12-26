// 检查 public/ 里所有站内链接和图片都存在。先 hexo generate，再 node tools/check-links.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'public';
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));
const missing = new Map();

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  for (const [, url] of html.matchAll(/\s(?:href|src)="(\/[^"/][^"]*|\/)"/g)) {
    const path = decodeURIComponent(url.replace(/&amp;/g, '&').split(/[?#]/)[0]);
    const file = join(root, path);
    const ok = existsSync(file) && (statSync(file).isFile() || existsSync(join(file, 'index.html')));
    if (!ok) missing.set(path, page);
  }
}

for (const [path, page] of missing) console.error(`找不到 ${path}（在 ${page} 里）`);
console.log(`${pages.length} 个页面，${missing.size} 个坏链接`);
process.exit(missing.size || pages.length < 80 ? 1 : 0);
