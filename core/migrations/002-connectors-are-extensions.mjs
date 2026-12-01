// Before 2.0 outside skills and tools were called connectors. The owner's list is renamed, and the paths inside it
// that named the old files now name the new ones. Nothing else in the owner's text is touched.
import path from 'node:path';
export default {
  title: 'connectors are now called extensions',
  run(ctx) {
    const file = path.join(ctx.tweaks, 'extensions.md');
    ctx.move(path.join(ctx.tweaks, 'connectors.md'), file);
    if (!ctx.exists(file)) return;
    const text = ctx.read(file)
      .replace(/(<module>|design|build|qa|release)\/connector\.md/g, '$1/extensions.md')
      .replace(/core\/connectors\.md/g, 'core/extensions.md')
      .replace(/tweaks\/connectors\.md/gi, 'Tweaks/extensions.md')
      .replace(/^# Connectors \(yours\)$/m, '# Extensions (yours)');
    ctx.write(file, text);
  },
};
