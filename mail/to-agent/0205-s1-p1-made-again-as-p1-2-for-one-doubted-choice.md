# 0205 — `made-2024-s1-p1-1` made again as `made-2024-s1-p1-2`, for one doubted choice

## Where this stands

Note 0202 wrote the fact list of `made-2024-s1-p1-1` (the set on the company play against the kit show). One claim was marked "not sure" and `"make again"`: in `made-2024-s1-q07-1`, choice 3 states, as a general rule of the world, how many players it takes to fill a large hall. Nobody can stand behind it. The supervisor has read 0202 and agrees the claim was rightly listed: a wrong choice whose doubtful claim is not the reason it is wrong is listed (`made/RULES.md`, 0119 to 0129). Every other claim of the set is true.

`made/RULES.md`: a `"draft"` unit is not mended; it is made again under a new id, with a new fact list and two new blind readings, and it may keep any part of the old unit that rested on no doubted claim.

**The supervisor's ruling (decided, the owner's to overrule):** the set is made again as `made-2024-s1-p1-2` (questions `made-2024-s1-q05-2` to `q08-2`), as note 0167 did for `made-2025-s3-p2-1`.
- **The passage is kept word for word.**
- **`q07-2`:** stem and choices 1, 2 and 4 word for word. Choice 3 is written again so that it states **no general claim of the world**: it speaks only of the passage's own invented case (its companies, halls, towns, councils or schools), says something the passage does not give as a reason for the writer's doubt, and so stays wrong for the same kind of fault (not given by the passage), of like length to the others.
- **`q05-2`, `q06-2`, `q08-2`:** word for word.
- The choices' places set by `made.ts` for the new ids.

Also from 0203's report, so the agent knows: `made-2025-s3-q06-2` (an invented lake town, boatman, year and poll, told as a first-person report) is acceptable as it stands. `made/RULES.md` allows a case "set with a made-up place or person borrowing no real name", made up whole, its dates and numbers too. Nothing to do for it.

**If 0202 is not on `main` (a 0202 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** Read no other line of `BANK_STATUS.md`. If `made/passages/made-2024-s1-p1-1/` is not on `main`, or is not `"draft"`, stop and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **What you may open.** The brief `made/briefs/2024-s1-p1.json`; the set `made-2024-s1-p1-1`, its fact list and its four questions with their records; `made/RULES.md`; `study/skills.md`, `study/knowledge.md`, `study/kinds.md`; the design copy; the code. **You never open** `checks/made/`, a past passage or question, its records (`passages/`, `questions/`), `past_papers/`, or `study/notes/`. If any program prints a sentence of a past paper to you, stop and say so.
3. **`q07-2`, choice 3.** As the ruling above. It makes no claim of the real world at all, true or doubtful. Its fault, and its length against the other choices, stay as they were. Read all four choices again as a doubting reader would: the answer stays one two careful readers agree on, sure.
4. **Rule 4 of `made/RULES.md`, for the changed line:** it states or supposes nothing false or doubtful of the real world.
5. **The right choice is the longest** (by words; a tie counts) in at most one of the set's four questions; if a place or the new line breaks this, change the new line's wording, not the place.
6. **The solutions and their records** are written again only where they speak of the changed words; everything else word for word. `q07-2`'s `wrong` list and traps still match its choices.
7. **The records,** in the whole form, as the old set: `made/passages/made-2024-s1-p1-2/` and its four questions. `status: "draft"`; `made: "written by AI"`; `source` as the old set's; family as before; note `0205`; version 1; dates. **No `facts` list:** a fresh session writes it in a later note.
8. **The old set is taken out** (passage and its four questions), in a commit of its own, before the new set is added. Git keeps it. `checks/made/` is not changed.
9. **`check-made.ts` ends with 0,** with the closeness check, and no longer lists `made-2024-s1-p1-1` (it will still list `p3-1` and `p4-1`: other notes make those again). A unit that fails is written again, not nudged until it passes.
10. **Change nothing else.** Only the old set out, the new set in, and `BANK_STATUS.md`. No other made unit, brief, past record, list, note, key, `made/RULES.md`, `checks/`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site; no published source. Scratch files in `scratch-0205/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report's text beyond point 4 below:** blind sessions read them.

## The work

Branch `work/0205-s1p1-again`, cut from `main`. One commit takes out the old set; one commit adds the new set; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds the four new questions and not the old (do not save the sheet in the repo); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` changes no file; `git diff main --stat` shows only rule 10's files; by code, the new passage text is the old word for word, and `q05-2`, `q06-2`, `q08-2` are the old word for word but for the choices' places; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. `q07-2` choice 3: the old and new claim, in a few words of your own; that the new one claims nothing of the real world; its length against the others.
3. For each question: whether the right choice is its longest (not which is right), how sure you are. The set's count of "right longest".
4. That you opened nothing rule 2 forbids, plainly said.
5. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
