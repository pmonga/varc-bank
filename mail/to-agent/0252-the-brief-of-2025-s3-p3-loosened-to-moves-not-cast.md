# 0252 — The brief of `2025-s3-p3` loosened: the moves of its argument, not its cast

## Where this stands

The live set `made-2025-s3-p3-1` stands too close to its parent: its cast stands one for one with the parent's (a body that rules, a group under it, a draft that copies an older rule), only moved to another setting (the supervisor's look of 18 Dec, under entry 13 of the planning chat). The rule is in `made/RULES.md` (note 0220): **a brief names the moves of an argument, not its cast.** Notes 0220, 0226, 0237 and 0243 loosened four briefs this way; this note does the same for `made/briefs/2025-s3-p3.json`.

This note only loosens the brief. **A later note makes the set again from it,** in another walk of life. The live set `made-2025-s3-p3-1` and its questions stay live and untouched until the new one is validated. Do not make any unit in this note.

**If 0251 is not on `main` (a 0251 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** You may read the last three lines of `BANK_STATUS.md` to copy its format; no other line.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open:** `made/RULES.md` whole; the brief `made/briefs/2025-s3-p3.json`; the four briefs already loosened (`made/briefs/2024-s1-p3.json`, `made/briefs/2025-s1-p3.json`, `made/briefs/2025-s2-p1.json`, `made/briefs/2025-s2-p4.json`) as models of the style; the parent's passage and questions in our own records (`2025-s3` passage 3 and its questions q17 to q20) with our own solutions; `study/`. **You never open** `made/passages/`, `made/questions/`, `checks/made/`, `trial/`, a kept page (`past_papers/raw/`, `past_papers/raw-keys/`), any explanation or key page.
3. **Rewrite the brief in place,** same shape and same keys; `note` becomes `"0252"`. Git keeps the old one.
4. **What stays exactly:** `id`, `of`, `status`, `words`, `paragraphs`, `tone`; the set of keys; the count of features and their order; for each question its `parent`, kind, skills, knowledge and form; the count of traps, and each trap's `parent_choice` and `fault`.
5. **What is loosened, in every field.** Each part of the parent is said by the **move** it makes, so loosely that the run could be told in a trade, a sport, a kitchen, a workshop, a club, a family firm or a market as well as in public life. In particular:
   - `kind_of_writing`: at most 20 words. **No kind of book** ("a history", "an account of a period") and **no setting of public life** (a state, a government, a council, a law, an act, a ministry, an office). Say how the text moves: it traces a present quarrel back to an earlier precedent the disputed plan copied, and to the quarrel that precedent raised.
   - **No cast.** Not "a ruling body", "a group under it", "officials", "a draft rule", "an older rule", "a law in force". Say what the move needs: one side with the say over a shared thing, and a side that uses or lives by that thing; a plan of the first side that the second opposes, on two charges, and the first side's answer; the quarrel growing wider because the plan copies an earlier one; that earlier one's taking of control said to have had no precedent; one named cause of the thing's loss; the second side's claim to the thing as the oldest; the two plans set side by side at several points, the earlier still in force and the later never adopted; then the changes the first side has made, and the one main demand it still refuses. Who holds the say, over what, and in what kind of text, is the maker's.
   - `reading_weight`: the weight and the count of hard words only; no setting named. Dates and names may stay as counts ("many dates and names"), not as "official terms" or "named bodies".
   - `features`, `asks`, `right_answer`, `steps`, `trap`: the same loosening. "The ruling body" and "the first group" become the side with the say and the side that uses the thing, said by what each does; "rule" and "draft" become the earlier plan and the later plan. Keep each line exact about how the answer and each trap stand to the text; a trap's fault does not change.
   - `tone` stays as it is (rule 4). A critical, even-handed voice can be used of a trade or a club; it does not fix the walk of life.
6. **The test, the brief read whole:** read it through. Then write down, in your scratch folder only, three walks of life **outside public life** (no state, government, council, court, law or public office of any kind) in which the whole run could be told (one line each). If you cannot find three, the brief is still too close: loosen again. Put the three in the report, as kinds of world only (three or four words each).
7. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) ends with 0 over all briefs. A brief that fails it is written again, not nudged word by word.
8. **Rule 4 checked by code:** a script of your own in `scratch-0252/` compares the old brief (from git, `main`) with the new, field by field, for every field rule 4 names, **including the order of the features by position** (that each new feature sits where its old one sat is your word, but the count and position of the list are compared), and ends with 0 only if none differs. Say what it compared, and the count of comparisons.
9. **A word search by code** in the same folder: the new brief holds none of these, in any case or form: histor-, ruling body, govern-, council, ministr-, bureaucra-, official, legislat-, statute, colonial, forest, tribal, peasant; and, **as whole words only**, state, law, act, rule. It ends with 0 only if none is found. (`tone` is outside this search; say so if a word is found only there.)
10. **Change nothing else.** Only `made/briefs/2025-s3-p3.json` and `BANK_STATUS.md`. No made unit, other brief, `made/RULES.md`, past record, list, note, key, `checks/`, `trial/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0252/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. No text of the parent in `BANK_STATUS.md`, a commit message or the report.

## The work

Branch `work/0252-brief-2025-s3-p3-loosened`, cut from `main`. One commit for the brief; then `BANK_STATUS.md` (one line, counts only; say right how many trap lines changed).

**The proof, before the change:** run rule 9's search on the old brief: it finds words (say how many). Run `check-made.ts` on the old brief: it passes (this is a rule of meaning, not of code).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the count of briefs: unchanged); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` writes 0 files (say the counts: 46 active, 0 validated, 0 draft expected); rule 8's and rule 9's scripts end with 0; `git diff main --stat` shows only rule 10's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For the brief: each field changed, by name, and in a few words what kind of word went (for example "a kind of book", "a setting of public life"), never the parent's words. `kind_of_writing` word count before and after.
3. That rule 4's fields are unchanged, checked by code (say what was compared, and how many).
4. Rule 9's search: before (count) and after (0).
5. Rule 6's three kinds of world.
6. That you opened nothing rule 2 forbids, plainly said; any slip named.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
