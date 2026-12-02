#!/usr/bin/env node
// Strips project content from improvement notes before they are shared. Deny by default.
//   node core/anonymise.mjs [<project>] [--terms a,b,c]
// Reads Improvements/ beside the harness: one file per note, from every project. With a project, also its
// sandbox/improvement-notes.md, the place used before 2.0.
// Prints the anonymised unsent notes to stdout; never writes, never sends. The files it read are named on stderr.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2), ti = args.indexOf('--terms');
const given = args.find((a, i) => !a.startsWith('--') && (ti < 0 || i !== ti + 1));
const tools = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const install = path.basename(tools) === 'Intent-Harness' ? path.dirname(tools) : tools;
const dirs = (d) => { try { return fs.readdirSync(d).filter((n) => !n.startsWith('.') && fs.statSync(path.join(d, n)).isDirectory()).map((n) => path.join(d, n)); } catch { return []; } };
const text = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };

// the notes: every file in Improvements/, and the given project's old file
const folder = path.join(tools, 'Improvements');
const sources = [];
try { for (const n of fs.readdirSync(folder).filter((n) => n.endsWith('.md')).sort()) sources.push(path.join(folder, n)); } catch {}
if (given && fs.existsSync(path.join(path.resolve(given), 'sandbox', 'improvement-notes.md'))) sources.push(path.join(path.resolve(given), 'sandbox', 'improvement-notes.md'));
if (!sources.length) { console.error('no improvement notes: nothing in Improvements/ beside the harness'); process.exit(2); }

// terms: from --terms, plus, for every project, its folder name, its product card title and the names in its sandbox/terms.md
const terms = new Set((ti >= 0 ? (args[ti + 1] || '').split(',') : []).map((s) => s.trim()).filter(Boolean));
for (const root of [...dirs(path.join(install, 'Projects')), ...(given ? [path.resolve(given)] : [])]) {
  terms.add(path.basename(root));
  try { for (const v of fs.readdirSync(root).filter((n) => /^V\d/.test(n))) { const pf = path.join(root, v, 'product'); if (fs.existsSync(pf)) for (const f of fs.readdirSync(pf)) { const m = text(path.join(pf, f)).match(/^title:\s*(.+)$/m); if (m) terms.add(m[1].trim()); } } } catch {}
  for (const m of text(path.join(root, 'sandbox', 'terms.md')).matchAll(/^\s*[-*|]\s*\*?\*?([A-Za-z][\w -]{2,40}?)\*?\*?\s*[|:—-]/gm)) terms.add(m[1].trim());
}

const drop = [/https?:\/\//i, /[\w.-]+@[\w.-]+\.\w+/, /(^|[\s(])(\/|~\/|\.\.?\/)[\w./-]+/, /\b[a-z]{2}\d{6}\b/, /\b[A-Z]{2,4}-\d+\b/, /`[^`]*\/[^`]*`/];
const out = [], read = [];
for (const file of sources) {
  let any = false;
  for (const raw of text(file).split('\n')) {
    if (!/^\s*[-*]\s+/.test(raw) || /\[(sent|closed)/.test(raw)) continue;
    any = true;
    let line = raw.replace(/^\s*[-*]\s+/, '');
    if (drop.some((re) => re.test(line))) { out.push('- (a line was dropped: it held a path, link, id or address)'); continue; }
    line = line.replace(/"[^"]{3,}"/g, '"…"').replace(/“[^”]{3,}”/g, '“…”');
    for (const t of terms) if (t.length > 2) line = line.replace(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), 'the product');
    line = line.replace(/\b([A-Z][a-z]+)\s([A-Z][a-z]+)\b/g, 'someone');
    out.push('- ' + line);
  }
  if (any) read.push(path.basename(path.dirname(file)) === 'sandbox' ? path.relative(install, file) : path.basename(file));
}
console.log(out.join('\n') || '(nothing unsent)');
if (read.length) console.error('read: ' + read.join(', '));
