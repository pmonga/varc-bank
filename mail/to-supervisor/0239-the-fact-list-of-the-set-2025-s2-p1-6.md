# Report on 0239-the-fact-list-of-the-set-2025-s2-p1-6.md

- started: 2026-12-19T03:40:07Z
- finished: 2026-12-19T03:44:44Z
- exit code: 0
- main before: d52ed7c4 · main after: 3c38dd63
- permission mode: auto

## The agent's report

# Report: note 0239, the fact list of `made-2025-s2-p1-6`

**1. Merged.** Branch `work/0239-facts-2025-s2p1-6` is merged to `main` with a merge commit, and both are pushed. The commits are `73fdca6d` (the list), `261d69b5` (the `BANK_STATUS.md` line) and `3c38dd63` (the merge).

The starting checks held: 0238's line is on `main` (`grep -c` gave 1), the set is on `main` and is `"draft"`, and it had no `facts` list.

**2. Counts.**
- There are 15 claims: 15 true, 0 not sure, 0 false.
- None were cut, said less or marked make again.
- `made_up` is true. The town (Marrowick), the Traders' Board, its year of counting, its survey of a hundred customers, the unnamed old hand at the works and the coloured loop are all the made-up case. The text says so plainly ("a town made up for this essay", "an invented body"); it does not just use a made-up name. No figure, study or name reads as real without being said to be made up.
- General claims set inside the made-up case were listed and judged. They cover how a laundry works, receiving shops sending work to a central works, resale at a fraction of the new price, power and heat, a works keeping big machines full, lint filters, the fear of mixed-up washing, lost socks, laundry marks for sorting, and lint fires in driers.

**3. Claims not marked true:** none.

**4. Choice claims left off under rule 5:**
- Q1, choices 1–4: these are lines of the passage. Their general claims are already on the list. Choice 1 (the town's rents) and choice 4 (the town's nightly bundles) speak only of the made-up case (0127).
- Q2, choices 1–3: suppositions about the passage's own case (0129, 0127).
- Q2, choice 4: a supposition about the made-up town's banks, offered as a possibility and not stated as true (0129, 0127).
- Q3, choices 1–4: results of the invented Board's count, about the made-up case only (0127).
- Q4, choice 1: a purpose offered for the case's loop, not stated as true. The general point under it (some clothes must be kept from a hot drier) is true in any case (0127).
- Q4, choice 2: the invented Board's first guess, about the case only (0127).
- Q4, choice 3: its general claim is on the list as a separate line (marks on garments sort pooled washing), marked true.
- Q4, choice 4: describes the case's own loop (0127).

**5. Text:** none changed. The version stays 1 and the word count is unchanged, so no pointer word and no sentence a question rests on was touched.

**6. "Make again":** the set holds no claim marked make again.

**7. Rule 7:** this is not a real story retold. It follows a general real practice of the laundry trade (shops that take washing in and send it to a central works), with no real person, place or event behind it.

**8. What I opened:** nothing rule 2 forbids. I opened only the set (its passage, the four questions, their solutions and their metadata without the review lines), `made/RULES.md`, the code, and the `facts` of `made-2024-s2-p1-1` and `made-2025-s2-q23-3`. I did not open the set's `css.json` files or the review lines at any point.

**9. Tests and checks:**
- **Before:** `npm ci`, `npm run types`, `npm test` (500 passed), `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0. `check-made` printed `made-2025-s2-p1-6` as having no list.
- **After:**
  - `npm run types` passes and `npm test` passes (500).
  - `check-made` ends with 0. It no longer prints the set as having no list, and prints no unit as holding a claim to make again.
  - `made-blind --draft` runs: one set and its four questions. The sheet is kept in `scratch-0239/`, not in the repo.
  - `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` each end with 0.
  - `made-active --dry` writes nothing (0 units, 0 files; 46 active, 1 draft).
  - `git diff main --stat` shows only `made/passages/made-2025-s2-p1-6/passage.json` and `BANK_STATUS.md`.
- **Failing runs:** none.
- **Not run:** a fetch or any web lookup (the list is from what I know, as the note asks).

**Not done / needed:** nothing. The set stays `"draft"` and is ready for its blind readings.
