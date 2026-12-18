# 0159 — The four standing-alone questions of CAT 2025 slot 3, made from their briefs

## Where this stands

0149 wrote the briefs of the four questions of CAT 2025 slot 3 that stand alone: `2025-s3-q07` (odd one out), `2025-s3-q08` (summary), `2025-s3-q09` (a sentence placed in a gap), `2025-s3-q15` (summary). 0152 said `q08` and `q15` again without the parent's world. **This note makes the four units from those briefs, blind to the parents.** Everything stays `"draft"`. A later note writes the fact lists (a fresh session); later notes answer them blind.

Every made passage is our own writing (kind 1); kinds 2 and 3 are shut (`check-made.ts` rule 14).

**If 0152 is not on `main` (no 0152 line in `BANK_STATUS.md`), stop and say so.** This note does not wait for 0158: if 0158's sets are on `main`, your subjects differ from theirs too.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the briefs, blind to the parents.** You open the four briefs, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s1-q18-2` (odd one out), `made-2025-s2-q17-1` (a summary) and `made-2025-s1-q11-4` (a gap). **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, or `study/notes/`. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0100, rule 3, and `made/RULES.md`. The brief fixes the kind, the sentences and words, how the lines join, skills and knowledge, steps, form, what is asked, how the right answer stands, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, sentences. Words within a tenth of the brief's.
4. **The text is our own writing** (kind 1): `source: "our own writing"`. Written afresh; it follows no real essay's run and puts none into other words.
5. **Each subject is far from its parent's kind of world, and new to the bank.** A brief says each thing of the parent by its role; do not guess back from a role to the parent's thing. `q15`'s brief carries its argument in the terms of its own field: **your `q15` is not on what a belief, knowing or the mind is**; it keeps only the shape (a point, a second point, a case the second allows, a reason and its result, a conclusion). `q08`'s is not a choice between an old way and a common one by a buyer. Search **by code**, with at least five key words (and their other forms) for each, over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones. The four subjects differ from each other and from every made unit's.
6. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true.** Where you are not sure, leave it out or say less.
7. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
8. **The summaries (`q08`, `q15`):** wrong choices plain, each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of all the bank's standing-alone questions with choices.** Count it by code on `main` before you start and say the count; if it is already one, neither new summary has its right choice longest. A gap's choices tie and are not counted. The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
9. **The gap (`q09`):** as note 0108, rule 5. Set the sentence in **every** gap; each but one fails on a mark in the text. The sentence cannot serve as a summing-up of any later part. Its `wrong` list weighs each gap.
10. **The odd one out (`q07`):** the four that belong make one paragraph, each tied to another by a mark a student can point to (a word that points back, a pair of themes, a turn that needs what comes before). The odd sentence is on the same broad topic, plain and of like length, and no tie of the four needs it. Try it in every place of the paragraph and say why it fits none. Each of the brief's traps on a sentence that belongs is kept: a reader may take it for the stray, for the brief's reason, but its tie holds. `solution.json` holds the four kept sentences in order beside the answer.
11. **The records, in the whole form, as the shape units of rule 2:** `made/questions/made-2025-s3-q07-1/`, `q08-1/`, `q09-1/`, `q15-1/`, each with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; the question's `source` names its brief; note `0159`; version 1; dates. No level, no key field. **No `facts` list yet.**
12. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
13. **Change nothing else.** Only the four new units and `BANK_STATUS.md`. No brief, earlier made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
14. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0159-made-2025-s3-alone`, cut from `main`. One commit for each unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the four new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 13's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each unit: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For `q08` and `q15`: whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The count of "right longest" over all standing-alone questions with choices, before and after.
4. For `q09`: for each gap other than the answer, the kind of mark that rules it out. For `q07`: for each place the odd sentence was tried, the kind of mark that rules it out; for each trap, the tie that holds.
5. Your search words for each subject, and the hits (ids and counts). Subjects dropped for real hits.
6. Where rule 6 bit: a count of the places you set a case as a supposition, or left out a fact you were not sure of.
7. The traps you found hard to keep from the brief alone: a count, and why, in a line each. Any brief line you could not follow without knowing the parent: by brief and field.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
