#!/usr/bin/env node
// Brings an install made by an older version into this version's shape, safely: a step can move or rewrite a file only through the backup, and cannot delete.
//   node core/migrate.mjs [<install folder>] [--dry-run] [--backup <folder>]   run every step in core/migrations/
//   node core/migrate.mjs [<install folder>] --undo <backup folder>            take back what that run changed
// `npx intent-harness update` runs it once the new files are in place; `update --dry-run` and `undo` use the other forms.
// A step looks for an old shape and converts it. With nothing old to find it does nothing, so running it twice is harmless.
// --dry-run touches nothing: moves and writes are only remembered, so a later step still sees what an earlier one would have done.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null);
const dry = args.includes('--dry-run'), undo = opt('--undo');
const given = args.find((a, i) => !a.startsWith('--') && !['--backup', '--undo'].includes(args[i - 1]));
// the install folder: given, or found from where this script lives (<folder>/Intent-Harness/Harness/core/)
const guess = () => { const t = path.resolve(here, '..', '..'); return path.basename(t) === 'Intent-Harness' ? path.dirname(t) : t; };
const root = path.resolve(given || guess());
const tools = fs.existsSync(path.join(root, 'Intent-Harness')) ? 'Intent-Harness' : '.';
const harness = path.join(tools, ['Harness', 'intent-harness'].find((n) => fs.existsSync(path.join(root, tools, n))) || 'Harness');
const version = (() => { try { return fs.readFileSync(path.join(here, '..', 'VERSION'), 'utf8').trim(); } catch { return '?'; } })();
const now = new Date(), two = (n) => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}-${two(now.getHours())}${two(now.getMinutes())}`;
const backup = path.resolve(undo || opt('--backup') || path.join(root, tools, 'Backups', stamp));
const abs = (p) => { const a = path.resolve(root, p); if (a !== root && !a.startsWith(root + path.sep)) throw new Error(`outside the install folder: ${p}`); return a; };
const show = (p) => path.relative(root, abs(p)).split(path.sep).join('/');
const say = (s = '') => console.log(s);

// ---- undo: the changes of one run, taken back in reverse. What is there now goes to after/ first, so nothing is lost.
if (undo) {
  const file = path.join(backup, 'changes.json');
  if (!fs.existsSync(file)) { say(`Nothing to take back: no changes.json in ${backup}`); process.exit(0); }
  const park = (p) => { const to = path.join(backup, 'after', show(p)); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(abs(p), to); };
  for (const c of JSON.parse(fs.readFileSync(file, 'utf8')).changes.reverse()) {
    if (c.op === 'move') {
      if (fs.existsSync(abs(c.to)) && !fs.existsSync(abs(c.from))) { fs.mkdirSync(path.dirname(abs(c.from)), { recursive: true }); fs.renameSync(abs(c.to), abs(c.from)); say(`  moved back  ${c.to} → ${c.from}`); }
      else say(`  left as is  ${c.to} (${fs.existsSync(abs(c.to)) ? `${c.from} exists again` : 'it is no longer there'})`);
    } else if (c.op === 'write' && fs.existsSync(abs(c.file))) {
      park(c.file);
      if (c.existed) { fs.copyFileSync(path.join(backup, 'before', c.file), abs(c.file)); say(`  put back    ${c.file}`); }
      else { fs.rmSync(abs(c.file)); say(`  taken out   ${c.file} (kept in ${show(path.join(backup, 'after', c.file))})`); }
    }
  }
  fs.renameSync(file, path.join(backup, 'changes-undone.json'));
  process.exit(0);
}

// ---- the tools a step gets. In a dry run `born` and `gone` stand in for the disk.
const born = new Map(), gone = new Set(), changes = [], notes = [];
const exists = (p) => born.has(abs(p)) || (!gone.has(abs(p)) && fs.existsSync(abs(p)));
const bytes = (p) => (born.has(abs(p)) ? born.get(abs(p)) : fs.readFileSync(abs(p)));
const keep = (p) => { const to = path.join(backup, 'before', show(p)); if (fs.existsSync(to)) return; fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(abs(p), to); };
let step = '';
const ctx = {
  tools, harness, tweaks: path.join(tools, 'Tweaks'), dry, exists,
  read: (p) => (exists(p) ? bytes(p).toString('utf8') : ''),
  // every file under a folder, as paths from the install folder
  files(dir) {
    const out = [], walk = (d) => { let names = []; try { names = fs.readdirSync(d); } catch {} for (const n of names) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else if (!gone.has(p) && n !== '.DS_Store') out.push(show(p)); } };
    walk(abs(dir));
    for (const p of born.keys()) if (p.startsWith(abs(dir) + path.sep) && !out.includes(show(p))) out.push(show(p));
    return out.sort();
  },
  // the folders inside a folder, by name; and when a file was last changed
  folders(dir) { try { return fs.readdirSync(abs(dir)).filter((n) => !n.startsWith('.') && fs.statSync(path.join(abs(dir), n)).isDirectory()).sort(); } catch { return []; } },
  changed(p) { try { return fs.statSync(abs(p)).mtime; } catch { return new Date(); } },
  // move a file. Never over another one: when both exist, both stay and the owner is told.
  move(from, to) {
    if (!exists(from)) return false;
    if (exists(to)) { notes.push(`${show(from)} was not moved: ${show(to)} already exists. Both are kept; the one in ${path.dirname(show(to))}/ is the one read.`); return false; }
    if (dry) { born.set(abs(to), bytes(from)); born.delete(abs(from)); gone.add(abs(from)); }
    else { keep(from); fs.mkdirSync(path.dirname(abs(to)), { recursive: true }); fs.renameSync(abs(from), abs(to)); }
    changes.push({ step, op: 'move', from: show(from), to: show(to) });
    return true;
  },
  // write a file. What was there is kept in the backup first.
  write(file, text) {
    const was = exists(file);
    if (was && bytes(file).toString('utf8') === text) return false;
    if (dry) born.set(abs(file), Buffer.from(text));
    else { if (was) keep(file); fs.mkdirSync(path.dirname(abs(file)), { recursive: true }); fs.writeFileSync(abs(file), text); }
    changes.push({ step, op: 'write', file: show(file), existed: was });
    return true;
  },
  // take away a folder a step emptied; a folder that still holds anything stays
  tidy(dir) { if (!dry) { try { fs.rmdirSync(abs(dir)); } catch {} } },
  note: (text) => notes.push(text),
};

// ---- run the steps, in the order of their file names
const dir = path.join(here, 'migrations');
const steps = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => /^\d+.*\.mjs$/.test(n)).sort() : [];
for (const n of steps) { const s = (await import(pathToFileURL(path.join(dir, n)).href)).default; step = s.title; await s.run(ctx); }

// the README of the settings folder is ours: written at install, renewed at every update (it says so itself)
const readme = path.join(here, 'tweaks-readme-template.md'), mine = path.join(root, tools, 'Tweaks', 'README.md');
if (!dry && fs.existsSync(readme)) { fs.mkdirSync(path.dirname(mine), { recursive: true }); fs.writeFileSync(mine, fs.readFileSync(readme, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '')); }

// ---- say what happened, and leave it written in the backup
const verb = { move: dry ? 'would move' : 'moved', write: dry ? 'would rewrite' : 'rewrote', new: dry ? 'would write' : 'wrote' };
const lines = changes.map((c) => (c.op === 'move' ? `${verb.move}  ${c.from} → ${c.to}` : `${c.existed ? verb.write : verb.new}  ${c.file}`) + `   (${c.step})`);
if (!changes.length) { if (dry) say('Older shapes to convert: none.'); }
else {
  say(dry ? `Older shapes an update would convert (${changes.length}):` : `Converted to the shape of harness ${version} (${changes.length}):`);
  for (const l of lines) say('  ' + l);
}
for (const n of notes) say('  ! ' + n);
if (changes.length && !dry) {
  fs.mkdirSync(backup, { recursive: true });
  fs.writeFileSync(path.join(backup, 'changes.json'), JSON.stringify({ date: now.toISOString(), harness: version, changes, notes }, null, 2) + '\n');
  fs.writeFileSync(path.join(backup, 'what-changed.md'), `# What this update changed\n\n${stamp}, to harness ${version}.\n\n${lines.map((l) => '- ' + l).join('\n')}\n${notes.map((n) => '- ! ' + n).join('\n')}\n\nNothing was deleted. Each file as it was before is in \`before/\`. To go back: \`npx intent-harness undo\`, run in the folder that holds \`Intent-Harness/\`.\n`);
  say(`  Each file as it was is kept in ${show(backup)}/before/`);
}
