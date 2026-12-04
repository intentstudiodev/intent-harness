---
kind: checklist
---
# Critique: a release (the ready check)

Run when the *Before go-live* items have results. Read the release file, then check what you can reach read-only: the test copy, the cards, the names of the live settings (never their values). Return one numbered list, most severe first, each finding marked `blocker` · `should, before go-live` · `can wait`, with its evidence. No evidence means `not verified`, never "passed". The verdict goes into the file's header.

- Does what goes out match the knowledge: anything in the plan the cards do not have, anything in the cards the plan forgot?
- The undo: named per part, tried where it can be, and is what cannot be put back said plainly?
- Was every *Before go-live* item run on a test copy, with a result that names who, when and what was seen?
- One pass as a person: does the main thing people come for work from start to end, message received included?
- Promises to people (a date, a reward, "we'll email you", a price): is there something behind each, and does the text say who qualifies and until when?
- What people hand over: collected, kept and used the way the product's own texts say? Is anything collected that no text mentions?
- Does anything from the test copy leak into the live one: test keys, test addresses, a "do not index" mark, placeholder text, links that lead nowhere?
- Who is told when it breaks, and has that alert fired once on purpose?
- Is the plan sized right: a big release's list on a small one, or a first release treated as an update?
- The steps: in an order that can be stopped at any point? Which one is the point of no return, and does it wait for the owner?
