#!/usr/bin/env node
// Where we stopped: the trail of a project, sandbox/where-we-stopped.md. One short line per moment, added and never rewritten,
// so a chat that is simply left still leaves its last moment behind, and two chats never overwrite each other.
//   node core/where-we-stopped.mjs <project> <moment> "<what>" [--next "<what comes next>"] [--about <topic>]…   add a line
//   node core/where-we-stopped.mjs <project>                      the last line and what is open
//   node core/where-we-stopped.mjs <project> --about <topic>      every line about one topic, the archive included
// Moments: started · step · waiting · done · dropped · note. Topics are free words; one line can carry several (core/where-we-stopped-rule.md).
// A topic is open from started until done or dropped; a note never opens one.
// A line:  - 2026-12-01 14:30 · step · the form is built and tested → next: the payment step · #checkout-page
// The file stays short for years: past 60 lines, all but the newest 40 move to sandbox/archive/where-we-stopped/<yyyy-mm>.md.
// The newest line of every open topic stays. Nothing is deleted.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const MOMENTS = ['started', 'step', 'waiting', 'done', 'dropped', 'note'];
const NEEDS_TOPIC = ['started', 'done', 'dropped'], CLOSES = ['done', 'dropped'];
const MAX = 200, LIVE = 60, KEEP = 40;
export const OLD_DAYS = 30; // an open topic with no line for this long: ask once whether it is still on
const ARCHIVE = 'sandbox/archive/where-we-stopped', BEFORE = 'before-2.0.md';
const LINE = /^- (\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}))? · ([a-z]+) · (.*)$/;
const TITLE = '# Where we stopped\n\n';
const two = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`, hm = (d) => `${two(d.getHours())}:${two(d.getMinutes())}`;
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').replace(/ · /g, ', ').trim(); // ' · ' parts the fields of a line, so it never stays inside one
const get = (text, k) => (text.match(new RegExp(`^\\s*[-*]\\s*${k}:\\s*(.+)$`, 'm')) || [, null])[1]?.trim() || null;
export const topicOf = (t) => clean(t).replace(/^#/, '').toLowerCase().replace(/[^\p{L}\p{N}.]+/gu, '-').replace(/^-+|-+$/g, '');
export const fileOf = (project) => path.join(project, 'sandbox', 'where-we-stopped.md');
const archiveOf = (project) => path.join(project, 'sandbox', 'archive', 'where-we-stopped');

export function parseLine(raw) {
  const m = LINE.exec(raw); if (!m || !MOMENTS.includes(m[3])) return null;
  let rest = m[4], topics = [];
  const cut = rest.lastIndexOf(' · '), tail = cut < 0 ? '' : rest.slice(cut + 3);
  if (/^(#[\p{L}\p{N}][\p{L}\p{N}.-]*\s*)+$/u.test(tail)) { topics = tail.trim().split(/\s+/).map(t => t.slice(1)); rest = rest.slice(0, cut); }
  const n = rest.indexOf(' → next: ');
  // a line without a time counts from the end of its day
  return { raw, date: m[1], time: m[2] || null, at: Date.parse(`${m[1]}T${m[2] || '23:59'}`), moment: m[3], what: (n < 0 ? rest : rest.slice(0, n)).trim(), next: n < 0 ? null : rest.slice(n + 9).trim() || null, topics };
}
const load = (project) => { let text = ''; try { text = fs.readFileSync(fileOf(project), 'utf8'); } catch {} return { text, lines: text.split('\n').map(parseLine).filter(Boolean) }; };
// the shape used before 2.0: three lines (last, next, code) rewritten at the end of a use case, or a longer free note
const isOld = (text) => !text.split('\n').some(parseLine) && text.split('\n').some(r => r.trim() && !/^# /.test(r) && !/^\s*[-*]\s*code:/.test(r));
// a topic is open from its first started, step or waiting line until a done or dropped one; a note only carries the topic, to be found later
const openOf = (lines) => { const last = new Map(); for (const l of lines) if (l.moment !== 'note') for (const t of l.topics) last.set(t, l); return [...last].filter(([, l]) => !CLOSES.includes(l.moment)); };

// What a reader needs: the last line, what comes next, and the topics that were started and never closed.
export function summary(project, now = Date.now()) {
  const { text, lines } = load(project), code = get(text, 'code');
  if (!lines.length) return { code, last: get(text, 'last'), next: get(text, 'next'), at: 0, line: null, open: [], lines: 0, old: isOld(text) };
  const l = lines[lines.length - 1];
  const open = openOf(lines).sort((a, b) => b[1].at - a[1].at) // the most recent first
    .map(([topic, x]) => ({ topic, moment: x.moment, date: x.date, days: Math.max(0, Math.floor((now - x.at) / 86400000)), text: x.moment === 'waiting' || !x.next ? x.what : 'next: ' + x.next }));
  return { code, last: `${l.date} · ${l.what}`, next: l.next || (l.moment === 'waiting' ? 'waiting: ' + l.what : open[0] ? `${open[0].text} (#${open[0].topic})` : null), at: l.at, line: l.raw.slice(2), open, lines: lines.length, old: false };
}

