# 0006 — Two small mends of the checks: `checks/` in the eight-words test, and a proof of the key's "committed" guard

## Where this stands

CAT 2025 slot 1 is solved twice (0003, 0004) and its direction lines are being taken out of the passages (0005). The planning chat reads that sample before any other paper is solved. Until then, two small gaps in our own checks are mended. No record's content changes, no answer changes, no paper is solved.

1. `check-records.ts` runs the eight-words test over our records and `study/`, but not over `checks/` (0004's report). Only `compare.ts` scans `checks/`. Every later note runs `check-records.ts`, so it should cover `checks/` too.
2. `key.ts` refuses to fill a key unless the paper's records are committed (`git status --porcelain` on them). That guard has no test (0002's report).

**If note 0005 is not merged on `main` (`passages/2025-slot1/*/passage.json` carry a `direction` field), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved`, `npx tsx scripts/bank/compare.ts --paper 2025-1`: all pass before you change anything.
2. **No record, no read file, nothing in `past_papers/`, `study/` or `checks/` changes** in this note. Only `scripts/bank/`, `tests/` and `BANK_STATUS.md`.
3. **The eight-words test in `check-records.ts` covers `checks/`,** the whole folder, with the code `compare.ts` already uses (`copiedInFolder`). One copy of the test, not two.
4. **The key's guard gets a proof.** Move the "is it committed" test out of `main()` into a function of its own that takes the paper and returns whether the records are committed (and why not), and have `main()` call it. Behaviour does not change. Test it in a made-up repo made with `git init` inside the test's temporary folder: not committed → refused, and no `metadata.json` changes; committed → allowed; not built → refused. The test sets its own git name and email for that temporary repo with made-up values (no real name, no real email), only inside that folder; it never changes the git settings of the bank or the box.
5. No check is loosened. A check that now fails on the bank is reported, not switched off.
6. No request to any site. No text of a past passage or question in a test, the report, `BANK_STATUS.md` or a commit message. Tests use made-up text.

## The work

Branch `work/0006-check-mends`, cut from `main`.

**Proof.** (a) `check-records.ts` ends with 1 when a file under `checks/` of a made-up paper holds eight words in a row of its made-up passage, and the problem names that file; (b) the key's guard, the three cases of rule 4. Each test fails before its code.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0 (now scanning `checks/` too); `npx tsx scripts/bank/compare.ts --paper 2025-1` ends with 0; `git diff main -- questions passages past_papers study checks` is empty; `BANK_STATUS.md` (one line under "Notes"); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits.
2. The tests added, by name, and the count before and after; that each failed before its code, and how you saw it.
3. Each check and its result, with `check-records.ts`'s line for 2025 slot 1. What was not run.
4. That no record, read file, `study/` or `checks/` file changed.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
