# 0248 — `made-2025-s2-q20-2` made again as `made-2025-s2-q20-3`, its stem naming the example

## Where this stands

The draft set `made-2025-s2-p4-2` (note 0244; fact list 0245) was read blind by sessions 30 and 31 (notes 0246, 0247). On `made-2025-s2-q18-2`, `q19-2` and `q21-2` the record and both readers agree, and both are sure. On `made-2025-s2-q20-2` (what the example in the last paragraph shows) both readers keyed the record's answer, but **both were "not sure", for the same reason:** the stem points to "the example in the last paragraph", and that paragraph goes on, after "Moreover", to a further point that one wrong choice restates. A reader who counts that sentence as part of the example sees two true choices. The supervisor, reading it before the records, found the same doubt. A set is validated whole, so the set waits on this one question.

`made/RULES.md`: a question a reader marks not sure is made again, not mended; it gets a new id and may keep any part of the old unit that rested on no doubt. The precedent is note 0215 (one question of a draft set made again; the set lists the new one).

**The supervisor's ruling (decided, the owner's to overrule):** `q20` is made again as `made-2025-s2-q20-3`.
- **Only the stem's words that point to the example change.** In place of "the example in the last paragraph", the stem names the example by what it holds: the four riders of the morning rush (the cleaner, the courier, the visitor and the tenant), in your own short words. The stem keeps its other words, and still ends so that each choice completes it.
- **The four choices word for word.** The trap of the wrong choice on the riders asked a year later stays as the brief has it (a point the text makes, in the next sentence, brought in with an adding word): with the example named by its four riders, that sentence plainly stands outside it.
- **The passage is not changed.** Its other three questions are not changed.

**If 0247 is not on `main` (a 0247 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made/questions/made-2025-s2-q20-2/` is not on `main`, or is not `"draft"`, or if the set `made-2025-s2-p4-2` is anything but `"draft"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2025-s2-p4.json`; the set `made-2025-s2-p4-2` (passage, its four questions and their records, its fact list); `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/`, a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, `study/notes/`, or any other made unit. The live set `made-2025-s2-p4-1` and its questions `made-2025-s2-q18-1` to `q21-1` are not opened. If any program prints a sentence of a past paper to you, stop and say so.
3. **The stem.** As the ruling. Then read all four choices again as a doubting reader would: the answer stays one two careful readers agree on, sure; each wrong choice is plainly wrong, and the one on the riders a year later can no longer be read as part of what is named. Say in a line for each wrong choice why it cannot be taken. If a choice is still defensible, write the stem's words again; if you cannot, stop and say so.
4. **The answer does not move,** and the right choice's place is set by `made.ts` for the new id, as every choice's. The rule on the longest right choice (`check-made.ts` 6) still holds for the set.
5. **The solution and its records** (`solution.json`, `css.json`) are written again only where they speak of how the example is found or named (for example the first step, `entry_point`, `rests_on`, the `why_wrong` of the choice on the year-later asking); everything else word for word. The `wrong` list and traps still match the choices; the traps' `parent_choice` and `fault` do not change. The number of steps does not change.
6. **The records,** in the whole form, as the old unit: `made/questions/made-2025-s2-q20-3/`. `status: "draft"`; `made: "written by AI"`; `source` as the old unit's; family as before; note `0248`; version 1; dates. `"passage": "made-2025-s2-p4-2"`.
7. **The passage's record:** in `made/passages/made-2025-s2-p4-2/passage.json`, the `questions` list names `made-2025-s2-q20-3` in place of `q20-2`, in the same place; `version` +1, `updated`. Nothing else of it changes: not its text, not its fact list. **If any claim of the fact list rests on the stem's words, stop and say so;** the supervisor expects none.
8. **The old question is taken out,** in a commit of its own, before the new one is added. Git keeps it. `checks/made/` is not changed.
9. **`check-made.ts` ends with 0,** with the closeness check. A unit that fails is written again, not nudged until it passes.
10. **Change nothing else.** Only the old question out, the new question in, the passage's `questions` list, version and date, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0248/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report:** blind sessions read them.

## The work

Branch `work/0248-s2q20-again`, cut from `main`. One commit takes out the old question; one adds the new one and the passage's list; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the new question and not the old (do not save the sheet in the repo; say how many items it holds); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file (say its counts); `git diff main --stat` shows only rule 10's files; by code, the passage text and the four choices' words are the old word for word, and the stem differs only in the words of the ruling; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The stem: what changed, in a few words of your own (no answer); the count of words out and in.
3. For each wrong choice, in a line, why a doubting reader could not take it (no text of the passage, no answer).
4. The solution: which lines changed, and why.
5. How sure you are of the answer.
6. That the fact list was not touched, and whether any claim rested on the stem.
7. That you opened nothing rule 2 forbids, plainly said.
8. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
