# 0096 — The reader page names the new files of `checks/`; then 0093 is merged (and 0094, if it stopped the same way)

## Where this stands

Note 0093 did its work on `work/0093-notes-blind-stated-detail` and stopped before the merge, rightly: `tests/for-the-reader.test.ts` (note 0087) fails, because `docs/For_the_reader.md` does not name the new files in `checks/notes/`, and 0093 did not allow that page or that test to change. The supervisor has read the branch: the blind answers were committed alone and first, 12 of 12 agree, all sure, and the work is sound. This note lets the two files change and finishes the merge.

Note 0094 writes a new file in `checks/` too (`checks/apply-idea-read.json`), and its note did not allow the page either. If 0094 stopped for the same test, this note finishes it as well.

**Added by the supervisor before this note started (18 Dec, round 82):** 0094 did not stop. It named its file on the page and in the test itself, and merged (`f63b8a3`). The supervisor read that change and accepts it. So: 0094 is on `main`; leave it alone (rule 2), and add nothing for `apply-idea-read.json` in rule 3 (it is named already). This note is only about 0093's two kinds.

**If the branch `work/0093-notes-blind-stated-detail` is not on the remote, or `main` already holds its commits, stop and say so.**

## The rules

1. **Start.** On `main`: `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-notes.ts`: say what each gives before you change anything.
2. **Branch.** `work/0096-reader-new-checks`, cut from `main`. Merge `work/0093-notes-blind-stated-detail` into it with a merge commit (no rebase, no squash, its commits kept as they are). **If** 0094's report says it was not merged and the only failing test was `tests/for-the-reader.test.ts`, merge `work/0094-apply-idea-read` in too, the same way. If 0094 stopped for any other reason, or is already on `main`, leave it alone and say so.
3. **The test first.** In `tests/for-the-reader.test.ts`, add the kinds the test does not know: `checks/notes/<skill>-blind.json`; `checks/notes/compare.json`, **as a kind of its own, apart from a paper's `compare.json`** (their fields differ); and, if 0094 is merged in, `checks/apply-idea-read.json`. Each kind names its section's heading and its id keys, as the others do. Run it: it must fail on the page as it is (say how).
4. **The page.** In `docs/For_the_reader.md`, a section for each of those kinds, headed with the file's name as the others are: what made the file, where it is, each field in backticks with one plain line on what it means, and what may be shown (none of these is shown to a student; say so). In section 2 ("Where things are"), one line each. Add a line where the page lists what `status` of a learning note means, if it has one; if not, one line in the new compare section: a note is `"validated"` only when every item agrees with a blind reader who was sure (`check-notes.ts`, rule 13).
5. **Nothing loosened.** The test still demands every field path of every file be named. No kind made to skip a file, no field left out, no `.skip`, `.only` or `.todo`.
6. **Change nothing else.** Only `tests/for-the-reader.test.ts`, `docs/For_the_reader.md` and `BANK_STATUS.md`, beyond what the merged branches bring. No note, record, list, key, `past_papers/` or config change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.

## The work

On the branch: the merge of 0093 (and of 0094 if rule 2 allows); one commit for the test; one for the page; then `BANK_STATUS.md` (one line, counts only, saying 0093 is now merged through this note, and 0094 if so).

**The gate.** `npm run types`; `npm test` (every test passes; say the count); `npx tsx scripts/bank/notes-blind.ts --compare` ends with 0 and gives the same bytes of `checks/notes/compare.json`; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/bank/for-a-person.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only what 0093 (and 0094) brought, plus the test, the page and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; which branches came in, and the commits of this note.
2. That the test failed before the page was mended, and how.
3. The kinds added to the test, and the sections added to the page, by heading.
4. The test count before and after.
5. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
