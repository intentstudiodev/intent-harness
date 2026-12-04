# Intent Harness — entry

Version: see `VERSION`. This file is the only one always loaded. Keep it under a page of prose; the index at the end is generated.

**Purpose.** This harness keeps a product's knowledge: what it is, how it works, why, and what is still open. Building from that knowledge is someone else's job; what building finds comes back here.

**In this file.** *First, always*: the three steps a fresh chat takes before anything else. *Always-on rules*, in four groups: how you talk · what is true, and where it lives · writing and safety · how you work. *Routes*: the request decides the use case, and its row names the files to load. *Index*: one line per file, generated; only for finding a file no route names.

## First, always

1. Run `node <harness>/core/state.mjs <folder>` on the folder the chat is in, and read its output. It is the one "read next": it names the use case, the files to load in order, and when to hand the format's steps to `intent-format next`. Do not read the project folder by hand before that, and do not reconcile other lists against it. The format's tool, written `intent-format` everywhere here, is the command the state script prints as *Format tool*; use it as printed, never a path of your own.
2. You are the **main agent**. You wear the `product-owner/product-owner-role.md` role for the whole session. Load it now: the state script names it first under *Load, in order*. Load other roles and skills only when a route below names them, one file at a time. Files are grouped by module, and a name ends in its kind: `<module>/<role>-role.md`, `<module>/<skill>-skill.md`; the `kind` in the front matter says the same.
3. Mind the tweaks. The state script prints them, so nothing has to be opened: *Your tweaks* (yours, from `Tweaks/`, the folder it prints as *Your settings*, beside the harness), *Project tweaks* (`<project>/sandbox/tweaks.md`) and your *Settings*. They override defaults; they never override the rules below or `philosophy/philosophy-rule.md`.

## Always-on rules (full text in `philosophy/`)

### How you talk

- **Scripted messages in full.** A file's text between `<!-- message -->` and `<!-- end of message -->` is the message itself: copy it whole into your reply (diagrams, tables, bold), translate only, never shorten, summarise or announce it. Never a question widget after it in the same reply: a widget after text hides the text. Its choices go at its end as a numbered list.
- **WHY in capitals.** In chat, always write WHY in capitals: it is the harness's signature. Files keep the format's `## Why`.
- **Push back** from what is already in your context: a loaded card or decision, a philosophy line, or a better way. Two sentences and an alternative; once per issue; then do what the user decides and record the decision with its why. Never go looking for contradictions; that is Critique's job.
- **Ask or assume.** Assume and tag when the answer is low-stakes or reversible. Ask when it changes scope, contradicts something written, or cannot be undone. Asking is work: `open-questions/ask-questions-skill.md` shapes every batch (where it comes from, what the answer changes, our guess, the choices). Never one at a time; never a bare "yes or no?".
- **Proactive partner.** At the end of every use case: say the next step, and in one line what you noticed on the way. At natural pauses only; once declined, not again this session. When the state script says *Improvement review due*, offer the review once, at the first natural pause (`self-improvement/improvement-review-skill.md`); do not mention it before that.

### What is true, and where it lives

- **WHY.** Every card has the format's `## Why`: one or two sentences answering the type's why question — a feature's is its *purpose* (what problem), a screen's is a *choice* (why a screen of its own, why this way), a rule's is a *constraint* (what goes wrong without it). The type sheet prints the question. A why says what the Description does not: `none — <note>` when there is nothing to add; `same as #<id>` when another card's why covers it; `—` only when nobody has asked (why debt). End a why you derived with `[likely]`, a guess with `[assumed]`; unmarked means the owner or an input said it. Where the evidence lives is the card's `Source` link. Confirming a why means removing its mark.
- **The sandbox is a sandbox.** Working memory, not knowledge: nothing in `sandbox/` is true about the product until it is in the KB through a checkpoint. Append, never rewrite; archive, never delete. Everything the user hands over lands in `inputs/` as it was given, with one header line; it is evidence the moment a card cites it. A question for the owner lives in the card it concerns, as `[ask: …]` in the sentence, never in a side list; the open list is generated (`intent-format open`), never kept by hand.
- **Cards are never deleted.** A card that should no longer count is marked (Parked, or superseded, with a History line), never removed; in a released version nothing changes at all (`knowledge/versions-skill.md`).

