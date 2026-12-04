---
kind: skill
name: go-live
description: The release itself, from a release file: the undo said first, a last pass on a test copy, then one step at a time with the owner's yes before each step that leaves the folder or cannot be undone, and evidence after each. Also the stop and the undo when a check fails.
---
# go-live

1. **Gate.** The release file has no open Blocker, and a first or major release has had its ready check (`critique/release-critique-checklist.md`; its verdict in the file's header, status `ready`). The owner may insist past either: do it, and write the overrule in the file with the date.
2. **Say the undo first**, in two lines: how this release is put back, and the step after which something can no longer be put back.
3. **A last pass on a test copy** (staging, a dry run, a test install): every *Before go-live* item checked, and one pass as a person would make it: the form sent and the message received, the package installed from nothing, the purchase made in test mode. No test copy exists → say so; the owner decides whether to go on.
4. **One step at a time, in the file's order.** Before a step that leaves the folder or cannot be undone (deploy, publish, a tag, a change of address, an email, a post): say what it does and to whom, and wait for the yes for that step. *A script that does several such steps in one run:* read it, say every step it takes and the last one that can be undone, dry run first, then one yes for the run. A secret or a confirmation code is typed by the owner in their own terminal or dashboard, never in the chat or a file. After each step: run its check and write the result in the file (who, when, what was seen). A step that was not run is `not verified`, never ticked. Results are filled in, never overwritten: a second run is a second result.
5. **First look on the live one.** The same pass as a person, on the real thing. Then turn on the watching the plan names.
6. **Stop rule.** A check fails → stop. People affected → the undo as the file names it, on the owner's yes like any step; then find out why (the Fix route). No untested change on the live one. Write what happened in the file. *No release file* (a small release, or one made outside the harness): ask in one line how the last good state is put back, do that on a yes, and record it in `sandbox/notes/<date>.md`.
7. **Record** in the file: what went out (the product's version, tag or commit, date, by whom), what was done differently and why. Status `out`, or `stopped`. Then offer `release/after-release-skill.md`, once.

Return: went out or stopped, the evidence for the first look, and what is still `not verified`. At most ten lines.
