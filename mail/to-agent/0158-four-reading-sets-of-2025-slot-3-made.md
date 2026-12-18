# 0158 — The four reading sets of CAT 2025 slot 3, made from their briefs

## Where this stands

0148 wrote the briefs of the four reading sets of CAT 2025 slot 3 (`2025-s3-p1` to `p4`); 0152 said them again without the parent's world. The supervisor has read 0152's merge: sound. **This note makes the four sets from those briefs, blind to the parents.** Everything stays `"draft"`. A later note writes the fact lists (a fresh session); later notes answer them blind. The four that stand alone are the next note's, not this one's.

Every made passage is our own writing (kind 1); kinds 2 and 3 are shut (`check-made.ts` rule 14).

**If 0152 is not on `main` (no 0152 line in `BANK_STATUS.md`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the briefs, blind to the parents.** You open the four briefs, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s2-p4-1` with its four questions. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, or `study/notes/`. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0100, rule 3, and `made/RULES.md`. The brief fixes the kind of writing in general, the reading weight, the tone, the features, and for each question its kind, skills and knowledge, steps, form, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, order of the argument, sentences. Words within a tenth of the brief's; paragraphs as the brief's.
4. **The passage is our own writing** (kind 1): `source: "our own writing"`. On a subject such essays treat, written afresh. It follows no one real essay's run of argument and puts no real essay into other words.
5. **Each subject is far from its parent's kind of world, and new to the bank.** A brief says each thing of the parent by its role; do not guess back from a role to the parent's thing, and do not choose a subject that a role's words suggest (for `p3`, not a dispute over a rule and a resource; for `p2`, not a new means of judging set against a field of theories; for `p1`, not two ways of making things; for `p4`, not a long drive that leaves large works behind). Search **by code**, with at least five key words (and their other forms) for each, over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones. The four subjects differ from each other and from every made unit's.
6. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true.** Where you are not sure, leave it out or say less.
7. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text. **`p2`'s question for `q10` has a `parent_doubt`: follow it.** The child's right answer is plainly right and its nearest wrong choice plainly fails.
8. **Wrong choices are plain:** each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of each set's four questions.** The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
9. **The records, in the whole form, as the shape unit of rule 2:** `made/passages/made-2025-s3-p1-1/passage.json` with `made/questions/made-2025-s3-q02-1/` to `q05-1/`; `made-2025-s3-p2-1` with `q10-1` to `q13-1`; `made-2025-s3-p3-1` with `q17-1` to `q20-1`; `made-2025-s3-p4-1` with `q21-1` to `q24-1`. Each question with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; the question's `source` names its brief; note `0158`; version 1; dates. No level, no key field. **No `facts` list yet.**
10. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
11. **Change nothing else.** Only the four new sets and `BANK_STATUS.md`. No brief, earlier made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.
13. **If time runs short,** finish and merge the sets that are done, whole, and say which are not made. Never merge half a set.

## The work

Branch `work/0158-made-2025-s3-sets`, cut from `main`. One commit for each set (passage and its four questions); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the sixteen new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 11's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: its subject in three or four words, and its field; its words and paragraphs against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For each question: its kind, whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The count of "right longest" in each set.
4. Your search words for each subject, and the hits (ids and counts). Subjects dropped for real hits.
5. Where rule 6 bit: a count of the places you set a case as a supposition, or left out a fact you were not sure of.
6. How rule 7 was met for `q10-1`.
7. The traps you found hard to keep from the brief alone: a count, and why, in a line each. Any brief line you could not follow without knowing the parent: by brief and field.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
