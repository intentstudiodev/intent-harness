---
kind: list
---
# Extensions: release manager

## Cases → defaults

| Case | Default | Alternatives |
|---|---|---|
| deploy, addresses, redirects, rollback | the hosting provider's own tool or skill, as the Software Architecture names it | the role file and `library/areas/release/going-live-know.md` |
| publish a package, tag a version | the project's own release script or the registry's tool, dry run first | — |
| search and share-preview check of a built site | seo-audit (marketingskills) | seo-audit (knowledge-work-plugins) · web-quality-skills |
| speed and accessibility check | web-quality-skills | the browser's own audit (Lighthouse) |
| emails to write: welcome, update, invitation | emails (marketingskills) | email-sequence (knowledge-work-plugins) |
| the announcement: where, in what order | launch (marketingskills) | `library/areas/release/announcing-know.md` |
| a text in the owner's own voice | the designer's text cases (`design/design-extensions-list.md`) | — |
| told when it breaks | an uptime monitor the owner signs up for | the hosting provider's alerts |
| the ready check | Critique (ours), `critique/release-critique-checklist.md` | — |

## Registry (checked 2026-11-28)

- **marketingskills** · https://github.com/coreyhaines31/marketingskills · MIT · plain skill files; install as its README says · covers: `launch`, `emails`, `seo-audit`, `schema`, `ai-seo` · advisory, few checks of its own; carries sponsor mentions · scope: task
- **knowledge-work-plugins** · https://github.com/anthropics/knowledge-work-plugins · Apache-2.0 · plugins; install as its README says · covers: `deploy-checklist` (engineering), `email-sequence`, `seo-audit`, `campaign-plan` (marketing) · general, verifies nothing by itself · scope: task
- **web-quality-skills** · https://github.com/addyosmani/web-quality-skills · MIT · plain skill files; install as its README says · covers: `performance`, `core-web-vitals`, `accessibility`, `seo`, `best-practices`, `web-quality-audit` · scope: task
- **the hosting provider's and the registry's own tools** · no install beyond what the product already uses · scope: task

## Calling convention

Hand over: the release file's items for the case, the Software Architecture slice, the cards that hold the promise or the text, and the size of the release. Expect back: findings or drafts with evidence (a command's output, an address, a screenshot) and one paragraph "what I decided and why". The outside skill never deploys, publishes, sends or posts; the role takes each such step to the owner. Results land in the release file, never in the KB.

## The user's own
In `Tweaks/my-extensions-list.md`, written at Harness cold start (this shipped file is never edited): found skills, kept in place, and per-case overrides.
