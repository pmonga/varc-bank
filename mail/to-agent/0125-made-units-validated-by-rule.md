# 0125 — Made units "validated" by a rule the check holds

## Where this stands

Every made unit is `"draft"`, and `check-made.ts` rule 8 fails any other status. The design copy (section 6) and `made/RULES.md` say a made unit goes `"draft"`, then `"validated"` (the checks by code, the blind answer, the supervisor's read), then `"active"`, which needs the owner's word.

The supervisor has read the units below and answered each of their questions blind from the sheet before reading the records (rounds 87 to 104): its answers equal the records. 0121 wrote their fact lists, every claim true. Blind sessions 5 and 6 (0122, 0123) answered them; `made-2025-s1-q18-2` was also answered by blinds 1 to 4.

**This note lets the check accept `"validated"` on a made unit only by a rule it can test, and sets the units that meet it.**

**If 0124 is not on `main` (no `made/passages/made-2025-s1-p2-2/` and no `made/passages/made-2025-s1-p4-2/`), stop and say so.**

## The rule (the supervisor's, the owner's to overrule)

A made unit may be `"validated"` only when all of these hold:

1. It passes every other rule of `check-made.ts`.
2. It has a fact list (rule 13), with no claim marked `"not sure"` or `"false"` whose `done` is `"kept"` or `"make again"` (one cut or said less, with its new wording listed and marked true, is fine).
3. **For each of its questions** (a set: all four; a standing-alone unit: its one): at least **two** blind sessions in `checks/made/` answered it; **every** blind session that answered it gave the record's answer; and **every** one of them was `"sure"`. The answer and the sure are read from the blind files themselves (`checks/made/blind-<n>.json`), tied to the id as the compares tie them, and the compare's id and answer must still match; an edited compare does not pass (as `check-notes.ts` rule 13 does for notes).
4. A set is validated whole: its passage and its four questions together, or none of them.
5. `"active"` still fails, always. `made: "written by AI"` still holds.

## The rules of the work

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Tests first.** Add tests to the tests of `check-made.ts` that fail before the change and pass after: a validated unit that meets the rule passes; it fails with (a) no fact list, (b) a claim `"not sure"` or `"false"` that is `"kept"` or `"make again"`, (c) only one blind session, (d) one blind that differs, (e) one blind `"not sure"`, (f) a compare edited so it no longer matches its blind file, (g) a set with its passage validated and a question draft, or the reverse. `"active"` still fails. No test is loosened; a mended one is named with why.
3. **The code.** Change rule 8 (and rule 13 where it must) of `scripts/bank/check-made.ts` to the rule above; mend its head comment to say it. Messages name ids and numbers only, never a word of a text, never an answer (the makers run it blind).
4. **Set the status** of each unit that meets the rule, **found by the check, not by hand:** `status: "validated"`, `version` +1, `updated` (a passage too; it has no `review`), and in each question's `metadata.json` `review` one entry: by `"supervisor"`, note `"0125"`, on the date, what: `"validated: fact list holds no doubted claim; blinds <n>,<m>,... agree and sure; the supervisor's read"`. If the code or the reader page closes the values of `by`, add `"supervisor"` to them in this note and say so. Nothing else of the record changes. The supervisor expects these: the set `made-2025-s1-p1-3` (`made-2025-s1-q02-3` to `q05-3`), and `made-2025-s1-q11-4`, `made-2025-s1-q16-3`, `made-2025-s1-q18-2`, `made-2025-s1-q19-4`. If the check finds otherwise, do not force it: say which and why.
5. **They stay `"draft"`, and the report lists them:** `made-2025-s1-p3-1` (one blind was not sure on `made-2025-s1-q13-1`), `made-2025-s2-p1-3` (both blinds were not sure on `made-2025-s2-q01-3`), and `made-2025-s1-p2-2`, `made-2025-s1-p4-2` (no fact list, no blinds yet).
6. **`made/RULES.md`:** the line "Today `check-made.ts` fails any status but `"draft"`" is replaced by the rule above, in a few lines, with this note's number. **`docs/For_the_reader.md`:** one line where it speaks of a made unit's status, saying the rule; that a made `"validated"` unit is still never shown to a student (`"active"` needs the owner's word).
7. **Change nothing else.** Only `scripts/bank/check-made.ts`, its tests, the records named in rule 4, `made/RULES.md`, `docs/For_the_reader.md` and `BANK_STATUS.md`. No made text, choice, answer, solution, fact list, brief, `checks/` file, past record, list, note, key, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
8. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0125-made-validated`, cut from `main`. One commit for the tests (failing); one for the code (passing); one for the status changes; one for `made/RULES.md` and `docs/For_the_reader.md`; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count, before and after); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 7's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The tests added (by name), that each failed before the code change, and the count before and after.
3. Each unit set `"validated"`, by id, with the blind sessions that carried it. Each unit left `"draft"`, by id, and the rule part it fails.
4. Where the check found other than the supervisor expected, and why.
5. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
