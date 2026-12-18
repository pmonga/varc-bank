# 0140 — Four units of CAT 2025 slot 2, made from their briefs

## Where this stands

0139 writes four briefs: the reading set `2025-s2-p4` (q18 to q21) and the questions that stand alone `2025-s2-q17` (a summary), `2025-s2-q23` (a sentence placed in a gap), `2025-s2-q24` (an order). **This note makes the four units from those briefs, blind to the parents.** Everything stays `"draft"`. A later note writes the fact lists (a fresh session); later notes answer them blind.

**The planning chat for the owner, 18 Dec, 1:01 pm:** every made passage is our own writing, for now (kind 1). Kinds 2 and 3 are shut. `check-made.ts` rule 14 holds it.

**The supervisor's answer to 0138's question (decided, the owner's to overrule):** yes, a question whose choices are all one word, like `made-2025-s1-q15-2`, is rightly not counted by rule 6. Its length gives nothing away, as with a gap. Nothing changes.

**If 0139 is not on `main` (no 0139 line in `BANK_STATUS.md`, or `made/briefs/` lacks `2025-s2-p4.json`, `2025-s2-q17.json`, `2025-s2-q23.json`, `2025-s2-q24.json`), stop and say so.** If 0139 wrote fewer briefs than these four (rule 2 blocked one), make only those it wrote, and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the briefs, blind to the parents.** You open the four briefs, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s2-p1-5` with its four questions, `made-2025-s1-q16-3` (a summary), `made-2025-s1-q11-4` (a gap) and `made-2025-s1-q19-4` (an order). **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, or `study/notes/`. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0100, rule 3, and `made/RULES.md`. The brief fixes the kind of writing in general, the reading weight, the features, and for each question its kind, skills and knowledge, steps, form, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, order of the argument, sentences. Words within a tenth of the brief's.
4. **The passage is our own writing** (kind 1): `source: "our own writing"`. On a subject such essays treat, written afresh. It follows no one real essay's run of argument and puts no real essay into other words.
5. **Each subject is far from its parent's kind of world, and new to the bank.** Search **by code**, with at least five key words (and their other forms) for each, over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones. The four subjects differ from each other.
6. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true.** Where you are not sure, leave it out or say less.
7. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text. **Where a brief has a `parent_doubt`, follow it:** the child's right answer is plainly right and its nearest wrong choice plainly fails.
8. **Wrong choices are plain:** each as plain and as likely as the right one, of like length, saying nothing odd. **The right choice is the longest (by words; a tie counts) in at most one of the set's four questions, and in at most one of all the bank's standing-alone questions with choices** (today none is counted, so the new summary may be the one; the gap is not counted, as its choices tie). The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
9. **The gap (`q23`):** as note 0108, rule 5. Set the sentence in **every** gap; each but one fails on a mark in the text. The sentence cannot serve as a summing-up of any later part. Its `wrong` list weighs each gap.
10. **The order (`q24`):** as note 0108, rule 4. Try **every** order that keeps the opening and the close plausible; each but one fails on a mark a student can point to. The `wrong` list weighs at least the two nearest orders, each with its mark. `solution.json` holds the whole right order beside the answer.
11. **The records, in the whole form, as the shape units of rule 2:** `made/passages/made-2025-s2-p4-1/passage.json`, `made/questions/made-2025-s2-q18-1/` to `q21-1/`, and `made/questions/made-2025-s2-q17-1/`, `q23-1/`, `q24-1/`, each with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; the question's `source` names its brief; note `0140`; version 1; dates. No level, no key field. **No `facts` list yet:** a fresh session writes it in the next note.
12. **`check-made.ts` ends with 0, with the closeness check.** A unit that fails it is written again from the brief, not nudged word by word.
13. **Change nothing else.** Only the four new units and `BANK_STATUS.md`. No brief, earlier made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
14. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0140-made-2025-s2`, cut from `main`. One commit for the set (passage and its four questions); one for each question that stands alone; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs and its sheet holds the seven new questions (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 13's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each unit: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For each question with choices: its kind, whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The count of "right longest" in the set, and over all standing-alone questions with choices.
4. For `q24`: how many orders you tried, and for each order weighed, the kind of mark that rules it out (one line each, no sentence quoted). For `q23`: for each gap other than the answer, the kind of mark that rules it out.
5. Your search words for each subject, and the hits (ids and counts).
6. Where rule 6 bit: a count of the places you set a case as a supposition, or left out a fact you were not sure of.
7. Any brief with a `parent_doubt`, and how rule 7 was met.
8. The traps you found hard to keep from the brief alone: a count, and why, in a line each.
9. That you opened nothing rule 2 forbids, plainly said.
10. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
