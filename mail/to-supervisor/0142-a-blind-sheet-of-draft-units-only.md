# Report on 0142-a-blind-sheet-of-draft-units-only.md

- started: 2026-12-18T08:06:21Z
- finished: 2026-12-18T08:10:43Z
- exit code: 0
- main before: 1e14000 · main after: 006979b
- permission mode: auto

## The agent's report

# Report: note 0142, a blind sheet of the draft units only

`made-blind.ts --draft` works on all three modes. It is merged to `main` and pushed. 0141 was on `main` before I started.

**1. Merged.** Branch `work/0142-draft-sheet`, merged into `main` with merge commit `006979b`. The branch and `main` are both pushed. The commits:
- `3561e19`: the tests, failing.
- `2536227`: the code.
- `77d4638`: `BANK_STATUS.md`, one line.

**2. Tests added** (all in `tests/made-compare.test.ts`, 9 tests; 7 failed before the change):
- (a) The draft sheet holds the draft unit only, labels from 1. A second case has a draft set, so it also shows set labels. The whole sheet is unchanged. **Failed before.**
- (a) Neither sheet prints a made id or the words "draft" or "validated". **Passed before.** This is a guard: the old sheet never printed those either.
- (b) A draft compare ties "alone 1" to the draft unit's id and writes `"sheet": "draft"`. A whole compare writes `"sheet": "all"`. A whole-sheet blind file given with `--draft` fails. **Failed before.**
- (b) From the command line, `--compare --draft` and `--draft` alone both work. **Failed before.**
- (c) Readers with `--draft` over two draft compares passes. **Failed before.**
- (d) Readers with `--draft` fails on a whole-sheet compare. It also fails on an old compare with no `sheet` field, and on a draft compare whose items are no longer the draft sheet's. The fault names the compare file and number only. **Failed before.**
- (e) A standing-alone question read in two whole-sheet blinds passes rule 8 when set "validated". **Passed before**, as it should: this is the old behaviour, kept as the baseline.
- (e) The same question read only in two draft-sheet blinds passes rule 8 the same way. With no blinds it fails. **Failed before.**
- (e) A set read in two draft-sheet blinds passes rule 8. If one blind is not sure, rule 8 fails it. **Failed before.**

**3. Rule 8 did not need mending.** It reads every `compare-<n>.json` by id, and it checks a label only for its place ("set N, question i" or "alone N"). Labels on the draft sheet pass that check.

**4. The draft sheet now** (run once, labels only; nothing saved in the repo; not read as a reader):
- 7 items: 4 set items and 3 standing alone.
- The set is `made-2025-s2-p4-1`, so 4 ids. The other 3 ids are the 3 standing-alone draft questions.
- The whole sheet holds 31 items.

**5. Nothing else changed.** No `checks/made/` file and no made unit changed. `git diff main --stat` showed only `made-blind.ts`, `tests/made-compare.test.ts` and `BANK_STATUS.md`.

**6. Checks**
- **Tests:** 469 passed at the start, 478 passed at the end. `npm test` exited 0 both times and was not piped. No run failed.
- **At the start and at the end**, all passed: `npm ci`, `npm run types`, `check-made.ts` 0, `check-notes.ts` 0, `lists.ts --check` 0, `pastpapers/check.ts` 0, `check-copy.ts` 0.
- **Both sheets ran:** `made-blind.ts` exited 0, and `made-blind.ts --draft` exited 0.
- **Not checked:** I did not compare the bank's whole-sheet text against the old version of the code on the real bank. The tests show the whole sheet is unchanged on the made-up bank, and its count (31) fits 24 validated plus 7 draft.

**One change to the old behaviour.** A readers run without `--draft` now fails on a compare marked `"sheet": "draft"`. None exist yet, so no earlier result changes.

**For the next blind sessions:**
- Draft readers with blinds 1,2 would write to `readers.json`, the file 0105 kept. That run cannot pass, because compares 1 and 2 are of the whole sheet, so nothing would be written. Still, new blinds should take new numbers.
- Scratch files are in `scratch-0142/`; the printed sheets were deleted.

I need nothing to go on.
