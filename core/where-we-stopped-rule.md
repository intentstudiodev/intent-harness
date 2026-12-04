---
kind: rule
---
# Where we stopped

A chat never knows it is being left, so nothing waits for "the end". Every project keeps a trail, `sandbox/where-we-stopped.md`: one short line added at each moment below, never rewritten. The state script reads it for the menu and for whoever comes next: a chat, a person, a tool.

```
# Where we stopped

- code: ../shop-web

- 2026-12-01 14:30 · started · the form and its checks · #checkout-page
- 2026-12-01 16:05 · step · the form is built and tested → next: the payment step · #checkout-page #release-2.0
- 2026-12-02 10:10 · waiting · the owner picks the launch day · #release-2.0
```

**Add a line** with the command the state output gives (`Add a line`), never by hand: `node <harness>/core/where-we-stopped.mjs <project> <moment> "<what>" [--next "<what is next>"] [--about <topic>]`. It sets the date and keeps the shape. A line is at most 200 characters: the detail belongs in `sandbox/notes/`, and the line names the file.

| Moment | Add it when |
|---|---|
| `started` | work on a topic begins: the route is chosen and you know what it is about |
| `step` | the owner said yes and it is written (cards, code, a file). After the writing, so the line is the last thing changed |
| `waiting` | the work cannot go on without someone: the owner's answer, a spec tool, a release |
| `done` | the topic is finished |
| `dropped` | the owner says it is off |
| `note` | anything else the next reader needs. It opens nothing |

**Topics** (`--about`, shown as `#topic`) say what a line is about, in free words: a feature, a page, a release, a card. A line can carry several, and work that jumps between topics just adds lines. A topic is open from `started` until `done` or `dropped`; those three need one. Reuse the open topics the state output lists before making a new one.

**A message for another project** is a line in *its* trail, never a file of its own: `started "from <this project>: <what is asked>" --about <subject>`, run on that project's folder. It shows there as an open topic until that chat answers and adds `done`. More than a line: save the text in that project's `inputs/` (`intake/intake-skill.md`) and name the file in the line.

**Read it** at Pick up, Status and after the chat's memory was squeezed into a summary (run the state script again; in Claude Code `npx intent-harness hook` makes that happen by itself):
- say the last line and what is next, and name the open topics;
- an open topic marked *old* (30 days without a line): ask once whether it is still on, then add `step` or `dropped`;
- `Changed after it`: files changed after the last line, so the last chat was probably left mid-work. Look at them, say what you see, and add the missing line before going on.

**For years.** Past 60 lines the script moves all but the newest 40 to `sandbox/archive/where-we-stopped/<yyyy-mm>.md`; the newest line of every open topic stays. Nothing is deleted. The archive is read only when asked: `… <project> --about <topic>` prints one topic's whole story.

`- code:` at the top is the product's code, relative to the install folder (`../shop-web`), when it lives elsewhere; written once, by hand (`knowledge/start-project-skill.md`).
