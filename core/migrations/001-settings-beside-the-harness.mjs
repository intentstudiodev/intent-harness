// Before 2.0 the owner's settings lived inside the harness (Harness/tweaks/). They move beside it (Tweaks/),
// where a backup of the folder, or its git repository, keeps them. The old README there was ours: it stays behind.
import path from 'node:path';
export default {
  title: 'your settings move beside the harness',
  run(ctx) {
    const old = path.join(ctx.harness, 'tweaks');
    for (const f of ctx.files(old)) {
      const name = path.relative(old, f);
      if (name !== 'README.md') ctx.move(f, path.join(ctx.tweaks, name));
    }
    ctx.tidy(old);
  },
};
