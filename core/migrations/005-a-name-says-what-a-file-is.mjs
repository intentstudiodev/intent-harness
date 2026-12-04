// 2.0 renamed the harness's own files. A name now says what the file is about and then its kind
// (developer-role.md, qa-checklist.md, booking-know.md), and no two files share a name. Your own files follow:
//   Tweaks/<role or skill>.md             → Tweaks/<its new name>-tweak.md       checkpoint.md → checkpoint-skill-tweak.md
//   Tweaks/library/<shelf>/<file>.md      → …/<file>-know-tweak.md
//   Tweaks/extensions.md                  → Tweaks/my-extensions-list.md
// and where your text names a harness file by its old path, the path is brought up to date. In each project the record
// of connected spec tools, sandbox/pipelines.md, becomes sandbox/spec-tools.md, and the old paths in its sandbox README and
// its tweaks are brought up to date the same way. Nothing else is touched.
import path from 'node:path';

// every harness file that changed its name, outside the library's shelves: old path → new path
export const RENAMED = {
  'CHANGELOG.md': 'HARNESS-CHANGELOG.md',
  'modules.md': 'modules-index.md',
  'build/developer.md': 'build/developer-role.md',
  'build/develop.md': 'build/build-task-skill.md',
  'build/connect-pipeline.md': 'build/connect-spec-tool-skill.md',
  'build/hand-to-pipeline.md': 'build/handoff-to-spec-tool-skill.md',
  'build/follow-pipeline.md': 'build/read-back-from-spec-tool-skill.md',
  'build/extensions.md': 'build/build-extensions-list.md',
  'build/report.md': 'build/report-template.md',
  'core/cold-start.md': 'core/harness-cold-start-skill.md',
  'core/config.md': 'core/config-template.md',
  'core/extensions.md': 'core/extensions-rule.md',
  'core/sandbox-readme.md': 'core/sandbox-readme-template.md',
  'core/setup-record.md': 'core/setup-record-template.md',
  'core/terms.md': 'core/terms-list.md',
  'core/tour.md': 'core/welcome-tour-template.md',
  'core/tweaks-readme.md': 'core/tweaks-readme-template.md',
  'core/welcome.md': 'core/welcome-template.md',
  'critique/critic.md': 'critique/critic-role.md',
  'critique/change.md': 'critique/change-critique-checklist.md',
  'critique/design.md': 'critique/design-critique-checklist.md',
  'critique/harness.md': 'critique/harness-critique-checklist.md',
  'critique/plan.md': 'critique/plan-critique-checklist.md',
  'critique/release.md': 'critique/release-critique-checklist.md',
  'critique/research.md': 'critique/research-critique-checklist.md',
  'critique/spec.md': 'critique/spec-critique-checklist.md',
  'critique/tiers.md': 'critique/critique-tiers-list.md',
  'design/designer.md': 'design/designer-role.md',
  'design/design.md': 'design/design-skill.md',
  'design/design-brief.md': 'design/design-brief-skill.md',
  'design/library-map.md': 'design/library-map-skill.md',
  'design/extensions.md': 'design/design-extensions-list.md',
  'intake/intake.md': 'intake/intake-skill.md',
  'knowledge/librarian.md': 'knowledge/librarian-role.md',
  'knowledge/catch-up.md': 'knowledge/catch-up-skill.md',
  'knowledge/change-impact.md': 'knowledge/change-impact-skill.md',
  'knowledge/project-setup.md': 'knowledge/project-setup-skill.md',
  'knowledge/software-architecture.md': 'knowledge/software-architecture-skill.md',
  'knowledge/source-check.md': 'knowledge/source-check-skill.md',
  'knowledge/start-project.md': 'knowledge/start-project-skill.md',
  'knowledge/versions.md': 'knowledge/versions-skill.md',
  'knowledge/write-knowledge.md': 'knowledge/write-knowledge-skill.md',
  'library/README.md': 'library/library-readme.md',
  'library/index.md': 'library/library-index.md',
  'library/template.md': 'library/know-template.md',
  'library/use-library.md': 'library/use-library-skill.md',
  'open-questions/ask-questions.md': 'open-questions/ask-questions-skill.md',
  'open-questions/open-questions.md': 'open-questions/open-questions-skill.md',
  'philosophy/philosophy.md': 'philosophy/philosophy-rule.md',
  'philosophy/ask-or-assume.md': 'philosophy/ask-or-assume-rule.md',
  'philosophy/push-back.md': 'philosophy/push-back-rule.md',
  'philosophy/read-only-what-is-needed.md': 'philosophy/read-only-what-is-needed-rule.md',
  'philosophy/who-runs-a-role.md': 'philosophy/who-runs-a-role-rule.md',
  'philosophy/why.md': 'philosophy/why-and-how-sure-rule.md',
  'plan/build-plan.md': 'plan/build-plan-skill.md',
  'product-owner/product-owner.md': 'product-owner/product-owner-role.md',
  'product-owner/checkpoint.md': 'product-owner/checkpoint-skill.md',
  'product-owner/talk.md': 'product-owner/talk-skill.md',
  'qa/qa.md': 'qa/qa-role.md',
  'qa/test-cases.md': 'qa/test-cases-skill.md',
  'qa/checklist.md': 'qa/qa-checklist.md',
  'qa/extensions.md': 'qa/qa-extensions-list.md',
  'release/release-manager.md': 'release/release-manager-role.md',
  'release/after-release.md': 'release/after-release-skill.md',
  'release/go-live.md': 'release/go-live-skill.md',
  'release/plan-release.md': 'release/plan-release-skill.md',
  'release/checklist.md': 'release/release-checklist.md',
  'release/release.md': 'release/release-file-template.md',
  'release/extensions.md': 'release/release-extensions-list.md',
  'research/researcher.md': 'research/researcher-role.md',
  'research/interview.md': 'research/interview-skill.md',
  'research/map-existing.md': 'research/map-existing-skill.md',
  'research/read-input.md': 'research/read-input-skill.md',
  'research/reverse-engineer.md': 'research/reverse-engineer-skill.md',
  'self-improvement/retro.md': 'self-improvement/retro-skill.md',
  'self-improvement/review.md': 'self-improvement/improvement-review-skill.md',
  'self-improvement/share-note.md': 'self-improvement/share-note-skill.md',
  'spec/tech-lead.md': 'spec/tech-lead-role.md',
  'spec/assemble-spec.md': 'spec/assemble-spec-skill.md',
  'spec/make-spec.md': 'spec/make-spec-skill.md',
  'spec/templates/_blocks.md': 'spec/templates/spec-blocks-template.md',
  'spec/templates/change.md': 'spec/templates/change-spec-template.md',
  'spec/templates/design-brief.md': 'spec/templates/design-brief-spec-template.md',
  'spec/templates/feature.md': 'spec/templates/feature-spec-template.md',
  'spec/templates/fix.md': 'spec/templates/fix-spec-template.md',
  'spec/templates/full.md': 'spec/templates/full-spec-template.md',
  'spec/templates/integration.md': 'spec/templates/integration-spec-template.md',
  'spec/templates/prototype.md': 'spec/templates/prototype-spec-template.md',
  'spec/templates/test-plan.md': 'spec/templates/test-plan-spec-template.md',
};
// the library's shelves: every file there gained -know (a -tweak file is yours and keeps its name)
const KNOW = /(?<![A-Za-z0-9_-])((?:domains|areas\/[a-z0-9-]+)\/[a-z0-9-]+?)(?<!-know)(?<!-tweak)\.md(?![A-Za-z0-9])/g;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// old paths inside a folder, longest first; the two files at the top (CHANGELOG.md, modules.md) are too plain a name to replace blindly
const PATHS = Object.keys(RENAMED).filter((p) => p.includes('/')).sort((a, b) => b.length - a.length);
const OLD = new RegExp(`(?<![A-Za-z0-9_-])(${PATHS.map(esc).join('|')})(?![A-Za-z0-9])`, 'g');
/** A text with every old path of a harness file replaced by its new one. Running it twice changes nothing more. */
export const rewrite = (text) => text.replace(OLD, (m) => RENAMED[m]).replace(KNOW, '$1-know.md');

