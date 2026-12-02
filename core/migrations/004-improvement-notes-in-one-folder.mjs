// Before 2.0 improvement notes were lines in each project's sandbox/improvement-notes.md. They now live in one folder
// beside the harness, Improvements/: one file per note, from every project. A project's old file moves there whole,
// under its project's name; its lines stay as they were written.
import path from 'node:path';
export default {
  title: 'improvement notes move to one folder beside the harness',
  run(ctx) {
    for (const name of ctx.folders('Projects')) ctx.move(path.join('Projects', name, 'sandbox', 'improvement-notes.md'), path.join(ctx.tools, 'Improvements', `before-2.0-${name}.md`));
  },
};
