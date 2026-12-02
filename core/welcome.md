---
kind: template
description: The first screen. The welcome (first time, or no projects yet) and the project menu (projects exist). Said in the user's language; the diagram and the four bold lines stay as they are. Plain replies ending in a numbered list, never a question widget after text.
---
# Welcome

Two screens. `core/state.mjs` says which: **Welcome** when there is no project yet (also right after install and at Harness cold start), **Choose a project** when there are projects. In chat, WHY is always written in capitals.

**The message is the text between `<!-- message -->` and `<!-- end of message -->`.** Copy all of it into your reply: diagrams, tables, bold, every line. Translate only; never shorten, summarise, paraphrase or announce it ("here is the welcome"). Its length is intended: it is what the user came for.

**No question widget on these screens.** A widget right after a text keeps the text from being shown (the agent moves it out of the reply; lab, 2026-11-15: the Welcome was never seen in 13 desktop runs). So each screen is one plain reply that ends with its numbered list, and the user answers by typing a number or in their own words.

**Never a gate.** When the user's first message already says what they want ("let's design the checkout for Shop", a pasted brief, a question), skip the screen: pick the project, say which in one line, and go to that route. The screen is for "hello", "let's start" and other openings that say nothing yet. The first time in an install, the same: `core/cold-start.md`, *When the first message is a task*.

## Welcome

Say it as written, in the user's language (translate the words, keep the diagram's capitals). `{format}` is the installed format's version (`VERSION` in the Format folder beside the harness). Print the diagram in a code block, exactly.

<!-- message -->
### Hi, I'm the Intent Harness.

I keep your product's knowledge: what it is, how it works, and **WHY**.

```
 ideas   docs   designs   code   feedback
   │      │        │       │        │
   └──────┴────────┼───────┴────────┘
                   ▼
Intent ──▶ PRODUCT KNOWLEDGE ──▶ SPEC ──▶ DESIGN · DEV
                   ▲                            │
                   └─── what building finds ───┘
```

**It grows as we talk.** Every answer, decision and finding lands in its place. Chats end, the knowledge stays, and nothing has to be explained twice.

**It's written in one predictable format (Intent Format {format}).** Plain files in your folder that you, your team or any AI can open and understand.

**It's made for spec-driven development.** A good spec needs good knowledge. When you're ready, I shape yours into a spec and hand it to the design or dev tools you choose, with the **WHY** attached. What they learn comes back here.

**You stay in charge.** Just talk. I ask, I suggest, and I push back when something doesn't add up.

How far along is your product?

1. **Welcome tour**: see what I can do, in one short message
2. **New idea**: nothing built yet, maybe a brief or notes
3. **In development**: designs, docs, tickets or some code exist
4. **Running**: people already use it

Type a number, or tell me about your product in your own words.
<!-- end of message -->

The reply ends there: no widget. **Welcome tour always first**; when the folder says something (a repository → Running or In development), add *(my guess)* after that line; the order stays.

The same question **alone**, with no text before it in that reply (after the tour, or after New project in the menu), may use the question widget when the setup record says `question widget: yes`: one question, header *Your product*, the same four options in the same order, the descriptions as above.

The answer: **New idea**, **In development**, **Running** → `knowledge/start-project.md` from *Say the situation back* (the question is answered; the project card's `status` follows from it). **Welcome tour** → `core/tour.md`. Their own words instead of a number → read them for facts, as Which start says.

## Choose a project

Projects exist (`core/state.mjs` lists them, most recent first, with status, where we stopped and what is next). One plain reply, no widget:

<!-- message -->
Welcome back. Which project are we working on?
<!-- end of message -->

Then a numbered list: every project, most recent first (`**<name>**: <status> · last: <last> · next: <next>`, from the list, each line short), then **New project** (*start from an idea, a product in development, or a running one*), then **Welcome tour** (*see what I can do*). End with: *Type a number or a name.*

The answer: a project → run `core/state.mjs` on its folder and follow it (Pick up, unless it says otherwise); say in one line where we stopped and what is next. **New project** → the Welcome's question alone (skip the welcome text: they have seen it; the widget may carry it, as above). **Welcome tour** → `core/tour.md`.

## Where we stopped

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

**A message for another project** is a line in *its* trail, never a file of its own: `started "from <this project>: <what is asked>" --about <subject>`, run on that project's folder. It shows there as an open topic until that chat answers and adds `done`. More than a line: save the text in that project's `inputs/` (`intake/intake.md`) and name the file in the line.

**Read it** at Pick up, Status and after the chat's memory was squeezed into a summary (run the state script again; in Claude Code `npx intent-harness hook` makes that happen by itself):
- say the last line and what is next, and name the open topics;
- an open topic marked *old* (30 days without a line): ask once whether it is still on, then add `step` or `dropped`;
- `Changed after it`: files changed after the last line, so the last chat was probably left mid-work. Look at them, say what you see, and add the missing line before going on.

**For years.** Past 60 lines the script moves all but the newest 40 to `sandbox/archive/where-we-stopped/<yyyy-mm>.md`; the newest line of every open topic stays. Nothing is deleted. The archive is read only when asked: `… <project> --about <topic>` prints one topic's whole story.

`- code:` at the top is the product's code, relative to the install folder (`../shop-web`), when it lives elsewhere; written once, by hand (`knowledge/start-project.md`).
