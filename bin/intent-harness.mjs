#!/usr/bin/env node
// Installs the Intent Harness and the Intent Format into the folder you run it in, and wires that folder to them.
//   npx intent-harness init      install or update here: Intent-Harness/ and Projects/, AGENTS.md and CLAUDE.md
//   npx intent-harness update    update the install in this folder; your settings and projects stay; a backup is made first
//   npx intent-harness update --dry-run   a practice run: lists what an update would change, and changes nothing
//   npx intent-harness undo      go back to the state before the last update (from Intent-Harness/Backups/)
//   npx intent-harness where     print the paths and versions of the install in this folder
//   npx intent-harness hook      Claude Code only: after a long chat is squeezed into a summary, re-read where work stopped by itself (hook --off takes it out)
// Options: --dir <path> (default: the current folder) · --discard (update even though shipped files were changed by hand: they go back as shipped)
// No dependencies. Needs Node 18 or newer and git. Never overwrites a file of yours, never deletes one.
//
// <your folder>/
//   AGENTS.md, CLAUDE.md       the pointer: read Intent-Harness/Harness/ENTRY.md first (a relative path, so it survives a copy or a clone)
//   README.md                  what is where (only when the folder has none)
//   Intent-Harness/
//     Harness/                 the harness
//     Format/                  the Intent Format and its tool (Format/kit/cli/intent-format.mjs)
//     Tweaks/                  your settings; an update never replaces them
//     Improvements/            your improvement notes, from every project, one file per note; an update never replaces them
//     Backups/                 made by an update before it changes anything; `undo` reads the latest
//     Factory-Settings/        the harness exactly as installed; never edited; core/verify.mjs compares against it and restores from it
//   Projects/                  one folder per product, as many as you like
// Two installs in two folders are two independent copies, each with its own version, settings and projects.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REPOS = [
  { name: 'Harness', title: 'Intent Harness', url: 'https://github.com/intentstudiodev/intent-harness.git' },
  { name: 'Format', title: 'Intent Format', url: 'https://github.com/intentstudiodev/intent-format.git' },
];
// for the maintainers' tests only: another place to fetch from (a local repository)
for (const r of REPOS) r.url = process.env[`INTENT_${r.name.toUpperCase()}_REPO`] || r.url;
const args = process.argv.slice(2);
const cmd = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--dir') || 'init';
const dirArg = args.includes('--dir') ? args[args.indexOf('--dir') + 1] : null;
const ME = os.homedir();
const ROOT = path.resolve(dirArg ? dirArg.replace(/^~/, ME) : process.cwd());
const TOOLS = path.join(ROOT, 'Intent-Harness');
const OLD_HOME = path.join(ME, 'Intent'); // 1.4–1.6 installed one copy per computer here
const git = (argv, cwd) => execFileSync('git', argv, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const version = (dir) => { try { return fs.readFileSync(path.join(dir, 'VERSION'), 'utf8').trim(); } catch { return '?'; } };
const tilde = (p) => (p === ME || p.startsWith(ME + path.sep) ? '~' + p.slice(ME.length) : p);
const say = (s = '') => console.log(s);
const head = (dir) => { try { return git(['rev-parse', 'HEAD'], dir); } catch { return null; } };
const node = (file, argv) => execFileSync(process.execPath, [file, ...argv], { stdio: 'inherit' });
// backups an `undo` can still use, oldest first
const backups = () => { const d = path.join(TOOLS, 'Backups'); try { return fs.readdirSync(d).filter((n) => ['update.json', 'changes.json'].some((f) => fs.existsSync(path.join(d, n, f)))).sort(); } catch { return []; } };
// Factory settings: the harness exactly as installed. Taken from the commit, never from the working files, so a hand
// edit can never become the factory setting (core/verify.mjs would then miss it).
const factorySettings = () => {
  const factory = path.join(TOOLS, 'Factory-Settings'), hdir = path.join(TOOLS, 'Harness');
  fs.rmSync(factory, { recursive: true, force: true });
  const files = git(['ls-tree', '-r', '-z', '--name-only', 'HEAD'], hdir).split('\0').filter((f) => f && !f.startsWith('tweaks/'));
  const out = execFileSync('git', ['cat-file', '--batch'], { cwd: hdir, input: files.map((f) => `HEAD:${f}`).join('\n') + '\n', maxBuffer: 512 * 1024 * 1024 });
  let i = 0;
  for (const f of files) {
    const nl = out.indexOf(10, i), size = Number(out.subarray(i, nl).toString().split(' ')[2]);
    const p = path.join(factory, f);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, out.subarray(nl + 1, nl + 1 + size));
    i = nl + 1 + size + 1;
  }
};

