# 0199 — The three reading sets of CAT 2024 slot 1, made from their briefs

## Where this stands

CAT 2025 is done: 28 made units are active. CAT 2024 is next (the owner's side, 18 Dec, entries 10 and 12). 0196 wrote the briefs of slot 1's three reading sets that may be parents: `2024-s1-p1`, `p3`, `p4` (`p2` is blocked: one of its questions is on the list for a person). The supervisor has read 0196's merge: sound. **This note makes the three sets from those briefs, blind to the parents.** Everything stays `"draft"`. A later note writes the fact lists (a fresh session); later notes answer them blind.

Every made passage is our own writing (kind 1); kinds 2 and 3 are shut (`check-made.ts` rule 14).

**If 0196 is not on `main` (a 0196 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** This note does not wait for 0197 or 0198.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the briefs, blind to the parents.** You open the three briefs, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s2-p4-1` with its four questions. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, or `study/notes/`. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0100, rule 3, and `made/RULES.md`. The brief fixes the kind of writing in general, the reading weight, the tone, the features, and for each question its kind, skills and knowledge, steps, form, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, order of the argument, sentences. Words within a tenth of the brief's; paragraphs as the brief's.
4. **The passage is our own writing** (kind 1): `source: "our own writing"`. On a subject such essays treat, written afresh. It follows no one real essay's run of argument and puts no real essay into other words.
5. **Each subject is far from its parent's kind of world, and new to the bank.** A brief says each thing of the parent by its role; do not guess back from a role to the parent's thing, and do not choose a subject that a role's words suggest:
   - **`p1`:** not on hand work, crafts or trades set against factory or mass production, nor on old trade bodies with ranks and closed doors, nor on jobs and the economy.
   - **`p3`:** not on economics, nor on any one social science taking from psychology, nor on a model of the reasoning, self-serving person.
   - **`p4`:** not on an animal or a plant brought back from near loss, nor on pests, reserves or conservation.
   - Carry each brief's run of argument into a world plainly other. Search **by code**, with at least five key words (and their other forms) for each, over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones. The three subjects differ from each other and from every made unit's.
6. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. **A made-up case is made up whole: invented means the dates and numbers too** (no real event's years given to an invented one). **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true.** Where you are not sure, leave it out or say less.
7. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
   - **`p4`'s question for `q21` has a `parent_doubt`: follow it.** The child's right choice stretches its superlative plainly past the group the text limits it to; no wrong choice moves a trait to a place other than the one the text gives.
   - **`p3`'s question for `q16` is a `tone` question,** the bank's first made one. The attitude asked for is plain in the line and its paragraph; each wrong attitude fails on a mark a student can point to.
   - **Where a paragraph states its purpose in so many words** (the owner's side, entry 11), the right choice of a question on that part carries that purpose, or the question asks something else.
8. **Wrong choices are plain:** each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of each set's four questions.** The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
9. **The records, in the whole form, as the shape unit of rule 2:** `made/passages/made-2024-s1-p1-1/passage.json` with `made/questions/made-2024-s1-q05-1/` to `q08-1/`; `made-2024-s1-p3-1` with `q15-1` to `q18-1`; `made-2024-s1-p4-1` with `q20-1` to `q23-1`. Each question with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; the question's `source` names its brief; note `0199`; version 1; dates. No level, no key field. **No `facts` list yet.** If `made.ts` or `check-made.ts` does not take a 2024 id, stop and say so; do not change the code in this note.
10. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
11. **Change nothing else.** Only the three new sets and `BANK_STATUS.md`. No brief, earlier made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0199/`, never in `/tmp`. Run `tsx` from the repo root.
12. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.
13. **If time runs short,** finish and merge the sets that are done, whole, and say which are not made. Never merge half a set.

## The work

Branch `work/0199-made-2024-s1-sets`, cut from `main`. One commit for each set (passage and its four questions); then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the twelve new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 11's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each set: its subject in three or four words, and its field; its words and paragraphs against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For each question: its kind, whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The count of "right longest" in each set.
4. Your search words for each subject, and the hits (ids and counts). Subjects dropped for real hits.
5. Where rule 6 bit: a count of the places you set a case as a supposition, or left out a fact you were not sure of.
6. How rule 7 was met for `q21-1` and `q16-1`.
7. The traps you found hard to keep from the brief alone: a count, and why, in a line each. Any brief line you could not follow without knowing the parent: by brief and field.
8. That you opened nothing rule 2 forbids, plainly said.
9. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
