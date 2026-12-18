# 0226 — The brief of `2025-s1-p3` loosened: the moves of its argument, not its cast

## Where this stands

Note 0220 loosened the brief `2024-s1-p3` and wrote the rule into `made/RULES.md`: **a brief names the moves of an argument, not its cast** (the planning chat, on the owner's behalf, 18 Dec, 10:02 pm, entry 13). The planning chat then asked for the live sets to be looked at for the same fault. The supervisor's look found four whose made passage stands one for one with its parent's world. **The first is `made-2025-s1-p3-2`:** its passage keeps the parent's own kind of world (an art form and a new way of making it), only in another branch of that art.

This note loosens that set's brief, as 0220 did for `2024-s1-p3`. **A later note makes the set again** from the loosened brief, on another walk of life. **The live set `made-2025-s1-p3-2` stays live and untouched** in this note: its questions are true, and it goes out only when its remake is validated. Do not make or change any unit.

**If 0220 is not on `main` (a 0220 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open:** `made/RULES.md` whole; the brief `made/briefs/2025-s1-p3.json`; the brief `made/briefs/2024-s1-p3.json` (as 0220 left it, for the shape of a loosened brief); the parent's passage and questions in our own records (`passages/`, `questions/`: `2025-s1` passage 3 and questions 12 to 15) with our own solutions; `study/`. **You never open** `made/passages/`, `made/questions/`, `checks/made/`, a kept page (`past_papers/raw/`, `past_papers/raw-keys/`), any explanation or key page, or the `mailbox` branch.
3. **Rewrite the brief in place,** `made/briefs/2025-s1-p3.json`, same shape and same keys; `note` becomes `"0226"`. Git keeps the old one.
4. **What stays exactly:** the kind, skills, knowledge, form and `parent` of each of the four questions; each trap's `parent_choice` and `fault`; `words`, `paragraphs`, `tone`; the count of features and their order (each feature still carries the question it holds).
5. **What is loosened, in every field:** each thing of the parent is said by the **move** it makes in the argument, so loosely that the run could be told of a trade, a sport, a kitchen, a court, a craft or a public service as well as of an art. In particular:
   - `kind_of_writing`: at most 20 words; no "art", "art form", "artist", "work of art", "sculpture", "painting", "music" or other word that fixes the passage in the arts. Say how the text moves (for example: a defence of a new way of doing a thing, answering the doubts raised against it).
   - **No cast.** Not "artists", "critics", "the old masters" or a named school or figure. Say what the move needs: who doubts, what the doubt is, how the text answers it. How many persons, if any, and what they are, is the maker's.
   - `reading_weight`: the weight and the count of hard words only; no images named.
   - `asks`, `right_answer`, `steps`, `trap`: the same loosening. Keep each line exact about how the answer and each trap stand to the text. Where a question turns on a word in context, say what kind of word and what the context does to it, not the parent's word or its world.
6. **The test, the brief read whole** (`made/RULES.md`, the line of note 0220): read the brief through. Then write down, in your scratch folder only, three walks of life far from the arts in which the whole run could be told (one line each). If you cannot find three, the brief is still too close: loosen again. Put the three in the report, as kinds of world only (three or four words each).
7. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) ends with 0 over all briefs. A brief that fails it is written again, not nudged word by word.
8. **Change nothing else.** Only `made/briefs/2025-s1-p3.json` and `BANK_STATUS.md`. `made/RULES.md` is not touched (its line is in already). No made unit, other brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0226/`, never in `/tmp`. Run `tsx` from the repo root.
9. **Never pipe `npm test` into another command** in a gate run. No text of the parent in `BANK_STATUS.md`, a commit message or the report.

## The work

Branch `work/0226-brief-2025-s1-p3-loosened`, cut from `main`. One commit for the brief; then `BANK_STATUS.md` (one line, counts only).

**The proof, before the change:** run the brief check of `check-made.ts` on the old brief (it passes: the old brief broke no rule by code; this is a rule of meaning). Say so; nothing is to fail first. Rule 4 is proved by code after the change: a small script in `scratch-0226/` that compares the old brief (from git) and the new, field by field, for rule 4's fields, and ends with 0 only if all are equal.

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the count of briefs: unchanged); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` would write 0 files (say the counts of active, validated, draft); `git diff main --stat` shows only rule 8's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For the brief: each field changed, by name, and in a few words what kind of word went (for example "an arts word", "a person of the cast", "an image"), never the parent's words. `kind_of_writing` word count before and after.
3. That rule 4's fields are unchanged, checked by code (say how).
4. Rule 6's three kinds of world.
5. That you opened nothing rule 2 forbids, plainly said.
6. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
