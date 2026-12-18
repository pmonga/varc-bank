# 0095 — A sample of our own sets: two reading sets and four questions that stand alone

## Where this stands

Step 7 of the bank (the design copy, sections 2 and 6): our own passages and questions, made from the past ones. The planning chat (18 Dec 2026) asks for **a small sample, as a proposal:** two reading sets, each on a passage of our own writing of CAT's length and weight, on another subject than its parent's, with four questions; and four questions that stand alone, one of each kind: order, odd one out, place, summary. **Nothing is fetched and no published source is used.** Each is answered blind by two fresh sessions in later notes (0096, 0097); a question two readers do not agree on is made again, not mended. **Everything here stays `"draft"`.** The shape of a made record is a proposal: the planning chat reads it.

**This note does not wait on 0092 to 0094.** If `main` is not at or after 0091, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/for-a-person.ts --check`, `npx tsx scripts/bank/check-notes.ts`, and `check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **The parents, by a rule, not by choice.** Only a past unit whose every question is `"validated"`, none on `checks/for-a-person.json`, and none re-solved after its key. Papers newest first (2025 slot 1, slot 2, slot 3, 2024 slot 1, ...), then by id.
   - **Reading sets:** the first passage in that order with exactly four questions, all as above; and the first such passage of **another paper**. Two parents.
   - **Standing alone:** for each of `order-sentences`, `odd-one-out`, `place-sentence`, `summary`, the first question of that kind in that order that is as above and `"sure"`. Four parents.
   - Name the six in the report, and how many units you passed over before each and why (counts only).
3. **What is kept from the parent, and what is changed** (the design copy, section 6). **Kept:** the kind; the skills and knowledge of the first way; the number of steps on the shortest way; the form (four choices, or typed); and **the trap of each wrong choice** (each of ours names the parent's wrong choice whose trap it carries, and its fault). **Changed wholly:** the subject, the setting, the wording. **No sentence of the parent's passage, question or choices**; no eight words in a row of any passage or question of the bank, of a learning note, or of a kept key page.
4. **The passages are our own writing,** written in this note. A reading passage: the same kind of writing as the parent's (its passage record says it), within 15% of its word count by code, with a like number of paragraphs and a like weight of reading. **Its subject is not the parent's, not that of any past passage, and not that of any learning note's passage.** A standing-alone question's paragraph or sentences: its parent's length, within 15%, and the same kind of joins (the pointing words, the connectives) doing the same work. Nothing from any site; no published source.
5. **The answer is fixed first.** Then the choices: one right; each wrong one built on its parent's trap. The answer is one two careful readers agree on: a wrong choice is wrong for a reason a student can see in the passage, not by a fine shade. Where you are not sure, make it again.
6. **The place of the right choice is set by code:** a small program of your own (`scripts/bank/made.ts`, or a name you say) sets each made question's choice order (for a typed order, the labels of its sentences) by a fixed rule from its id, so the answer's place is not ours to pick. **In each reading set, the right choice is the longest (by words; a tie counts) in at most one of its four questions; the same across the standing-alone questions that have choices.** If the code's place breaks this, change the wording, not the place.
7. **The records, in the whole form, as the past ones are kept** (the design copy, section 4), under a folder of its own: `made/passages/<id>/passage.json` (its text; its subject, kind of writing, how its argument runs part by part, its tone, in our words; word counts by code) and `made/questions/<id>/` with `question.json`, `solution.json` (the answer; every way, shortest first, with skills and knowledge; a line for each wrong choice), `css.json` (as the past ones, with the trap of each wrong choice) and `metadata.json`: `status: "draft"`; how it was made (`"written by AI"`); **its family** (the parent's id); the note; version; dates. **No level. No key field** (we wrote it). Ids: `made-<parent id>-1` (say so if you would name them otherwise).
8. **A check by code, written now and run on every made unit after:** `scripts/bank/check-made.ts`. It ends with 1 when: a record is missing or a field is empty; the parent is not there or not as rule 2; the kind, the first way's skills or knowledge, or the form differ from the parent's; a wrong choice names no parent choice or no fault; a passage is outside 15% of its parent's words; the right choice is the longest in more than one question of a set (rule 6); the place of a right choice is not what `made.ts` gives; the status is not `"draft"`; **any eight words in a row** of a passage or question of the bank, or of a learning note, sit in a made file. Tests first, on a made-up bank of your own: one sound unit, and one for each fault. No test loosened or removed.
9. **A blind sheet for 0096 and 0097:** `scripts/bank/made-blind.ts` prints, for every made unit, only the passage (or a standing-alone question's text), each question, and its choices or that it is typed. Nothing else: no answer, way, wrong line, trap, family or parent id. A test, as 0092's for the notes.
10. **The shape of a made record is a proposal.** Write in the report what you would change and why.
11. **Change nothing else.** No past record, list, note, key, `past_papers/` or config change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.

## The work

Branch `work/0095-made-sample`, cut from `main`. One commit for the tests, one for `made.ts`, `check-made.ts` and `made-blind.ts`, one for each made unit (six), then `BANK_STATUS.md` (one line, counts only: **no answer of a made question in it or in a commit message**, since the blind sessions read both).

**The gate.** `npm run types`; `npm test` (the count rises); `npx tsx scripts/bank/check-made.ts` ends with 0; `made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only `made/`, the three programs, their tests and made-up bank, and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The six parents, by year, slot and number (or passage), and the units passed over before each, as counts.
3. For each made unit: its subject in three or four words (and its parent's kind of writing); its words against its parent's; for each question, its kind, its answer's place, whether the right choice is its longest, and how sure you are; which wrong choice is the closest, in a line.
4. How each wrong choice keeps its parent's trap: a count of the ones you found hard to keep, and why, in a line each.
5. The shape of a made record: what you propose to change.
6. The tests; the count before and after. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
