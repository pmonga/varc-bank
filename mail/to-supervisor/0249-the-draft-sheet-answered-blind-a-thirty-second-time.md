# Report on 0249-the-draft-sheet-answered-blind-a-thirty-second-time.md

- started: 2026-12-19T05:18:34Z
- finished: 2026-12-19T05:22:19Z
- exit code: 0
- main before: 53830b04 · main after: 7dfd375a
- permission mode: auto

## The agent's report

# Report on note 0249: blind session 32 on the draft sheet

## 1. What happened
Merged to `main` with a merge commit (`7dfd375a`). The branch and `main` are both pushed, and `main` matches `origin/main`.
- The blind answers were committed first, on their own: `fb094397`, which holds only `checks/made/blind-32.json`.
- Then the compare and `BANK_STATUS.md` (one line, counts only): `6bd57590`.
- Then the merge: `7dfd375a`.

The checks I had to make before starting all passed:
- `BANK_STATUS.md` has a 0248 line (found by `grep -c` only; I read no line of it before the answers were committed).
- `checks/made/` on `main` had none of `blind-32.json`, `compare-32.json`, `blind-33.json` or `readers-32-33.json`.
- Since `f85993e9`, the commit subjects touching `made/passages` and `made/questions` name only 0245 and 0248.

## 2. Keeping blind
- Before the blind answers were committed, the only made text I saw was the output of `made-blind.ts --draft`. I saved it to `scratch-0249/` and read it there.
- Other things I read:
  - the code of `scripts/bank/made-blind.ts`, for the shape of the file;
  - the output of `check-made.ts`, which printed only unit ids, likeness numbers and "all checks pass";
  - the names in `checks/made/` from `git ls-tree`, filtered to the four names above.
- I opened nothing else that rule 2 forbids, and nothing by mistake.
- I read `BANK_STATUS.md` only after the blind commit, to add my line. The note's rule 2 overrode `CLAUDE.md`'s "read it first" until then.
- The sheet held one set and its four questions: passage, question texts and choices only, with no ids and no answers.
- `check-made` named no unit as holding a claim to be made again, and none as having no facts.
- I checked my whys for runs of eight words shared with the sheet. One run in `set 1, question 3` matched; I reworded it and the count went to 0 before the commit. The compare's own check also passed.

## 3. Result
Draft sheet: 4 items. 4 agree, 0 differ, 0 not sure.
- I marked all four "sure", so rule 8 had nothing to open.
- On `made-2025-s2-q20-3` (set 1, question 3) I wrote a doubt anyway: one other choice is true of the paragraph, but it does not come from the four riders' example that the stem names. I set it aside for that reason.

## 4. Checks
Each check ran before any change and again at the gate. Every run passed; none failed and none needed a rerun.

| Check | Before | At the gate |
|---|---|---|
| `npm ci` | 0 | not rerun |
| `npm run types` | 0 | 0 |
| `npm test` | 0, 500 passed | 0, 500 passed |
| `check-made.ts` | 0 | 0 |
| `check-notes.ts` | 0 | 0 |
| `lists.ts --check` | 0 | 0 |
| `pastpapers/check.ts` | 0 | 0 |
| `pastpapers/check-copy.ts` | 0 | 0 |

- `npm test` was not piped; I read its exit code and its count from a saved log.
- The compare (`--compare --draft --blind 32 --note 0249`) ended with 0.
- `git diff main` before the merge showed only `checks/made/blind-32.json`, `checks/made/compare-32.json` and `BANK_STATUS.md`.
- There was no web request and no fetch, and no made file was changed. Scratch files are in `scratch-0249/`.

**Not done:** blind session 33, the readings 32 and 33 side by side, and validation. These are for later notes.

**Needed:** nothing.
