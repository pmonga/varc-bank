# Report on 0090-for-the-reader-two-mends.md

- started: 2026-12-17T21:21:40Z
- finished: 2026-12-17T21:26:52Z
- exit code: 0
- main before: 01845e5 · main after: 0b66d61
- permission mode: auto

## The agent's report

# Report on note 0090: `docs/For_the_reader.md`, two mends

## 1. What happened
Both mends are in, and the branch `work/0090-for-the-reader-mends` is merged to `main` with a merge commit. Both are pushed. No record changed.

Before I started, the tree was clean, and 0087 and 0088 were both on `main`.

Commits:
- `f1877eb`: the test.
- `8178d4b`: the page.
- `b2573c2`: `BANK_STATUS.md`, one line.
- `0b66d61`: the merge.

What the page now says:
- **Mend one** (under `question.json`'s `text` and `direction`): the paper's direction line sits at the head of `text`. A reader shows `text` whole and does not look for the line anywhere else. The page also says that moving the line out would change the record's shape, which is the planning chat's to decide, so it is not done.
- **Mend two** (section 8): the shape of the records stands. The planning chat decided it on 17 Dec, after the sample paper ("keep it"), and the owner may change it. The lists are still a proposal.
- **`rests_on.paragraphs` `[1]`:** the line is kept, and the 17 Dec ruling it comes from is added.
- **Your questions 2 and 3:** the page already said what you ruled, so nothing changed there.

## 2. The counts written
- **Questions that stand alone:** 204.
  - 198 have `direction` null.
  - 6 have it set, all in 2019 slot 2: `2019-s2-q17` to `q19` (orders) and `2019-s2-q30` to `q32` (summaries).
- **The 198 by kind:** 63 summaries, 27 where a sentence is placed, 60 orders, 48 where a sentence does not belong.
- **By my own look:** I checked the head of `text` in all 198, and all 198 open with a direction line. None does not.
- **Questions tied to a passage:** all have `direction` null; their line is the passage's `direction`, where the paper gave one (97 of 102 passages have one).

## 3. The test
- It counts, from the records, the questions that stand alone with `direction` null. It fails unless the page's line on `text` states that number.
- Before the mend it failed: the line did not state 198. After the mend it passes.
- Test count: 278 before, 279 after. No test was loosened or removed.

## 4. Checks
I ran all of these at the start and again on the branch before merging. All passed both times:
- `npm ci`: 0 (start only).
- `npm run types`: 0.
- `npm test`: all pass (278 at the start, 279 on the branch).
- `check.ts`: 0.
- `check-copy.ts`: 0.
- `for-a-person.ts --check`: 0.
- `check-records.ts --solved`: 0 for all 24 papers.
- `git diff main --stat`: only the three files the note names.

What was not run:
- I did not re-run the checks on `main` after the merge. The merge brings in only the branch's commits.
- No request was made to any site, and no kept key page was opened.
- No scratch files were made; the counts came from short inline commands run from the repo root.

## 5. Not done, and what I need
Nothing is left undone, and I need nothing.
