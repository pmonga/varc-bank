# 0100 — The six made again, from the briefs only

## Where this stands

0095 made a sample of our own sets; the supervisor found all six too close to their parents (each followed its parent sentence by sentence), so 0099 took them out, wrote a **brief** of each parent in general words under `made/briefs/`, and added a **closeness check** to `check-made.ts`. **This note makes the six again, from the briefs only.** Everything stays `"draft"`. Two blind sessions follow in later notes; a question two readers do not agree on is made again.

**If 0099 is not on `main` (six files in `made/briefs/`, no unit in `made/questions/`, the closeness check in `check-made.ts`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything.
2. **You work from the briefs, blind to the parents.** You open `made/briefs/`, `study/skills.md`, `study/knowledge.md`, `study/kinds.md`, the design copy, and the code. **You never open** a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `checks/`, `study/notes/`, or anything of 0095's units in git (no `git show`, `git log -p` or diff of `made/`). Running `check-made.ts` is fine: it prints ids and numbers only. If any program prints a sentence of a past paper to you, stop and say so.
3. **What is kept, from the brief** (the design copy, section 6): the kind; the skills and knowledge of the first way; the steps of the shortest way; the form (four choices, or typed); the reasoning features the brief names; **and the trap of each wrong choice** (each of ours names the parent's wrong choice whose trap it carries, and its fault, as the brief gives them). **Everything else is ours:** the subject, the setting, the order of the argument, the sentences.
4. **The subject is far from the parent's kind of world,** not a near twin. A reading set's passage keeps the brief's kind of writing in general (a scholarly history stays scholarly; a piece of popular science stays one), but on a subject of another field. A question that stands alone takes a subject of its own too. To see that a subject is new, you may search `passages/`, `questions/` and `study/notes/` **by code for your own key words**, printing only the ids and counts of hits, never the text. Say in the report what you searched.
5. **What a passage of our own may say** (decided by the supervisor, the owner's to overrule; 0095 asked). **No invented study, finding, figure, quotation or person presented as real.** A passage may argue a view in the writer's own voice; explain what is well and widely known in its field, stated only where you are sure of it; and use a case that is plainly a supposition ("suppose a town ..."). Where the brief's kind of writing leans on experts' words, keep the kind by reporting what a field holds in the writer's voice, not by quotes. If a question needs a result (a test, a finding), set it as a supposition the question reasons about.
6. **The answer is fixed first.** Then the choices: one right; each wrong one built on its trap. The answer is one two careful readers agree on: a wrong choice is wrong for a reason a student can see in the text, not by a fine shade. A wrong choice is a real reading a student might make, never a phrase that is not a reading at all. Where you are not sure, make it again.
7. **The place of the right choice is set by `made.ts`** from the unit's id, as before. **In each reading set, the right choice is the longest (by words; a tie counts) in at most one of its four questions; the same across the standing-alone questions that have choices.** If the code's place breaks this, change the wording, not the place.
8. **The records, in the whole form, as 0095's were** (the design copy, section 4): `made/passages/<id>/passage.json` and `made/questions/<id>/` with `question.json`, `solution.json`, `css.json`, `metadata.json`. `status: "draft"`; `made: "written by AI"`; its family (the parent's id); the note; version 1; dates. No level, no key field. **Ids end in `-2`** (`made-<parent id>-2`), so they are not taken for 0095's. **Two small additions, decided by the supervisor and the owner's to overrule** (0095 proposed them): `passage.json` has `source: "our own writing"`; and a typed question's `solution.json` holds the whole right order (for odd one out, the four kept sentences in order) beside the answer, and `check-made.ts` tests every label of it (a test).
9. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails the closeness check is written again from the brief, not nudged word by word until it passes.
10. **Change nothing else.** No brief, past record, list, note, key, `past_papers/`, `checks/` or config change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.

## The work

Branch `work/0100-made-again`, cut from `main`. One commit for the typed-order test and its check; one for each made unit (six); then `BANK_STATUS.md` (one line, counts only: **no answer of a made question in it or in a commit message**, since the blind sessions read both).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/bank/check-made.ts` ends with 0; `made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only `made/passages/`, `made/questions/`, `check-made.ts`, its test and made-up bank, and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each made unit: its subject in three or four words, and its field; its words against the brief's; its likeness by the check and its shared five-word runs; for each question, its kind, its answer's place, whether the right choice is its longest, and how sure you are; the closest wrong choice, in a line.
3. The traps you found hard to keep from the brief alone: a count, and why, in a line each.
4. Where rule 5 bit: a count of the places you set a result as a supposition, or dropped a detail you were not sure of.
5. That you opened nothing rule 2 forbids, plainly said.
6. The tests, before and after. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