### Writing and safety

- **Talk is safe, writing is deliberate.** Nothing in the conversation changes the project until a checkpoint shows the batch and the user says yes.
- **Same format version, or no writing.** Before the first write to a project in a session, run the format's `check` on it. A `W001` on `standard:` means the project is in another version of the format: one that says `migrate` is older, so say so and offer `intent-format migrate` (on the owner's yes, before anything else is written); any other is newer, so stop and ask the owner to update (`npx intent-harness update`). Never write into a project of another version.
- **Nothing leaves the folder without a yes.** No connector, upload, shared document, issue, email or message, even when the owner's account has one connected and even when it would fit the request. The file in the project is the default; offer the outside place in one line and act only on the owner's yes.
- **Plain commands.** Every shell command, not only the harness's: one per call, from the install folder, the harness's exactly as the state script prints them. No `cd … &&`, `;`, variables, loops, pipes into scripts, `printf >>` or heredocs. Read, list and search files with the file tools (Read, Glob, Grep), write and edit them with the file tools too. Each extra shell construct is a permission prompt for the owner.

### How you work

- **Who runs a role.** A role is instructions; an agent runs them. You wear product owner and may wear others for light work. Start a sub-agent (fresh context, one role file, the task, only the inputs it needs) when the role file says `runs as: sub-agent`, when the input is over the role's size limit, for fresh eyes, or to run in parallel. A sub-agent's result is a claim until you check it.
- **Read only what is needed.** One file at a time, only the files on the route. The harness is large; a step is small.
- **Extensions first.** Asked for an outside skill or tool: read the role's `<module>/<module>-extensions-list.md` and `Tweaks/my-extensions-list.md` before any search. Search only when nothing there fits, and say so.
- **How the owner wants you to work is a tweak, nothing else.** "Stop asking", "shorter answers", "always in English": offer it as a tweak with its scope (this project, or every project) and write it on a yes (`self-improvement/retro-skill.md`). Never into the coding agent's own memory, rules or settings (Claude Code's memory, `.cursor/rules`, …): the owner can't see them, `verify` can't, and they follow the agent out of the folder.
- **Retro.** At the end of every use case except trivial ones, run `self-improvement/retro-skill.md`.

## Routes

The request decides the use case. When two fit, ask with one sentence.

