# 0094 — The uses of `S-apply-idea` read against its line

## Where this stands

The lists are decided (0091). `S-apply-idea` is kept: "carry an idea of a text to a case it does not name, or to that idea's opposite". 0086's read found one of its three read uses (2017 slot 1 q23) names the case in the passage itself, so its skill there is nearer `S-supported-or-not`. The planning chat (18 Dec 2026): **"One small note reads its 54 uses against its line and moves the ones that do not fit."** This is that note. The learning notes of `M-inference`, where this skill is taught, are written on what it leaves.

**If 0091 is not on `main`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/for-a-person.ts --check`, `npx tsx scripts/bank/check-notes.ts`, and `check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **Which records.** Every question whose `solution.json` names `S-apply-idea` in any way, sorted by id. Count them by code first and say the count (0086 counted 54; 50 of them first way).
3. **The test of fit, one question.** Read the passage, the question and the record's way that names the skill. **Does the question ask her to carry an idea of the passage to a case, an example or a situation the passage does not itself name (or to that idea's opposite)?**
   - **Yes:** it fits. The record is not changed.
   - **No, the case is in the passage** (she matches or checks what the text says of something it names): the way names, in place of `S-apply-idea`, the skill that is the work: most likely `S-supported-or-not` or `S-locate-and-read`; another only if plainly so. If that skill is already in the same way, `S-apply-idea` is simply removed from it.
   - **Not sure:** it is left as it is and listed as "not sure". A record is moved only when the case is plainly in the passage.
4. **What changes in a moved record:** only the skill ids of the way (in `solution.json`, and `css.json` if it names the skill), and if a skill moves, the knowledge of that way only where the new skill rests on knowledge the way does not hold (say which). Version up; a review line naming 0094. **The answer, `sure`, the doubt, the status, the kind and the key fields do not change.** A skill id is not a change of reading.
5. **A list by code:** `checks/apply-idea-read.json`: for each question read, `{id, fits: "yes" | "no" | "not sure", to (the skill it moved to, or null), why (one line, our words, at most 25 words)}`, and the totals. No text of a passage, a question or a choice; ids and our lines only. Then `npx tsx scripts/bank/lists.ts` writes `study/counts.json` again.
6. **A check by code:** `lists.ts --check` (or a small check of its own; say which) ends with 1 when a question that names `S-apply-idea` is missing from `checks/apply-idea-read.json`, or a question marked `"no"` there still names it. A test first, on a made-up bank, failing before the check. No test loosened or removed.
7. **Our own records and the passage only.** No kept page, no key page, no explanation of any site. No eight words in a row of a passage or question in the list or the records (the checks already look).
8. **Change nothing else.** No answer, kind, key, note, list page, `past_papers/` or config change. If the read shows the skill's own line in `study/skills.md` is wrong, do not change it: say so in the report. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.

## The work

Branch `work/0094-apply-idea-read`, cut from `main`. One commit for the test, one for the check, one for the list and the moved records, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count rises); `npx tsx scripts/bank/lists.ts --check` ends with 0, and `lists.ts` run again gives the same bytes; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `npx tsx scripts/bank/for-a-person.ts --check` ends with 0; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the moved records, `checks/apply-idea-read.json`, `study/counts.json`, the check and its test, `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The count read; how many fit, moved, not sure. Of those moved, how many to each skill; whether each was a first way.
3. Each moved and each not-sure question by year, slot and number, with your one line.
4. `S-apply-idea`'s counts after (any, first), and the counts of the skills it moved to.
5. Whether its line in `study/skills.md` still reads right after this, in a line.
6. The tests; the count before and after. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
