# 0092 — The learning notes of `M-stated-detail`: three notes, and the check made stricter

## Where this stands

The sample learning note (0089, `S-locate-and-read`) was read by the planning chat (18 Dec 2026). **Its shape stands,** with four changes (below). The notes are now written **a module at a time.** `M-stated-detail` is first. Its skills: `S-locate-and-read`, `S-untangle-stem`, and the habit `S-eliminate` (taught once here). So this note writes **three notes:** it rewrites `S-locate-and-read` to the new rules, and writes `S-untangle-stem` and `S-eliminate` new.

A later note (0093) has each example and each one to try answered blind by a fresh session. A note is "validated" only after that. **Here every note is `"draft"`.**

**If 0091 is not on `main` (`S-eliminate` under `## Habits` in `study/skills.md`), stop and say so.**

## The four changes to the shape (the planning chat, 18 Dec)

1. **The last example of a note is at CAT's grade,** with one close wrong choice. **The one to try is no easier than the last example.**
2. **A usual mistake may be a misread question,** not only a wrong choice.
3. **The right choice is not the longest by habit.** In 0089, the right choice was the longest in three or four of its four questions; a student learns that fast. **By code: in a note's examples and try together, the right choice is the longest (by words; a tie for longest counts) in at most one.**
4. **The first passage may stay short and plain; the last is in the kind of prose CAT uses:** an argument or a writer's view, with some hard words, though still 120 to 220 words. Of 0089's three examples, the third is nearest this; the first two read like a school book.

And one slip of 0089 is mended: its mistake "borrows a word" (fault: twist or reversal) points to example 3, choice 4, whose own line names the fault "outside the text". A mistake must point only at choices that show its fault.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/check-notes.ts`, and `check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **The shape is 0089's** (pieces `idea`, `know`, two or three `example`s, `mistakes`, `try`; each wrong choice with a line and one of the six fault names; the try's answer, steps and wrong lines in `kept_apart`; `shown_in`; a subject for each passage), with the four changes above. Each note says `"status": "draft"`, its skill, `"note": "0092"`, and a `shape` line: "decided by the planning chat, 18 Dec 2026" and anything you would still change.
3. **Each skill has its own routine:** the same steps, in the same order, in every example and in the try of its note. `S-locate-and-read` keeps its five steps. `S-untangle-stem`: say what the turned stem seeks in a plain search before reading a choice; its examples hold turned stems (EXCEPT, not, least, a double turn), one of them at least a double turn or a "least". `S-eliminate`, the habit: a wrong choice is struck by naming its fault; across its examples and try, **each of the six faults is named on at least one wrong choice.**
4. **Know:** each note's `know` holds the knowledge its skill rests on (`study/skills.md`), each with a line or two in our words of what she needs from it here.
5. **The examples, easiest first; the last at CAT's grade** (change 1 and 4), its close wrong choice named as the close one in its line. The try is no easier than the last example. The answers are ones two careful readers agree on: a wrong choice is wrong for a reason a student can see in the passage, not by a fine shade. Where you are not sure of an item, write another.
6. **The passages are our own writing,** written in this note. 120 to 220 words. **Not on the subject of any past passage,** not a past passage rewritten, and **not on the subject of another note's passage** (eleven or twelve passages across the three notes, each its own subject). No sentence of a past passage, question or choice; nothing from any site; no published source. No eight words in a row of any passage or question of the bank, or of a kept key page.
7. **The answers' places are spread:** in a note's examples and try together, no choice id is the answer more than twice.
8. **The usual mistakes, by a rule, from our own records only** (their `css.json` traps and `solution.json` wrong-choice lines; no kept page, no key page, no explanation of any site):
   - `S-locate-and-read`: the same 13 ids 0089 read (every 20th of its 241 first-way questions). Add the misread question where you find it.
   - `S-untangle-stem`: the questions whose first way uses it, sorted by id, every 20th from the 1st.
   - `S-eliminate`: the questions that use it in any way, sorted by id, every 40th from the 1st.
   - Each mistake in our words, with the count of the read questions it was seen in, and its ids. **A mistake that is a misread question** carries the fault name `"misread question"` (allowed in `mistakes` only) and its `shown_in` points to an example whose steps show the stem read rightly. Every other mistake's `shown_in` points only to wrong choices whose line names **the same fault** as the mistake.
9. **`scripts/bank/check-notes.ts`, made stricter.** It ends with 1, besides all it checks now, when:
   1. the status is not `"draft"` or `"validated"` (0093 adds when `"validated"` may stand; here, accept both words);
   2. the right choice is the longest (by words, ties count) in more than one of a note's examples and try;
   3. a choice id is the answer in more than two of them;
   4. a mistake's `shown_in` names a choice whose fault is not the mistake's, or a choice that is not a wrong choice of that example; or a `"misread question"` mistake points to a choice; or a fault name is used in `mistakes` that is neither one of the six nor `"misread question"`;
   5. for `S-eliminate` only: one of the six faults is named on no wrong choice of its examples and try. (Write it so it holds for the habit by its id, not by its words.)
   - A test first for each, on the made-up notes (`tests/notes_made_up.ts`), failing before its check. 0089's test of the old fixed status is **mended to the new rule, not removed**. No test loosened or removed.
10. **A blind sheet for 0093:** `scripts/bank/notes-blind.ts --skill <id>` prints, for each example and the try of the note, **only** its order, its passage, its question and its choices, in the order the note holds them. Nothing else: no answer, steps, wrong lines, faults, `kept_apart`, `shown_in`, mistakes, idea or know. A test: on a made-up note, the sheet holds the passage, question and choices, and none of the answer's field, any `why`, any step, or any string of `kept_apart`.
11. **Change nothing else.** No record, list, key, compare, `checks/`, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.

## The work

Branch `work/0092-notes-stated-detail`, cut from `main`. One commit for the tests, one for `check-notes.ts` and `notes-blind.ts`, one for each note, then `BANK_STATUS.md` (one line, counts only: **no answer of any item in it, nor in a commit message**, since the blind session of 0093 reads `BANK_STATUS.md` and the log).

**The gate.** `npm run types`; `npm test` (the count rises); `npx tsx scripts/bank/check-notes.ts` ends with 0 over all three notes; `notes-blind.ts --skill <id>` runs for each of the three; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only `check-notes.ts`, `notes-blind.ts`, their tests and made-up notes, the three notes and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each note: the pieces; for each example and the try, its subject in three or four words, its word count, its answer, whether the right choice is its longest, and how sure you are; which is the close wrong choice of the last example.
3. For `S-locate-and-read`: which items were kept from 0089 and which were written new.
4. The usual mistakes of each note: the ids read, and each mistake in one line with its count and fault.
5. The tests: which, that they failed first; the count before and after.
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