if (!['init', 'update', 'undo', 'where', 'hook', 'help'].includes(cmd)) { say('usage: intent-harness [init|update|undo|where|hook] [--dir <path>] [--dry-run]'); process.exit(2); }
if (cmd === 'help') { say(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 10).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); process.exit(0); }
if (cmd === 'where') {
  if (!fs.existsSync(TOOLS)) { say(`No Intent Harness in ${tilde(ROOT)}. Install here: npx intent-harness init`); process.exit(1); }
  for (const r of REPOS) say(`${r.title.padEnd(17)} ${version(path.join(TOOLS, r.name)).padEnd(6)} ${tilde(path.join(TOOLS, r.name))}`);
  say(`${'Factory settings'.padEnd(17)} ${version(path.join(TOOLS, 'Factory-Settings')).padEnd(6)} ${tilde(path.join(TOOLS, 'Factory-Settings'))}`);
  say(`${'Your settings'.padEnd(24)} ${tilde(path.join(TOOLS, fs.existsSync(path.join(TOOLS, 'Tweaks')) ? 'Tweaks' : 'Harness/tweaks'))}`);
  say(`${'Projects'.padEnd(24)} ${tilde(path.join(ROOT, 'Projects'))}`);
  const last = backups().pop(); if (last) say(`${'Last backup'.padEnd(24)} ${tilde(path.join(TOOLS, 'Backups', last))}   (go back: npx intent-harness undo)`);
  process.exit(0);
}
// Claude Code squeezes a long chat into a summary, and the harness's rules go with it. One entry in this folder's
// .claude/settings.json makes it run the state script by itself right after. Written only when asked for; a copy of
// the file as it was is kept; `hook --off` takes the entry out again. Nothing else in the file is touched.
const HOOK = 'node "${CLAUDE_PROJECT_DIR}"/Intent-Harness/Harness/core/state.mjs "${CLAUDE_PROJECT_DIR}" --squeezed';
const hookFile = path.join(ROOT, '.claude', 'settings.json');
const hasHook = (s) => (s?.hooks?.SessionStart || []).some((e) => (e.hooks || []).some((h) => h.command === HOOK));
const hookSet = () => { try { return hasHook(JSON.parse(fs.readFileSync(hookFile, 'utf8'))); } catch { return false; } };
if (cmd === 'hook') {
  if (!fs.existsSync(TOOLS)) { say(`✗ No Intent Harness in ${tilde(ROOT)}. Install it here first: npx intent-harness init`); process.exit(1); }
  const off = args.includes('--off'), there = fs.existsSync(hookFile);
  let s = {};
  if (there) { try { s = JSON.parse(fs.readFileSync(hookFile, 'utf8')); } catch { say(`✗ ${tilde(hookFile)} is not valid JSON, so it was left as it is. Nothing was changed.`); process.exit(1); } }
  if (hasHook(s) === !off) { say(off ? 'The hook is not there. Nothing was changed.' : 'The hook is already there. Nothing was changed.'); process.exit(0); }
  if (there) {
    const d = new Date(), two = (n) => String(n).padStart(2, '0');
    const kept = path.join(TOOLS, 'Backups', `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}-hook`, 'before', '.claude', 'settings.json');
    fs.mkdirSync(path.dirname(kept), { recursive: true }); fs.copyFileSync(hookFile, kept);
    say(`· ${tilde(hookFile)} as it was is kept in ${tilde(kept)}`);
  }
  if (off) {
    s.hooks.SessionStart = s.hooks.SessionStart.map((e) => ({ ...e, hooks: (e.hooks || []).filter((h) => h.command !== HOOK) })).filter((e) => e.hooks.length);
    if (!s.hooks.SessionStart.length) delete s.hooks.SessionStart;
    if (!Object.keys(s.hooks).length) delete s.hooks;
  } else {
    s.hooks = s.hooks || {};
    s.hooks.SessionStart = [...(s.hooks.SessionStart || []), { matcher: 'compact', hooks: [{ type: 'command', command: HOOK }] }];
  }
  fs.mkdirSync(path.dirname(hookFile), { recursive: true });
  fs.writeFileSync(hookFile, JSON.stringify(s, null, 2) + '\n');
  say(off ? `✓ The hook is out of ${tilde(hookFile)}.` : `✓ Added to ${tilde(hookFile)}: after Claude Code squeezes a long chat into a summary, it re-reads where work stopped by itself.\n  It works in chats opened in this folder. Take it out: npx intent-harness hook --off`);
  process.exit(0);
}
if (ROOT === ME) { say('✗ Not in your home folder. Make a folder for your product work (or open your code folder), and run this there.'); process.exit(2); }
if (path.basename(ROOT) === 'Intent-Harness' || ROOT.split(path.sep).includes('Intent-Harness')) { say('✗ This is inside an install. Run it in the folder that holds Intent-Harness/.'); process.exit(2); }
if (cmd === 'update' && !fs.existsSync(TOOLS)) { say(`✗ No Intent Harness in ${tilde(ROOT)} to update. Install it here: npx intent-harness init`); process.exit(1); }
try { git(['--version']); } catch { say('✗ git is needed: https://git-scm.com'); process.exit(1); }
const installed = REPOS.filter((r) => fs.existsSync(path.join(TOOLS, r.name, '.git')));

