#!/usr/bin/env node
// How much the harness makes an agent read, in words: what is always read, and what each route of ENTRY.md adds.
// "Light" is a promise about everyday work: talking, changing, adding input, answering questions, building, releasing.
// Setting up, which happens once per install, per project or per version, may be as big as it needs, and has no budget.
//   node core/size.mjs            the table: always read, then everyday routes, then setup, the heaviest first
//   node core/size.mjs --check    the same, and exit 1 when everyday work is over a budget
// Always read: ENTRY.md whole (its generated index included) and the product owner's role. A route adds the files its
// row names, in the worst case all of them. A generated index is counted by itself. A page is about 500 words.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The budgets, in words, for everyday work: a little above the size of 2.0, so nothing grows without someone deciding it.
// Raise one only on purpose, with the reason in the changelog. A generated index has its own.
export const BUDGET = { always: 4500, route: 3000, file: 1200, index: 3500 };
// Setup: once per install, once per project or once per version. As big as it needs; listed, never refused.
export const SETUP = ['Harness cold start', 'Welcome tour', 'Start a project', 'Catch up', 'Map what exists', 'Next version'];

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const text = (f) => { try { return fs.readFileSync(path.join(root, f), 'utf8'); } catch { return null; } };
const words = (s) => (s.match(/\S+/g) || []).length;
const pages = (n) => (n / 500).toFixed(1);
const entry = text('ENTRY.md') || '', ROLE = 'product-owner/product-owner-role.md';
const always = words(entry) + words(text(ROLE) || ''), index = words((entry.match(/<!-- index:start -->[\s\S]*<!-- index:end -->/) || [''])[0]);

// the routes: the table of ENTRY.md, as the state script reads it
const routes = [], problems = [];
for (const row of entry.split('\n')) {
  const m = /^\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*$/.exec(row);
  if (!m || m[2] === 'Use case' || /^-+$/.test(m[2])) continue;
  const files = [...new Set([...m[3].matchAll(/`([^`]+\.md)`/g)].map((x) => x[1]))].filter((f) => f !== ROLE);
  const sizes = files.map((f) => [f, text(f)]).map(([f, t]) => { if (t === null) problems.push(`${m[2]}: ${f} does not exist`); return [f, words(t || '')]; });
  const isIndex = (f) => f.endsWith('-index.md');
  routes.push({ name: m[2], setup: SETUP.includes(m[2]), sizes, index: sizes.filter(([f]) => isIndex(f)).reduce((a, [, n]) => a + n, 0), total: sizes.filter(([f]) => !isIndex(f)).reduce((a, [, n]) => a + n, 0) });
}
routes.sort((a, b) => b.total - a.total);
const everyday = routes.filter((r) => !r.setup), setup = routes.filter((r) => r.setup);
for (const s of SETUP) if (!routes.some((r) => r.name === s)) problems.push(`setup route "${s}" is not in ENTRY.md any more: bring the list in core/size.mjs up to date`);

if (always > BUDGET.always) problems.push(`always read: ${always} words, over the budget of ${BUDGET.always}`);
for (const r of everyday) if (r.total > BUDGET.route) problems.push(`${r.name}: ${r.total} words, over the budget of ${BUDGET.route} for an everyday route`);
const seen = new Set();
for (const r of everyday) for (const [f, n] of r.sizes) { const max = f.endsWith('-index.md') ? BUDGET.index : BUDGET.file; if (n > max && !seen.has(f)) { seen.add(f); problems.push(`${f}: ${n} words, over the budget of ${max} for ${f.endsWith('-index.md') ? 'a generated index' : 'one file of everyday work'}`); } }

console.log(`Always read        ${String(always).padStart(6)} words · ${pages(always)} pages   (ENTRY.md, of which its generated index ${index}; and the product owner's role)   budget ${BUDGET.always}`);
const row = (r) => console.log(`  ${String(r.total).padStart(6)} · ${pages(r.total).padStart(4)} pages · ${r.name}${r.sizes.length ? '   ← ' + r.sizes.filter(([f]) => !f.endsWith('-index.md')).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([f, n]) => `${path.basename(f, '.md')} ${n}`).join(', ') : ''}${r.index ? `   (+ a generated index, ${r.index})` : ''}`);
console.log(`\nEveryday work: each route adds, in the worst case (budget ${BUDGET.route} for a route, ${BUDGET.file} for one file, ${BUDGET.index} for a generated index):`);
everyday.forEach(row);
console.log(`\nSetup, once per install, per project or per version (no budget: as big as it needs):`);
setup.forEach(row);
console.log(`\n${everyday.length} everyday routes · heaviest ${everyday[0]?.total} · lightest ${everyday[everyday.length - 1]?.total} · ${setup.length} setup routes` + (problems.length ? `\n${problems.length} problem(s):\n  ` + problems.join('\n  ') : `\nall within budget`));
if (check && problems.length) process.exitCode = 1;
