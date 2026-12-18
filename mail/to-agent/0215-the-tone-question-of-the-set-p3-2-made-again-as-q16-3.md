# 0215 — The tone question `made-2024-s1-q16-2` made again as `made-2024-s1-q16-3`, for one attitude word

## Where this stands

The set `made-2024-s1-p3-2` (note 0206; fact list 0209) was read blind by sessions 22 and 23. Both readers keyed the record's answer to `made-2024-s1-q16-2` (a tone question), but one was "not sure": the right choice's attitude word may read stronger than the writer's light irony, which a later paragraph softens by welcoming help from other fields. The supervisor, solving it before reading the record, also keyed the record's answer, and also found the word a shade strong. The three wrong choices each fail on content; only the right choice's attitude word is in doubt. A unit needs two blind readings, both sure; and a passage is validated only with all its questions, so the whole set waits on this one.

`made/RULES.md`: a `"draft"` unit is not mended; it is made again under a new id, and it may keep any part of the old unit that rested on no doubt.

**The supervisor's ruling (decided, the owner's to overrule):** `q16` is made again as `made-2024-s1-q16-3`.
- **The stem and choices word for word, but one word:** the attitude word that opens the right choice is changed to one that fits a light, dry irony no more strongly than the passage bears it (a word such as "wry" or "gently mocking": choose, and say why in the solution). What it is about, the rest of that choice, stays word for word.
- **The three wrong choices word for word,** attitude words too: each stays wrong by its content, as now.
- **The passage is not changed.** Its other three questions are not changed.

**If 0211 is not on `main` (a 0211 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made/questions/made-2024-s1-q16-2/` is not on `main`, or is not `"draft"`, or if the set `made-2024-s1-p3-2` is anything but `"draft"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2024-s1-p3.json`; the set `made-2024-s1-p3-2` (passage, its four questions and their records, its fact list); `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/`, a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `study/notes/`, or any other made unit. If any program prints a sentence of a past paper to you, stop and say so.
3. **The one word.** As the ruling. Then read all four choices again as a doubting reader would: the answer stays one two careful readers agree on, sure; each wrong choice stays plainly wrong by its content; and no wrong choice's attitude word now fits the passage better than the right one's, said in the solution.
4. **Length.** The right choice is not the longest (by words; a tie counts as longest), as in the old unit. If the new word breaks this, choose another word, not another place.
5. **The solution and its records** are written again only where they speak of the attitude word; everything else word for word. The `wrong` list and traps still match the choices.
6. **The records,** in the whole form, as the old unit: `made/questions/made-2024-s1-q16-3/`. `status: "draft"`; `made: "written by AI"`; `source` as the old unit's; family as before; note `0215`; version 1; dates. The choices' places set by `made.ts` for the new id.
7. **The passage's record:** in `made/passages/made-2024-s1-p3-2/passage.json`, the `questions` list names `made-2024-s1-q16-3` in place of `q16-2`, in the same place; `version` +1, `updated`. Nothing else of it changes: not its text, not its fact list. **If any claim of the fact list is the right choice's attitude word or rests on it, stop and say so;** the supervisor expects none, as an attitude word claims nothing of the world.
8. **The old unit is taken out,** in a commit of its own, before the new one is added. Git keeps it. `checks/made/` is not changed.
9. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails is written again, not nudged until it passes.
10. **Change nothing else.** Only the old question out, the new question in, the passage's `questions` list, version and date, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0215/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0215-s1q16-again`, cut from `main`. One commit takes out the old question; one adds the new one and the passage's list; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the new question and not the old (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 10's files; by code, the stem, the passage text, the wrong choices and the right choice but its first word or two are the old word for word but for the choices' places; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The old and new attitude word, said as a kind of tone in your own words (not which choice is right); why the new one fits better.
3. That each wrong choice is still wrong by content, and none fits the tone better; how sure you are.
4. Whether the right choice is the longest (not which is right).
5. That the fact list was not touched, and whether any claim rested on the word.
6. That you opened nothing rule 2 forbids, plainly said.
7. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