// undo: back to the state before the last update. First what the migration steps changed (the harness that made the
// changes knows how to take them back), then the harness and the format return to the commits they were at.
if (cmd === 'undo') {
  const name = backups().pop();
  if (!name) { say(`Nothing to undo: no backup in ${tilde(path.join(TOOLS, 'Backups'))}.`); process.exit(1); }
  const dir = path.join(TOOLS, 'Backups', name), upd = path.join(dir, 'update.json');
  const was = fs.existsSync(upd) ? JSON.parse(fs.readFileSync(upd, 'utf8')) : null;
  say(`Going back to the state before the update of ${name}.`);
  const m = path.join(TOOLS, 'Harness', 'core', 'migrate.mjs');
  if (fs.existsSync(path.join(dir, 'changes.json')) && fs.existsSync(m)) node(m, [ROOT, '--undo', dir]);
  if (was) {
    for (const r of REPOS) if (was.from[r.name]) {
      try { git(['reset', '-q', '--keep', was.from[r.name].commit], path.join(TOOLS, r.name)); }
      catch (e) { say(`✗ the ${r.title} could not go back: ${String(e.stderr || e.message).trim().split('\n')[0]}\n  If you changed files inside ${tilde(path.join(TOOLS, r.name))}, keep them elsewhere and run this again.`); process.exit(1); }
    }
    factorySettings();
    fs.renameSync(upd, path.join(dir, 'update-undone.json'));
  }
  say(`\n✓ Back as it was.   Harness ${version(path.join(TOOLS, 'Harness'))} · Intent Format ${version(path.join(TOOLS, 'Format'))}\n  What the undo replaced is kept in ${tilde(dir)}; nothing was deleted.`);
  process.exit(0);
}


