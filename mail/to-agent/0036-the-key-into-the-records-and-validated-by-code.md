# 0036 — The second site's key into each record, and "validated" set by code

## Where this stands

After 0031 and 0032, `past_papers/keys/` holds a key file (`2iim`, not official) for eleven solved papers, and `checks/<paper>/key-compare.json` sets it beside our answers: 264 questions, 230 agree, 34 differ, 0 no key; of the "sure", 201 agree. **If 0032 is not merged on `main`, stop and say so.**

Today a record's `metadata.key` holds only the first site's mark (`from: "the kept page"`), and `check-records.ts` (rule 9) allows "validated" only when the solve is "sure" and `metadata.key` agrees. So the 2iim key cannot validate anything yet. The planning chat's rule stands as it is: **"validated" only when a sure solve and the key agree, or a person settled it.** This note puts the 2iim key into the record and sets "validated" by code where that rule holds. It decides nothing about the 34 that differ: they stay as they are, for a later note.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site. No kept key page is opened** (`past_papers/raw-keys/`). This note reads only `past_papers/keys/*.json` and our records. No explanation is read.
3. **The shape stays as it is.** `metadata.key` keeps its four fields: `value`, `from`, `official`, `agrees_with_ours`. No field is added.
4. **Which key a record holds:**
   - Where the paper has a key file and it keys the question: `value` = the 2iim key; `from` = `"2iim"`; `official` = `false`; `agrees_with_ours` = by code (`agrees` in `records.ts`).
   - Else, as today: the read file's key (`from: "the kept page"`), or all empty.
   - **Where the first site's mark and the 2iim key both exist and differ:** do not choose. Stop for that paper, write nothing for it, and list the question. (0032 found all 9 marks agree; this rule is for later papers.)
   - The first site's mark is not lost: it stays in the read file and in `key-compare.json`.
5. **`check-records.ts`, mended, never loosened:** a record's `metadata.key` must be exactly what rule 4 makes from the key file and the read file. `from` is one of the two names. `agrees_with_ours` is what code finds. Rule 9 (validated) is unchanged in what it asks; it now reads whichever key the record rightly holds.
6. **"Validated", by code, only where rule 9 (a) holds:** the solve is "sure", the record holds a key, and it agrees. Then `status` = `"validated"` and one entry is added to `review`: `by: "code"`, `note: "0036"`, `what: "the 2iim key agrees with a sure solve"`, `on` = the date. `updated` = the date. `version` is raised by one. Nothing else in the record changes.
   - **A "not sure" question that agrees stays "solved"**, with its doubt. A question that differs stays "solved", untouched except its `metadata.key`.
   - No `solution.json`, `css.json`, `question.json` or passage changes. Byte for byte.
   - **A solve written after its key was seen is never validated by code:** the agreement is then not two readings apart. From the next note on, such a solve carries a `review` entry whose `what` is exactly `"re-solved after the key was read"`. The program skips any record with that entry (it stays "solved"), and the check fails a record that has it and is "validated" without an entry by "person". Today no record has it; the test makes one.
7. **One program does rules 4 and 6** (a mend of `scripts/bank/key.ts`, or a new script in `scripts/bank/`; your choice, say which). For a named paper or `--all`. It refuses a paper that fails `check-records --solved`. A second run writes the same bytes.
8. **Tests first,** on a made-up paper in a temporary folder: a 2iim key that agrees with a sure solve → validated, with the one review entry; agrees with a not-sure solve → stays solved; differs → stays solved, `agrees_with_ours` false; no key file → the read file's key, as today; the first site and 2iim differ → refused, nothing written; a sure solve that agrees but has the "re-solved after the key was read" entry → stays solved, and the check fails it if marked validated; the check fails a record whose `metadata.key` is not what the files make, and one marked validated without rule 9; a second run writes the same bytes; no solution, css or question file changes. Each fails before its code. The count never falls.
9. **Run it for the eleven keyed papers.** Then run `key-compare.ts --all` again: its files must come out the same bytes (it does not read status). If not, say why.

## The work

Branch `work/0036-key-into-records`, cut from `main`. The tests, then the code, then the runs (one commit for the records), then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main` (the papers with no key file too); `git diff main --stat -- questions` shows only `metadata.json` files; `git diff main --stat -- passages` is empty; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits; which program you mended or wrote.
2. **One row a paper:** questions; key from 2iim; validated; solved (not sure, agrees); solved (differs). Then the totals. My own count expects 201 validated, 29 not-sure agrees, 34 differs.
3. Any question where the first site and 2iim differ (expected: none).
4. The tests added, by line; the count before and after.
5. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
