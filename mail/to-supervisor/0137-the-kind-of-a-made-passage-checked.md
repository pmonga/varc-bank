# Report on 0137-the-kind-of-a-made-passage-checked.md

- started: 2026-12-18T07:26:54Z
- finished: 2026-12-18T07:30:30Z
- exit code: 0
- main before: 750d9e0 · main after: 19f19db
- permission mode: auto

## The agent's report

# Report on note 0137: a made passage's kind is now checked

Note 0136 was on `main` before I started (its line is in `BANK_STATUS.md`). The work is merged to `main` and pushed. All checks pass. No record changed and nothing was fetched.

## 1. Merged, with these commits (tests first)
- `5ac1614`: the tests, which failed before the change. The test fixture `tests/made_made_up.ts` now has `source: "our own writing"` on its made-up passage. Without it, the sound-bank tests would fail under the new rule. I count that fixture as part of "its tests".
- `c9645e2`: `check-made.ts` and `made/RULES.md`.
- `9a1d40d`: `BANK_STATUS.md`, one line.
- `19f19db`: the merge commit on `main`. Branch `work/0137-passage-kind` is pushed.

## 2. The rule and the tests
- **Rule:** it is a new numbered rule, **rule 14** in `check-made.ts`. A made passage's `source` must be exactly `"our own writing"`. If it is missing, another string or an object, the check ends with 1. The message says kind 2 waits for a site the owner names and kind 3 is held. It names no word of the source.
- **Tests added** (block "check-made: the kind of a made passage (note 0137)"):
  - "fails a passage with no source": failed before the change.
  - "fails a passage whose source is another string": failed before the change.
  - "fails a passage whose source is an object, as a cut would carry": failed before the change.
  - "passes a passage whose source is "our own writing" (kind 1)": passed already, as the note expected.
  - "names no word of the source in its message": my own addition. It passed before too, because there was no such message yet.
- No test was removed or loosened.
- **`made/RULES.md`:** the old line is replaced by the three kinds and the line on first-kind passages. Each line names the design copy v1.04 section 6, the owner on 18 Dec, and `check-made.ts` 14. I kept the old line's last rule, "No sentence of the parent's passage is in it", as its own line so it is not lost.

## 3. Made passages
- There are 5. All 5 are kind 1 (`"our own writing"`), and all are "validated".
- The 4 made questions that stand alone (no passage of their own) also have a `source` field, but it says where the question was made from, not a passage's kind. Rule 14 does not look at it.

## 4. Checks
- **Before any change:** `npm ci`, `npm run types`, `npm test` (460 passed), `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
- **The gate:**
  - `npm run types` ended with 0.
  - `npm test`: 465 passed (460 before). I ran it again on `main` after the merge: 465 passed.
  - `check-made.ts` ended with 0 over all 9 made units, and again on `main`.
  - `made-blind.ts` ran and ended with 0.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each ended with 0.
  - `git diff main --stat` showed only the note's files (the check, its tests, `made/RULES.md`, `BANK_STATUS.md`), plus the test fixture above.
- **No failing runs**, apart from the planned red run of the 3 new tests.
- **Not run:** no fetch and no request to any site, as the note says.

## Not done / needed
Nothing is left undone and I need no decision. Scratch files are in `scratch-0137/`, which is not tracked.