// 0. Files changed by hand inside an installed copy (not in tweaks/): an update would keep some and lose others, and nobody
//    would see them any more. Say which, and stop, unless --discard (put them back as shipped) was given.
const discard = args.includes('--discard');
const handEdits = (dir) => {
  if (!fs.existsSync(path.join(dir, '.git'))) return [];
  const out = execFileSync('git', ['status', '--porcelain', '--untracked-files=no'], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return out.split('\n').filter(Boolean).map((l) => l.slice(3)).filter((f) => !f.startsWith('tweaks/'));
};
const edited = REPOS.map((r) => ({ r, files: handEdits(path.join(TOOLS, r.name)) })).filter((x) => x.files.length);
// A practice run: fetch the new versions to a temporary place, say what would change here, change nothing.
if (args.includes('--dry-run')) {
  if (!installed.length) { say(`Nothing is installed in ${tilde(ROOT)} yet. \`init\` would create Intent-Harness/ and Projects/ here, and AGENTS.md and CLAUDE.md when they are missing.`); process.exit(0); }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'intent-harness-'));
  try {
    say(`Practice run for ${tilde(ROOT)}. Nothing is changed.\n`);
    for (const r of REPOS) {
      git(['clone', '-q', '--depth', '1', r.url, path.join(tmp, r.name)]);
      const same = head(path.join(tmp, r.name)) === head(path.join(TOOLS, r.name));
      const was = version(path.join(TOOLS, r.name)), will = version(path.join(tmp, r.name));
      say(`${r.title.padEnd(17)} ${same ? `${was}, already the latest` : was === will ? `${was}, with the fixes made since you installed it` : `${was} → ${will}`}`);
    }
    say('');
    if (edited.length) { say(`An update would stop here: these shipped files were changed by hand (keep the change as a tweak, then update with --discard):`); for (const { r, files } of edited) for (const f of files) say(`  Intent-Harness/${r.name}/${f}`); say(''); }
    const m = path.join(tmp, 'Harness', 'core', 'migrate.mjs');
    if (fs.existsSync(m)) node(m, [ROOT, '--dry-run']); else say('Older shapes to convert: none.');
    say(`\nA real update makes a backup in ${tilde(path.join(TOOLS, 'Backups'))} first, and \`npx intent-harness undo\` goes back.`);
  } catch (e) { say(`✗ the practice run could not fetch the new version: ${String(e.stderr || e.message).trim().split('\n')[0]}`); process.exitCode = 1; }
  finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  process.exit();
}
fs.mkdirSync(TOOLS, { recursive: true });
fs.mkdirSync(path.join(ROOT, 'Projects'), { recursive: true });
if (edited.length && !discard) {
  say(`✗ Nothing updated. These shipped files were changed by hand:`);
  for (const { r, files } of edited) for (const f of files) say(`  Intent-Harness/${r.name}/${f}`);
  say(`\n  An update would keep or lose them unpredictably. Keep what you need as a tweak in Intent-Harness/Tweaks/\n  (see its README), then run this again with --discard to put the files back as shipped and update.`);
  process.exit(1);
}