// a settings file was named after the role or skill it adjusts: the old name → the new one
const TWEAK = { 'entry.md': 'entry-tweak.md' };
for (const [from, to] of Object.entries(RENAMED)) if (/-(role|skill)\.md$/.test(to)) TWEAK[path.basename(from)] = path.basename(to, '.md') + '-tweak.md';

export default {
  title: 'file names say what a file is',
  run(ctx) {
    const rel = (f) => path.relative(ctx.tweaks, f).split(path.sep).join('/');
    for (const f of ctx.files(ctx.tweaks)) {
      const r = rel(f);
      const to = /^library\/(domains|areas)\/.+\.md$/.test(r) && !/-know(-tweak)?\.md$/.test(r) ? r.replace(/\.md$/, '-know-tweak.md')
        : r === 'extensions.md' ? 'my-extensions-list.md'
        : !r.includes('/') && TWEAK[r] ? TWEAK[r] : null;
      if (to) ctx.move(f, path.join(ctx.tweaks, to));
    }
    for (const f of ctx.files(ctx.tweaks)) {
      if (!f.endsWith('.md') || rel(f) === 'README.md') continue;
      const text = ctx.read(f), now = rewrite(text);
      if (now !== text) ctx.write(f, now);
    }
    for (const name of ctx.folders('Projects')) {
      const sandbox = path.join('Projects', name, 'sandbox');
      ctx.move(path.join(sandbox, 'pipelines.md'), path.join(sandbox, 'spec-tools.md'));
      // the sandbox's README is the harness's own text, copied in when the project began; the project's tweaks are yours
      for (const [f, ours] of [['README.md', true], ['tweaks.md', false]]) {
        const file = path.join(sandbox, f); if (!ctx.exists(file)) continue;
        const text = ctx.read(file), now = ours ? rewrite(text).replace(/(?<![A-Za-z0-9_-])pipelines\.md/g, 'spec-tools.md') : rewrite(text);
        if (now !== text) ctx.write(file, now);
      }
    }
  },
};
