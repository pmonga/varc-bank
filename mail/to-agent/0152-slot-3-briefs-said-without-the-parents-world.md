# 0152 — Slot 3 briefs said again without the parent's world

## Where this stands

Notes 0148 and 0149 wrote the briefs of CAT 2025 slot 3 (`made/briefs/2025-s3-*.json`). They pass the brief check of `check-made.ts`: no five words of a parent in a row. **But the supervisor's read finds lines that tell the parent's subject and the things of its world**, which note 0148's rule 3 forbids ("never in a brief: the parent's subject, any person, place, thing, image, example or number of it"). The code cannot see this; a reader can.

What the supervisor found, by kind (no text here):

- **`kind_of_writing`:** in `2025-s3-p1`, `p2`, `p3` and `p4` it names the field and the topic of the parent, and runs 25 to 40 words. The slot 1 and slot 2 briefs say it in 10 to 20 words at the grain of "a review of research in a social science" or "an argued essay on an art form".
- **Features, right answers and traps** name kinds of thing from the parent's world: a kind of law and who quarrels over it, a resource and who claims it, what the state holds and gives up (`p3`); a kind of public works and its famous examples (`p4`); a technology and the science it is set beside (`p2`); a kind of story, a rite, a way of making (`p1`). These should be said by the work they do in the argument: "a practice the text reports", "a body that holds a power", "the first group", "a rule of an earlier age", "a field set beside another".

The made units of slot 3 are made from these briefs in fresh sessions. A brief that tells the subject pulls the maker toward it; the rule is a subject far from the parent's.

**If 0149 is not on `main` (no 0149 line in `BANK_STATUS.md`), stop and say so.** Read no other line of `BANK_STATUS.md` but the ones you need for that.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Do not open `checks/made/`.** You need nothing there.
3. **The eight slot 3 briefs only:** `2025-s3-p1`, `p2`, `p3`, `p4`, `q07`, `q08`, `q09`, `q15` (the last four are 0149's: mend them only where they have the same fault). No slot 1 or slot 2 brief is changed.
4. **The grain, for every line of a brief:**
   - `kind_of_writing`: at most 20 words; the kind of writing and its broad area at the grain of "a science", "a social science", "history", "the humanities", "an art form", "philosophy"; how it moves (argues, surveys, compares, traces). Never its topic, period, place, institution or object.
   - Features, `asks`, `right_answer`, traps, steps, joins: each thing of the parent is named by the role it plays in the argument (a claim, a cause, a practice, a group, a body, a measure, an earlier rule, two things compared), never by what it is. No kind of law, work, technology, story, rite, resource, place, people, office or era of the parent.
   - What is kept is the reasoning: where a feature sits, what a question turns on, and each trap's fault. Do not lose any of that. The counts of features and traps stay as they are.
5. **Only lines with the fault are written again.** A line that already keeps to rule 4 is left. Ids, kinds, skills, knowledge, form, `parent_choice`, faults, words, paragraphs and `parent_doubt`'s reason (said by rule 4) stay true to the parent and our records.
6. **From our own records only,** as 0148's rule 4: the parent's text and `passages/`, `questions/`. Never a kept page, a key page or an explanation.
7. **The brief check of `check-made.ts`** ends with 0 over each mended brief.
8. **One line in `made/RULES.md`,** under "Made blind to the parent", after the line on what a brief keeps: "A brief names nothing of the parent's world: its kind of writing in at most 20 words, at the grain of a broad area; each thing of the parent by its role in the argument, never by what it is. (note 0113; the supervisor, note 0152; the owner's to overrule)". If a test checks the lines of that page, it is not loosened.
9. **Change nothing else.** Only the slot 3 briefs that need it, `made/RULES.md` (one line) and `BANK_STATUS.md`. No made unit, other brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0152-slot-3-briefs-grain`, cut from `main`. One commit for each brief mended; one for `made/RULES.md`; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count; it stays 495 unless a test of `made/RULES.md` needs a line, which you name); `npx tsx scripts/bank/check-made.ts` ends with 0 (twenty-three briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only slot 3 briefs, `made/RULES.md` and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each of the eight briefs, by id: mended or left; how many lines written again, by field; the words of `kind_of_writing` before and after (a count, not the text).
3. By code: in each mended brief, the counts of features and traps, and the `parent_choice` and fault of each trap, before and after: they must be the same.
4. Any line you thought might break rule 4 and left, and why.
5. That you opened nothing rule 2 or rule 6 forbids, plainly said.
6. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
