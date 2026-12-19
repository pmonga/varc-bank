# 0243 — The brief of `2025-s2-p4` loosened: the moves of its argument, not its kind of book

## Where this stands

The live set `made-2025-s2-p4-1` stands too close to its parent: it is the parent's own kind of book with the parent's own stance, one part standing for one part (the supervisor's look of 18 Dec, under entry 13 of the planning chat). The rule is in `made/RULES.md` (note 0220): **a brief names the moves of an argument, not its cast.** Notes 0220, 0226 and 0237 loosened three briefs this way; this note does the same for `made/briefs/2025-s2-p4.json`.

This note only loosens the brief. **A later note makes the set again from it,** in another walk of life. The live set `made-2025-s2-p4-1` stays live and untouched until the new one is validated. Do not make any unit in this note.

**If 0242 is not on `main` (a 0242 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** You may read the last three lines of `BANK_STATUS.md` to copy its format; no other line.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open:** `made/RULES.md` whole; the brief `made/briefs/2025-s2-p4.json`; the three briefs already loosened (`made/briefs/2024-s1-p3.json`, `made/briefs/2025-s1-p3.json`, `made/briefs/2025-s2-p1.json`) as models of the style; the parent's passage and questions in our own records (`2025-s2` passage 4 and its questions) with our own solutions; `study/`. **You never open** `made/passages/`, `made/questions/`, `checks/made/`, `trial/`, a kept page (`past_papers/raw/`, `past_papers/raw-keys/`), any explanation or key page.
3. **Rewrite the brief in place,** same shape and same keys; `note` becomes `"0243"`. Git keeps the old one.
4. **What stays exactly:** `id`, `of`, `status`, `words`, `paragraphs`, `tone`; the set of keys; the count of features and their order; for each question its `parent`, kind, skills, knowledge and form; the count of traps, and each trap's `parent_choice` and `fault`.
5. **What is loosened, in every field.** Each part of the parent is said by the **move** it makes, so loosely that the run could be told in a trade, a sport, a kitchen, a workshop, a public service or a firm as well as in a learned book. In particular:
   - `kind_of_writing`: at most 20 words. **No kind of book** ("reference work", "handbook", "opening of a ... work") and **no field of learning** ("humanities", "sciences", "scholarly", "academic", the name of any branch of study). Say how the text moves: it argues for its own way of knowing one thing, by joining two ways that look at it differently.
   - **No cast.** Not "the humanities", "a group of sciences", "the object" of a study. Say what the move needs: one thing known two ways (a measured or counted record of it; the way people meet and feel it), the second held to be as real as the first and set beside it, not in its place; a view the text rejects (the thing is no more than its bare form); others named once in passing; an example in which several kinds of people meet the one thing differently, then an added point. Who speaks, and in what kind of text, is the maker's.
   - `reading_weight`: the weight and the count of hard words only; no field named.
   - `features`, `asks`, `right_answer`, `steps`, `trap`: the same loosening. "Sciences" and "humanities" become the two ways of knowing, said by what each does. Keep each line exact about how the answer and each trap stand to the text; a trap's fault does not change.
   - `tone` stays as it is (rule 4). A grave, persuasive voice can be used of a trade or a sport; it does not fix the walk of life.
6. **The test, the brief read whole:** read it through. Then write down, in your scratch folder only, three walks of life **outside learned study** (no university, no field of research, no reference book) in which the whole run could be told (one line each). If you cannot find three, the brief is still too close: loosen again. Put the three in the report, as kinds of world only (three or four words each).
7. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) ends with 0 over all briefs. A brief that fails it is written again, not nudged word by word.
8. **Rule 4 checked by code:** a script of your own in `scratch-0243/` compares the old brief (from git, `main`) with the new, field by field, for every field rule 4 names, and ends with 0 only if none differs. Say what it compared, and the count of comparisons.
9. **A word search by code** in the same folder: the new brief holds none of these, in any case or form: humanit-, scien-, scholar-, academ-, reference work, handbook, discipline, field of study. It ends with 0 only if none is found. (`tone` is outside this search; say so if a word is found only there.)
10. **Change nothing else.** Only `made/briefs/2025-s2-p4.json` and `BANK_STATUS.md`. No made unit, other brief, `made/RULES.md`, past record, list, note, key, `checks/`, `trial/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0243/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. No text of the parent in `BANK_STATUS.md`, a commit message or the report.

## The work

Branch `work/0243-brief-2025-s2-p4-loosened`, cut from `main`. One commit for the brief; then `BANK_STATUS.md` (one line, counts only; say right how many trap lines changed).

**The proof, before the change:** run rule 9's search on the old brief: it finds words (say how many). Run `check-made.ts` on the old brief: it passes (this is a rule of meaning, not of code).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the count of briefs: unchanged); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` writes 0 files (say the counts: 46 active, 0 validated, 0 draft expected); rule 8's and rule 9's scripts end with 0; `git diff main --stat` shows only rule 10's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For the brief: each field changed, by name, and in a few words what kind of word went (for example "a kind of book", "a field of learning"), never the parent's words. `kind_of_writing` word count before and after.
3. That rule 4's fields are unchanged, checked by code (say what was compared, and how many).
4. Rule 9's search: before (count) and after (0).
5. Rule 6's three kinds of world.
6. That you opened nothing rule 2 forbids, plainly said; any slip named.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
