# 0032 — Our answers and the key compared, by code: every keyed paper

## Where this stands

After note 0031, `past_papers/keys/` holds a key file (from the second site, `2iim`, not official) for each of eleven solved papers: 2022 slots 1 and 2; 2023, 2024 and 2025, all three slots. **If 0031 is not merged on `main`, stop and say so.** If it merged with fewer key files, compare those there are and say which are missing.

The owner's rule (`from-owner.md`, 17 Dec, entry 3, as the planning chat gave it to me): **compare by code, in a note of its own.** For each question: agree, differ, or no key. A question marked "validated" needs my read first, and a question that differs is settled in a later note (the one-question explanation read, two cases). **So this note only counts and lists. No record of ours changes; no status changes; no explanation is read.**

The planning chat also asks (entry 4): our solves lean to choice 4 in some papers. Set the spread of the key's answers beside the spread of ours, paper by paper, so we see whether the lean is the paper's or the solver's.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site. No kept key page is opened** (`past_papers/raw-keys/`): this note reads only our key files in `past_papers/keys/`. No explanation is read, of any question.
3. **The program** (`scripts/bank/key-compare.ts`, or a name of your choosing in `scripts/bank/`): for a named paper, or all papers with a key file, it reads `past_papers/keys/<year>-slot<slot>.json` and each question's `solution.json` (`answer`, `sure`), and, where they exist, `metadata.key.value` (the first site's mark) and the second blind solve (`checks/<paper>/second-solve.json`). It writes `checks/<year>-slot<slot>/key-compare.json` and nothing else:
   - for each question: `id`, `ours`, `sure`, `key` (the 2iim value, or null), `result` (`agree`, `differ` or `no key`), and, where there is one, `second` (the second solve's answer) and `first_site` (the first site's mark, and whether it agrees with the 2iim key);
   - the totals: agree, differ, no key; of the "sure", how many agree and how many differ; of the "not sure", the same;
   - **the spread:** for the questions with four choices, how many times each choice position (1 to 4) is our answer, and how many times it is the key's.
   - A typed answer agrees only if its digits are the same, in the same order (reuse `agrees` in `records.ts`).
   - It refuses a paper whose records do not pass `check-records --solved`. Written in a stable order: a second run writes the same bytes. It changes no record: `solution.json`, `metadata.json`, `css.json`, `question.json` stay as they are, byte for byte.
4. **Tests first,** on a made-up paper in a temporary folder (the way the tests of `compare.ts` and `key.ts` do it): an agree, a differ, a no key, a typed agree and a typed differ (same digits, other order); the totals split by sure and not sure; the spread; a paper not solved is refused; no record file changes. Each fails before its code. The count never falls.
5. **Run it once for each keyed paper.**
6. **Nothing is settled here.** A differ is listed, never changed. A not-sure that agrees stays "solved", with its doubt. No status is set to "validated" in this note.

## The work

Branch `work/0032-key-compare`, cut from `main`. The tests, then the program, then the runs (one commit for the compare files), then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `git diff main --stat -- questions passages` is empty; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. **A table, one row a paper:** questions; agree; differ; no key; of the sure: agree / differ; of the not sure: agree / differ.
3. **The totals over all keyed papers,** the same columns. **First, the three papers of 2025 on their own** (the planning chat asked for these three first), then all.
4. **Every differ, one line each:** paper, number, ours, the key's, our sure, the second solve's answer if there was one. Ids and choice numbers only, no text.
5. **The first site's marks:** for each question that has one, does it agree with the 2iim key? Count, and list any that differ.
6. **The spread,** one row a paper: our 1/2/3/4 and the key's 1/2/3/4. Then a line of your own: do the keys lean where ours lean, paper by paper?
7. The tests added, by line; the count before and after.
8. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
