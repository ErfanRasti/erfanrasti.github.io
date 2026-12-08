#!/usr/bin/env node
/**
 * Convert ASCII art into an entry of public/loader-art.json (used by the
 * first-visit loader).
 *
 *  Colored (from ascii-image-converter with -C):
 *    ascii-image-converter photo.jpg -C -c -W 100 > me.ansi
 *    node scripts/ascii-to-json.mjs me.ansi me
 *  Single color (plain text):
 *    node scripts/ascii-to-json.mjs logo.txt ers --color '#ff2a34'
 *
 * Writes { cols, rows, chars, colors } (colors: 6 hex digits per character,
 * newlines excluded) or { cols, rows, chars, color } and keeps other keys.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const [file, key, flag, value] = process.argv.slice(2);
if (!file || !key) {
  console.error('Usage: ascii-to-json.mjs <file> <key> [--color #rrggbb]');
  process.exit(1);
}

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public/loader-art.json');
const art = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : {};
const raw = readFileSync(file, 'utf8');

const rows = [];
let colors = '';
if (flag === '--color') {
  rows.push(...raw.replace(/\s+$/, '').split('\n'));
} else {
  // Each character is wrapped as ESC[38;2;R;G;Bm<char>ESC[0m.
  const cell = /\x1b\[38;2;(\d+);(\d+);(\d+)m([^\x1b])\x1b\[0m/g;
  for (const line of raw.replace(/\s+$/, '').split('\n')) {
    let row = '';
    for (const m of line.matchAll(cell)) {
      row += m[4];
      colors += [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('');
    }
    rows.push(row);
  }
}

const cols = Math.max(...rows.map((r) => r.length));
art[key] = flag === '--color'
  ? { cols, rows: rows.length, chars: rows.join('\n'), color: value }
  : { cols, rows: rows.length, chars: rows.join('\n'), colors };

writeFileSync(out, `${JSON.stringify(art)}\n`);
console.log(`${key}: ${cols}x${rows.length} -> public/loader-art.json`);
