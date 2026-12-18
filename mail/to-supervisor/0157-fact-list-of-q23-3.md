# Report on 0157-fact-list-of-q23-3.md

- started: 2026-12-18T09:35:51Z
- finished: 2026-12-18T09:39:56Z
- exit code: 0
- main before: 5df994d · main after: 67ff617
- permission mode: auto

## The agent's report

# Report on note 0157: the fact list of `made-2025-s2-q23-3`

The list is written and merged to `main`, and `main` is pushed.

## 1. Merged, and the commits
- `fb79d11`: the fact list, written into the unit's `metadata.json`.
- `8539a93`: one line in `BANK_STATUS.md`, with counts only.
- `67ff617`: the merge commit on `main`.
- The branch `work/0157-facts-q23-3` is pushed.

## 2. The counts
- 10 claims: 10 true, 0 not sure, 0 false.
- None cut, none said less, none to be made again.
- `made_up` is false.
- The choices are gap numbers, so none of them is listed.
- The paragraph's supposed historian is a made-up case and is not listed. The general claim inside it is listed: that "peasant" is the wider word and does not mark the legal status.

## 3. Claims not marked true
None. One claim I weighed before marking it true: the tie of a villein "to his lord's manor". Some villeins were bound to the lord's person, not to the land. But the tie to the manor is the textbook common case, and its "why" line says so.

## 4. The text
No text changed. The paragraph, the given sentence, the choices and the solution are as 0156 left them. The `version` stays 1, since rule 6 asks for a change only when the text changes.

## 5. "Make again"
The unit holds no "make again" claim.

## 6. What I opened
I opened only the new unit's `question.json` and `metadata.json`, `made/RULES.md`, the fact-list part of `scripts/bank/check-made.ts`, and `BANK_STATUS.md` (the start of the page and its last 15 lines, which hold notes 0141 to 0156).
- `BANK_STATUS.md` was not on rule 2's list, but CLAUDE.md and the run's instructions say to read it first. The old unit's lines there give only counts and names.
- I did not open `made-2025-s2-q23-2` or its list, in files or in git history.
- I did not open a past passage or question, their records, `past_papers/`, a brief, `checks/` or `study/notes/`.
- I did not open the new unit's solution or css, since no text changed.
- Nothing was fetched.

## 7. Tests and checks
- **Before:** `npm ci` 0, `npm run types` 0, `npm test` 495 passed. `check-made.ts` 0, and it printed this unit as without a list. `check-notes.ts` 0, `lists.ts --check` 0, `pastpapers/check.ts` 0, `check-copy.ts` 0.
- **After:** `npm run types` 0, `npm test` 495 passed (exit code read straight, not through a pipe). `check-made.ts` 0 ("all checks pass"), with no unit printed as without a list and none as holding a claim to be made again. `made-blind.ts --draft` ran (exit 0) and wrote no tracked file. `check-notes.ts` 0, `lists.ts --check` 0, `pastpapers/check.ts` 0, `check-copy.ts` 0.
- `git diff main --stat` showed only the unit's `metadata.json` and `BANK_STATUS.md`.
- No run failed. Every check the note names was run.

## Not done, and what I need
Nothing is left from this note, and I need no decision. The unit stays `draft`: its two blind readings are the next step, for a later note.
