# 0007 — After the sample's read: the "assumption" kind, the rule for "validated", and two small mends of 2025 slot 1

## Where this stands

The planning chat has read the sample (CAT 2025 slot 1, notes 0003 and 0004). **The shape of the records stands.** Three things follow from its read, and one small mend of mine. No answer changes in this note. Nothing is fetched.

**If note 0006 is not merged on `main` (`committed()` in `scripts/bank/key.ts`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved`, `npx tsx scripts/bank/compare.ts --paper 2025-1`: all pass before you change anything.
2. **No answer changes.** Not `answer`, `sure` or `doubt` of any question, and nothing in `checks/2025-slot1/`. Even where you would now read a question otherwise: say so in the report, and change nothing.
3. **A kind of its own for the assumption question.** Add `"assumption"` to `KINDS.RC` in `scripts/bank/records.ts`. Move 2025 slot 1 q23 to it: its `css.json` `kind`, and its `metadata.json` `kind` by the build (`scripts/bank/build.ts --paper 2025-1`, which takes it from the css). Read q23 again to be sure "assumption" is what it asks; if it is not, leave it and say why.
4. **The rule for "validated", by code** (the planning chat's ruling, 17 Dec). Two solves of ours that agree are weak proof in VARC: they come from the same reader. So in `check-records.ts`, a status of `"validated"` or `"active"` is allowed only when one of these holds:
   - (a) the solve is `"sure"`, and the record has a key (`key.value` not null) and `key.agrees_with_ours` is `true`; or
   - (b) `review` holds an entry with `by: "person"` (a person who settled it), with `note`, `what` and `on`.
   A `"not sure"` question may be `"validated"` only by (b). Otherwise the check fails and names the question. Write this rule in the check's head comment. **Today no record is validated; every solved one stays `"solved"`.** Do not set any status in this note.
5. **Every "not sure" keeps its rival.** The ruling: each "not sure" keeps, as q02 does, the rival choice and the case for it, in `doubt`. Read the `doubt` of the five not-sure questions of 2025 slot 1. If any does not name the other choice (or, for a typed order, the other order) and say why it could be chosen, say which in the report; do not change it. **No new check that matches words for this.** It is read by people.
6. **Small mend.** 2025 slot 1 q13 and q15: their `css.json` `rests_on.in_our_words` each end with a bracketed sentence left from 0003 about the paper's paragraph and the record's. It says nothing now. Take out the bracket and its sentence; nothing else in those files.
7. **`BANK_STATUS.md` from now on:** a line gives counts, not question numbers, for what a solve marks not sure and where two solves differ. (A second solver reads `BANK_STATUS.md` first; it must not learn the first solve's doubts.) Leave the lines already written as they are. Write this rule once, under "Where it stands", in one line.
8. Our words only. No eight words in a row of a passage or a question in any file you write, in a test, the report or a commit message. Tests use made-up text.
9. No request to any site.

## The work

Branch `work/0007-sample-read-mends`, cut from `main`.

**Proof.** Tests on made-up records, each failing before its code: (a) "assumption" is a kind the check accepts; (b) `validated` with `sure`, a key and `agrees_with_ours: true` passes; (c) `validated` with `sure` and no key, or a key that disagrees, fails; (d) `validated` with `not sure` and a key that agrees fails; (e) `validated` with `not sure` and a review entry `by: "person"` passes; (f) the same with the entry `by: "agent"` fails; (g) `active` follows the same rule.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/bank/check-records.ts --paper 2025-1 --solved` ends with 0; `npx tsx scripts/bank/compare.ts --paper 2025-1` ends with 0 and `compare.json` is unchanged; `git diff main -- questions passages checks` shows only q23's kind in two files and the two brackets of rule 6; `BANK_STATUS.md` (one line under "Notes", and rule 7's line); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commits.
2. q23: moved to "assumption", or not and why.
3. The rule for "validated": where it is, and the tests by name; the count of tests before and after.
4. Rule 5: of the five not-sure doubts, how many name the rival and its case; any that do not, by number.
5. Any question you now read otherwise (rule 2): its number and one line of your own. Changed nothing.
6. The files changed, from `git diff --stat main`.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
