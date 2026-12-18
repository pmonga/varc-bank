# 0183 — Briefs of CAT 2025 slot 2: the three questions that stand alone and were left out

## Where this stands

Note 0165 let a validated past question be a parent, sure or not sure (the planning chat, on the owner's behalf, 18 Dec 2026, 4:01 pm); where the parent was "not sure", its brief says what made it close (`parent_close`). Its report named the standing-alone parents this opened in CAT 2025. Slot 1's two (`q10`, `q17`) are made. **This note writes the briefs of slot 2's three:** `2025-s2-q05` (place the sentence), `2025-s2-q06` (summary), `2025-s2-q22` (odd one out). The units come in a later note, from these briefs, in a fresh session. Slot 3's two come in a note of their own.

**If 0165 is not on `main` (no 0165 line in `BANK_STATUS.md`, by `grep -c` only), stop and say so.** **If `made/briefs/2025-s2-q05.json`, `q06.json` or `q22.json` already exists, stop and say so.** Read no other line of `BANK_STATUS.md` but the ones you need for that.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **Parents, by the code.** Check by `check-made.ts` rule 2 that each of the three may be a parent (validated, not on the person list, not re-solved after its key was read). One that may not: no brief; say which part of rule 2 shuts it.
3. **Do not open `checks/made/`, `made/questions/`, `made/passages/` or `study/notes/`.** You need nothing there.
4. **The shape of a brief is that of the briefs in `made/briefs/`:** read `2025-s2-q23.json` (place the sentence), `2025-s1-q10.json` (summary, with `parent_close`) and `2025-s1-q17.json` (odd one out, with `parent_close`) first, and write the three in the same shape, `made/briefs/<parent id>.json`. Note 0113's rule 2 holds (as 0149's rule 3 says it):
   - **For each question:** its kind; the skills and knowledge of the first way (ids); the steps of the shortest way; the form; what the stem asks, in general words; how the right answer stands to the text.
   - **For a question that stands alone:** the number of sentences and their words, roughly; the joins that carry its logic, named by the work they do, never by their words; the trap of each wrong choice or place, in general words.
5. **The grain** (`made/RULES.md`, note 0152): a brief names nothing of the parent's world. `kind_of_writing` in at most 20 words, at the grain of a broad area ("a science", "a social science", "history", "the humanities", "an art form", "philosophy") and how it moves. Each thing of the parent by its role in the argument (a claim, a cause, a practice, a group, two things compared), never by what it is. Never the parent's subject, any person, place, thing, image, example or number of it; any phrase of its text or choices; a sentence frame; the stem's wording.
6. **`parent_close`, where the parent was solved "not sure":** in our own general words, the two choices (or places, or sentences) a careful reader could part on, by their role, and why, at the grain of rule 5. Written from our records (the question, its solution, its `doubt`). A parent solved "sure" needs no such field; say which of the three were which.
7. **From our own records only.** You read the parent's text and our own records (`questions/`). **You never open** a kept page of any site (`past_papers/raw/`, `past_papers/raw-keys/`), nor any explanation, nor a key page. Use our own answer and solution. **Where our record's answer is not settled** (its key differs from our first solve): say so in `"parent_doubt"`, write the traps from the reading the key and our record now hold, and name it in the report.
8. **A trap is said as the fault a reader makes,** never by what the parent's choice or sentence says.
9. **The brief check of `check-made.ts`** (no five words in a row of the parent, no name of the parent, no eight words of the bank, `parent_close` where needed) ends with 0 over each new brief. A brief that fails it is written again in other words, not nudged word by word.
10. **Change nothing else.** Only the three new briefs and `BANK_STATUS.md`. No made unit, earlier brief, past record, list, note, key, `checks/`, `made/RULES.md`, code, test, config or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in `scratch-0183/`, never in `/tmp`. Run `tsx` from the repo root.
11. **Never pipe `npm test` into another command** in a gate run. `main` is pushed only after a whole run you saw pass.

## The work

Branch `work/0183-briefs-2025-s2-left-out`, cut from `main`. One commit for the three briefs; then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test` (say the count); `npx tsx scripts/bank/check-made.ts` ends with 0 (twenty-six briefs); `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only the briefs and `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. For each brief, by parent id: its kind; its count of sentences and of traps; whether the parent was solved sure or not sure, and whether the brief has `parent_close`.
3. Each parent with a `parent_doubt`, and in a line why.
4. Rule 2 by the code: each of the three allowed or shut, and why.
5. The words of each `kind_of_writing` (a count, not the text).
6. Any brief written again after the check failed it, and how many times.
7. That you opened nothing rule 3 or rule 7 forbids, plainly said.
8. The tests, before and after. Each check and its result. What was not run. Any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
