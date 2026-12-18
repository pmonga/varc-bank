# Report on 0104-the-six-made-units-answered-blind-and-the-compare.md

- started: 2026-12-18T04:04:15Z
- finished: 2026-12-18T04:10:15Z
- exit code: 0
- main before: 9e8c516 · main after: 0ce2c6b
- permission mode: auto

## The agent's report

# Report: note 0104, the six made units answered blind (first session) and compared by code

**1. Merged.** `work/0104-made-blind-1` is merged to `main` with a merge commit (`0ce2c6b`), and both branches are pushed.
- The blind answers were committed alone, first: `95e5d55`.
- Then the tests (`d9a297d`), the compare code (`0a8b876`), the compare's one run (`ee74e72`), the reader page (`48ba382`) and `BANK_STATUS.md` (`69eb1df`).

**2. Kept blind.** Before `95e5d55` I opened nothing that rule 2 forbids. For that part of the work I:
- listed only the names of the folders in `made/`, to check that 0100 is on `main`; I opened no file in them;
- ran `check-made.ts` once at the start (rule 1) and read only its exit code;
- read only the sheet that `made-blind.ts` printed. It showed passages, questions and choices, and nothing else.

I did not open the code of `made-blind.ts`, the made-up bank or `BANK_STATUS.md` until after that commit. CLAUDE.md says to read `BANK_STATUS.md` first; rule 2 of the note forbade it, so I followed the note and read it only after the commit. Nothing was opened by mistake. No site was reached.

**3. Totals:** 12 items, 11 agree, 1 differs, 1 "not sure".

**4. The items that differ or were "not sure":**
- **`made-2025-s1-q19-2`** differs. The made answer is 3124; mine is 3142 (I marked it "sure").
  - Where the readings part: the made solution reads sentence 4 as the closer, which turns and widens to everyone. I read the "Yet" in 4 as turning straight against the concession in 1. Then 2, with its "temper you saw", is the proof that ends the paragraph.
  - Neither answer was changed.
- **`made-2025-s1-q11-2`** agrees (both answers are 1), but I marked it "not sure". The other gap I could defend is gap 2.

**5. Tests:** 407 before, 417 after.
- 9 tests in the new `tests/made-compare.test.ts`, all failing before the code:
  - each label ties to its id by the code that prints the sheet;
  - a sound compare that changes no made file;
  - a missing item;
  - an unknown label;
  - the same label twice;
  - a typed answer compared as a string (a number is a fault);
  - eight words in a row from a made passage or a brief;
  - no blind file, or a bad `--blind`;
  - from the command line, `--note` missing or not four digits ends with 1.
- 1 test in `tests/for-the-reader.test.ts`, for the new kinds in `checks/made/`.
- No test was loosened or skipped.

**6. Checks.**
- At the start: `npm ci`, `npm run types`, `npm test` (407), `check-made`, `check-notes` and `pastpapers/check` all passed. No run failed.
- The gate, all passed:
  - `npm run types`: 0.
  - `npm test`: 417 passed, read from its exit code with no pipe.
  - The compare: 0. Run again in the gate, it gave the same file.
  - `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy`: all 0.
  - `git diff main --stat`: only the 7 files rule 12 allows.
- The sheet prints exactly as before after the code change (compared byte for byte).
- The eight-words test reuses `forbiddenShingles` from `check-made`, plus the made passages, questions and briefs. It does not cover the bank's own `questions/` and `passages/` records, because their passage and question text is the same as the `past_papers/read` files, which it does cover.

**Not done:** the second blind session, and remaking any question the two readers disagree on. Both belong to later notes.

**Needs:** nothing.
