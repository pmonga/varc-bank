# 0115 — The fact lists of 0111, merged: a doubted claim waits for its unit to be made again

## Where this stands

Note 0111 wrote the fact lists of the six made units, the check and `made/RULES.md`, on the branch `work/0111-fact-lists` (pushed, not merged). Its gate failed, rightly: rule 4 of 0111 (leave a doubted claim standing where a question rests on it) and rule 6 (the check fails a doubted claim kept) cannot both pass. That was the note's fault, not yours. You did right not to loosen the check.

**The supervisor's ruling (decided, the owner's to overrule):**

- **The check stays as strict as the owner asked for every unit that is "validated" or "active":** no claim "not sure" or "false" left standing.
- **A "draft" unit may hold a doubted claim only as a mark that the unit is to be made again:** `"done": "make again"`. It is never "kept". The check passes it on a draft unit, and prints the count with ids, as it prints the units with no list. On a "validated" or "active" unit it fails.
- **A unit is made again, not mended,** in a later note: no text of a unit changes in this note.
- **The fact rule covers wrong choices too.** A wrong choice may say what the passage does not say; it may not state a false or doubtful thing of the real world as true, where that is not the reason it is wrong, because a student reads it and may keep it. The two you named go on their units' lists.

**If `work/0111-fact-lists` is not on `origin`, or `main` has moved past 0111's base in any file of 0111's diff, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts` on `main`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The branch.** `work/0115-fact-lists-merged`, cut from `main`. Merge `origin/work/0111-fact-lists` into it with a merge commit, as it is. Then your changes, on top.
3. **The check (`check-made.ts`, its rule 13).** Tests first, on the made-up bank, each failing before its change:
   - `done` may also be `"make again"`.
   - A claim with `"done": "make again"` and mark `"true"` fails (a true claim needs no remake).
   - A claim marked `"not sure"` or `"false"` with `"done": "make again"` passes on a `"draft"` unit; on a `"validated"` or `"active"` unit it fails.
   - The check prints, as a count with ids, the units that hold a claim to be made again.
   - A claim marked `"not sure"` or `"false"` with `"done": "kept"` still fails, on any unit.
   - Every message names ids and numbers only. No test loosened or removed; no `.skip`, `.only` or `.todo`. The tests of 0111 stay as they are unless one now tests the old list of `done` values, and then it is mended to the new list, said so in the report.
4. **The lists.** Every claim of 0111's lists marked `"not sure"` and now `"kept"` becomes `"done": "make again"`; its mark and why stay. Nothing else of the lists changes, and no unit's text changes.
5. **The two wrong choices.** Add each to its unit's list as a claim of its own, in our own words, with its mark and why, from what you know, and `"done"` by rule 4 (so `"make again"` if not marked true):
   - the wrong choice of the question made from 2025 slot 1 q05, in `made-2025-s1-p1-2` (the account of where a word comes from);
   - the wrong choice of `made-2025-s1-q16-2` (what hair cells are, and the after-effect).
   Then read every other choice of the six units once more, for a wrong choice that states a thing of the world as true. List each one you find the same way. Say the count in the report.
6. **`made/RULES.md`.** Add, each with its source:
   - the fact rule covers wrong choices, as above (the supervisor, note 0115, the owner's to overrule);
   - a draft unit's doubted claim is marked `"make again"`; the unit is made again in a later note; nothing "validated" or "active" holds one (the supervisor, note 0115; the owner's rule of 18 Dec for the second half).
   And settle the five places 0111 found, by these sources:
   - **How many blind readings:** two fresh sessions. Source: the planning chat's entry of 18 Dec, 7 am ("each answered blind by two fresh sessions"), and notes 0095, 0105. Keep the design copy's line written beside it, as it is: the design copy is not changed.
   - **When the fact list is written:** by a fresh session, after the unit is made and before its blind readings; and in any case before "validated". Source: the owner's rule of 18 Dec (before validated); the supervisor, note 0111 (before the blind readings).
   - **What the fact rule covers:** made passages, standing-alone paragraphs and sentences, and choices, right and wrong. Source: the owner's rule of 18 Dec (passages); the supervisor, notes 0111 and 0115 (the rest), the owner's to overrule.
   - **Who gates "validated":** a new kind of work, the planning chat reads a sample first; after that, the supervisor's read is the gate. Nothing "active" without the owner's word. Source: the planning chat's entries of 18 Dec, 7 am and 10 am.
   - **Rule 4 against rule 6 of 0111:** settled by this note.
   No other line changes. Our words only.
7. **The reader page** (`docs/For_the_reader.md`): the line for `facts` gains `"make again"`. Its test, if it has one, follows.
8. **Change nothing else.** Only what 0111's branch holds, the six units' `facts` (no text), `check-made.ts`, its tests and made-up bank, `made/RULES.md`, the reader page and `BANK_STATUS.md`. No `checks/`, brief, past record, list, note, key, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
9. **Never pipe `npm test` into another command** in a gate run. Read its exit code and its count.
10. **No answer of a made question in `BANK_STATUS.md` or a commit message.**

## The work

Branch `work/0115-fact-lists-merged`. One merge commit of 0111's branch; one commit for the tests and the check; one for the lists; one for `made/RULES.md` and the reader page; then `BANK_STATUS.md` (one line, counts only, for 0111 and 0115 together).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0, prints no unit without a list, and prints the units to be made again; `made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the files rule 8 allows; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each of the six units, by id: claims, how many true, not sure, false; how many `"make again"`. The units to be made again, by id.
3. The wrong choices put on the lists: by unit and question, the claim in a few words, its mark. The count from your second read of the choices.
4. `made/RULES.md`: its count of lines, and the lines added or changed.
5. The tests, before and after; each check and its result; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
