---
kind: skill
name: harness-cold-start
description: The first run of the harness in an install: once, not once per project. Asks nothing that can be detected or defaulted.
---
# Harness cold start

The first run of the harness in an install (the folder it was installed in): once, not once per project. It asks nothing that can be detected or defaulted; most users answer zero questions. Re-run when the environment changes; `state.mjs` flags drift at every session start. It has no retro: the setup record is the record.

**When the first message is a task** ("what does this break?", a pasted bug, "draw the architecture"), the Welcome is never a gate: do steps 2–6 quietly (no Welcome text, no setup line), answer the task, then offer the start in one line at the end: *By the way, I can keep this product's knowledge for you; say "start" when you want to.*

## Steps

1. **Say hello first**: the Welcome of `core/welcome-template.md`, without its closing question, then one line: *This is my first time in this folder, so I'm setting myself up. No questions; it takes a minute.* This setup only writes into `Tweaks/`, beside the harness, and can be redone.
2. **Detect** what the config needs (`core/config-template.md`): the language from the message the user wrote; the coding agent from the environment you run in; whether a question widget exists (Claude Code: the AskUserQuestion tool → `question widget: yes` in the setup record, else `no`); the design tool and other tools from step 3. Everything else takes its shipped default. No question here: a config line is asked the first time a step actually needs it (for example `contribute` when the first improvement note is about to be sent, `care` when the user says you ask too much or too little).
3. **Survey the environment** (read only; list, do not open contents): a repository; existing agent instructions (`AGENTS.md`, `CLAUDE.md`, `.cursor/`, `.codex/`); docs, specs, designs; a design library or tokens; a tech stack; an older KB; installed skills (`.claude/skills`, `.agents/skills`, plugin lists) and MCP servers; the format's tool (`intent-format`).
4. **Conflicts.** Only where an existing instruction contradicts a harness rule: show both and ask which wins. Record the answer as a tweak (`Tweaks/entry-tweak.md`). No conflict → nothing to ask.
5. **Extensions.** For designer, developer, QA and release manager: note in the setup record which skills from `<module>/<module>-extensions-list.md` (`design/`, `build/`, `qa/`, `release/`) were found installed. Picking one per case happens the first time a Design, Build, QA or Release route runs, not here. Found skills stay where they are. The shipped extensions files are never edited.
6. **Write** `Tweaks/config.md` from `core/config-template.md` (detected values and defaults, each line saying which) and `Tweaks/setup-record.md` from `core/setup-record-template.md`: found, detected, defaults, conflicts, extensions, date. Both live beside the harness (`Intent-Harness/Tweaks/`, printed by the state script as *Your settings*), not in a project: they are about this install.
7. **Wire in.** When the folder's `AGENTS.md` already points at the harness (the installer writes it), skip this step. Otherwise offer to add one line to the environment's own agent instructions, without overwriting anything: `Read <harness>/ENTRY.md first.` This is the one question most users get, because it writes into their file. Through the question widget when there is one: *Add one line to your AGENTS.md so I'm read first?* · Yes, add it · I'll do it myself · Not now.
8. **Ask the first question**: the end of the Welcome's message in `core/welcome-template.md` (how far along is your product, the four numbered answers, Welcome tour first), your guess from what you saw marked on its line ("I see a repository, so I'd guess it's running or in development"). As plain text in the same reply as the hello, never a question widget: a widget after the hello hides the hello. Projects already exist → Choose a project instead. Pick up if this folder is a project. Then stop and wait.

## Never

Ask what you can detect or default. Change `philosophy/philosophy-rule.md`, the format, or any shipped file. Install anything. Send anything.
