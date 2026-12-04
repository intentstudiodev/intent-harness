// Before 2.0 outside skills and tools were called connectors. The owner's list is renamed, and the paths inside it
// that named the old files now name the new ones. Nothing else in the owner's text is touched.
import path from 'node:path';
export default {
  title: 'connectors are now called extensions',
  run(ctx) {
    const file = path.join(ctx.tweaks, 'my-extensions-list.md');
    ctx.move(path.join(ctx.tweaks, 'connectors.md'), file);
    if (!ctx.exists(file)) return;
    const text = ctx.read(file)
      .replace(/<module>\/connector\.md/g, '<module>/<module>-extensions-list.md')
      .replace(/(design|build|qa|release)\/connector\.md/g, '$1/$1-extensions-list.md')
      .replace(/core\/connectors\.md/g, 'core/extensions-rule.md')
      .replace(/tweaks\/connectors\.md/gi, 'Tweaks/my-extensions-list.md')
      .replace(/^# Connectors \(yours\)$/m, '# Extensions (yours)');
    ctx.write(file, text);
  },
};
