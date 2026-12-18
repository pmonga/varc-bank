# 0190 — The brief of `2025-s2-q06` said again, so that it can be read as no real story; `made-2025-s2-q06-1` taken out

## Where this stands

Note 0186 made `made-2025-s2-q06-1` (a summary) from the brief `made/briefs/2025-s2-q06.json`, blind to the parent. Note 0187's fact session said that its made-up story runs very close to one real, well-known history. The supervisor checked: it does. The story follows the parent's own real history step by step (the year, the kind of maker, the aim, the two opposed sets of rules, the simpler copy, the seller, the buyer, what was paid and held back, the seller's tale), with the names changed. That is the parent's world with the nouns changed, which `made/RULES.md` forbids ("on a subject far from the parent's world").

The maker did not open the parent. The brief let it through: each line passed the grain test alone, but **the lines taken together still spell out one known real story**, and a maker can know that story. So the brief is said again, and the unit is taken out. A later note makes it again, blind, as `made-2025-s2-q06-2`.

**If 0189 is not on `main` (no 0189 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The grain test, now on the whole brief as well as each line:** could a maker who reads **all the lines together** tell which real event, history, person or work the parent is about? If so, say the brief again until it cannot. Keep each line at the grain of note 0152 (by role in the argument only). In this brief, at least these carry the parent's story and go, said by role or dropped where a summary can drop them:
   - the thing made named as "the first form of a later, famous one";
   - "two sets of rules, set against each other";
   - the date given as part of the opener's fixed content (a time marker may stay, but no year is fixed by the brief);
   - "a simpler form" sold on, and the buyer that "held back" a share;
   - the later party's own "tale" of making it, as the official story.
   Say instead, for example: "a maker and what they made, and why"; "a sentence of features a summary can drop"; "a sentence that carries the aim"; "a shift in time: a later party takes the work on"; "a sentence on what the later party gained and the maker lost"; "a closer: for a long time the later party's account stood, while the maker and the aim were forgotten". These are examples, not words to copy.
3. **`kind_of_writing`:** at most 20 words, a broad area and how the text moves. It no longer names credit for a work passing to another; say it by how the text moves (for example, an account in order of time of a loss the text ends on).
4. **Keep what the brief fixes:** the kind (summary), sentences and words, the count and work of each join, skills and knowledge, the steps, the form, what is asked, how the right answer stands, each trap's parent choice and fault, and what `parent_close` says made the parent close (the two choices by role, and the mark that settles it). Only words that, with the others, point to the parent's story change. Where a trap or `parent_close` names a detail you drop (the seller's tale, what was held back), say it by role.
5. **From our own records only,** as 0185's rule 4. You may open the parent's record in `questions/` and the brief. **You never open** `past_papers/raw/`, `past_papers/raw-keys/`, any key page or explanation, `checks/made/`, `made/passages/`, `study/notes/`, or any made unit's `question.json` or `solution.json`.
6. **Take out `made/questions/made-2025-s2-q06-1/`,** all four files, by `git rm` (`made/RULES.md`: "the old one is taken out first, and git keeps it"). It is `"draft"`, has no blind reading and was never shown. Before you take it out, confirm by code that its status is `"draft"`; if it is anything else, stop and say so.
7. **One line added to `made/RULES.md`,** under "What a text may say of the world", as it stands here: "- A made-up case is made up whole: it does not retell a real event, history or person's life with the names changed. A brief is read as a whole as well as line by line: its lines together must not spell out one real story. (the supervisor, note 0190; the owner's to overrule)". No other line of `made/RULES.md` changes.
8. **The brief check of `check-made.ts`** ends with 0. A brief that fails is written again in other words, not nudged word by word.
9. **Change nothing else.** Only `made/briefs/2025-s2-q06.json`, the four files of `made-2025-s2-q06-1` taken out, the one line of `made/RULES.md`, and `BANK_STATUS.md`. The brief's `note` stays as it was and no field is added. No other brief, made unit, past record, list, note, key, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0190/`, never in `/tmp`. Run `tsx` from the repo root.
10. **Never pipe `npm test` into another command** in a gate run. Print no made unit's text or answer.

## The work

Branch `work/0190-brief-2025-s2-q06-again`, cut from `main`. Commits: the brief; the unit taken out; the `made/RULES.md` line; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (say the counts of briefs and made units); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The brief: the count of lines (fields or list items) said again; the `kind_of_writing` word count after; which of rule 2's five points you dropped and which you said by role.
3. Your own read, in a line: after the change, can the brief as a whole be read as one real story? If you still think it can, say so plainly.
4. That rule 4's fixed parts are unchanged, and how you checked it (by code: counts of joins, steps and traps; skills, knowledge, form, each trap's parent choice and fault, before and after).
5. That `made-2025-s2-q06-1` was `"draft"` and is taken out; the count of made units before and after.
6. That you opened nothing rule 5 forbids, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
