# 0172 — Two standing-alone questions of CAT 2025 slot 1 made from their briefs: `q10` and `q17`

## Where this stands

Note 0165 let a standing-alone question whose parent was solved "not sure" be made, if its brief says in `parent_close` what made the parent close. It gave that field to two briefs that were ready: `2025-s1-q10` (a summary) and `2025-s1-q17` (odd one out, typed answer). **This note makes the two units from those briefs, blind to the parents.** Both stay `"draft"`. A later note writes their fact lists (a fresh session); later notes answer them blind.

Every made passage is our own writing (kind 1); kinds 2 and 3 are shut (`check-made.ts` rule 14).

**If 0171 is not on `main` (no 0171 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** (Blind sessions 14 and 15 must read a sheet of four questions; these two units would join it.) **If `made/questions/made-2025-s1-q10-*` or `made-2025-s1-q17-*` already exists on `main`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **You work from the briefs, blind to the parents.** You open the two briefs, `made/RULES.md`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, the code, and, for the shape of the records only, `made-2025-s2-q17-1` (a summary) and `made-2025-s1-q18-2` (odd one out). **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, or `study/notes/`. Running `check-made.ts` is fine: it prints ids and numbers. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept from the brief, and what is ours:** as note 0159, rule 3, and `made/RULES.md`. The brief fixes the kind, the sentences and words, how the lines join, skills and knowledge, steps, form, what is asked, how the right answer stands, and the trap and fault of each wrong choice. Everything else is ours: subject, setting, sentences. Words within a tenth of the brief's.
4. **`parent_close`: not close in the same way.** Each brief says, by role, the two choices (or sentences) a careful reader could part on in the parent, and why. Your unit keeps the trap the brief names, but the right answer must stand clear of it on a mark a student can point to in the text. Before you write, say in a line of your own (in your scratch file, and in the report) what mark settles it in your unit. If you cannot make it clear, do not make the unit; say so.
5. **The text is our own writing** (kind 1): `source: "our own writing"`. Written afresh; it follows no real essay's run and puts none into other words.
6. **Each subject is far from its parent's kind of world, and new to the bank.** A brief says each thing of the parent by its role; do not guess back from a role to the parent's thing. Search **by code**, with at least five key words (and their other forms) for each, over `passages/`, `questions/`, `study/notes/` and `made/`, printing ids and counts only, never text. Choose a subject with no hit, or only passing ones. The two subjects differ from each other and from every made unit's.
7. **What a text may say** (`made/RULES.md`): no invented study, finding, figure, quotation or person presented as real; a case the text needs is plainly a supposition, or set with a made-up place or person borrowing no real name. **Every claim of the real world, in the text and in every choice, right or wrong, is one you are sure is true.** Where you are not sure, leave it out or say less.
8. **The answer is fixed first;** one two careful readers agree on, sure. Each wrong choice is wrong for a reason a student can point to in the text.
9. **The summary (`q10`):** wrong choices plain, each as plain and as likely as the right one, of like length, saying nothing odd. **If the paragraph states its purpose or conclusion in so many words, the right choice carries it** (the planning chat, 18 Dec, entry 11). **The right choice is the longest (by words; a tie counts) in at most one of all the bank's standing-alone questions with choices.** Count it by code on `main` before you start and say the count; if it is already one, the right choice of `q10-1` is not the longest. A gap's choices tie and are not counted. The place of the right choice is set by `made.ts` from the id; if it breaks a rule, change the wording, not the place.
10. **The odd one out (`q17`):** as note 0159, rule 10. The four that belong make one paragraph, each tied to another by a mark a student can point to. The odd sentence is on the same broad topic, plain and of like length, and no tie of the four needs it. Try it in every place of the paragraph and say why it fits none. Each of the brief's traps on a sentence that belongs is kept, but its tie holds. `solution.json` holds the four kept sentences in order beside the answer.
11. **The records, in the whole form, as the shape units of rule 2:** `made/questions/made-2025-s1-q10-1/` and `made/questions/made-2025-s1-q17-1/`, each with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; family = the parent's id; the question's `source` names its brief; note `0172`; version 1; dates. No level, no key field. **No `facts` list yet.**
12. **`check-made.ts` ends with 0, with the closeness check** and its rule 12 (`parent_close`). A unit that fails it is written again from the brief, not nudged word by word.
13. **Change nothing else.** Only the two new units and `BANK_STATUS.md`. No brief, earlier made unit, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0172/`, never in `/tmp`. Run `tsx` from the repo root.
14. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0172-made-2025-s1-q10-q17`, cut from `main`. One commit for each unit; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the two new questions and no others (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 13's files; merge to `main` with a merge commit; push.

If the draft sheet holds more than the two new questions (that is, `made-2025-s3-p2-2` is still draft), say so; it is not a fault of this note.

## In your report

1. Merged or not; the commits.
2. For each unit: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; how sure you are.
3. For each: the line of rule 4, the mark that settles what made the parent close.
4. For `q10`: whether the right choice is its longest (not which choice is right), and the closest wrong choice's fault, in a line. The count of "right longest" over all standing-alone questions with choices, before and after.
5. For `q17`: for each place the odd sentence was tried, the kind of mark that rules it out; for each trap, the tie that holds.
6. Your search words for each subject, and the hits (ids and counts). Subjects dropped for real hits.
7. Where rule 7 bit: a count of the places you set a case as a supposition, or left out a fact you were not sure of.
8. Any brief line you could not follow without knowing the parent: by brief and field.
9. That you opened nothing rule 2 forbids, plainly said.
10. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
