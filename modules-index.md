---
kind: index
---
# Modules

A module is a box with one job, and a folder: `<module>/` holds its role, its skills, its checklists, templates and extensions list. A file's name ends in its kind (`-role`, `-skill`, `-checklist`, `-template`, `-list`), and its `kind` line says the same. Every output lands in the project (`inputs/`, `sandbox/` or the KB), never here.

| Module | Takes | Gives (in the project) | Roles | Skills | Also |
|---|---|---|---|---|---|
| Product owner | every request | an answer, a route, a checkpoint, a suggestion | product-owner | talk, checkpoint | rules in `ENTRY.md`; `core/state.mjs` |
| Intake | anything the user brings | `inputs/<date>-<title>`, as given, with one header line (type · whose · shows); evidence the moment a card cites it | product-owner | intake | step 1 of read-input and reverse-engineer |
| Research | inputs | `sandbox/research/`, with sources and likely whys | researcher | interview, read-input, reverse-engineer, map-existing | — |
| Software Architecture | apps, services, data, outside services, hosting, at C4 context and container level | the map of the parts and how they connect, with WHY; a generated diagram | researcher, librarian, tech lead | software-architecture | `knowledge/software-architecture-skill.md`, `core/architecture.mjs` |
| Library | a project's domains, platforms, design system, patterns, parts, practices | questions worth asking, usual parts to keep or drop, where to read deeper | researcher, designer | use-library | `library/` |
| Knowledge | findings, answers, changes; a new product | the KB, in versions | librarian | start-project, catch-up, write-knowledge, change-impact, versions, source-check | the format's cold start (`intent-format next`), `regen`, `check`, `open` |
| Open questions | gaps from anywhere | questions put into their cards (`[ask: …]`, `—`, Open decisions); answers written into the cards | product-owner, librarian | open-questions, ask-questions | the open list is generated: `intent-format open`; no side list |
| Design | the knowledge, for a scope | a design in your tool; `sandbox/designs.md` | designer | design-brief, library-map, design | `design/design-extensions-list.md` |
| Spec | the knowledge, for a scope | `sandbox/specs/` | tech-lead | make-spec, assemble-spec | `templates/spec/` |
| Plan | specs, reports | `sandbox/plans/` | tech-lead | build-plan | may go stale |
| Build | one task; a feature for a spec tool | what came back: `sandbox/reports/`, `sandbox/packs/`, `sandbox/spec-tools.md`, changes to the knowledge | developer | build-task, connect-spec-tool, handoff-to-spec-tool, read-back-from-spec-tool | `build/build-extensions-list.md`; the work itself happens in your coding agent or spec tool |
| QA | a built piece and its spec | `sandbox/reports/`: passed, failed, condition questioned | qa | test-cases | `qa/qa-extensions-list.md`; `qa/qa-checklist.md` |
| Release | a built and tested version; what the product is (the knowledge) | `sandbox/releases/<date>-<name>.md`: the plan, each step's result, what went out; questions into their cards. A small release: one line in `sandbox/notes/` | release-manager | plan-release, go-live, after-release | `release/release-checklist.md`; `release/release-file-template.md` (template); `release/release-extensions-list.md`; `critique/release-critique-checklist.md` (the ready check); `library/areas/release/` |
| Critique | any written work | findings with reasons, as a list to accept or reject | critic | — | `critique/<kind>-critique-checklist.md` (checklists), `critique/critique-tiers-list.md`; optional after any step |
| Self-improvement | how you work, what went badly | `Tweaks/`, `sandbox/tweaks.md`, `Improvements/` (beside `Tweaks/`) | product-owner | retro, improvement-review (weekly, tweakable), share-note | `core/anonymise.mjs`, `Tweaks/review-record.md` |
| Philosophy | — | — | — | — | `philosophy/`: the sixteen lines; the full text of the always-on rules; the why line |
| Core | — | — | — | — | `ENTRY.md`, `core/`: terms, cold start, extensions mechanism, config, setup-record and sandbox README templates, state, verify, index, anonymise, sandbox (archive) |
