import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });

// Copy production files into dist/
for (const item of ['index.html', 'favicon.svg', 'assets']) {
  const srcPath = path.join(root, item);
  if (!fs.existsSync(srcPath)) {
    console.error(`Build error: missing required file or directory "${item}"`);
    process.exit(1);
  }
  copyRecursive(srcPath, path.join(distDir, item));
}

// Verify every local ./assets/ reference in dist/index.html exists
const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const refs = [...html.matchAll(/\.\/assets\/[a-zA-Z0-9._-]+/g)].map((m) => m[0]);
const uniqueRefs = [...new Set(refs)];
for (const ref of uniqueRefs) {
  const target = path.join(distDir, ref.replace(/^\.\//, ''));
  if (!fs.existsSync(target)) {
    console.error(`Build error: broken asset reference "${ref}"`);
    process.exit(1);
  }
}

console.log(`Production build complete: dist/ (${uniqueRefs.length} verified assets)`);
