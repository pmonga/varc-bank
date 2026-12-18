# Report on 0173-the-fact-lists-of-s1-q10-1-and-s1-q17-1.md

- started: 2026-12-18T11:31:50Z
- finished: 2026-12-18T11:37:57Z
- exit code: 0
- main before: 63e0842 · main after: 013aa94
- permission mode: auto

## The agent's report

# Report for note 0173: fact lists of made-2025-s1-q10-1 and made-2025-s1-q17-1

Both lists are written and merged. No text changed. `made-2025-s1-q10-1` now holds one claim marked "make again", so it needs to be made again in a later note.

**1. Merged and pushed.** Branch `work/0173-facts-2025-s1-q10-q17`, merged to `main` with merge commit `013aa94`. The commits:
- `d3f43da`: fact list of q10-1
- `0a8939c`: fact list of q17-1
- `5d21546`: `BANK_STATUS.md`, one line, counts only

Before starting I checked: 0172 is on `main` (1 line in `BANK_STATUS.md`), both question folders exist, and neither had a `facts` list.

**2. The counts.**
- **`made-2025-s1-q10-1`:** not `made_up`. 10 claims: 9 true, 1 not sure, 0 false. 0 cut, 0 said less, 1 make again. 1 claim comes from a choice.
- **`made-2025-s1-q17-1`:** `made_up` is true (the text calls its town imagined). 1 claim, true, kept. 0 come from choices. All five sentences were read whole. Sentences 2 to 5 speak only of the made-up town and state no general claim about the real world, so they are not listed.

**3. The one claim not marked true.**
- **Question:** 2025 slot 1, q10-1, choice 4 (a wrong choice).
- **Claim:** if every designer published all patterns free, copying and selling of others' work would soon die out.
- **Mark:** not sure.
- **Why:** it is a prediction nobody can check, stated as true. Against it, free patterns are copied and sold today by people who did not make them. The choice is wrong because the paragraph never says this, not because the claim is false, so the rule says to list it.
- **What was done:** the text was left. This is the very thing the choice turns on (its fault is "outside the text", and its line of why names this claim), so it could not be cut or said less. Marked `done` "make again".

**4. Text.** No text changed in either question. No `version` or `updated` change was needed.

**5. Make again.** `made-2025-s1-q10-1` now holds a "make again" claim. It is listed for the supervisor and should be made again in a later note.

**6. What I opened.**
- Opened: the two new questions (question, solution, records), `made/RULES.md`, the code, and the `facts` of `made-2025-s3-q07-1` and `made-2025-s3-q08-1` for their shape.
- Both lists were written to `scratch-0173/` before I looked at anything else of their making.
- Not opened: any past passage, past question or past record, `past_papers/`, a brief, `checks/`, `study/notes/`, or 0172's report or scratch files.
- **One thing to know:** while counting the items on the `made-blind.ts --draft` sheet, I printed the first ~40 characters of each line of the sheet. That showed the opening words of one other draft set's choices. I read no further and deleted the sheet from scratch. It is not in the repo.

**7. Tests and checks.**
- **Before I changed anything:** `npm ci` 0, `npm run types` 0, `npm test` 500 of 500, `check-made` 0, `check-notes` 0, `lists --check` 0, `check` 0, `check-copy` 0.
- **After:**
  - `npm run types` 0; `npm test` 500 of 500 (exit code checked directly, not through a pipe).
  - `check-made` 0. It prints no unit as without a list, and 1 unit as holding a claim to be made again: `made-2025-s1-q10-1`.
  - `made-blind.ts --draft` runs: 6 items (1 set of 4, and 2 standing alone). Not saved in the repo.
  - `check-notes` 0, `lists --check` 0, `check` 0, `check-copy` 0.
  - `git diff main --stat` shows only the two `metadata.json` files and `BANK_STATUS.md`.
- Nothing failed and nothing was left unrun. No request was made to any site.

**Not done:** q10-1 still needs to be made again, and q17-1 still needs its two blind readings. Both are for later notes.

**What I need:** a note to make `made-2025-s1-q10-1` again.
