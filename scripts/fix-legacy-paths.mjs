import fs from 'fs';
import path from 'path';

const PUBLIC = path.resolve('public');

function walk(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, list);
    else list.push(full);
  }
  return list;
}

const isGH = process.env.GITHUB_ACTIONS === 'true';
const base = isGH ? '/wedding' : '';

let count = 0;
for (const file of walk(PUBLIC)) {
  if (!/\.(html|css|js)$/i.test(file)) continue;
  let txt = fs.readFileSync(file, 'utf8');
  // Normalize any existing /wedding/ prefixes first, then apply target base
  let next = txt
    .replaceAll('/wedding/legacy-next/', '/legacy-next/')
    .replaceAll('/wedding/_next/', '/legacy-next/')
    .replaceAll('/_next/', '/legacy-next/')
    .replaceAll('/wedding/assets/', '/assets/')
    .replaceAll('/wedding/themes/', '/themes/')
    .replaceAll('/wedding/landing/', '/landing/')
    .replaceAll('/wedding/demos/', '/demos/');

  if (base) {
    next = next
      .replaceAll('/legacy-next/', `${base}/legacy-next/`)
      .replace(/(["'(\s=;])\/(assets|themes|landing|demos)\//g, `$1${base}/$2/`);
  }

  if (next !== txt) {
    fs.writeFileSync(file, next);
    count++;
  }
}
console.log(`Updated static preview asset paths in ${count} files (base: "${base || '/'}").`);
