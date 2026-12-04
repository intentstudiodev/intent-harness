---
kind: skill
name: checkpoint
description: Collect while talking, then write one batch on the user's yes. The only way talk becomes writing.
---
# checkpoint

**Collect.** During any conversation keep a pending list, one line each: `kind · what · source`. Kinds: fact, decision, question, idea, correction, file (something in `inputs/` no card cites yet). Setting `write-as-you-go` (default yes): at the first exchange of the session create `sandbox/notes/<date>.md` if it does not exist, then append each line as it comes, so a dead session loses nothing. Otherwise lines live only in context until the checkpoint.

**Trigger.** Notice on your own: after every exchange, if the list holds a decision, or a fact that contradicts a card, or has passed seven lines, or the topic changed, or the user pauses or says "write it down". Do not wait to be asked, and do not interrupt mid-thought.

**Offer.** Show the list with a proposed destination per item: KB (which card, new or changed; what its why will say and whether it is marked), decision (which option, who), idea (raw, or shaped → a Parked card; an idea the owner said *later* to is not an idea but `[ask: … · later <date>]` in the card it concerns, the project card when it concerns the whole product), question (into its card: `[ask: …]` in the sentence, `—` for a value, `[assumed]` for a guess, or an Open decision; no card yet → the card is created with it; about the product as a whole → the project card), file (cited by which card; or kept uncited for now), dropped (facts and ideas only — a question is never dropped by us). Also every open line of `sandbox/ideas.md` gets a proposal. Opening or releasing a version is an item of its own (`knowledge/versions-skill.md`), never implied. A batch of more than about 20 cards says how many and roughly how long writing takes (about a minute per five cards), so the yes includes the wait. One message. The user answers per item or "all". "All" accepts the destinations, not the facts: an item the owner answered *unknown* on earlier stays open (a decision stays `Open`, its Outcome names the recommended option as the working assumption, `[assumed]`), and an item they said *later* on becomes `[ask: … · later <date>]` — the fate table in `open-questions/ask-questions-skill.md`.

**A yes covers the batch the owner saw.** When the answer changes the batch (they take an alternative you offered, add a condition, answer questions that reshape it, or reverse it), show the new batch in a few lines and write on the next yes. Writing what you promised to show first is not a yes. A plain correction of one fact the owner dictates ("seven days, not five") is its own yes. "Just do it", "write it all" is the yes for the batch as shown, not a licence for the rest of the session.

**Apply.** On yes: the librarian writes KB items (`write-knowledge`), decisions as decision cards (`decided:`, `by:`), shaped ideas as cards with `status: Parked`. Questions go into cards, never into a sandbox file. Research of ours that the owner accepted and a card is about to cite is copied from `sandbox/research/` into `inputs/<date>-<title>.md` with intake's header line (`handed over by: our research, accepted by the owner` · `type: research`), and the card cites the copy; the original stays. Everything else is a line appended to the sandbox, never an edit of an existing line:
- a raw idea: `- I<n> · <date> · <idea>` in `sandbox/ideas.md` (next free number);
- a fate for an existing line: `- I3 → KB #DC000003 · <date>` · `- I3 → dropped: <reason> · <date>`.
Each line of the notes file that was applied gets its own fate line too. **One home per item:** a shaped idea lives in its Parked card only; `sandbox/ideas.md` gets a line for it only when the idea was already there (then its fate, `→ KB #<core>`). When `sandbox/ideas.md` passes sixty lines, or a version closes: `node <harness>/core/sandbox.mjs archive <project>` (finished lines move to `sandbox/archive/`; open lines stay).

**Save.** When the install folder is a git repository and `save to git` in `Tweaks/config.md` is `yes` (it is asked once, at the first checkpoint: *Save each checkpoint to git too?*), the yes to the batch is also the yes to save it. Two commands: `git add <paths>`, then `git commit -m "<what was written>" -- <paths>`, where the paths are this project's folder and any file in `Tweaks/` or `Improvements/` this checkpoint wrote. Never `git add -A` or `.`: other projects may hold another chat's unfinished work. Never push without the owner's word.

**Report.** One line: what was written where, and the `intent-format open` numbers if cards changed. Then the next-step suggestion.

Never write outside this skill's apply step, except notes as you go and intake's saving of a hand-over. Never rewrite a live sandbox file.
