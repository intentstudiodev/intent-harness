#!/usr/bin/env node
// Reads a project folder and says where it stands, which use case is next and which files to load, in order.
//   node core/state.mjs <folder> [--json]
// The one "read next": it takes the route from ENTRY.md's table and hands the format's steps to intent-format next. Never writes.
// <folder> is the folder the chat is in: a project, the Intent folder (the projects menu), or a product's own folder
// (its code), which leads to its project through `code:` in sandbox/where-we-stopped.md.
// It also says where work stopped: the last line of the trail, the open topics, and what changed after that line.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { summary, OLD_DAYS } from './where-we-stopped.mjs';

const harness = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = process.argv.includes('--json');
// --squeezed: run by the hook `npx intent-harness hook` writes for Claude Code, right after a chat's memory was squeezed into a summary
if (process.argv.includes('--squeezed') && !json) console.log(`This chat's memory was just squeezed into a summary, and the harness's rules went with it. Before going on: read ${path.join(harness, 'ENTRY.md')} again; then run this script on the project you were working in, and say where it stopped and what is next.\n`);
const opened = path.resolve(process.argv.slice(2).find(a => !a.startsWith('--')) || '.');
const HOME = process.env.HOME || '';
const untilde = (p) => p.startsWith('~') ? path.join(HOME, p.slice(1)) : p;

