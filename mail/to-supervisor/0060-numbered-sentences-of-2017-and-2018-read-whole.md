# Report on 0060-numbered-sentences-of-2017-and-2018-read-whole.md

- started: 2026-12-17T17:51:42Z
- finished: 2026-12-17T17:56:33Z
- exit code: 0
- main before: fdef941 · main after: 10c167c
- permission mode: auto

## The agent's report

# Report: note 0060, the numbered sentences of 2017 and 2018 read whole

**1. Merged.** The work is merged to `main` with a merge commit, and `main` is pushed. The branch is `work/0060-numbered-sentences`.
- `54210a8`: the tests, the reader and the check.
- `aad7166`: the line in `BANK_STATUS.md`.
- `10c167c`: the merge.

**2. The rule in code.** A sentence is a line that starts, after any spaces, with a number of one or two digits, then `.`, `:` or `)`, with or without a space after it, and then has words. The old form with spaces before the mark (`N . `) is still read. A line labelled with a lower-case `l` and `.`, `:` or `)` is read as sentence 1 only where no line is labelled 1 and a line is labelled 2. No other letter is read. A label with nothing after it is not a sentence. `check-records.ts` now also fails a typed question with fewer than 4 sentences.

**3. Tests.** 15 were added, and the count went from 209 to 224. All 15 failed before the change and pass after it.
- 5 label forms, one test each: `N)` with a space, `N)` without, `N.` without a space, `N:` with a space, `N:` without.
- 3 tests where `l` with `.`, `:` and `)` is read as sentence 1.
- 1 test where `l` is not read because a line 1 exists.
- 1 test where `l` is not read because there is no line 2.
- 1 test that no other letter, no three-digit number and no empty label is read.
- 4 tests at the check:
  - sentences labelled with a bracket are read and pass;
  - 3 sentences fail;
  - 0 sentences fail;
  - a gap still fails.
- **One old test was mended, not loosened.** Note 0020's gap test made its gap with `2)`, which is now a label. It now makes the gap with `2-`, and it still asserts the same failure.

**4. Rule 5.** I compared all 83 typed questions of the 20 solved papers: 0 differences. They have 4 or 5 sentences (47 of 4, 36 of 5). No record of a solved paper was rebuilt or changed.

**5. Rule 6, built in a scratch root only.** Each of the four papers has 34 questions, 5 passages, 24 tied, 10 alone and 7 typed. Each check ends with 0. The sentence count of each typed question:
- **2018 slot 1:** q02 4, q04 5, q20 4, q21 4, q22 5, q27 5, q28 4
- **2018 slot 2:** q01 5, q17 4, q24 4, q25 5, q26 4, q27 5, q28 4
- **2017 slot 1:** q08 5, q15 5, q19 5, q26 5, q27 5, q29 5, q30 5
- **2017 slot 2:** q01 5, q09 5, q10 5, q11 5, q19 5, q27 5, q34 5

Every typed question reads its sentences as 1 to n in a row, and the count matches its lines. The 9 questions the note named now read whole. Nothing of these four papers is committed.

**6. Rule 7.** No other problem showed.

**7. Checks.** All of these passed at the start and again before the merge:
- `npm ci` and `npm run types`.
- `npm test` (209 at the start, 224 at the end).
- `check.ts` and `check-copy.ts`, each ending with 0.
- `check-records.ts --solved` for all 20 solved papers, each ending with 0.
- Rule 5: 0 differences.
- Rule 6: the four checks, each ending with 0.

`git diff main --stat` showed only the two scripts and the test file before `BANK_STATUS.md`. Nothing changed under `questions/`, `passages/`, `checks/`, `past_papers/` or `study/`. No paper site was contacted, and no answer, sure, status or key line was changed.

**One slip to report.** I ran `npx tsx` once from my scratch folder (`/home/varc/dev/scratch-0060`, outside the repo). Because of that, npm downloaded its own copy of tsx (4.23.16) from its registry and ran my listing script with it. That was a request to npm, though not to any paper site, and that copy of tsx was not the repo's own. It only read the scratch build. I ran the listing again from the repo with the repo's tsx, and every count in point 5 comes from that run. Every other command used the repo's tsx.

**Not done:** nothing the note asked for is left. The scratch files are kept in `/home/varc/dev/scratch-0060/` and not committed.

**What I need:** nothing.
