---
kind: template
---
# Tweaks (yours)

Your settings for this install. The installer writes this README and renews it at every update; **every other file here is yours and is never replaced by an update**. It sits beside the harness (`Intent-Harness/Tweaks/`), so a backup of your folder, or its git repository, keeps it.

One plain sentence per tweak, with date and reason, in a file named after the role or skill it adjusts, with `-tweak`: `checkpoint-skill-tweak.md`, `researcher-role-tweak.md`.

| File | Holds |
|---|---|
| `config.md` | settings, written at Harness cold start (from `core/config-template.md`) |
| `setup-record.md` | the proof that Harness cold start ran for this install |
| `my-extensions-list.md` | your own outside skills and tools, per role and case (`core/extensions-rule.md`) |
| `templates/` | your spec templates (`extends: spec/<default>`) |
| `review-record.md` | one line per improvement review (`self-improvement/improvement-review-skill.md`) |
| `library/` | what you learned for the library, one dated line each, in a file named after the shipped one, with `-tweak` (`library/domains/booking-know-tweak.md`); read beside it, and wins where they disagree |

Precedence: project tweaks (`<project>/sandbox/tweaks.md`) > yours > shipped defaults. A tweak may change defaults (how many questions, tiers, templates, extensions, language, verbosity, care). It may not change a role's responsibility, a skill's steps, `philosophy-rule.md`, or the format; what would is an improvement note.
