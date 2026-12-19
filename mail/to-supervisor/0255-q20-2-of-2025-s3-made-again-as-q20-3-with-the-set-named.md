# Report on 0255-q20-2-of-2025-s3-made-again-as-q20-3-with-the-set-named.md

- started: 2026-12-19T06:22:05Z
- finished: 2026-12-19T06:26:03Z
- exit code: 0
- main before: 479a4c87 · main after: 874710dc
- permission mode: auto

## The agent's report

# Report on note 0255: `made-2025-s3-q20-2` made again as `made-2025-s3-q20-3`

**1. Merged.** The work is merged to `main` with a merge commit, and both the branch and `main` are pushed. The checks before I started all held: the 0254 line is in `BANK_STATUS.md` (checked by `grep -c` only), and `q20-2` and set `made-2025-s3-p3-2` were both `"draft"`.
- `8e6cc9a2`: the old question taken out, in a commit of its own.
- `47faff20`: the new question added, and the passage's `questions` list changed to name it (passage version 2).
- `118aa81d`: one line in `BANK_STATUS.md`, counts only.
- `874710dc`: the merge.

**2. The stem.** I added a short phrase so the stem names the set it asks about: the changes the Stallholders' Table sought. 0 words out, 5 in. A check by code confirms that the new stem with those 5 words removed is the old stem exactly.
- The four choices are the old ones word for word. Their places were set by `made.ts` for the new id, so they come in a new order.

**3. The wrong choices:**
- **The "true but not what is asked" choice:** the third paragraph says the firm has already begun it, so it cannot be a change not yet begun.
- **The "twist" choice:** it describes what the firm holds now. It is not a change at all, and the Table never sought it.
- **The "outside the text" choice:** the Table never sought it, so it is plainly not in the set the stem names.

**4. The solution.** Only these parts changed, because each speaks of what the stem asks:
- `asks`, `entry_point` and `rests_on.in_our_words` now say "the changes the Table sought".
- The first step now names that list; there are still three steps.
- The `why_wrong` lines of the twist choice and the "outside the text" choice now say the Table never sought them.

Choice ids in the `wrong` list, the traps and `best_wrong` follow the new places. Every trap's `parent_choice`, `fault` and `why_tempting` is unchanged, and everything else is word for word.

**5. How sure:** sure. With the set named, I see no reading under which two careful readers would part.

**6. The fact list** was not touched; a check by code shows it is identical. No claim rested on the stem.

**7. I opened nothing rule 2 forbids.** I opened only the old `q20-2` records, the passage record of `made-2025-s3-p3-2`, the headings and the stem rules in `made/RULES.md`, the top of `made.ts`, and the one 0254 line of `BANK_STATUS.md`. I did not open the brief, `study/` or the design copy, and none was needed. No program printed a sentence of a past paper to me.

**8. Checks:**
- **Tests:** 500 passed before and 500 after (16 files). No run failed.
- **`npm run types`:** 0, before and after.
- **`check-made.ts`, with the closeness check:** 0, before and after.
- **`check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `check-copy.ts`:** all 0, before and after.
- **`made-blind.ts --draft`:** ran. Its sheet holds 1 set with 4 questions; the new stem is on it and the old one is not. The sheet is kept in `scratch-0255/`, not in the repo.
- **`made-active.ts --dry`:** wrote no file. Counts: 46 active, 0 validated, 1 draft.
- **`git diff main --stat` (before the merge):** only rule 10's files: `BANK_STATUS.md`, the passage record and the question's four files (git shows them as a rename of the old folder).
- **By code:** the passage text and paragraphs are the old ones, and the four choices are the old ones word for word.
- **Not run:** no fetch, and no request to any site.

**Not done:** nothing. The new question still needs its two blind readings, which this note did not ask for.

**What I need:** nothing.
