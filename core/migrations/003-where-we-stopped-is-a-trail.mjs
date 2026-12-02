import path from 'node:path';
import { convert, parseLine } from '../where-we-stopped.mjs';

// Before 2.0 a project's sandbox/where-we-stopped.md was three lines (last, next, code) rewritten at the end of a use case.
// It is now a trail: one line added per moment. The old note becomes the first line; a long one is kept whole in the archive.
export default {
  title: 'where we stopped becomes a trail of lines',
  run(ctx) {
    for (const name of ctx.folders('Projects')) {
      const sandbox = path.join('Projects', name, 'sandbox'), file = path.join(sandbox, 'where-we-stopped.md');
      if (!ctx.exists(file)) continue;
      const text = ctx.read(file), rows = text.split('\n');
      if (rows.some(parseLine) || !rows.some((r) => r.trim() && !/^# /.test(r) && !/^\s*[-*]\s*code:/.test(r))) continue; // already a trail, or nothing to convert
      const c = convert(text, ctx.changed(file));
      if (c.keep) {
        const to = path.join(sandbox, 'archive', 'where-we-stopped', c.keep.name);
        if (ctx.exists(to)) { ctx.note(`${file} was not converted: ${to} already exists.`); continue; }
        ctx.write(to, c.keep.text);
      }
      ctx.write(file, c.text);
    }
  },
};