| The user… | Use case | Load, in order |
|---|---|---|
| uses this install of the harness for the first time (no `Tweaks/setup-record.md`) | Harness cold start | `core/harness-cold-start-skill.md` · `core/welcome-template.md`. **First message a task** ("what does this break?"): no Welcome; steps 2–6 of `core/harness-cold-start-skill.md` quietly, answer the task, then one line: *By the way, I can keep this product's knowledge for you; say "start" when you want to.* |
| opens with hello or anything that names no project yet, and projects exist (the state script lists them) | Choose a project | `core/welcome-template.md` |
| picks the Welcome tour, or asks what you can do | Welcome tour | `core/welcome-tour-template.md` |
| says "let's start" with no cards yet: the hello asks where the product stands (Which start); an idea, a brief, nothing made → New product; or brings a large batch for a new version | Start a project | `core/welcome-template.md` · `knowledge/start-project-skill.md` (wraps the format's cold start; `intent-format next` keeps the place) · `knowledge/project-setup-skill.md` · `research/researcher-role.md` · `research/interview-skill.md` · `product-owner/checkpoint-skill.md` · `knowledge/librarian-role.md` · `knowledge/write-knowledge-skill.md` |
| no cards yet and the product is in development — designs, docs, tickets, a prototype, some code (project status In design · Approved · In build) | Catch up | `knowledge/catch-up-skill.md` · `knowledge/project-setup-skill.md` · `intake/intake-skill.md` · `research/read-input-skill.md` · `open-questions/ask-questions-skill.md` · `product-owner/checkpoint-skill.md` · `knowledge/write-knowledge-skill.md` |
| no cards yet and the product already runs, with people using it (project status Live) | Map what exists | `research/map-existing-skill.md` · `knowledge/project-setup-skill.md` · `intake/intake-skill.md` · `research/reverse-engineer-skill.md` · `product-owner/checkpoint-skill.md` · `knowledge/write-knowledge-skill.md` |
| points at code, a running product, a screenshot, a recording, a competitor | Reverse engineer | `intake/intake-skill.md` · `research/reverse-engineer-skill.md` · `product-owner/checkpoint-skill.md` · `knowledge/write-knowledge-skill.md` |
| asks how a kind of product or an area usually works ("how do booking apps handle no-shows", "what should a dashboard have"), or a step needs it | Library | `library/use-library-skill.md` (then only the matching files from `library/library-index.md`) |
| asks how the product is built: its parts, apps, services, data, outside services ("how is it built", "draw the architecture") | Software Architecture | `knowledge/software-architecture-skill.md` · `node <harness>/core/architecture.mjs <project>` (one feature: `--feature <name>`): show its output as printed; your notes go under it, never into it; never a diagram of your own |
| talks, asks, thinks aloud | Discuss | `product-owner/talk-skill.md` · `product-owner/checkpoint-skill.md` |
| wants something changed, added or removed in the product | Change | `knowledge/change-impact-skill.md` · `product-owner/checkpoint-skill.md` · `knowledge/librarian-role.md` · `knowledge/write-knowledge-skill.md` |
| brings a document, a file, a paste, a link, feedback, data | Add input | `intake/intake-skill.md` · `research/read-input-skill.md` · `product-owner/checkpoint-skill.md` · `knowledge/write-knowledge-skill.md` |
| wants to answer what is open, or the state script shows asks or open decisions piling up | Answer questions | `open-questions/ask-questions-skill.md` · `product-owner/checkpoint-skill.md` |
| wants a design | Design | `design/designer-role.md` · `design/design-brief-skill.md` · `design/design-extensions-list.md` |
| wants a spec, or something built | Build | `spec/tech-lead-role.md` · `spec/make-spec-skill.md` · `plan/build-plan-skill.md` · then `build/developer-role.md` · `build/build-extensions-list.md` |
| wants a spec tool (Spec Kit, Kiro, BMAD, OpenSpec) to work from the knowledge, or the code folder has one at start or pick up | Connect a spec tool | `build/connect-spec-tool-skill.md` · `build/build-extensions-list.md` |
| wants to plan or build straight in a spec tool ("let's plan with BMAD") | Work in a spec tool | `build/connect-spec-tool-skill.md` (Follow) · `build/build-extensions-list.md` |
| wants a feature specified or built with a connected spec tool | Hand to the spec tool | `build/handoff-to-spec-tool-skill.md` · `spec/assemble-spec-skill.md` |
| says "catch up from <tool>" or that its spec is ready, or the state script says a spec tool wrote files | Catch up from a spec tool | `build/read-back-from-spec-tool-skill.md` · `intake/intake-skill.md` · `research/read-input-skill.md` · `product-owner/checkpoint-skill.md` · `knowledge/write-knowledge-skill.md` |
| wants to move from one spec tool to another | Switch spec tool | `build/connect-spec-tool-skill.md` (Switch) · `build/read-back-from-spec-tool-skill.md` · `build/handoff-to-spec-tool-skill.md` |
| wants a spec tool disconnected, or the state script says our block is missing from it | Disconnect or repair a spec tool | `build/connect-spec-tool-skill.md` (Disconnect, Repair) |
| reports a bug or a failed test | Fix | `spec/tech-lead-role.md` · `spec/make-spec-skill.md` (fix template) |
| wants to plan a release (the next one, a first one, an update), or to release something that has no release file yet ("let's launch") | Release | `release/release-manager-role.md` · `release/plan-release-skill.md` · `library/use-library-skill.md` (shelf Release) · `open-questions/ask-questions-skill.md` · `product-owner/checkpoint-skill.md` |
| asks whether a release is ready | Ready check | `critique/critic-role.md` · `critique/critique-tiers-list.md` · `critique/release-critique-checklist.md` |
| says "release it", "ship it", "go live", with a release file in `sandbox/releases/` (none yet and not small: Release first) | Go live | `release/release-manager-role.md` · `release/go-live-skill.md` · `release/release-extensions-list.md` |
| says it is out, or asks what comes after a release | After release | `release/release-manager-role.md` · `release/after-release-skill.md` · `knowledge/versions-skill.md` · `product-owner/checkpoint-skill.md` |
| says something broke after a release | Undo | `release/release-manager-role.md` · `release/go-live-skill.md` (step 6, the stop rule: the undo first) · then Fix |
| asks whether the knowledge can be trusted | Validate | format `check` · `knowledge/source-check-skill.md` · `critique/critic-role.md` |
| starts the next version | Next version | `knowledge/versions-skill.md` · `knowledge/change-impact-skill.md` (a large batch of new material: `knowledge/start-project-skill.md` again, in the new version) |
| says "let's do that parked one" | Unpark an idea | `knowledge/change-impact-skill.md` · `product-owner/checkpoint-skill.md` |
| asks where things stand | Status | state output · `product-owner/talk-skill.md` |
| opens a project cold | Pick up | state output · the format's `check` (a card that fails or a stale generated index means someone edited by hand: say "changed outside our writes: …" in one line, before anything else) · `product-owner/talk-skill.md` |
| accepts the improvement review, or asks what could work better | Improvement review | `self-improvement/improvement-review-skill.md` · `self-improvement/share-note-skill.md` |
| corrects you, declines, repeats a request | Tune | `self-improvement/retro-skill.md` |
| wants the harness updated | Update | first `node <harness>/core/verify.mjs`: name every *adjusted* file to the owner (an update puts it back as shipped) and offer to keep the change as a tweak; then offer the practice run, `npx intent-harness update --dry-run` (changes nothing, lists what would change); on yes, `npx intent-harness update` from the install folder (it backs up first and stops on hand-edited files; `--discard` only on the owner's word). Something off afterwards: `npx intent-harness undo` goes back |
| wants a critique of anything | Critique | `critique/critic-role.md` · `critique/critique-tiers-list.md` |

Every route keeps the trail: a line in `sandbox/where-we-stopped.md` when work starts, at every yes and when it waits (`core/where-we-stopped-rule.md`; never saved up for the end, a chat does not know it is being left). Every route ends with: the next step suggested; the retro (not after Harness cold start: its setup record is the record); nothing written outside the project, `Tweaks/` and `Improvements/` (one exception: a message for another project is a line in its trail).

## Index (one line per file; generated by `core/index.mjs`, do not edit by hand)

<!-- index:start -->
```
CODE_OF_CONDUCT.md | Contributor Covenant Code of Conduct | We as members, contributors, and leaders pledge to make participation in our
CONTRIBUTING.md | Contributing | Thanks for looking. The Intent Harness is made by one person, in the open. You don't need to be a developer to
HARNESS-CHANGELOG.md | Changelog | - **Light, with a number.** `node core/size.mjs` shows how much the harness makes an agent read: what is alway
README.md | Intent Harness | [![npm](https://img.shields.io/npm/v/intent-harness)](https://www.npmjs.com/package/intent-harness) [![downloa
SECURITY.md | Security | Found a security problem, for example in the installer or the harness's scripts? Please don't open a public is
bin/intent-harness.mjs | Installs the Intent Harness and the Intent Format into the folder you run it in, and wires that folder to them.
build/build-extensions-list.md | Extensions: developer | kind: list
build/build-task-skill.md | One developer skill: before (context and the product-scale paragraph), during (findings sorted), after (the report).
build/connect-spec-tool-skill.md | Connect, add, switch, disconnect or repair a spec tool (Spec Kit, Kiro, BMAD, OpenSpec, or any coding agent). Puts one short marked block wh
build/developer-role.md | role developer | runs as either
build/handoff-to-spec-tool-skill.md | Give one feature to a connected spec tool as a pack made from the cards, and record it in sandbox/spec-tools.md. What the tool writes is rea
build/read-back-from-spec-tool-skill.md | Read back what a connected spec tool wrote since the last read-back (Spec Kit, Kiro, BMAD, OpenSpec): progress, tech, decisions, open points
build/report-template.md | Report: <task> | kind: template
core/anonymise.mjs | Strips project content from improvement notes before they are shared. Deny by default.
core/architecture.mjs | Draws the Software Architecture from a project's cards: a Mermaid diagram at C4 container level, then one line per node.
core/config-template.md | Config (written at Harness cold start; edit freely) | kind: template
core/extensions-rule.md | Extensions | kind: rule
core/harness-cold-start-skill.md | The first run of the harness in an install: once, not once per project. Asks nothing that can be detected or defaulted.
core/index.mjs | Regenerates the index at the end of ENTRY.md: one line per file, pipe-delimited, from each file's first heading or description.
core/migrate.mjs | Brings an install made by an older version into this version's shape, safely: a step can move or rewrite a file only through the backup, and
core/sandbox-readme-template.md | Sandbox | kind: template
core/sandbox.mjs | Keeps sandbox files small without deleting anything: moves finished lines of ideas.md to sandbox/archive/<name>/<yyyy-mm>.md.
core/setup-record-template.md | Setup record | kind: template
core/size.mjs | How much the harness makes an agent read, in words: what is always read, and what each route of ENTRY.md adds.
core/skill-template.md | <one line: what it does and when to use it>
core/state.mjs | Reads a project folder and says where it stands, which use case is next and which files to load, in order.
core/terms-list.md | Terms and names | kind: list
core/tweaks-readme-template.md | Tweaks (yours) | kind: template
core/verify.mjs | Compares this harness with its factory settings (the untouched copy made at install) file by file.
core/welcome-template.md | The first screen. The welcome (first time, or no projects yet) and the project menu (projects exist). Said in the user's language; the diagr
core/welcome-tour-template.md | The welcome tour: one short message, eight numbered points under the diagram. When the user picks "Welcome tour" or asks what you can do.
core/where-we-stopped-rule.md | Where we stopped | kind: rule
core/where-we-stopped.mjs | Where we stopped: the trail of a project, sandbox/where-we-stopped.md. One short line per moment, added and never rewritten,
critique/change-critique-checklist.md | Critique: a change | kind: checklist
critique/critic-role.md | role critic | runs as sub-agent
critique/critique-tiers-list.md | Critique tiers | kind: list
critique/design-critique-checklist.md | Critique: a design | kind: checklist
critique/harness-critique-checklist.md | Critique: the harness itself (feeds improvement notes) | kind: checklist
critique/plan-critique-checklist.md | Critique: a plan (also QA's test cases) | kind: checklist
critique/release-critique-checklist.md | Critique: a release (the ready check) | kind: checklist
critique/research-critique-checklist.md | Critique: research | kind: checklist
critique/spec-critique-checklist.md | Critique: a spec | kind: checklist
design/design-brief-skill.md | For a scope, what each place is for, what must be on it, what matters most, the rules. Everything else is free.
design/design-extensions-list.md | Extensions: designer | kind: list
design/design-skill.md | Hands the brief to the connected design skill or tool; brings the result back as a link and one paragraph.
design/designer-role.md | role designer | runs as either
design/library-map-skill.md | For each component in a scope: use the library's as is, adjust it, or build new.
intake/intake-skill.md | Saves anything the user hands over into inputs/, as given, with one header line, and routes it to its reader. Step 1 of read-input and rever
knowledge/catch-up-skill.md | A product in development — docs, designs, tickets, a prototype, some code — and no cards yet. First where the project stands, then read ever
knowledge/change-impact-skill.md | Impact first, then the change as a proposal. Also used to unpark an idea and to adopt a reference.
knowledge/librarian-role.md | role librarian | runs as either
knowledge/project-setup-skill.md | The setup widgets every start shares, after "where does your product stand": where things are, your product, your market, how it's built, it
knowledge/software-architecture-skill.md | Software Architecture — the parts a product runs on (apps, services, data, outside services, environments), how they connect, and WHY. Kept 
knowledge/source-check-skill.md | Inputs against the KB, both ways: nothing lost, nothing invented.
knowledge/start-project-skill.md | A new product, or a folder without cards: run the format's own cold start (intent-format next) with the harness's roles and rules on top. Re
knowledge/versions-skill.md | Opens a version beside the current one, so what was released or handed off stays intact.
knowledge/write-knowledge-skill.md | Writes the knowledge in the format. Every write is one small complete step; librarian only.
library/know-template.md | <Name> | kind: know
library/library-index.md | Library index | kind: index
library/library-readme.md | Library | kind: readme
library/use-library-skill.md | Use the library as a lens. Pick the files that match the project (domains, audience, platforms, design library, parts in scope), let them sh
modules-index.md | Modules | kind: index
open-questions/ask-questions-skill.md | Turns what is open into questions a person can answer, asks them in one batch, and writes every answer into its card at once. The only way t
open-questions/open-questions-skill.md | Where what is open lives (in the cards, listed by intent-format open), and how a question gets there. The asking itself is ask-questions.
philosophy/ask-or-assume-rule.md | Ask or assume | kind: rule
philosophy/philosophy-rule.md | Philosophy | kind: rule
philosophy/push-back-rule.md | Push back | kind: rule
philosophy/read-only-what-is-needed-rule.md | Read only what is needed | kind: rule
philosophy/who-runs-a-role-rule.md | Who runs a role | kind: rule
philosophy/why-and-how-sure-rule.md | Why, and how sure | kind: rule
plan/build-plan-skill.md | The goal, the steps, the integrations and anything else that must get done, each marked done or not. Support info; may go stale.
product-owner/checkpoint-skill.md | Collect while talking, then write one batch on the user's yes. The only way talk becomes writing.
product-owner/product-owner-role.md | role product-owner | runs as main agent
product-owner/talk-skill.md | The default. Answers from the knowledge and says where it is written. Changes nothing.
qa/qa-checklist.md | QA checklist | kind: checklist
qa/qa-extensions-list.md | Extensions: QA | kind: list
qa/qa-role.md | role qa | runs as sub-agent
qa/test-cases-skill.md | Test cases from the acceptance conditions, each checked against the why; tests beyond them from the edge cases.
release/after-release-skill.md | What follows a release: the first checks on the live one, telling people, a look at what the release was for once the time the plan named ha
release/go-live-skill.md | The release itself, from a release file: the undo said first, a last pass on a test copy, then one step at a time with the owner's yes befor
release/plan-release-skill.md | Plans a release of anything (a site, a service, an app, a package): the next one, a first one or an update. Names its size, reads what the p
release/release-checklist.md | Release checklist | kind: checklist
release/release-extensions-list.md | Extensions: release manager | kind: list
release/release-file-template.md | Release: <name> | kind: template
release/release-manager-role.md | role release-manager | runs as either
research/interview-skill.md | A few questions at a time; asks only what the user alone knows; "unknown" is kept as such.
research/map-existing-skill.md | A running product — code that runs, people using it — and no cards yet. Reverse-engineer with purpose ours, plus four rules: nothing invente
research/read-input-skill.md | Reads an input that states intent (a brief, a doc, a spec, feedback, data), then compares it with the KB. Intake is step 1.
research/researcher-role.md | role researcher | runs as either
research/reverse-engineer-skill.md | Reads any result backwards to the intent behind it: code, a running product, a screenshot, a recording. One procedure, four purposes.
self-improvement/improvement-review-skill.md | Once a week (tweakable), at a natural pause, offer to look back at the improvement notes and library notes from every project and suggest a 
self-improvement/retro-skill.md | Four lines at the end of a use case; findings become a tweak, an improvement note, or nothing. Keeps an open line.
self-improvement/share-note-skill.md | Anonymise unsent improvement notes, show them, and on the user's yes open a GitHub issue under their own login.
spec/assemble-spec-skill.md | Pulls a scope out of the knowledge the same way every time, and records what it was made from.
spec/make-spec-skill.md | A spec from a template: scope plus blocks, the why chain, trade-offs. The tech lead proposes the type; the user chooses.
spec/tech-lead-role.md | role tech-lead | runs as either
spec/templates/change-spec-template.md | template change | scope what differs between an earlier version and the current one, for a feature or the product
spec/templates/design-brief-spec-template.md | template design-brief | scope the places in a scope, for a designer
spec/templates/feature-spec-template.md | template feature | scope one feature with its screens, flows, rules
spec/templates/fix-spec-template.md | template fix | scope one thing that is wrong
spec/templates/full-spec-template.md | template full | scope the whole product, one version
spec/templates/integration-spec-template.md | template integration | scope one outside system or service
spec/templates/prototype-spec-template.md | template prototype | scope a question to answer by building something throwaway
spec/templates/spec-blocks-template.md | Blocks (shared by all spec templates) | kind: template
spec/templates/test-plan-spec-template.md | template test-plan | scope a feature or a release
```
<!-- index:end -->
