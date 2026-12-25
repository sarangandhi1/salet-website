// Two things that must not drift. Run: node scripts/check-claims.mjs
// 1. The no-questions refund ended on 2 Dec 2026: no page of either site may offer it.
// 2. The cookie bar is one file: salet.uk and Salet Pro serve the same copy
//    (packforge's public/pixel.js is the third; its path can be given to compare).
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const files = ['src', 'pro/src', 'public', 'pro/public'].flatMap((dir) =>
  readdirSync(root + dir, { recursive: true }).map((f) => `${dir}/${f}`).filter((f) => /\.(astro|ts|md|txt|js|html)$/.test(f)));
const faults = files.filter((f) => /full refund|no questions|money.?back/i.test(readFileSync(root + f, 'utf8').replace(/\s+/g, ' ')))
  .map((f) => `${f}: the ended refund promise`);
const copies = [`${root}public/pixel.js`, `${root}pro/public/pixel.js`, ...process.argv.slice(2)].map((f) => readFileSync(f, 'utf8'));
if (new Set(copies).size > 1) faults.push('pixel.js: the copies differ');
if (faults.length) { console.error(faults.join('\n')); process.exit(1); }
console.log(`ok: ${files.length} files, ${copies.length} copies of pixel.js the same`);
