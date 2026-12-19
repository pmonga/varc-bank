# 0237 — The brief of `2025-s2-p1` loosened: the moves of its argument, not its cast

## Where this stands

The live set `made-2025-s2-p1-5` stands too close to its parent: its passage is the parent told in costume, the same kind of world with each part standing one for one for a part of the parent (the supervisor's look of 18 Dec, under entry 13 of the planning chat). The rule is already in `made/RULES.md` (note 0220): **a brief names the moves of an argument, not its cast.** Notes 0220 and 0226 loosened two briefs this way; this note does the same for `made/briefs/2025-s2-p1.json`.

This note only loosens the brief. **A later note makes the set again from it,** on a subject from another walk of life. The live set `made-2025-s2-p1-5` stays live and untouched until the new one is validated. Do not make any unit in this note.

**If 0236 is not on `main` (a 0236 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** You may read the last three lines of `BANK_STATUS.md` to copy its format; no other line.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open:** `made/RULES.md` whole; the brief `made/briefs/2025-s2-p1.json`; the two briefs already loosened (`made/briefs/2024-s1-p3.json`, `made/briefs/2025-s1-p3.json`) as models of the style; the parent's passage and questions in our own records (`2025-s2` passage 1 and questions 1 to 4) with our own solutions; `study/`. **You never open** `made/passages/`, `made/questions/`, `checks/made/`, `trial/`, a kept page (`past_papers/raw/`, `past_papers/raw-keys/`), any explanation or key page.
3. **Rewrite the brief in place,** same shape and same keys; `note` becomes `"0237"`. Git keeps the old one.
4. **What stays exactly:** `id`, `of`, `status`, `words`, `paragraphs`, `tone`; the set of keys; the count of features and their order; for each of the four questions its `parent`, kind, skills, knowledge and form; the count of traps, and each trap's `parent_choice` and `fault`.
5. **What is loosened, in every field.** Each part of the parent is said by the **move** it makes, so loosely that the run could be told of a trade, a sport, a kitchen, a workshop, a public service or a firm as well as of living things. In particular:
   - `kind_of_writing`: at most 20 words. No word that fixes the passage in nature or in a science of living things ("adaptation", "nature", "creature", "species", "evolution", "researchers" as the cast). Say how the text moves: something gives up a costly part that looks like a loss; the text calls it unavoidable and gives reasons; a test is said to show two traits are not linked; a likely use of something is given after a first guess was set aside.
   - **No cast.** Not "the creature", "its relatives", "a researcher". Say what the move needs: the thing that changed; others of its kind that still do the old way (an unstated premise rests on them); a test, and a conclusion drawn from it by someone the text quotes; a first guess set aside by a test; a harm explained elsewhere in the text that the thing escapes. How many persons, if any, and what they are, is the maker's.
   - `reading_weight`: the weight and the count of hard words only ("technical" may stay; no field named).
   - `features`, `asks`, `right_answer`, `steps`, `trap`: the same loosening. Keep each line exact about how the answer and each trap stand to the text; a trap's fault does not change.
6. **The test, the brief read whole:** read it through. Then write down, in your scratch folder only, three walks of life **outside the study of living things** in which the whole run could be told (one line each). If you cannot find three, the brief is still too close: loosen again. Put the three in the report, as kinds of world only (three or four words each).
7. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) ends with 0 over all briefs. A brief that fails it is written again, not nudged word by word.
8. **Rule 4 checked by code:** a script of your own in `scratch-0237/` compares the old brief (from git, `main`) with the new, field by field, for every field rule 4 names, and ends with 0 only if none differs. Say what it compared.
9. **Change nothing else.** Only `made/briefs/2025-s2-p1.json` and `BANK_STATUS.md`. No made unit, other brief, `made/RULES.md`, past record, list, note, key, `checks/`, `trial/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0237/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. No text of the parent in `BANK_STATUS.md`, a commit message or the report.

## The work

Branch `work/0237-brief-2025-s2-p1-loosened`, cut from `main`. One commit for the brief; then `BANK_STATUS.md` (one line, counts only).

**The proof, before the change:** run `check-made.ts` on the old brief (it passes: the old brief broke no rule by code; this is a rule of meaning). Say so; nothing is to fail first.

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the count of briefs: unchanged); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` writes 0 files (say the counts: 46 active expected); rule 8's script ends with 0; `git diff main --stat` shows only rule 9's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For the brief: each field changed, by name, and in a few words what kind of word went (for example "a word of nature", "a person of the cast"), never the parent's words. `kind_of_writing` word count before and after.
3. That rule 4's fields are unchanged, checked by code (say what was compared).
4. Rule 6's three kinds of world.
5. That you opened nothing rule 2 forbids, plainly said; any slip named.
6. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
