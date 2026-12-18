# 0155 — Three slot 2 units "validated" by rule, and made "active" in the same note

## Where this stands

Note 0140 made four units from CAT 2025 slot 2: the set `made-2025-s2-p4-1` (passage and questions `made-2025-s2-q18-1` to `q21-1`), and three that stand alone: `made-2025-s2-q17-1`, `made-2025-s2-q23-1` (since made again as `q23-2`, note 0144), `made-2025-s2-q24-1`. 0141 wrote their fact lists (0145 for q23-2). Blind sessions 10 and 11 answered the draft sheet (0146, 0151), and `checks/made/readers-10-11.json` sets them side by side: on six questions the record and both blinds agree and both are sure; on `made-2025-s2-q23-2` blind 10 was not sure.

The supervisor answered all of these questions blind before reading the records, and read each fact list (rounds 116 and 117).

**This note sets `"validated"` the units that meet `check-made.ts` rule 8, then runs `made-active.ts`, as the owner's word of 18 Dec, 1:22 pm says: a made unit is marked `"active"` in the same step it is validated. It changes no code.**

**If 0151 is not on `main` (`checks/made/readers-10-11.json` exists, by `git ls-tree main checks/made/` only, and `BANK_STATUS.md` has a 0151 line), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The units, and only these:** the set `made-2025-s2-p4-1` (its passage and its four questions, whole), `made-2025-s2-q17-1`, `made-2025-s2-q24-1`. The supervisor expects all three to pass.
3. **Found by the check, not by hand.** For each unit, as 0135 did: its passage (a set's) and its questions, `status: "validated"`, `version` +1, `updated`. In each question's `metadata.json` `review`, one entry: by `"supervisor"`, note `"0155"`, on the date, what: `"validated: fact list holds no doubted claim; blinds 10,11 agree and sure; the supervisor's read"`. Then run `check-made.ts`. If it fails for a unit, put that unit back to `"draft"` as it was (version and review too) and say which part of the rule it fails, for which question. Never change a blind file, a compare, a fact list, an answer or the code to make a unit pass.
4. **`made-2025-s2-q23-2` stays `"draft"`.** Blind 10 was not sure on it, so rule 8 cannot pass it. Do not touch it. A later note makes it again.
5. **Then made active, by the program.** `npx tsx scripts/bank/made-active.ts --dry` first: it should name exactly the units of rule 2 and no other. Then run it for real. It writes the owner's entry with note `"0143"` (the program's own constant, the note that set it): leave that as it is, do not change the code. A unit it refuses stays `"validated"`: name it with the part it fails. Run `--dry` again after: no change.
6. **The units already active** (9 units, 29 files) are not touched. Say that the check still passes them.
7. **Change nothing else.** Only the files of the units of rule 2 (expected 7: one `passage.json`, six `metadata.json`) and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, code, test, `made/RULES.md`, `docs/` page, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **Do not open a made question's text for this.** The check's output, the readers file and the blind files' `answer` and `sure` are enough.
9. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0155-slot-2-validated-active`, cut from `main`. One commit for the `"validated"` changes; one for the run of `made-active.ts`; then `BANK_STATUS.md` (one line, counts only: units made active by this note; made units active, validated, draft in all).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change; `npx tsx scripts/bank/check-records.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts --draft` runs and its sheet holds only the draft units left (1 item, q23-2, if no unit was made since 0151); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. Each unit made `"active"`, by id, with the blinds that carried each question. Any left `"validated"` or `"draft"`, by id, with the rule part and question id.
3. That the 9 units active before still pass, and q23-2 is still `"draft"`.
4. Counts by code: made units active, validated, draft; files changed.
5. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
