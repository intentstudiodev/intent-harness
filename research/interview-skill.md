---
kind: skill
name: interview
description: A few questions at a time; asks only what the user alone knows; "unknown" is kept as such.
---
# interview

0. The shape of every question is `open-questions/ask-questions-skill.md`: where it comes from, what hangs on it, our guess first, the choices.
1. Before asking, list what you already know (loaded cards, inputs, the setup answers, matching library files). Ask only what you alone cannot find out.
2. Batches of three to five questions, most blocking first, each with a guessed answer where you have one ("I'd assume X; correct?"). The user can answer in any order, skip, or say "unknown".
3. "Unknown", "later" and "no" are three different answers; the fate table in `open-questions/ask-questions-skill.md` decides. Unknown keeps the question open (an `[ask: …]` in the sentence, an Open decision, during a cold start a row of `proposal/questions.md`); a guess written beside it carries `[assumed]`. Never re-ask it in the session.
3a. A number, limit or rule in the inputs with no reason behind it ("at most three", "seven days") is a why question for the next batch, before the proposal — the owner may say unknown, and then the why is `[assumed]`, but it was asked.
4. Every answer that carries knowledge goes to checkpoint's pending list as confirmed (unmarked).
5. The library (`library/use-library-skill.md`) is a lens: its questions sharpen yours, its usual parts are offered once (setup's *Parts*), and only from files that exist. No matching file → no offer; never a reason to overrule the owner.
6. Stop when the next batch would be about details below the level the user is working at. Say what is still open.
