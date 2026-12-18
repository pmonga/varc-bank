# 0143 — Validated made units become "active", by a program

## Where this stands

**The owner, 18 Dec, 1:22 pm: "Yes only our sets are shown".** The design copy is v1.06 (`d9a6c3e`, docs only; read its start and section 6 again). Two things follow:

- **A made unit that is "validated" by `check-made.ts` rule 8 is fit to show: it becomes `"active"`.** This is the "further word" `made/RULES.md` and the check wait for. From now, a made unit is marked `"active"` in the same step it is validated.
- **Past VARC questions and passages are held.** None of the 642 is `"active"`, now or by this note. `check-records.ts` today allows `"active"` on a past record on the same terms as `"validated"`; that changes: a past record that is `"active"` fails.

Today 9 made units are `"validated"` (sets `made-2025-s1-p1-3`, `-p2-2`, `-p3-2`, `-p4-2`, `made-2025-s2-p1-5`; alone `made-2025-s1-q11-4`, `-q16-3`, `-q18-2`, `-q19-4`: 29 files). The units 0140 made are `"draft"`, and stay so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-records.ts` (or however the past records are checked today), `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **`check-made.ts`, rule 8: `"active"` no longer fails always.** A made unit may be `"draft"`, `"validated"` or `"active"`. An `"active"` unit fails when any one of these does not hold:
   - everything rule 8 asks of a `"validated"` unit today (every other rule passes; a fact list with no doubted claim kept or to be made again; each question answered by at least two blind sessions, every one giving the record's answer and `"sure"`, read from the blind files themselves);
   - **the supervisor's read on record:** each question's `metadata.json` `review` holds an entry by `"supervisor"` whose `what` begins `"validated"` (as notes 0125 and 0135 wrote them);
   - for a set, its passage's `source` is `"our own writing"` (rule 14, already);
   - **a set is `"active"` whole:** its passage and all four of its questions, or none of them. A reading question is never `"active"` without its passage, and a passage never without all its questions.
   - Every message names ids and numbers only, as now.
3. **`check-records.ts`: a past record (`questions/`, and a past passage if it has a status) whose status is `"active"` fails,** by id. `"active"` stays in `STATUS` (the field's closed list), but no past record may hold it. Today none does (say the count by code).
4. **A new program, `scripts/bank/made-active.ts`** (or a mode of an existing one; say which), run from the repo root:
   - It walks `made/`. For each unit whose status is `"validated"` and which passes rule 8 for `"active"` (rule 2 above; call the check's own function, do not write a second copy of the rule), it sets: `status: "active"`; `version` +1; `updated` (the date); and in each question's `metadata.json` `review` one entry: by `"owner"`, note `"0143"`, on the date, what: `"active: the owner's word, 18 Dec 2026, 1:22 pm: only our sets are shown"`. A passage has no `review`; its status, version and updated change only.
   - A set is marked whole or not at all. A unit that is `"validated"` but would fail as `"active"` is not changed; the program prints it, by id, with the part of the rule it fails, and ends with 1.
   - `--dry` prints what it would change and writes nothing. Run twice, it changes nothing the second time.
   - It never touches a `"draft"` unit, a past record, a blind or compare file, a fact list, a text, a choice or an answer.
   - Its header comment says what it does, this note's number and the owner's word.
5. **Tests first,** on the made-up bank of `tests/made_made_up.ts` (add to it only what a test needs). Each fails before the change; say any that did not.
   - check-made: (a) an `"active"` unit that meets rule 2 passes; it fails (b) with only one blind, (c) with a blind not sure, (d) with no fact list, (e) with no supervisor review entry on one question, (f) a set's question `"active"` while its passage is `"validated"`, (g) a passage `"active"` while one question is `"draft"`; (h) a made passage whose `source` is not `"our own writing"` fails as before.
   - check-records: (i) a past record `"active"` fails; (j) `"validated"` still passes on its terms.
   - made-active: (k) a validated unit that meets the rule is made active, with the one review entry and version +1; (l) a draft unit is untouched; (m) a validated set one of whose questions lacks the supervisor's entry is untouched whole, printed, exit 1; (n) `--dry` writes nothing; (o) a second run changes nothing.
   - No test of today's behaviour is loosened. The test that "active always fails" is **mended** to the new rule (name it, and say what it now asserts); none is removed.
6. **Run it on the bank.** `--dry` first, then for real. Expected: all 9 validated units (29 files) become `"active"`. If any does not, it stays `"validated"`: name it, with the part of the rule it fails. **Never change a blind file, a compare, a fact list, a review entry, an answer or the code to make a unit pass.** Then `check-made.ts` ends with 0.
7. **Wherever the code counts or reads made statuses** (search for `STATUS_VALIDATED`, `"validated"` and `"active"` under `scripts/bank/`: `made-blind.ts`'s `--draft` sheet, counts, any print), an `"active"` unit counts as validated and is not on the draft sheet. Change only what must change for that; name each place.
8. **Pages, brought in line, our own words:**
   - `made/RULES.md`, section "Statuses": `"active"` is set by `made-active.ts` on the owner's word of 18 Dec, 1:22 pm, in the same step a unit is validated; the terms of rule 2; one sent back to `"draft"` by a later read is no longer shown. Replace the lines that say `"active"` fails always or needs a further word (today lines 80, 81, 87, 94). Keep the lines' sources in brackets as now.
   - `docs/For_the_reader.md`: a made unit's `status` (today line 45) may be `"active"`, which is shown to a student; a past record's `status` (section 4, today line 235) is never `"active"`: past units are held, for a section of their own not built yet. If `tests/for-the-reader.test.ts` checks this page, keep it passing without loosening it.
9. **Change nothing else.** Only `check-made.ts`, `check-records.ts`, the new program, the places of rule 7, their tests, the test bank if a test needs it, the 29 made files of rule 6, `made/RULES.md`, `docs/For_the_reader.md` and `BANK_STATUS.md`. No brief, blind, compare, fact list, made text, choice, answer, past record, list, learning note, key, package, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.
10. **Never pipe `npm test` into another command** in a gate run. **No answer of a made question in `BANK_STATUS.md`, a commit message or the report.**

## The work

Branch `work/0143-made-active`, cut from `main`. One commit for the tests (failing); one for the code and pages; one for the program's run on `made/` (only the 29 files); then `BANK_STATUS.md` (one line, counts only: made units active, validated, draft).

**The gate.** `npm run types`; `npm test` (say the count; it rises); `npx tsx scripts/bank/check-made.ts` ends with 0; `npx tsx scripts/bank/made-active.ts --dry` prints no change after the run; the past records' check ends with 0; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 9's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The units made `"active"`, by id; any left `"validated"`, by id, with the part of the rule it fails.
3. Counts by code: made units active, validated, draft; past records active (expect 0).
4. The tests added, the one mended (name it, what it asserted before and now), the count before and after.
5. Each place of rule 7 changed, by file and function.
6. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
