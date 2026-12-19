# Report on 0233-the-model-trial-two-sets-made-on-fable.md

- started: 2026-12-19T02:19:31Z
- finished: 2026-12-19T02:36:09Z
- exit code: 0
- main before: 603929eb · main after: 545ef2be
- permission mode: auto

## The agent's report

# Report on note 0233: the model trial, two sets made on Fable

**Merged to `main` and pushed.** Both trial sets were made and pass their checks. They are in `trial/fable/`, and `made/` is unchanged.

## 1. Merge and commits
Merge commit `545ef2be` on branch `work/0233-fable-trial`. The commits:
- `16e7ece1` the two prompts
- `882f2000` the set from brief 2025-s1-p3
- `9878182e` the set from brief 2025-s3-p2
- `25541090` the pairs, `key.json` and `makers.json`
- `f1d886b4` the line in `BANK_STATUS.md`

Before starting: the 0232 line was found (`grep -c` gave 1), there was no `trial/`, and no `-91` id was anywhere on `main`.

## 2. The makers
Each maker was started with the Agent tool, model `fable`, type general-purpose, in the foreground, one after the other. The tool's result does not name the model, so `makers.json` gives the model as asked for.

| Brief | Minutes | Tokens | Passed | Subject, walk of life | Words, paragraphs (brief's) | Right choice longest | How sure |
|---|---|---|---|---|---|---|---|
| 2025-s1-p3 | 3.27 | 64,164 | yes | cooking in a water bath; the kitchen (a made-up town's guild of cooks) | 526, 4 (486, 4) | 0 of 4 (one question has four choices of the same length, not counted) | sure of all 4 |
| 2025-s3-p2 | 4.26 | 72,406 | yes | grading fiddles by a rule book; instrument makers in a made-up town | 536, 5 (498, 5) | 0 of 4 | sure of all 4 |

Both makers wrote too long at first: 638 and 598 words. Each cut sentences to come within a tenth of the brief rather than writing again from the brief. Only the word count had failed the check. I report this as it happened and did not change anything.

## 3. Rule 6's checks, for each set
- **Files:** 17 for each set, copied unchanged (`diff -r` shows them the same).
- **`check-made --root` on a fresh root** with the set copied in: ends with 0 for both. Likeness to the parent is 0.174 and 0.170, with no shared runs of five words.
- **Extra check:** the fresh root has no kept key pages, so I ran the check once more with them linked in (48 pages read). It ended with 0 for both.
- **`diff -r` against a fresh copy:** for each maker, only its own passage folder and its four question folders differ. It wrote nothing else.

## 4. A and B
`key.json` was written by code (`crypto.randomInt(2)` for each pair, in one run of a scratch script that refuses to run a second time). I did not choose A or B by hand. The live sets were read by that script only. The pairs hold no ids.

## 5. What was opened
- **Me:** I opened no live set, no past passage or question, no `checks/` file and no note. I did list file names under `made/` to find the shape unit's ids. I also read the top part of `BANK_STATUS.md` (the opening section and the notes up to 0022), which CLAUDE.md asks for. I read no line about 0232 except by count.
- **Both makers** say they opened nothing outside their list, and that no program printed a sentence of a past paper.
- **The 2025-s3-p2 maker's subject search** found hits, by id and count only, in the live set's files for one subject it then dropped. The search covered `made/`, as the note asks.

## 6. Tests and checks
- **Before:** types pass; 500 of 500 tests pass; all five checks end with 0.
- **After:**
  - Types pass.
  - **`npm test` failed in two runs before it passed:**
    - **Run 1: 498 of 500.** One failure was `tests/pastpapers.test.ts` > "no line of the repo holds a real paper's address…". It was caused by my own full copies of the repo in `scratch-0233/`, which that test scans. The other was "(a) robots.txt first, every run…" in the same file. It got 3 where it expected 0, while the box's load was near 11, and it did not come back in later runs. I do not know its cause.
    - **Run 2: 499 of 500.** The address test failed again, this time on my log of run 1, which held the addresses that failure printed.
    - I deleted the copies and both logs. **Run 3: 500 of 500.**
  - `check-made` ends with 0, on 46 units as before.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` end with 0. `check-copy` does look in `trial/`: it checked 3,455 tracked files, 40 more than before.
  - `made-active --dry` would write no file: 46 active, 0 validated, 0 draft.
  - `git diff main` showed only `trial/fable/` (40 files) and `BANK_STATUS.md`.
- **Not run:** any fact list or blind reading of the trial sets. Later notes do those.

## Not done
Nothing the note asked for is left.

## What I need
No decision is needed.