// 1. Install or update both, in this folder. Fetch first (it changes no file here), then back up, then change.
const now = new Date(), two = (n) => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}-${two(now.getHours())}${two(now.getMinutes())}`;
const backup = path.join(TOOLS, 'Backups', [stamp, ...[2, 3, 4, 5, 6, 7, 8, 9].map((n) => `${stamp}-${n}`)].find((n) => !fs.existsSync(path.join(TOOLS, 'Backups', n))) || stamp);
const from = {};
for (const r of REPOS) {
  const dir = path.join(TOOLS, r.name);
  try {
    if (fs.existsSync(path.join(dir, '.git'))) { git(['fetch', '-q', '--depth', '1', 'origin', 'main'], dir); if (git(['rev-parse', 'FETCH_HEAD'], dir) !== head(dir)) from[r.name] = { commit: head(dir), version: version(dir) }; }
  } catch (e) {
    say(`✗ could not get the ${r.title} from ${r.url}\n  ${String(e.stderr || e.message).trim().split('\n')[0]}\n  Check your internet connection and that git works (git --version). Nothing was changed.`);
    process.exit(1);
  }
}
// The backup, only when a new version arrived: where each one stood (a tag keeps that commit in the copy here) and the settings as they are.
if (Object.keys(from).length) {
  fs.mkdirSync(backup, { recursive: true });
  for (const r of REPOS) if (from[r.name]) git(['tag', '-f', `before-update-${path.basename(backup)}`, from[r.name].commit], path.join(TOOLS, r.name));
  for (const d of ['Tweaks', path.join('Harness', 'tweaks')]) if (fs.existsSync(path.join(TOOLS, d))) fs.cpSync(path.join(TOOLS, d), path.join(backup, 'settings', d), { recursive: true });
  fs.writeFileSync(path.join(backup, 'update.json'), JSON.stringify({ date: now.toISOString(), from }, null, 2) + '\n');
}
for (const r of REPOS) {
  const dir = path.join(TOOLS, r.name);
  try {
    if (fs.existsSync(path.join(dir, '.git'))) git(['reset', '-q', discard ? '--hard' : '--keep', 'FETCH_HEAD'], dir);
    else git(['clone', '-q', '--depth', '1', r.url, dir]);
  } catch (e) {
    say(`✗ could not get the ${r.title} from ${r.url}\n  ${String(e.stderr || e.message).trim().split('\n')[0]}\n  Check your internet connection and that git works (git --version). If you changed files inside ${tilde(dir)}, move your changes to Intent-Harness/Tweaks/ and run this again.`);
    process.exit(1);
  }
}
// 2. Factory settings, renewed with every install or update.
factorySettings();
// 2b. Older shapes become this version's shape: settings that moved, files that were renamed. Through the backup; nothing is deleted.
const migrate = path.join(TOOLS, 'Harness', 'core', 'migrate.mjs');
if (fs.existsSync(migrate)) node(migrate, [ROOT, '--backup', backup]);

// 3. The pointer: a relative path, so the folder still works after a copy, a move or a git clone by a teammate.
const ENTRY = 'Intent-Harness/Harness/ENTRY.md';
const pointer = (rel) => `This folder uses the Intent Harness. Read \`${rel}\` first.\nIf that file does not exist, tell the user and offer to install it here: \`npx intent-harness init\`.`;
const OLDLINE = /^This folder uses the Intent Harness\. Read `[^`]*ENTRY\.md` first\.\nIf that file does not exist[^\n]*$/m;
// a file of the owner's is never changed without a copy of it as it was
const keepCopy = (file) => { const to = path.join(backup, 'before', path.relative(ROOT, file)); if (fs.existsSync(to)) return; fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(file, to); };
const wireFolder = (here) => {
  const rel = path.relative(here, path.join(ROOT, ENTRY)).split(path.sep).join('/');
  const agents = path.join(here, 'AGENTS.md'), claude = path.join(here, 'CLAUDE.md');
  if (!fs.existsSync(agents)) fs.writeFileSync(agents, pointer(rel) + '\n');
  else {
    const t = fs.readFileSync(agents, 'utf8');
    if (OLDLINE.test(t)) { if (!t.includes(pointer(rel))) { keepCopy(agents); fs.writeFileSync(agents, t.replace(OLDLINE, pointer(rel))); } }
    else { keepCopy(agents); fs.appendFileSync(agents, `\n${pointer(rel)}\n`); }
  }
  if (!fs.existsSync(claude)) fs.writeFileSync(claude, '@AGENTS.md\n');
  else if (!fs.readFileSync(claude, 'utf8').includes('AGENTS.md')) say(`· ${tilde(claude)} does not import AGENTS.md: add the line @AGENTS.md if your agent needs it`);
};
// init wires the folder; update only refreshes a pointer that is already there (never adds one the owner removed)
if (cmd === 'init' || (fs.existsSync(path.join(ROOT, 'AGENTS.md')) && OLDLINE.test(fs.readFileSync(path.join(ROOT, 'AGENTS.md'), 'utf8')))) wireFolder(ROOT);
// projects already here point at this install too (their AGENTS.md is written by the format, the pointer added by the harness)
for (const p of fs.readdirSync(path.join(ROOT, 'Projects'))) { const d = path.join(ROOT, 'Projects', p); if (fs.existsSync(path.join(d, 'AGENTS.md'))) wireFolder(d); }
const table = `| Folder | What it holds | Who changes it |\n|---|---|---|\n| \`Projects/\` | each product's knowledge, one folder per product | you, with your agent |\n| \`Intent-Harness/Harness/\` | the Intent Harness | updates |\n| \`Intent-Harness/Tweaks/\` | your settings | you, with your agent; an update never replaces them |\n| \`Intent-Harness/Improvements/\` | your notes on what the harness should do better, from every project | you, with your agent; an update never replaces them |\n| \`Intent-Harness/Format/\` | the Intent Format and its tool | updates |\n| \`Intent-Harness/Factory-Settings/\` | the harness exactly as installed, to compare and restore | updates only |\n\nOpen this folder in your coding agent and say hello.\nUpdate: \`npx intent-harness update\` (run it here). A practice run first: add \`--dry-run\`. Go back: \`npx intent-harness undo\`.\n`;
const readme = path.join(ROOT, 'README.md');
if (!fs.existsSync(readme)) fs.writeFileSync(readme, `# Product knowledge\n\nKept by the Intent Harness.\n\n${table}`);
fs.writeFileSync(path.join(TOOLS, 'README.md'), `# Intent Harness\n\nInstalled here by \`npx intent-harness init\`.\n\n${table}`);

