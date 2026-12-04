---
kind: list
---
# Terms and names

| Term | Meaning |
|---|---|
| Harness | This folder: instructions and scripts that teach an agent to keep product knowledge. Never holds project content. |
| Project | One folder per product: the KB, the inputs and the Sandbox. Usable without the harness. |
| KB (Intent KB) | The product's knowledge in the Intent Format: one card per user type, feature, screen, flow, rule, decision… in versions (`V1.0/`, `V1.1/`). |
| Sandbox | The project's working memory: research, ideas, specs, plans, designs index, reports, notes, tweaks. Not knowledge, not a source of truth; append-only; archived, never deleted. A folder, not one file. Holds neither hand-overs (`inputs/`) nor questions (in the cards). |
| Evidence (`inputs/`) | The format's folder at the project root: the files cards cite with a `Source` link. Never deleted. A file gets there by being cited, nowhere else. |
| Inputs (`inputs/`) | Everything the user hands over, as given, with one header line; the format's folder for evidence. A card cites a file with a Source link. Never moved or deleted. |
| Format (Intent Format) | How knowledge is written and its tools: `intent-format new`, `regen`, `check`, `open`, `next`, `frame`, `branch`, `migrate`. Installed once; not part of the harness. Its cold start (`intent-format next`) is the procedure Start a project wraps. |
| Factory settings | `Intent-Harness/Factory-Settings/`: the harness exactly as installed, renewed by every install or update, never edited. `core/verify.mjs` compares against it and restores a file from it. |
| Release | Something built going out to the people it is for: a deploy, a published package, an app build. Planned and recorded in one file, `sandbox/releases/<date>-<name>.md`. Not a version of the KB: many releases can go out while one version is in progress. |
| Test copy · the live one | A test copy is where a release is tried first (staging, a dry run, a test install); the live one is what real people use. |
| Module | A box with one job: what it takes, what it gives. `modules-index.md`. |
| Role | A file of instructions: responsibility, what it knows, what it produces, what it pushes back on, which skills it uses. Judgment and accountability, loaded once per task. A role does nothing by itself. |
| Agent | A running model instance that executes instructions. |
| Main agent | The agent the user talks to. One per session. Always wears product owner. |
| Sub-agent | An agent the main agent starts for one task: fresh context, one role file, the task, only the inputs it needs. Returns a result and ends. Never starts the product owner. |
| Wearing a role | Loading a role file and acting by it until the task ends. One role at a time. |
| Skill | A procedure: how to do one thing, step by step. Loaded for the steps that need it. One role uses many skills; one skill serves several roles. `<module>/<name>-skill.md`. |
| Script | Code, no model; the same result every time. `core/*.mjs`, or the format's tools. |
| Always-on rule | A rule that applies without being invoked. In `ENTRY.md` and in role files. |
| Checklist, template | Files a skill checks against or fills. `critique/`, `spec/templates/`. |
| Extensions | Outside skills and tools the harness recommends for a job. One file per role lists them by case: `<module>/<module>-extensions-list.md`; yours: `Tweaks/my-extensions-list.md`. Not a *connector*: that is a link from your AI app's account to a service such as email. |
| Output | What a module produces. Always in the project. |
| Checkpoint | The moment talk becomes writing: the pending batch is shown, the user chooses per item. |
| Tweak | One plain sentence that adjusts a default. Personal (`Tweaks/`), or the project's (`sandbox/tweaks.md`). Never touches the philosophy or the format. |
| Improvement note | A finding for the harness maintainer. Local in `Improvements/`, one folder beside the harness for every project, one file per note; shared only anonymised and confirmed. |
| Setup record | Proof that Harness cold start ran for this install: `Tweaks/setup-record.md`, beside the harness, once per install. |
| Open list | What is still unknown, guessed or undecided in the KB: `intent-format open` generates it from `—`, `[assumed]`, `[likely]` and Open decisions. Never kept by hand. |
| Ask marker | `[ask: …]` inside a card's sentence: a question for the owner. `intent-format open` lists them; the harness keeps no question list of its own. `· later <date>` when the owner said later (due again after two days); "unknown" leaves it as it is. |
| Marks on knowledge | `fixed` (decided), `guidance` (default), `as found` (read backwards from an existing product, not yet confirmed). |
| Confidence marks | At the end of a why or a decision Outcome: unmarked = confirmed · `[likely]` · `[assumed]`. Nothing else is tagged. `philosophy/why-and-how-sure-rule.md`. |

