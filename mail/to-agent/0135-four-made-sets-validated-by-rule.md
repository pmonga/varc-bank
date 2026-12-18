# 0135 — The four sets made again, "validated" where the rule holds

## Where this stands

Note 0125 put the rule for a made unit's `"validated"` into `check-made.ts` (rule 8; `made/RULES.md` says it): every other rule passes; a fact list with no doubted claim kept; each question answered by at least two blind sessions, every one giving the record's answer and every one `"sure"`, read from the blind files themselves; a set whole or not at all. 0125 set the set `made-2025-s1-p1-3` and four units that stand alone `"validated"` by it.

Since then four sets were made again and read: `made-2025-s1-p2-2`, `made-2025-s1-p3-2`, `made-2025-s1-p4-2` (blinds 7 and 8 answered them) and `made-2025-s2-p1-5` (blinds 8 and 9). Each has its fact list. The supervisor has answered each of their questions blind from the sheet before reading the records, and read each list (rounds 106 to 110). **This note sets those that meet the rule `"validated"`. It changes no code.**

**If 0134 is not on `main` (`checks/made/blind-9.json`, `compare-9.json` and `readers-8-9.json` exist, by `git ls-tree main checks/made/` only, and `BANK_STATUS.md` has a 0134 line), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Found by the check, not by hand.** For each of the four sets, set it `"validated"` as 0125 did and run `check-made.ts`. If it fails for that set, put the set back to `"draft"` and say which part of the rule it fails and for which question. Never change a blind file, a compare, a fact list, an answer or the code to make a set pass.
3. **The change, for a set that passes:** its passage and its four questions, `status: "validated"`, `version` +1, `updated` (the passage has no `review`). In each question's `metadata.json` `review`, one entry: by `"supervisor"`, note `"0135"`, on the date, what: `"validated: fact list holds no doubted claim; blinds <n>,<m> agree and sure; the supervisor's read"`, with the blind numbers that answered that question. Nothing else of the record changes.
4. **The supervisor expects all four to pass.** If a blind was `"not sure"` or differs on any of their questions, that set stays `"draft"`; list it by its question id and the blind number. Do not open a made question's text for this; the check's output and the blind files' `answer` and `sure` are enough.
5. **The units already validated** (`made-2025-s1-p1-3`, `made-2025-s1-q11-4`, `made-2025-s1-q16-3`, `made-2025-s1-q18-2`, `made-2025-s1-q19-4`) are not touched. Say that the check still passes them.
6. **Change nothing else.** Only the records of rule 3 and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
7. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.** `"active"` is never set: it needs the owner's word.

## The work

Branch `work/0135-made-validated-2`, cut from `main`. One commit for the status changes; then `BANK_STATUS.md` (one line, counts only: units validated, units left draft, made units validated in all, made units draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 6's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. Each set set `"validated"`, by id, with the blind numbers that carried each of its questions. Each set left `"draft"`, by id, with the rule part and question id it fails.
3. That the five units validated before still pass.
4. Counts: made units validated, made units draft, in all.
5. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
