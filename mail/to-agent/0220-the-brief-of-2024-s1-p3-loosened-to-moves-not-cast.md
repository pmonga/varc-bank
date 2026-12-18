# 0220 — The brief of `2024-s1-p3` loosened: the moves of its argument, not its cast

## Where this stands

The made set `made-2024-s1-p3-2` (questions `made-2024-s1-q15-2`, `q16-3`, `q17-2`, `q18-2`) is in draft. Its questions are sound, but **the planning chat, on the owner's behalf (18 Dec, 10:02 pm), finds its passage is its parent told in costume:** another school of scholars doing the same things, each figure standing one for one for a figure of the parent. The owner's words are "totally different in context"; the same kind of world is the same context, invented or not.

The planning chat's ruling: **a brief names the moves of an argument, not its cast.** "A practice once sure of itself now borrows; its picture of the person it serves is doubted; a repair gains one thing and loses another" can be told of a trade, a sport, a kitchen, a court. **If a brief lists a leading figure, a named model and a named mender of the parent's kind, the brief is too close: loosen it.**

This note loosens that one brief, and writes the rule into `made/RULES.md`. **Note 0221 then makes the set again from the loosened brief,** on a subject from another walk of life, and takes out `p3-2`. Do not make any unit in this note.

**If 0215 is not on `main` (a 0215 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open:** `made/RULES.md` whole; the brief `made/briefs/2024-s1-p3.json`; the parent's passage and questions in our own records (`passages/`, `questions/`: `2024-s1` passage 3 and questions 15 to 18) with our own solutions; `study/`. **You never open** `made/passages/`, `made/questions/`, `checks/made/`, a kept page (`past_papers/raw/`, `past_papers/raw-keys/`), any explanation or key page.
3. **Rewrite the brief in place,** `made/briefs/2024-s1-p3.json`, same shape and same keys; `note` becomes `"0220"`. Git keeps the old one.
4. **What stays exactly:** the kind, skills, knowledge, form and `parent` of each of the four questions; each trap's `parent_choice` and `fault`; `words`, `paragraphs`; the count of features and their order (each feature still carries the question it holds).
5. **What is loosened, in every field:** each thing of the parent is said by the **move** it makes in the argument, so loosely that the run could be told of a trade, a sport, a kitchen, a court, a craft or a public service as well as of a learned field. In particular:
   - `kind_of_writing`: at most 20 words; no "field", "social science", "scholar", "discipline" or other word that fixes the passage in learning. Say how the text moves: a practice once sure of itself, now borrowing; its picture of those it serves doubted; a repair credited and then faulted.
   - **No cast.** Not "a leading figure", "a named scholar", "members of the field", "the field's textbook figure", "an account". Say instead what the move needs: a case that shows the practice's proud age, going out and taking nothing in; the practice's picture of the person it serves (or works on), with a term of the practice's own that a question asks about; a later repair that adds one thing and drops another the text calls vital. How many persons, if any, and what they are, is the maker's.
   - `reading_weight`: the weight and the count of hard words only; no images named (drop "of war and empire"; say "some figurative language" if you must).
   - `asks`, `right_answer`, `steps`, `trap`: the same loosening. "Field" becomes "the practice"; "a named scholar's approach" becomes "the repair"; "borrowed term" becomes "the practice's term for its picture of the person it serves". Keep each line exact about how the answer and each trap stand to the text.
6. **The test, the brief read whole** (`made/RULES.md`, note 0190, and the new rule below): read the brief through. Then write down, in your scratch folder only, three walks of life far from learning in which the whole run could be told (one line each). If you cannot find three, the brief is still too close: loosen again. Put the three in the report, as kinds of world only (three or four words each).
7. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent) ends with 0 over all briefs. A brief that fails it is written again, not nudged word by word.
8. **`made/RULES.md`: add one line,** beside the line of note 0190 (a made-up case made up whole), in the file's own style: *A brief names the moves of an argument, not its cast. A brief that lists a leading figure, a named model and a named mender of the parent's kind is too close, and is loosened. A made passage set in the same kind of world as its parent, doing the same things (another school of scholars for a school of scholars), is the same context, invented or not; it is made again. (the planning chat, on the owner's behalf, 18 Dec 2026, 10:02 pm, entry 13; note 0220)* No other line of `RULES.md` changes. No check by code is added for it: it judges meaning.
9. **Change nothing else.** Only `made/briefs/2024-s1-p3.json`, `made/RULES.md` and `BANK_STATUS.md`. No made unit, other brief, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0220/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. No text of the parent in `BANK_STATUS.md`, a commit message or the report.

## The work

Branch `work/0220-brief-2024-s1-p3-loosened`, cut from `main`. One commit for the brief; one for `made/RULES.md`; then `BANK_STATUS.md` (one line, counts only).

**The proof, before the change:** run the brief check of `check-made.ts` on the old brief (it passes: the old brief broke no rule by code; this is a rule of meaning). Say so; nothing is to fail first.

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the count of briefs: unchanged); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For the brief: each field changed, by name, and in a few words what kind of word went (for example "a learning word", "a person of the cast", "an image"), never the parent's words. `kind_of_writing` word count before and after.
3. That rule 4's fields are unchanged, checked by code (say how).
4. Rule 6's three kinds of world.
5. The `RULES.md` line added, as written.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
