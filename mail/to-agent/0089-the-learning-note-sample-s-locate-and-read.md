# 0089 — The learning note, the sample: one skill, `S-locate-and-read`

## Where this stands

Every paper is solved and keyed. The lists are proposed (0086) and wait on the planning chat. This is step 6 of the bank (the design copy, section 2): **a learning note for each skill. This note writes the first one only, as the sample.** The planning chat reads it before any other is written. **Stop after it.**

The skill is `S-locate-and-read`: 287 questions use it, 241 as their first way, and 0086 proposes to keep it as it is. If the lists change, this note's skill does not.

The shape of a learning note is not decided. This note proposes one; the planning chat decides it.

**If 0088 is not on `main`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **What a learning note holds** (the design copy, section 5), as pieces a message can show one at a time:
   1. **The idea,** in a few plain lines (no more than six).
   2. **What she must know for it:** the knowledge entries the skill rests on (`K-question-stems`, `K-choice-faults`, from `study/skills.md`), each by id with a line or two in our words of what she needs from it here.
   3. **Two or three worked examples, easiest first.** Each: a short passage, a question, four choices, the answer, the steps of the skill in order, and for each wrong choice, one line saying why it is wrong and which fault of `K-choice-faults` it is.
   4. **The usual mistakes,** drawn from the traps of our past records (rule 4).
   5. **One to try:** a short passage, a question, four choices; its answer and steps kept in a field of their own, apart from what she sees first.
3. **The short passages are our own writing,** written in this note. 120 to 220 words each. Not on the subject of any past passage, and not a past passage rewritten. No sentence of a past passage, question or choice; nothing from any site. **No eight words in a row** of any passage or question of the bank, or of a kept key page. A passage cut from a published source is not used (that waits on a lawyer, the design copy, section 6).
4. **The usual mistakes, by a rule.** Take the questions whose first way uses `S-locate-and-read`, in sorted order of id, and read every twentieth (the 1st, 21st, 41st, and so on): their `css.json` traps and `solution.json` wrong-choice lines. Group what pulled the solver or would pull a student (for one: the choice that matches the words but not the sense of the lines). Each mistake is written in our words, with the count of the read questions it was seen in. Name the ids read in the report. **Only our own records are read for this:** no kept page, no key page, no explanation of any site.
5. **The answers must be ones two careful readers agree on.** The wrong choices are wrong for a reason a student can see in the passage, not by a fine shade. Where you are not sure of an example, write another.
6. **The form:** `study/notes/S-locate-and-read.json`, one file, its pieces in the order of rule 2, each piece its own entry with a `kind` (`idea`, `know`, `example`, `mistakes`, `try`). It opens with `"status": "a proposal, until the planning chat decides it"`, the skill's id, and the note number. Write in the file's head, in a short `shape` line, what you propose and why, if you would shape it otherwise.
7. **A check by code, written now and run on every note after:** `scripts/bank/check-notes.ts` (with `--skill <id>`, or all notes). It ends with 1 when: a piece is missing or out of order; there are fewer than two or more than three examples; an example or the try has not four choices, or not one answer among them, or a wrong choice with no line; a passage is outside 120 to 220 words; an id named is not on `study/skills.md` or `study/knowledge.md`; the skill's own knowledge entries are not all in `know`; **any eight words in a row** of a passage or question of the bank sit in the note. A test first, failing before the check, on a made-up note of your own (`tests/bank_made_up.ts` style): one sound note, and one for each fault above. No test is loosened or removed.
8. **Change nothing else.** No record, list, key, compare, config or `past_papers/` change. `study/skills.md`, `study/knowledge.md` and the proposal files of 0086 are not touched. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched.
9. **Scratch files in a folder of your own named for this note, never in `/tmp`.** Run `tsx` from the repo root only. No request to any site.

## The work

Branch `work/0089-learning-note-sample`, cut from `main`. One commit for the test, one for `check-notes.ts`, one for the note, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count rises by the new tests); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `git diff main --stat` shows only the check, its test file(s), `study/notes/S-locate-and-read.json` and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The note: how many pieces; the examples, each with its passage's subject in three or four words, its word count, its answer, and how sure you are; the same for the try.
3. The usual mistakes: the ids read (rule 4), and each mistake in one line with its count.
4. The shape: what you propose, and anything you would change in rule 2.
5. The tests: that they failed before the check and pass after; the count before and after.
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
