---
kind: skill
name: plan-release
description: Plans a release of anything (a site, a service, an app, a package): the next one, a first one or an update. Names its size, reads what the product is, picks the topics that fit, and writes one release file with who does what and how each item is checked.
---
# plan-release

A `planned` file already in `sandbox/releases/`: continue it from step 3.

1. **Size.** Say it in one line with the reason; the owner can change it.
   - **small**: nothing new for people, put back in a minute (a wording fix, a patch). Re-read `release/release-checklist.md`, say what you checked and what does not apply; then the step itself on the owner's yes, its check, and one line in `sandbox/notes/<date>.md` (what went out, the commit, who, when). No release file; stop here.
   - **update**: something new goes out to people who already have the product. The plan covers what changed, nothing else.
   - **first or major**: first time in public, a new audience, or data, money or a promise newly involved. The whole skill.
2. **What goes out.** From the last release file's *went out* line, the changelog and the reports since; with none of those, the version in progress against the last released one (`knowledge/versions-skill.md`, step 3); with neither, the scope the owner names. One line each, with its why. Then what must be true for it to go out, at most five lines. Both go into `sandbox/releases/<date>-<name>.md`, made from `release/release-file-template.md`. *Planning the next release only?* Status `planned`, and stop here.
3. **Read before asking.** The Software Architecture (apps, services, data, outside services, environments: `knowledge/software-architecture-skill.md`); the cards that promise people something (a waitlist, a price, a date, a reward, an email); the code folder's deploy settings and release script when the project has them, read-only. Note what the live one still lacks. Never ask the owner what these answer. *No such cards:* say so in one line, ask in one batch only where it runs, what it talks to and what it promises people, mark a guess `[assumed]` in the file, and offer the Software Architecture route afterwards. *No cards at all:* plan from the owner's words, and offer Start or Map what exists once.
4. **Pick the topics.** `library/library-index.md`, shelf Release, by each file's `fits when`; add the product's platform files (store rules, signing, updates) and the practices this release touches (privacy, security, accessibility, performance, analytics). A handful (`library/use-library-skill.md`). Their lines are candidates, never orders: drop what does not fit this product at this size.
5. **Fill the file.** Four groups: **Blockers** (it breaks or misleads on the first day, or a law asks for it) · **Before go-live** · **After** · **Not at this size** (named with the reason, so nobody re-asks). Every item: who (`owner` · `agent` · `together`), the check, and *worked when …*. A technical word is explained in the line the first time it appears.
6. **The undo.** Per part: how it is put back, how long that takes, and what cannot be put back (a message sent, a version number used). For something published the undo is usually a fixed version, not a removal. An undo nobody has tried, where it can be tried, is a Blocker; where it cannot, the file says so plainly.
7. **Ask.** What only the owner knows or decides goes in one batch (`open-questions/ask-questions-skill.md`), each answer into its card. Assume and tag what is reversible.
8. **Critique of the plan:** tier S for an update, tier M for a first or major release, with `critique/plan-critique-checklist.md`. Then the checkpoint. The ready check (`critique/release-critique-checklist.md`) comes later, when the *Before go-live* items have results.

Return: the file's path, the size, the count per group and the three blockers that matter most. At most ten lines.
