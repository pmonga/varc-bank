# 0091 — The lists settled: the pages, one record, and the dropped kind

## Where this stands

The lists proposed in 0086 are decided by the planning chat on the owner's behalf (18 Dec 2026), with one change to the proposal. This note writes the decision into the pages and the one record that changes. It is small. Nothing is solved, fetched or judged anew.

**What was decided** (the planning chat, 18 Dec):

1. **Kinds:** the 13 in use stand. `complete-paragraph` (no question) is dropped. `author-agrees` stays its own kind, taught with `inference`; `tone` is taught with `purpose-of-part`.
2. **Modules:** the 9 stand, as a proposal a teacher will still look at.
3. **`S-eliminate` is a habit,** under its own heading, with the same id. No record changes. Taught once in `M-stated-detail`, practised everywhere.
4. **The three sentence skills are NOT merged.** `S-order-sentences`, `S-odd-sentence` and `S-place-sentence` stay, with their ids. `S-build-paragraph` is not made. `S-sentence-links` stays beside them as the shared one. No record changes for this.
5. `S-judge-summary`, `S-untangle-stem`, `S-read-tone`, `S-apply-idea`: kept. (`S-apply-idea`'s uses are read in a later note, not here.)
6. **Knowledge:** `K-ethics-terms` is dropped; `K-academic-vocabulary` is widened as 0086 proposed (`study/lists-proposal.md`, knowledge point 1); the one record that named `K-ethics-terms` (2025 slot 3, q10) names `K-academic-vocabulary` instead. The rest stand.
7. The words "a proposal, until the planning chat decides it" come off the pages. They say instead: **"Decided by the planning chat, 18 Dec 2026; a teacher's look still to come."** (For modules: the same, and that a teacher will still look at them.)

**If `main` is not at or after `0b66d61` (note 0090), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/bank/for-a-person.ts --check`, `npx tsx scripts/bank/check-notes.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for all 24 papers: all pass before you change anything.
2. **`study/skills.md`:** the status line as point 7. `S-eliminate` moves to a part of its own headed `## Habits`, after the list, with its line unchanged in form, and one plain sentence (not a `- ` line) saying a habit is done on every choice of every kind, taught once in `M-stated-detail`. `readLists` reads every `- ` line of the file as a skill line, so the habit stays a valid id and no record changes. If you make the readers tell a habit from a skill (say, `lists.ts` marking it in `counts.json`), that is allowed; say so.
3. **`study/knowledge.md`:** the status line; `K-ethics-terms` removed; `K-academic-vocabulary`'s line widened to name the common schools of thought, as proposed. Our words only.
4. **The one record, 2025 slot 3 q10:** `K-ethics-terms` becomes `K-academic-vocabulary` wherever the record names it (its `solution.json`; and `css.json` if it names it). Version up and a review line naming 0091, as the records do for a change. **Its answer, `sure`, status and key fields do not change.** A knowledge id is not a change of reading.
5. **`complete-paragraph` dropped:** from `scripts/bank/records.ts`'s list of kinds (no record holds it), from `study/kinds.md` (its section goes; one line in the head says it was dropped, with no question of 2017 to 2025), from `study/modules.md` (`M-paragraph-fit`'s kinds and its last sentence), and from `study/counts.json` as `lists.ts` writes it. Mend the two comments in `records.ts` that call the shape and the kinds a proposal: the shape stands (17 Dec) and the kinds are decided (18 Dec).
6. **`study/kinds.md`, `study/modules.md`:** the status line as point 7; each "Proposal:" line becomes what was decided, in a few words; `author-agrees` "taught with `inference`", `tone` "taught with `purpose-of-part`"; `S-eliminate` called a habit.
7. **`study/lists-proposal.md`:** keep it as the record of what was proposed. At its head: "Decided by the planning chat, 18 Dec 2026", and a short list of what was decided on each point, saying plainly that the merge into `S-build-paragraph` was **not** taken, and why (one skill over three kinds is too broad to teach in one note; a broad skill is split, not joined). Its "Unsure" part says each is settled.
8. **`docs/For_the_reader.md`:** its lines on the lists (the table rows for `study/` and the part on what is open) say the lists are decided, 18 Dec, a teacher's look to come; that `S-eliminate` is a habit; that `complete-paragraph` and `K-ethics-terms` are gone. Nothing else on the page changes. If `tests/for-the-reader.test.ts` needs a mend for this, mend it, never loosen it.
9. **Proof, failing before its change:** a test that fails on today's `main` and passes after. At least: (a) on a made-up `skills.md`, a skill under `## Habits` is read with its id and a record naming it passes; (b) every kind on `records.ts`'s list is held by at least one record of the bank, or a test of the same strength you choose (say which). No test is loosened or removed.
10. **Change nothing else.** No other record, no answer, no key, no `past_papers/`, no `checks/`, no `study/notes/`. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`.

## The work

Branch `work/0091-lists-settled`, cut from `main`. One commit for the test(s), then the change (the pages, the record and the code may be one commit or a few), then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (the count rises); `npx tsx scripts/bank/lists.ts --check` ends with 0, and `lists.ts` run again gives the same bytes; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/for-a-person.ts --check` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 24 papers; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `grep -rn "K-ethics-terms\|complete-paragraph"` over `questions/`, `passages/`, `study/` (outside `lists-proposal.md` and the one dropped-line of `kinds.md`), `scripts/` finds nothing; `git diff main --stat` shows only the files this note names; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The files changed, each in a line.
3. The record of 2025 slot 3 q10: the fields changed, and that its answer, `sure`, status and key fields did not.
4. The counts after: kinds, skills, habits, knowledge entries.
5. The tests: which, that they failed first; the count before and after.
6. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