## Names of folders and files

Lowercase kebab-case. `.md` for anything an agent reads, `.mjs` for scripts. No numbers in names except KB versions.

**A name says what the file is about, then its kind**: `developer-role.md`, `make-spec-skill.md`, `qa-checklist.md`, `booking-know.md`. **No two files share a name**, whatever folder they are in. The ending and the `kind:` line inside the file are the same word; `node core/index.mjs` refuses a file that breaks any of this.

| Ending | Means |
|---|---|
| `-role` | who does the work |
| `-skill` | how one job is done, step by step |
| `-checklist` | what to check before something counts as done |
| `-template` | a blank the agent copies or fills in |
| `-rule` | holds in every module |
| `-list` | the content itself, one row per thing: outside tools, terms, tiers |
| `-index` | points at other harness files: read it, then open only what you need |
| `-know` | what is usually known about a kind of product or an area: the library's shelves, and only there |
| `-readme` | explains a folder to a person |
| `-tweak` | yours: your adjustment to the file of the same name, in `Tweaks/` |

Names that stay, because other tools look for them: `README.md`, `LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `package.json`, `VERSION`, and `ENTRY.md`, which every install's pointer names. The changelog says whose it is: `HARNESS-CHANGELOG.md`.

```
<your folder>/                  where `npx …intent-harness init` ran; README.md says what is where
  AGENTS.md  CLAUDE.md          the pointer, relative: read Intent-Harness/Harness/ENTRY.md first
  Intent-Harness/
    Harness/  Format/           the harness and the format for this folder; replaced by updates
    Tweaks/                     yours: settings, your extensions, templates and library notes; an update never replaces it
    Improvements/               yours: notes on what the harness should do better, from every project, one file per note
    Factory-Settings/           the harness exactly as installed; core/verify.mjs compares and restores
    Backups/                    made by `update` before it changes anything; `undo` reads the latest
  Projects/                     every project of this folder, one or many
  booking-example-service/      the knowledge project (Projects/<name>/)
  booking-elsewhere/pointer.md  a project the owner keeps elsewhere: `- kb: <folder>`
    AGENTS.md                   entry for any agent: points to the format and to the harness
    inputs/                     everything handed over, as given, with a header line; what cards cite (the format's folder); never deleted
    proposal/  report.md        the format's cold-start files (Start a project)
    V1.0/                       the KB (the format decides what is inside; decisions are cards here)
    sandbox/                    working memory, not knowledge (README.md says so)
      research/  specs/  plans/  reports/  notes/  templates/
      ideas.md  designs.md  tweaks.md
      archive/<name>/<yyyy-mm>.md   what is finished; read, never edited
      where-we-stopped.md       the trail: one line added per moment (started · step · waiting · done), with topics; old lines move to archive/where-we-stopped/
<anywhere>/booking-app/         the product's own folder: the code repository, design exports, prototypes; any structure; the harness never writes here except the pointer in its AGENTS.md (on the owner's yes)
```

Everything lives in the folder the harness was installed in: the harness, the format and the projects. Two folders are two independent installs. Installed in a code repository, the knowledge sits in the repository's `Projects/` and travels with the code; installed elsewhere, a project points to its code with `code:` in `sandbox/where-we-stopped.md`. Another place for one project is the owner's choice, never offered; then `Projects/<name>/` holds only `pointer.md` (`- kb: <folder>`), so every project has its entry in `Projects/`.