// the install: <folder>/Intent-Harness/{Harness,Format,Factory-Settings} and the projects in <folder>/Projects/<name>/ (core/welcome-template.md, Choose a project).
// Older layouts still work: Harness/ and Format/ side by side with Projects/ beside them (~/Intent in 1.4–1.6, the lab's sandbox).
const tools = path.resolve(harness, '..');
const intent = path.basename(tools) === 'Intent-Harness' ? path.dirname(tools) : tools, projectsDir = path.join(intent, 'Projects');
const isDir = (p) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
const kbVersions = (dir) => { try { return fs.readdirSync(dir).filter(n => /^V\d+(\.\d+)*(-[a-z0-9-]+)?$/.test(n) && isDir(path.join(dir, n))).sort(); } catch { return []; } };
// where work stopped: the trail in sandbox/where-we-stopped.md (core/where-we-stopped.mjs), or the three lines used before 2.0
const stopOf = (dir) => { const s = summary(dir); return { last: s.last, next: s.next, code: s.code }; };
// A project kept somewhere else (the owner named the place) still has its entry here: Projects/<name>/pointer.md
// with one line `- kb: <folder>`. The menu, the review and a code folder's `code:` all follow it.
const pointerOf = (dir) => { try { const m = fs.readFileSync(path.join(dir, 'pointer.md'), 'utf8').match(/^\s*[-*]?\s*kb:\s*(.+)$/m); return m ? path.resolve(dir, untilde(m[1].trim().replace(/^`|`$/g, ''))) : null; } catch { return null; } };
const homeOf = (dir) => kbVersions(dir).length ? dir : (pointerOf(dir) && kbVersions(pointerOf(dir)).length ? pointerOf(dir) : null);
const projects = (isDir(projectsDir) ? fs.readdirSync(projectsDir) : []).filter(n => !n.startsWith('.') && homeOf(path.join(projectsDir, n))).map(n => {
  const dir = homeOf(path.join(projectsDir, n)), vs = kbVersions(dir), card = (() => { try { return fs.readFileSync(path.join(dir, vs[vs.length - 1], 'project.md'), 'utf8'); } catch { return ''; } })();
  const stop = stopOf(dir);
  let touched = 0; for (const f of ['sandbox/where-we-stopped.md', vs[vs.length - 1], '.']) { try { touched = Math.max(touched, fs.statSync(path.join(dir, f)).mtimeMs); } catch {} }
  return { name: (card.match(/^name:\s*(.+)$/m) || [, n])[1].trim(), folder: dir, status: (card.match(/^status:\s*(.+)$/m) || [, '—'])[1].trim(), ...stop, touched };
}).sort((a, b) => b.touched - a.touched);
// a product's own folder (its code) leads to its project
// `code:` is relative to the install folder (`.` = the install folder itself), `~/…`, or absolute (older projects)
const codeDir = (c) => { const p = untilde(c.replace(/`/g, '').trim()); return path.isAbsolute(p) ? p : path.resolve(intent, p); };
const linked = kbVersions(opened).length ? null : projects.find(p => p.code && codeDir(p.code) === opened);
const root = linked ? linked.folder : opened;
const menu = !kbVersions(root).length && projects.length > 0; // no project here, projects exist: Choose a project
const ex = (p) => fs.existsSync(path.join(root, p));
const ls = (p) => { try { return fs.readdirSync(path.join(root, p)).filter(n => !n.startsWith('.')); } catch { return []; } };
const read = (p) => { try { return fs.readFileSync(path.join(root, p), 'utf8'); } catch { return ''; } };
const hread = (p) => { try { return fs.readFileSync(path.join(harness, p), 'utf8'); } catch { return ''; } };
// The owner's settings: Tweaks/ beside the harness. Before 2.0 they were inside it (Harness/tweaks/); still read there until `update` moves them.
const tweaksDirs = [path.join(tools, 'Tweaks'), path.join(harness, 'tweaks')];
const tread = (p) => { for (const d of tweaksDirs) { try { return fs.readFileSync(path.join(d, p), 'utf8'); } catch {} } return ''; };
const files = (p) => ls(p).filter(n => { try { return fs.statSync(path.join(root, p, n)).isFile(); } catch { return false; } });

if (!fs.existsSync(root)) { console.error('no such folder: ' + root); process.exit(2); }

// the KB
const versions = ls('.').filter(n => /^V\d+(\.\d+)*(-[a-z0-9-]+)?$/.test(n) && fs.statSync(path.join(root, n)).isDirectory()).sort();
const kb = versions.map(v => {
  const types = ls(v).filter(t => fs.statSync(path.join(root, v, t)).isDirectory());
  const cards = {}; let total = 0;
  for (const t of types) { const n = ls(path.join(v, t)).filter(f => f.endsWith('.md') && !f.startsWith('_')).length; if (n) { cards[t] = n; total += n; } }
  if (ex(path.join(v, 'project.md'))) { cards.project = 1; total += 1; }
  return { version: v, cards, total };
});
const cardsNow = kb.length ? kb[kb.length - 1].total : 0;
// the product's lifecycle on the project card decides which start applies (knowledge/start-project-skill.md, Which start)
const projectCard = versions.length ? read(path.join(versions[versions.length - 1], 'project.md')) : '';
const lifecycle = (projectCard.match(/^status:\s*(.+)$/m) || [, '—'])[1].trim();
const startFor = (l) => l === 'Live' ? 'Map what exists' : /^(In design|Approved|In build)$/.test(l) ? 'Catch up' : 'Start a project';
// the format's own files at the root
const inputs = files('inputs').filter(n => n !== 'links.md').length;
const proposal = ex('proposal');
const report = ex('report.md');
const kickoff = ex('inputs/kickoff-answers.md');
// what is open in the KB itself: [ask: …] markers and open decisions (intent-format open prints the full list)
const cardTexts = [];
for (const v of versions) for (const t of ls(v)) { const dir = path.join(v, t); if (!fs.statSync(path.join(root, dir)).isDirectory()) continue; for (const f of ls(dir)) if (f.endsWith('.md') && !f.startsWith('_')) cardTexts.push(read(path.join(dir, f))); }
if (versions.length && ex(path.join(versions[versions.length - 1], 'project.md'))) cardTexts.push(read(path.join(versions[versions.length - 1], 'project.md')));
let asksOpen = 0, asksLater = 0, asksDue = 0, openDecisions = 0;
const AGAIN_DAYS = 2; // the format's ask.again: a "later" ask older than this is due
for (const t of cardTexts) {
  for (const m of t.matchAll(/\[ask: [^\]]+?(?: · later (\d{4}-\d{2}-\d{2}))?\]/g)) { if (!m[1]) asksOpen++; else { asksLater++; if ((Date.now() - Date.parse(m[1])) / 86400000 >= AGAIN_DAYS) asksDue++; } }
  if (/^type: decision$/m.test(t) && /^status: (Open|Proposed)$/m.test(t)) openDecisions++;
}
// inputs no card cites yet
const inputFiles = files('inputs').filter(n => n !== 'links.md');
const uncited = inputFiles.filter(n => !cardTexts.some(t => t.includes(n))).length;
// the sandbox: working memory, never truth
const nb = ex('sandbox');
const openLines = (text, prefix) => {
  const asked = new Set(), fated = new Set();
  for (const m of text.matchAll(new RegExp(`^\\s*[-*]\\s+${prefix}(\\d+)\\s*(·|→)`, 'gm'))) (m[2] === '→' ? fated : asked).add(m[1]);
  return [...asked].filter(n => !fated.has(n)).length;
};
const ideas = openLines(read('sandbox/ideas.md'), 'I');
const notes = files('sandbox/notes').filter(f => f.endsWith('.md')).sort();
const research = files('sandbox/research').length, specs = files('sandbox/specs').length, plans = files('sandbox/plans').length, reports = files('sandbox/reports').length;
const tweaks = ex('sandbox/tweaks.md');
// Improvement notes: Improvements/ beside the harness, one file per note, from every project. Before 2.0 they were lines in each
// project's sandbox/improvement-notes.md; `update` moves those files there, and until then they are still counted where they are.
const noteLines = (text, closed) => (text.match(closed ? /^\s*[-*]\s+(?!.*\[(sent|closed))/gm : /^\s*[-*]\s+(?!.*\[sent)/gm) || []).length;
const improvements = (() => { const d = path.join(tools, 'Improvements'); try { return fs.readdirSync(d).filter(n => n.endsWith('.md')).map(n => fs.readFileSync(path.join(d, n), 'utf8')).join('\n'); } catch { return ''; } })();
const improvement = read('sandbox/improvement-notes.md');
const unsentOld = noteLines(improvement), unsent = noteLines(improvements) + unsentOld;
// Where we stopped: the trail, and what the folders themselves say happened after its last line.
// A chat never knows it is being left; files changed after the last line are how the next one finds out.
const stopped = summary(root);
const after = (() => {
  if (!stopped.at) return [];
  const since = stopped.at + 120000, out = [], own = path.join('sandbox', 'where-we-stopped.md'), arch = path.join('sandbox', 'archive', 'where-we-stopped');
  const walk = (rel, depth = 0) => {
    if (depth > 5 || out.length >= 200) return;
    for (const n of ls(rel)) {
      const p = path.join(rel, n); if (p === own || p === arch) continue;
      let st; try { st = fs.statSync(path.join(root, p)); } catch { continue; }
      if (st.isDirectory()) walk(p, depth + 1); else if (st.mtimeMs > since) out.push(p);
    }
  };
  for (const d of [...versions, 'inputs', 'proposal', 'sandbox']) walk(d);
  try { if (fs.statSync(path.join(root, 'report.md')).mtimeMs > since) out.push('report.md'); } catch {}
  return out;
})();
// the product's code, when the project names it and it is a git repository: commits and unsaved files after the last line
const codeAfter = (() => {
  if (!stopped.at || !stopped.code) return null;
  const dir = codeDir(stopped.code);
  const git = (...a) => { try { return execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', timeout: 4000, stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return null; } };
  const commits = git('rev-list', '--count', `--since=${new Date(stopped.at).toISOString()}`, 'HEAD'); if (commits === null) return null;
  const dirty = git('status', '--porcelain');
  return { commits: +commits, uncommitted: dirty ? dirty.split('\n').length : 0, code: stopped.code };
})();
// spec tools connected to this project (sandbox/spec-tools.md; before 2.0 sandbox/pipelines.md, still read until `update` renames it; build/connect-spec-tool-skill.md): files they wrote since the last
// read-back, by modification time only, depth-limited; and whether our marked block is still in their always-read file
const WATCH = { 'spec kit': ['specs'], kiro: ['.kiro/specs', '.kiro/steering'], bmad: ['_bmad-output'], openspec: ['openspec/changes', 'openspec/specs'] };
const sinceOf = (t) => { const m = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d{1,2}:\d{2}))?/.exec(t || ''); if (!m) return 0; const at = Date.parse(`${m[1]}T${m[2] ? m[2].padStart(5, '0') : '00:00'}`); return at; }; // a date without a time counts from the start of that day: report too much rather than miss a write
const newerThan = (dir, since, depth = 0, seen = { n: 0 }) => {
  let count = 0; if (depth > 4 || seen.n > 5000) return 0;
  let names = []; try { names = fs.readdirSync(dir); } catch { return 0; }
  for (const n of names) {
    if (n.startsWith('.') || n === 'node_modules' || n === 'intent-knowledge.md' || n.startsWith('intent-pack-')) continue;
    const p = path.join(dir, n); let st; try { st = fs.statSync(p); } catch { continue; } seen.n++;
    if (st.isDirectory()) count += newerThan(p, since, depth + 1, seen); else if (st.mtimeMs > since) count++;
  }
  return count;
};
const pipelines = [];
for (const row of (((read('sandbox/spec-tools.md') || read('sandbox/pipelines.md')).split(/^## /m).find(t => t.startsWith('Connections'))) || '').split('\n')) {
  const c = row.split('|').slice(1, -1).map(t => t.trim());
  if (c.length < 7 || c[0] === 'Tool' || /^-+$/.test(c[0]) || !/^connected/i.test(c[6])) continue;
  // the code folder: absolute, ~/…, or relative — to the install folder (`.` = the repository the harness is installed in), else to the project
  const [tool, code, fileMarker, mode, , lastRead] = c, file = fileMarker.split('·')[0].trim();
  const rel = untilde(code.replace(/`/g, '').replace(/\s*\(.*\)\s*$/, '').trim() || '.');
  const dir = path.isAbsolute(rel) ? rel : [path.resolve(intent, rel), path.resolve(root, rel)].find(isDir) || path.resolve(intent, rel);
  const found = isDir(dir), since = sinceOf(lastRead);
  const changed = found ? (WATCH[tool.toLowerCase()] || []).reduce((n, w) => n + newerThan(path.join(dir, w), since), 0) : 0;
  let block = false; try { block = fs.readFileSync(path.join(dir, file), 'utf8').includes('<!-- intent-harness:start -->'); } catch {}
  pipelines.push({ tool, code, mode, lastRead, found, changed, file, block });
}
// the harness: set up in this install? (once per install, proof in Tweaks/)
// Found: signals in the folder the chat was opened in, so the setup widgets can guess (knowledge/project-setup-skill.md). Local files only.
const found = (() => {
  const at = (p) => path.join(opened, p);
  const txt = (p) => { try { return fs.readFileSync(at(p), 'utf8'); } catch { return ''; } };
  const has = (p) => fs.existsSync(at(p));
  const top = (() => { try { return fs.readdirSync(opened); } catch { return []; } })();
  const f = { code: [], platforms: [], design: [], parts: [], arch: [], links: [] };
  const remote = /url\s*=\s*(\S+)/.exec(txt('.git/config'));
  if (remote) f.code.push('git: ' + remote[1].replace(/\/\/[^/@]+@/, '//'));
  else if (has('.git')) f.code.push('git (no remote)');
  const pkg = (() => { try { return JSON.parse(txt('package.json')); } catch { return null; } })();
  const subPkgs = ['apps', 'packages', 'services'].flatMap(d => { try { return fs.readdirSync(at(d)).map(n => path.join(d, n, 'package.json')).filter(has); } catch { return []; } });
  const deps = [pkg, ...subPkgs.map(p => { try { return JSON.parse(txt(p)); } catch { return null; } })].filter(Boolean).flatMap(p => Object.keys({ ...p.dependencies, ...p.devDependencies }));
  const any = (...names) => deps.some(d => names.some(n => d === n || d.startsWith(n + '/')));
  if (pkg) f.code.push('package.json' + (pkg.name ? ' (' + pkg.name + ')' : ''));
  if (any('next', 'react-dom', 'vue', 'nuxt', 'svelte', '@sveltejs', 'astro', '@angular/core', '@remix-run')) f.platforms.push('web');
  if (any('react-native', 'expo') || has('pubspec.yaml')) f.platforms.push('iOS/Android app');
  if (top.some(n => n.endsWith('.xcodeproj') || n.endsWith('.xcworkspace')) || has('Package.swift')) f.platforms.push('Apple app');
  if (has('build.gradle') || has('build.gradle.kts') || has('app/src/main/AndroidManifest.xml')) f.platforms.push('Android app');
  if (any('electron', '@tauri-apps')) f.platforms.push('desktop app');
  if (has('components.json')) f.design.push('shadcn/ui');
  if (any('@radix-ui')) f.design.push('Radix');
  if (any('@mui/material', '@material/web')) f.design.push('Material');
  if (any('antd')) f.design.push('Ant Design');
  if (any('@fluentui')) f.design.push('Fluent');
  if (any('@carbon')) f.design.push('Carbon');
  if (any('@shopify/polaris')) f.design.push('Polaris');
  if (any('tailwindcss')) f.design.push('Tailwind');
  if (any('stripe', '@stripe')) f.parts.push('payments (Stripe)');
  if (any('next-auth', '@auth', '@clerk', 'better-auth', '@supabase/supabase-js', 'firebase')) f.parts.push('sign-in');
  if (any('@prisma/client', 'prisma', 'drizzle-orm', 'mongoose', 'pg')) f.parts.push('database');
  // Software Architecture (knowledge/software-architecture-skill.md): apps, hosting, data, outside services
  const sub = (d) => { try { return fs.readdirSync(at(d)).filter(n => !n.startsWith('.') && isDir(at(path.join(d, n)))); } catch { return []; } };
  for (const d of ['apps', 'services', 'packages']) { const s = sub(d); if (s.length && d !== 'packages') f.arch.push(`${d}/: ${s.slice(0, 6).join(', ')}`); }
  const hosts = { 'vercel.json': 'Vercel', 'netlify.toml': 'Netlify', 'fly.toml': 'Fly.io', 'wrangler.toml': 'Cloudflare Workers', 'wrangler.jsonc': 'Cloudflare Workers', 'wrangler.json': 'Cloudflare Workers', 'firebase.json': 'Firebase', 'render.yaml': 'Render', 'railway.json': 'Railway', 'serverless.yml': 'Serverless (AWS)', 'app.yaml': 'Google App Engine', 'Procfile': 'Heroku-style' };
  for (const [file, name] of Object.entries(hosts)) if (has(file)) f.arch.push('hosting: ' + name);
  if (has('supabase')) f.arch.push('Supabase');
  if (has('Dockerfile') || has('docker-compose.yml') || has('compose.yaml')) f.arch.push('containers (Docker)');
  if (top.some(n => n.endsWith('.tf')) || has('terraform') || has('infra')) f.arch.push('infrastructure as code');
  const schema = ['prisma/schema.prisma', 'schema.prisma', ...['apps', 'packages', 'services'].flatMap(d => { try { return fs.readdirSync(at(d)).map(n => path.join(d, n, 'prisma', 'schema.prisma')); } catch { return []; } })].find(has);
  if (schema) f.arch.push('data model: ' + schema);
  if (has('.github/workflows')) f.arch.push('CI: GitHub Actions');
  const envNames = ['.env.example', '.env.sample', '.env.template', '.dev.vars.example'].map(txt).join('\n');
  const services = { STRIPE: 'Stripe', SENDGRID: 'SendGrid', RESEND: 'Resend', POSTMARK: 'Postmark', MAILGUN: 'Mailgun', TWILIO: 'Twilio', OPENAI: 'OpenAI', ANTHROPIC: 'Anthropic', SUPABASE: 'Supabase', FIREBASE: 'Firebase', AWS: 'AWS', S3: 'S3 storage', CLOUDINARY: 'Cloudinary', ALGOLIA: 'Algolia', SENTRY: 'Sentry', POSTHOG: 'PostHog', SEGMENT: 'Segment', MAPBOX: 'Mapbox', GOOGLE_MAPS: 'Google Maps', PUSHER: 'Pusher', ABLY: 'Ably', REDIS: 'Redis', DATABASE_URL: 'a database', AUTH0: 'Auth0', CLERK: 'Clerk', OKTA: 'Okta', SLACK: 'Slack', GITHUB: 'GitHub', POLAR: 'Polar', PADDLE: 'Paddle', LEMONSQUEEZY: 'Lemon Squeezy' };
  const outside = Object.entries(services).filter(([k]) => new RegExp('^\\s*(?:export\\s+)?[A-Z0-9_]*' + k + '[A-Z0-9_]*\\s*=', 'm').test(envNames)).map(([, v]) => v);
  if (outside.length) f.arch.push('outside services (env names): ' + [...new Set(outside)].join(', '));
  const readme = top.find(n => /^readme(\.md)?$/i.test(n));
  const kinds = { 'figma.com': 'Figma', 'notion.so': 'Notion', 'notion.site': 'Notion', 'linear.app': 'Linear', 'atlassian.net': 'Jira', 'docs.google.com': 'Google Docs', 'miro.com': 'Miro' };
  for (const [host, name] of Object.entries(kinds)) if (readme && txt(readme).includes(host) && !f.links.includes(name)) f.links.push(name);
  return Object.values(f).some(v => v.length) ? f : null;
})();