// 4. What the person (and the agent that ran this) reads.
const hv = version(path.join(TOOLS, 'Harness')), fv = version(path.join(TOOLS, 'Format'));
const old = fs.existsSync(path.join(OLD_HOME, 'Harness', 'ENTRY.md')) && OLD_HOME !== ROOT;
const oldProjects = old ? (() => { try { return fs.readdirSync(path.join(OLD_HOME, 'Projects')).filter((n) => !n.startsWith('.')); } catch { return []; } })() : [];
say(`
✓ The Intent Harness is ready in ${tilde(ROOT)}.   Harness ${hv} · Intent Format ${fv}

  It keeps your product's knowledge: what it is, how it works, and WHY.
  You just talk. It asks, suggests, and writes the knowledge down as plain files.
  Your projects live in ${tilde(path.join(ROOT, 'Projects'))}; one folder per product, as many as you like.
${old ? `\n  An older install is in ${tilde(OLD_HOME)} and stays as it is.${oldProjects.length ? ` To work on its projects here, copy them into Projects/ (${oldProjects.join(', ')}).` : ''}\n` : ''}
Next: open this folder in your coding agent and say hello.
${cmd === 'init' ? `
(For the agent that ran this: to start in this same chat, read ${tilde(path.join(ROOT, ENTRY))} now and follow it; the greeting is core/welcome-template.md.)` : ''}
${['update.json', 'changes.json'].some((n) => fs.existsSync(path.join(backup, n))) ? `\nBefore this update, a backup was made: ${tilde(backup)}. Go back: npx intent-harness undo\n` : ''}${hookSet() ? '' : 'Using Claude Code? `npx intent-harness hook` makes it re-read where work stopped by itself after a long chat is squeezed into a summary.\n'}Details: npx intent-harness where`);
