# Report on 0247-the-draft-sheet-answered-blind-a-thirty-first-time-and-30-31-side-by-side.md

- started: 2026-12-19T04:59:11Z
- finished: 2026-12-19T05:02:23Z
- exit code: 0
- main before: d9f709d7 · main after: 15f254ca
- permission mode: auto

## The agent's report

# Report: note 0247, blind session 31, and readings 30 and 31 side by side

**1. Merged:** yes. `main` is pushed.
- `21360103`: the blind answers, committed first and alone.
- `5479db92`: the compare, the side by side and the one line in `BANK_STATUS.md`.
- `15f254ca`: the merge commit.

**Checks before starting:**
- 0246 is on `main`: `blind-30.json` and `compare-30.json` are listed, and `grep -c` finds 1 line for 0246.
- None of `blind-31.json`, `compare-31.json` or `readers-30-31.json` was there.
- Since `f85993e9`, the made texts were changed by one commit only, and it is 0245's.

**2. Blindness:** I opened nothing that rule 2 forbids before the blind answers were committed.
- For the answers I read only the draft sheet, saved to `scratch-0247/`. It held only the passage, the four questions and their choices: 4 items, one set.
- I read the code of `made-blind.ts` for the shape of the file and the labels. I did not open any blind file.
- I did not read `BANK_STATUS.md` before the commit. CLAUDE.md says to read it first, but this note forbade it. Before the commit I used only `grep -c` on it.
- I checked my whys against the sheet with a script for runs of eight words: 0 found.
- `check-made` printed only unit ids, likeness scores and its pass line. No choice or answer, and no unit with a claim to be made again or with no facts.
- Nothing was opened by mistake.
- After the side by side, as rule 9 allows, I opened `made-2025-s2-q20-2`'s solution and reader 30's doubt on that item.

**3. Draft sheet:** 4 items: 4 agree, 0 differ, 1 "not sure" (`made-2025-s2-q20-2`).

**4. Readings 30 and 31, item by item:**
- `made-2025-s2-q18-2`, `q19-2` and `q21-2`: the record, 30 and 31 all agree, and both readers were sure.
- `made-2025-s2-q20-2`: all three agree on the answer, but both readers were "not sure", for the same reason. The question asks what the example in the last paragraph shows. The paragraph also states a further point, brought in after "Moreover". It is unclear whether that point is part of the example or added after it. A reader who counts it in would see two true choices. The record also reads the example as ending before that sentence.
- Side by side totals: 4 items, 3 all agree and sure, 0 part, 1 not sure.

**5. Checks:**

| Check | Before | After |
|---|---|---|
| `npm ci` | 0 | not run |
| `npm run types` | 0 | 0 |
| `npm test` | 0, 500 passed | 0, 500 passed |
| `check-made.ts` | 0 | 0 |
| `check-notes.ts` | 0 | 0 |
| `lists.ts --check` | 0 | 0 |
| `pastpapers/check.ts` | 0 | 0 |
| `pastpapers/check-copy.ts` | 0 | 0 |

- No run failed.
- The compare and the side by side each ended with 0.
- `git diff main -- checks/made/` showed only the three new files. `git diff main --stat` showed only those three and `BANK_STATUS.md`.
- Not run: nothing the note named was left out. No site was contacted.

**Not done, as the note says:** nothing was validated or made active, and no made file changed. Validation or a remake waits for a later note.

**What I need:** a ruling on `made-2025-s2-q20-2`. It is the only item that is not "all agree and sure", because both readers were "not sure". By rule 8, two sure blind readings are needed before the set can be validated.