// The format's tool: one command for every step, found here once instead of guessed (ENTRY.md, First, always).
// The config's `format-tool:` line wins when it names a file that exists; then the Format folder beside the harness.
const formatTool = (() => {
  const conf = ((tread('config.md').match(/^-\s*format-tool:\s*([^#\n]+)/m) || [])[1] || '').trim().replace(/^node\s+/, '').replace(/^["'`]|["'`]$/g, '');
  const tries = [conf && /[\\/]|\.mjs$/.test(conf) ? path.resolve(harness, untilde(conf)) : null, ...['Format', 'intent-format'].map(d => path.join(tools, d, 'kit', 'cli', 'intent-format.mjs'))].filter(Boolean);
  const hit = tries.find(p => fs.existsSync(p));
  if (!hit) return 'intent-format';
  const rel = path.relative(process.cwd(), hit), shown = rel && !rel.startsWith('..') && !path.isAbsolute(rel) ? rel : hit; // relative to where the chat runs: shorter, one plain command
  return /\s/.test(shown) ? `node "${shown}"` : `node ${shown}`;
})();

const setupText = tread('setup-record.md');
const setup = !!setupText;
const settings = (() => { const d = tweaksDirs.find(x => fs.existsSync(path.join(x, 'setup-record.md'))) || tweaksDirs[0]; const rel = path.relative(process.cwd(), d); return rel && !rel.startsWith('..') && !path.isAbsolute(rel) ? rel : d; })();
const oldSettings = !fs.existsSync(path.join(tweaksDirs[0], 'setup-record.md')) && fs.existsSync(path.join(tweaksDirs[1], 'setup-record.md'));
const drift = [];
for (const m of setupText.matchAll(/^\s*[-*]\s*found:\s*`?(.+?)`?\s*(?:—|$)/gm)) { // the path runs up to " — "; spaces are part of it
  const p = m[1].trim();
  if (!/^(\/|\.|~)/.test(p)) continue;
  const abs = p.startsWith('~') ? path.join(process.env.HOME || '', p.slice(1)) : path.resolve(intent, p); // relative: to the install folder (core/setup-record-template.md)
  if (!fs.existsSync(abs)) drift.push(p);
}

// the route: one use case, its files from ENTRY.md's table
// Improvement review (self-improvement/improvement-review-skill.md): due when the period in Tweaks/config.md has passed since the last review and there is something to read.
const review = (() => {
  const every = ((tread('config.md').match(/^-\s*improvement review:\s*(\w+)/m) || [, 'weekly'])[1]).toLowerCase();
  if (every === 'off') return null;
  const days = every === 'monthly' ? 30 : 7;
  const record = tread('review-record.md');
  const dates = [...record.matchAll(/^(\d{4}-\d{2}-\d{2})/gm)].map(m => m[1]).sort();
  const since = dates.length ? dates[dates.length - 1] : ((setupText.match(/(\d{4}-\d{2}-\d{2})/) || [])[1] || null);
  if (!since) return null;
  const age = Math.floor((Date.now() - Date.parse(since + 'T00:00:00')) / 86400000);
  let notes = noteLines(improvements, true);
  for (const p of projects) notes += noteLines((() => { try { return fs.readFileSync(path.join(p.folder, 'sandbox', 'improvement-notes.md'), 'utf8'); } catch { return ''; } })(), true);
  if (!projects.some(p => path.resolve(p.folder) === path.resolve(root))) notes += noteLines(improvement, true);
  return age >= days && notes ? { since, age, notes } : null;
})();
const entry = hread('ENTRY.md');
const routes = new Map();
for (const row of entry.split('\n')) {
  const m = /^\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*$/.exec(row);
  if (!m || m[2] === 'Use case' || /^-+$/.test(m[2])) continue;
  routes.set(m[2], [...m[3].matchAll(/`([^`]+\.md)`/g)].map(x => x[1]));
}
let useCase, why, format = null;
if (!setup) { useCase = 'Harness cold start'; why = 'no Tweaks/setup-record.md beside the harness (once per install; say "skip" to run on defaults). First message a task: no Welcome; steps 2–6 of core/harness-cold-start-skill.md quietly, answer it, then the one-line offer (ENTRY, cold-start row)'; }
else if (menu) { useCase = 'Choose a project'; why = `${projects.length} project(s) in ${path.relative(intent, projectsDir) || 'Projects'}/ and none in this folder — the project menu (core/welcome-template.md), unless the first message already names one`; }
else if (!versions.length) { useCase = 'Start a project'; why = 'no project yet — the welcome, then where the product stands (core/welcome-template.md); the new project goes to Projects/<name>/ (elsewhere only where the owner names it, with Projects/<name>/pointer.md)'; format = 'intent-format next <project>'; }
else if (cardsNow <= 1 || (proposal && !report)) { useCase = startFor(lifecycle); why = (cardsNow <= 1 ? 'the KB holds no cards beyond the project card' : 'the format\'s cold start is under way (proposal/ exists, report.md does not)') + (lifecycle === '—' ? '; the project card has no status yet — the hello asks where the product stands' : ` · project status ${lifecycle}`); format = useCase === 'Start a project' ? 'intent-format next ' + root : null; }
else if (asksDue || asksOpen + openDecisions > 5) { useCase = 'Answer questions'; why = `${asksOpen} question(s) to the owner${asksDue ? `, ${asksDue} said later and due again` : ''} and ${openDecisions} open decision(s) in the KB (intent-format open lists them)`; }
else { useCase = 'Pick up'; why = 'a KB exists; say where we stopped and what is next (the lines below: the last line, the open topics, what changed after it), then ask what the user wants'; }
const readNext = routes.get(useCase) || [];
// The role worn for the whole session leads the list, so a fresh chat loads it with the rest instead of as a step of its own.
const ROLE = 'product-owner/product-owner-role.md';
// Tweaks, printed here so a fresh chat has them without opening a file (ENTRY.md, First, always): the owner's sentences,
// each with its file; the project's; and the settings. Long lists are cut, with the place to read the rest.
const sentences = (text) => text.split('\n').map((l) => l.trim()).filter((l) => /^[-*]\s+\S/.test(l)).map((l) => l.replace(/^[-*]\s+/, ''));
const NOT_TWEAKS = ['README.md', 'config.md', 'setup-record.md', 'review-record.md', 'my-extensions-list.md', 'extensions.md', 'connectors.md'];
const yourTweaks = (() => {
  const d = tweaksDirs.find((x) => fs.existsSync(x)); if (!d) return [];
  const out = []; try { for (const n of fs.readdirSync(d).sort()) if (n.endsWith('.md') && !NOT_TWEAKS.includes(n)) for (const l of sentences(fs.readFileSync(path.join(d, n), 'utf8'))) out.push(`${l}   (${n})`); } catch {}
  return out;
})();
const projectTweaks = sentences(read('sandbox/tweaks.md'));
const yourSettings = tread('config.md').split('\n').map((l) => /^-\s*([^:#]+):\s*([^#]*?)\s*(#.*)?$/.exec(l)).filter((m) => m && m[2] && !/[<>]/.test(m[2])).map((m) => `${m[1].trim()}: ${m[2].trim()}`);
const working = notes.length ? 'sandbox/notes/' + notes[notes.length - 1] : null;

const out = {
  project: root, opened: linked ? opened : undefined, projects: projects.map(({ touched, ...p }) => p), kb, format: { inputs, uncited, proposal, report, kickoff }, open: { asks: asksOpen, asksLater, asksDue, openDecisions },
  sandbox: nb ? { working: true, ideas, research, specs, plans, reports, notes: notes.length, tweaks, unsentImprovementNotes: unsent } : null,
  pipelines, found, review,
  stopped: { last: stopped.line || stopped.last, next: stopped.next, open: stopped.open, changedAfter: after, codeAfter, oldShape: stopped.old },
  harness: { setupRecord: setup, drift, settings },
  tweaks: { yours: yourTweaks, project: projectTweaks, settings: yourSettings },
  useCase, why, readNext, then: format ? `${format}  (the format's steps; intent-format next keeps the place)` : null, workingNotes: working, formatTool,
};
if (json) { console.log(JSON.stringify(out, null, 2)); process.exit(0); }

const line = (k, v) => console.log(k.padEnd(20) + v);
if (projects.length) {
  console.log('# Projects (most recent first)');
  for (const p of projects) console.log(`- ${p.name} · ${p.status}${p.last ? ' · last: ' + p.last : ''}${p.next ? ' · next: ' + p.next : ''} · ${p.folder}`);
  console.log('');
}
if (linked) console.log(`This folder is the product's own folder (code:) of ${linked.name}; its project is ${root}.\n`);
console.log('# Project state: ' + path.basename(root));
if (!versions.length) line('KB', 'none'); else for (const k of kb) line('KB ' + k.version, k.total ? Object.entries(k.cards).map(([t, n]) => `${t} ${n}`).join(' · ') : 'empty');
line('Evidence', `inputs ${inputs}${uncited ? ` (${uncited} not yet cited)` : ''}${kickoff ? ' · kickoff answers' : ''}${proposal ? ' · proposal/' : ''}${report ? ' · report.md' : ''}`);
if (versions.length) line('Open in the KB', `questions to the owner ${asksOpen}${asksLater ? ` (+${asksLater} later${asksDue ? `, ${asksDue} due` : ''})` : ''} · open decisions ${openDecisions} — intent-format open lists them`);
line('Sandbox (working)', nb ? `ideas ${ideas} open · notes ${notes.length} · research ${research} · specs ${specs} · plans ${plans} · reports ${reports}` : 'none');
if (unsent) line('Improvement notes', `${unsent} unsent, in Improvements/ beside your settings${unsentOld ? ` (${unsentOld} still in sandbox/improvement-notes.md, the place used before 2.0; \`npx intent-harness update\` moves them)` : ''}`);
line('Harness set up', setup ? 'yes (Tweaks/setup-record.md)' : 'no');
line('Your settings', settings + (oldSettings ? '   (the place used before 2.0; `npx intent-harness update` moves them beside the harness)' : '   (written `Tweaks/` everywhere)'));
line('Format tool', formatTool + '   (written `intent-format` everywhere; use this command)');
if (drift.length) line('Drift', 'missing: ' + drift.join(', '));
for (const p of pipelines) line('Spec tool', !p.found ? `${p.tool}: code folder not found (${p.code})`
  : [p.changed ? `${p.tool} (${p.mode}) wrote ${p.changed} file(s) since ${p.lastRead || 'it was connected'} → build/read-back-from-spec-tool-skill.md` : `${p.tool} (${p.mode}): nothing new since ${p.lastRead || 'it was connected'}`,
     p.block ? null : `our block is missing from ${p.file} → build/connect-spec-tool-skill.md (Repair)`].filter(Boolean).join(' · '));
if (found && !kb.some(k => k.total > 1)) line('Found (setup)', [found.code.length && 'code: ' + found.code.join(', '), found.platforms.length && 'platforms: ' + found.platforms.join(', '), found.design.length && 'design: ' + found.design.join(', '), found.parts.length && 'parts: ' + found.parts.join(', '), found.arch.length && 'architecture: ' + found.arch.join(', '), found.links.length && 'links in README: ' + found.links.join(', ')].filter(Boolean).join(' · ') + ' — guesses for knowledge/project-setup-skill.md');
if (review) line('Improvement review', `due: ${review.notes} note(s), last review ${review.since} — offer once at a natural pause (self-improvement/improvement-review-skill.md)`);
console.log('');
line('Use case', `${useCase} — ${why}`);
line('Load, in order', [ROLE + ' (your role, the whole session)', ...(readNext.length ? [...new Set(readNext)].filter((f) => f !== ROLE) : ['(then see the route table in ENTRY.md)'])].join(' · '));
if (out.then) line('Then', out.then);
if (working) line('Working notes', working + ' (sandbox: not truth)');
{
  const show = (key, list, max, rest) => { list.slice(0, max).forEach((t, i) => line(i ? '' : key, t)); if (list.length > max) line('', `and ${list.length - max} more: ${rest}`); if (!list.length) line(key, 'none'); };
  console.log('');
  show('Your tweaks', yourTweaks, 30, `read the files in ${settings}`);
  show('Project tweaks', projectTweaks, 20, 'read sandbox/tweaks.md');
  if (yourSettings.length) line('Settings', yourSettings.join(' · '));
}
if (versions.length) {
  const rel = (p) => { const r = path.relative(process.cwd(), p) || '.', s = !r.startsWith('..') && !path.isAbsolute(r) ? r : p; return /\s/.test(s) ? `"${s}"` : s; };
  console.log('');
  if (stopped.line) line('Where we stopped', stopped.line);
  else if (stopped.last || stopped.next) line('Where we stopped', `${stopped.last || '—'}${stopped.next ? ' → next: ' + stopped.next : ''}   (the shape used before 2.0; the next line added converts it, and so does \`npx intent-harness update\`)`);
  else line('Where we stopped', stopped.old ? 'a free note from before 2.0: read sandbox/where-we-stopped.md' : 'no line yet');
  stopped.open.slice(0, 8).forEach((o, i) => line(i ? '' : 'Open topics', `#${o.topic} · ${o.moment} · ${o.days ? o.days + ' day(s) ago' : 'today'} · ${o.text}${o.days >= OLD_DAYS ? '   ← old: ask once whether it is still on, or close it as dropped' : ''}`));
  if (stopped.open.length > 8) line('', `and ${stopped.open.length - 8} more: node ${rel(path.join(harness, 'core', 'where-we-stopped.mjs'))} ${rel(root)}`);
  if (after.length) line('Changed after it', `${after.length}${after.length >= 200 ? '+' : ''} file(s): ${after.slice(0, 5).join(', ')}${after.length > 5 ? ', …' : ''} — the last chat may have been left mid-work: look at them before trusting the line`);
  if (codeAfter && (codeAfter.commits || codeAfter.uncommitted)) line('Code after it', `${codeAfter.commits} commit(s) · ${codeAfter.uncommitted} file(s) not committed (${codeAfter.code})`);
  line('Add a line', `node ${rel(path.join(harness, 'core', 'where-we-stopped.mjs'))} ${rel(root)} <moment> "<what>" [--next "<what is next>"] [--about <topic>]   (core/where-we-stopped-rule.md)`);
}