// An old note becomes the first line of the trail. A long one is kept whole in the archive and the line points to it.
export function convert(text, mtime = new Date()) {
  const code = get(text, 'code'), last = get(text, 'last'), next = get(text, 'next');
  const day = (last && /^(\d{4}-\d{2}-\d{2})/.exec(last) || [])[1] || ymd(mtime), stamp = day + (ymd(mtime) === day ? ' ' + hm(mtime) : '');
  const body = last ? clean(last.replace(/^\d{4}-\d{2}-\d{2}\s*·\s*/, '')) : '';
  const more = text.split('\n').some(r => r.trim() && !/^# /.test(r) && !/^\s*[-*]\s*(last|next|code):/.test(r));
  const short = body && body.length <= MAX && clean(next).length <= MAX && !more;
  const fit = (s) => (s.length <= MAX ? s : s.slice(0, MAX - 1) + '…');
  const head = TITLE + (code ? `- code: ${code}\n\n` : '');
  if (short) return { text: `${head}- ${stamp} · note · ${body}${next ? ' → next: ' + clean(next) : ''}\n`, keep: null };
  return { text: `${head}- ${stamp} · note · the note from before 2.0 is kept whole in ${ARCHIVE}/${BEFORE}${next ? ' → next: ' + fit(clean(next)) : ''}\n`, keep: { name: BEFORE, text } };
}

const swap = (file, text) => { const tmp = file + '.tmp'; fs.writeFileSync(tmp, text); fs.renameSync(tmp, file); };

// Old lines move to the archive of their month. Written there first, taken out here after, so a stop in between loses nothing.
function tidy(project) {
  const file = fileOf(project), rows = fs.readFileSync(file, 'utf8').split('\n');
  const idx = rows.map((r, i) => (parseLine(r) ? i : -1)).filter(i => i >= 0);
  if (idx.length <= LIVE) return 0;
  const last = new Map(); for (const i of idx) { const l = parseLine(rows[i]); if (l.moment !== 'note') for (const t of l.topics) last.set(t, i); }
  const stay = new Set(idx.slice(-KEEP)); for (const i of last.values()) if (!CLOSES.includes(parseLine(rows[i]).moment)) stay.add(i);
  const move = idx.filter(i => !stay.has(i)); if (!move.length) return 0;
  fs.mkdirSync(archiveOf(project), { recursive: true });
  for (const month of new Set(move.map(i => rows[i].slice(2, 9)))) {
    const to = path.join(archiveOf(project), `${month}.md`);
    let had = ''; try { had = fs.readFileSync(to, 'utf8'); } catch {}
    const have = new Set(had.split('\n')), add = move.filter(i => rows[i].slice(2, 9) === month && !have.has(rows[i])).map(i => rows[i]);
    if (add.length) fs.appendFileSync(to, (had ? (had.endsWith('\n') ? '' : '\n') : `# Where we stopped · ${month} (archive)\n\n`) + add.join('\n') + '\n');
  }
  const gone = new Set(move); swap(file, rows.filter((_, i) => !gone.has(i)).join('\n'));
  return move.length;
}

export function add(project, moment, what, { next = null, about = [], now = new Date() } = {}) {
  what = clean(what); next = clean(next) || null;
  const topics = [...new Set(about.flatMap(a => String(a).split(',')).map(topicOf).filter(Boolean))];
  if (!MOMENTS.includes(moment)) throw new Error(`"${moment}" is not a moment. Use one of: ${MOMENTS.join(' · ')}`);
  if (!what) throw new Error('say what happened, in one line');
  for (const [name, s] of [['the line', what], ['"next"', next || '']]) if (s.length > MAX) throw new Error(`${name} is ${s.length} characters; ${MAX} is the most. Say it shorter; the detail belongs in sandbox/notes/ (name the file in the line)`);
  if (NEEDS_TOPIC.includes(moment) && !topics.length) throw new Error(`"${moment}" needs a topic, so it can be found and closed later: --about <topic>`);
  const file = fileOf(project), said = [];
  let text = ''; try { text = fs.readFileSync(file, 'utf8'); } catch {}
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (isOld(text)) { // a project not yet converted by `update` (kept outside the install folder, say)
    const c = convert(text, fs.statSync(file).mtime);
    if (c.keep) { const to = path.join(archiveOf(project), c.keep.name); if (fs.existsSync(to)) throw new Error(`cannot convert the old note: ${to} already exists`); fs.mkdirSync(archiveOf(project), { recursive: true }); fs.writeFileSync(to, c.keep.text); said.push(`the old note is kept whole in ${ARCHIVE}/${c.keep.name}`); }
    swap(file, c.text); text = c.text; said.push('the old note became the first line of the trail');
  }
  const open = openOf(text.split('\n').map(parseLine).filter(Boolean)).map(([t]) => t);
  if (CLOSES.includes(moment)) { const off = topics.filter(t => !open.includes(t)); if (off.length) throw new Error(`no open topic ${off.map(t => '#' + t).join(', ')}. Open now: ${open.map(t => '#' + t).join(' · ') || 'none'}`); }
  const line = `- ${ymd(now)} ${hm(now)} · ${moment} · ${what}${next ? ' → next: ' + next : ''}${topics.length ? ' · ' + topics.map(t => '#' + t).join(' ') : ''}`;
  fs.appendFileSync(file, (text ? (text.endsWith('\n') ? '' : '\n') : TITLE) + line + '\n');
  const moved = tidy(project); if (moved) said.push(`${moved} older line(s) moved to ${ARCHIVE}/`);
  return { line, said };
}

// every line about a topic, the archive included, oldest first
export function about(project, topic) {
  const t = topicOf(topic), seen = new Set(), out = [];
  let names = []; try { names = fs.readdirSync(archiveOf(project)).filter(n => /^\d{4}-\d{2}\.md$/.test(n)).sort(); } catch {}
  for (const f of [...names.map(n => path.join(archiveOf(project), n)), fileOf(project)]) {
    let text = ''; try { text = fs.readFileSync(f, 'utf8'); } catch {}
    for (const l of text.split('\n').map(parseLine)) if (l && l.topics.includes(t) && !seen.has(l.raw)) { seen.add(l.raw); out.push(l); }
  }
  return out.sort((a, b) => a.at - b.at);
}

export const say = (s) => {
  const out = [];
  if (s.line) out.push('last   ' + s.line); else if (s.last) out.push('last   ' + s.last + (s.next ? ' → next: ' + s.next : '') + (s.old ? '   (the shape used before 2.0)' : ''));
  s.open.forEach((o, i) => out.push((i ? '       ' : 'open   ') + `#${o.topic} · ${o.moment} · ${o.days ? o.days + ' day(s) ago' : 'today'} · ${o.text}${o.days >= OLD_DAYS ? '   ← old: ask once whether it is still on, or close it as dropped' : ''}`));
  return out;
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), flags = { '--next': [], '--about': [] }, plain = [];
  for (let i = 0; i < args.length; i++) { if (args[i] in flags) flags[args[i]].push(args[++i] ?? ''); else plain.push(args[i]); }
  const [project, moment, ...rest] = plain;
  const stop = (m) => { console.error(m); process.exit(2); };
  if (!project || !fs.existsSync(project)) stop('usage: node core/where-we-stopped.mjs <project> [<moment> "<what>" [--next "…"] [--about <topic>]…]\nmoments: ' + MOMENTS.join(' · '));
  if (!moment && flags['--about'].length) { const ls = about(project, flags['--about'][0]); console.log(ls.length ? ls.map(l => l.raw).join('\n') : `no line about #${topicOf(flags['--about'][0])}`); }
  else if (!moment) console.log(say(summary(project)).join('\n') || 'no line yet');
  else {
    try { const r = add(project, moment, rest.join(' '), { next: flags['--next'][0], about: flags['--about'] }); console.log('added  ' + r.line.slice(2)); for (const s of r.said) console.log('       ' + s); const o = summary(project).open; if (o.length) console.log('open   ' + o.map(x => '#' + x.topic).join(' · ')); }
    catch (e) { stop('not added: ' + e.message); }
  }
}
