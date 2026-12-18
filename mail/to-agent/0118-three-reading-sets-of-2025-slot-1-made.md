# 0118 — Three reading sets of 2025 slot 1, made from their briefs

## Where this stands

0113 wrote five briefs: the reading sets `2025-s1-p2`, `2025-s1-p3`, `2025-s1-p4`, and the questions that stand alone `2025-s1-q10`, `2025-s1-q17`. **This note makes the three reading sets only,** from their briefs, blind to the parents. Everything stays `"draft"`. Later notes write each passage's fact list (a fresh session) and answer the sets blind twice.

**The supervisor's ruling on 0113's two asks (decided, the owner's to overrule):** `check-made` rule 2 stays as it is. A parent that is not validated, is on the list for a person, was re-solved after its key, or (standing alone) was not solved "sure" gets **no made child for now**. So `2025-s1-q01`, `q10`, `q17`, `q24` wait; the briefs of q10 and q17 stay as they are, unused. Why: a made question copies its parent's logic, and a parent whose answer two readers might part on is a weak template. The rule is not loosened.

**If `made/RULES.md` is not on `main` with the `"make again"` line of 0115, or `made/briefs/` does not hold the briefs of p2, p3 and p4, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the briefs, blind to the parents.** You open the three briefs, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, those of `made-2025-s1-p1-2` and its four questions. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, or `study/notes/`. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept, from the brief, and what is ours:** as 0100, rule 3. The kind of writing in general, the reading weight, the features, and for each question its kind, skills and knowledge, steps, form and the trap and fault of each wrong choice. Everything else is ours: subject, setting, order of the argument, sentences. Words within a tenth of the brief's.
4. **The subject is far from the parent's kind of world** and new to the bank. Search **by code**, for your own key words, in `passages/`, `questions/` (the questions that stand alone too), `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones (a word or two). List your search words in the report.
5. **What a passage may say:** as 0100, rule 5 (no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition). **And the owner's fact rule (18 Dec), as `made/RULES.md` has it:** every claim of the real world, in the passage and in every choice, right or wrong, is one you are sure is true. A wrong choice may misread the passage; it may not state a false or doubtful thing of the world as true unless that is the very reason it is wrong. Where you are not sure of a fact, leave it out or say less. A fresh session lists and marks the claims in a later note.
6. **The answer is fixed first; it is one two careful readers agree on.** Each wrong choice is wrong for a reason a student can point to in the text. **Where a brief has a `parent_doubt`, follow it:** the child's right answer is plainly right and its nearest wrong choice plainly fails.
7. **Wrong choices are plain** (the planning chat, 18 Dec): each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of a set's four questions.** The place of the right choice is set by `made.ts` from the id; if it breaks this, change the wording, not the place.
8. **The records, in the whole form, as `made-2025-s1-p1-2`'s are:** `made/passages/made-2025-s1-p<n>-1/passage.json` and `made/questions/made-2025-s1-q<nn>-1/` (the parent question's number) with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; `source` names the brief; note 0118; version 1; `source: "our own writing"` on the passage. No level, no key field. No `facts` list yet (the check counts a draft without one).
9. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
10. **Change nothing else.** Only the three passages, their twelve questions and `BANK_STATUS.md`. No brief, earlier made unit, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md` or a commit message.**

## The work

Branch `work/0118-made-2025-s1-p2-p4`, cut from `main`. One commit for each set (passage and its four questions); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs and its sheet holds the twelve new questions; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 10's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; for each question, its kind, its answer's place, whether the right choice is its longest, how sure you are; the closest wrong choice, in a line.
3. Your search words, and the hits of the subject you chose (ids and counts).
4. Where rule 5 bit: a count of the places you set a case as a supposition, or left out a fact you were not sure of.
5. The traps you found hard to keep from the brief alone: a count, and why, in a line each.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
