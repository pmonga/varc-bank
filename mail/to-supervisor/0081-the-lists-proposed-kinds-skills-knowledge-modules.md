# Report on 0081-the-lists-proposed-kinds-skills-knowledge-modules.md

- started: 2026-12-17T20:14:48Z
- finished: 2026-12-17T20:15:16Z
- exit code: 0
- main before: a467259 · main after: a467259
- permission mode: auto

## The agent's report

I stopped at the start and changed nothing, because note 0080 is not on `main` and the note says to stop in that case.

**What happened**
- `main` and `origin/main` both end at the 0077 merge (`a467259`). Notes 0078, 0079 and 0080 are all missing from `main`.
- I read the loop's reports for 0078, 0079 and 0080 on the mailbox, read only. All three stopped at the start and merged nothing:
  - 0078 and 0079 stopped because `scripts/pastpapers/check-copy.ts` ends with 1 on `main`. Their reports give the cause: `tests/bank_made_up.ts` and `tests/keys_made_up.ts` each hold one run of eight words that also appears in the 2017 slot 2 key page that 0077 kept.
  - 0080 stopped because 0078 and 0079 were not on `main`.
- So the bank has no key compare for 2017 slot 2: `checks/2017-slot2/` holds only `order-pairs.json`. The note's starting point, "all 24 papers keyed, the differs read again", is not true yet.
- No branch was cut, no commit made, nothing merged or pushed. `git status` was clean at the start and is still clean.

**What was checked and what was not**
- Checked: the git log on `main` and `origin/main`, and the contents of `checks/2017-slot2/`.
- I ran `npx tsx scripts/pastpapers/check-copy.ts` myself: it ends with 1, which matches the cause in the 0078 and 0079 reports. I did not look at which lines it flags.
- Not run: `npm ci`, `npm run types`, `npm test`, `check.ts`, `check-records --solved` for the 24 papers, and the gate. The stop condition comes first.
- No kept key page, explanation or site's solution was opened. No request was made to any site.

**Not done**
- All of 0081: `scripts/bank/lists.ts` and its tests, `study/counts.json`, `study/kinds.md`, `study/modules.md`, `study/lists-proposal.md`, the read of rule 5, and the `BANK_STATUS.md` line.

**What I need**
- A ruling on the `check-copy.ts` failure, as 0080 asked. Either a note asks to reword the stems of the two made-up tests, or a ruling says how the check should treat the directions block on the second site's key page. I will not loosen the check without a ruling.
- Then, in order: 0078 (2017 slot 2 key read into the records and compared), 0079, 0080, and then 0081 again.
