# Report on 0095-a-sample-of-our-own-sets.md

- started: 2026-12-18T02:24:18Z
- finished: 2026-12-18T02:45:47Z
- exit code: 0
- main before: f63b8a3 · main after: e17627b
- permission mode: auto

## The agent's report

I made the sample of our own sets the note asks for: two reading sets and four questions that stand alone, all `draft`. The branch is merged to `main` and pushed; every check passes.

**1. Merged: yes.** Branch `work/0095-made-sample`, merged to `main` with a merge commit (e17627b), both pushed. Ten commits:
- one for the tests;
- one for `made.ts`, `check-made.ts` and `made-blind.ts`;
- six, one for each made unit;
- one mend: my check and its test bank used the form word `"choices"`, but the past records say `"choice"`. The check also crashed on a record with fewer than two choices. It is committed after the units, because I found it while running the check on them;
- `BANK_STATUS.md`.

No answer of a made question is in a commit message or in `BANK_STATUS.md`.

**2. The six parents.** For the standing-alone questions, "passed over" counts only questions of the same kind.

| Made | Parent | Passed over before it |
|---|---|---|
| Set 1 | 2025 slot 1, passage 1 (q2–q5) | 0 |
| Set 2 | 2025 slot 2, passage 1 (q1–q4) | 0 that failed the rule; 3 passages skipped as the same paper as set 1 |
| Order | 2025 slot 1 q19 | 1 (not validated, on the list for a person, re-solved after its key) |
| Odd one out | 2025 slot 1 q18 | 1 (not sure) |
| Place | 2025 slot 1 q11 | 0 |
| Summary | 2025 slot 1 q16 | 1 (not sure) |

**3. The made units.** "Longest" means the right choice is the longest by words. All 12 solves are marked sure in the records.

- **Set 1: food fraud, Victorian chemists.** Parent: scholarly historical writing on law and medicine. 545 words against 517, 4 paragraphs as the parent.
  - q1 inference: answer in place 2, not longest. Closest wrong: "trust and goodwill" (from paragraph 1, sounds like a bond).
  - q2 fact stated: place 3, not longest. Closest wrong: the later remark about standards turned into a definition.
  - q3 main idea: place 4, not longest. Closest wrong: the set that starts well and holds one passing item.
  - q4 word in context: place 2, not longest. Closest wrong: the everyday sense of the word.
- **Set 2: hibernating Arctic ground squirrels.** Parent: popular science built on researchers' words. 570 words against 519, 5 paragraphs as the parent.
  - q1 EXCEPT: place 2, not longest. Closest wrong: the sentence about the setting.
  - q2 inference: place 1, not longest. Closest wrong: scarce food.
  - q3 weaken: place 4, not longest. Closest wrong: the result that seems to tie diet to colour.
  - q4 inference: place 1, not longest. Closest wrong: the first guess, which the passage sets aside.
- **Order (debate coaching, quiet children):** answer 2314. Closest wrong: 2134, which breaks a fixed pair.
- **Odd one out (Roman baths):** answer 1. Closest wrong: the general opening sentence.
- **Place (family boat-builders):** answer is choice 3 (gap 1). It counts as longest, since all four choices are labels of equal length; it is the one allowed across the standing-alone questions. Closest wrong: gap 2.
- **Summary (dead satellites piling up in orbit):** answer in place 2, not longest. Closest wrong: the choice that matches the first half and then twists the cause.

How sure I am myself: sure on 10; less sure on 2.
- Set 1 q1: its parent was solved not sure. I made our passage name the bond plainly.
- The place question: gap 2 is near, as it is in the parent.

**4. Traps that were hard to keep (3 of 32 wrong choices or orders):**
- **Set 2 q1:** keeping the parent's setting trap made the stem open to two answers, so I reworded the stem.
- **Set 2 q4:** the parent's "storage" trap, said plainly, would have been half-true of a fat pad, so it became "turn food into fat".
- **Set 1 q1:** to give one answer two readers agree on, the passage names the bond outright. The trap is a little weaker than the parent's.

**5. The record shape: what I propose to change.**
- **Typed questions:** record the right order of the paragraph (for odd one out, the four kept sentences). The check can then test every label, not only the answer.
- **Faults for order, odd one out and place:** the six faults fit only reading and summary questions, so these use free words now. They need a short closed list of their own.
- **Passage source:** add a `source` field to `passage.json` now ("our own writing"). It is ready for a passage from a published source, which needs author, licence and what was cut.

**6. Tests: 313 before, 360 after (47 new).**
- 3 for the place rule, 2 on a sound bank, 39 each with one fault, 3 for the blind sheet.
- `check-made` ends with 0: no run of eight words from the bank, the learning notes or 48 kept key pages.
- `made-blind` runs. Types pass; `check-notes`, `lists --check`, `for-a-person --check`, `check` and `check-copy` all end with 0; `check-records --solved` ends with 0 on all 24 papers.
- The reader page was not needed, since nothing was written under `checks/`.
- `git diff main --stat` shows only `made/`, the three programs, their tests and made-up bank, and `BANK_STATUS.md`.

**Not checked by code:**
- That each parent is the *first* in rule order. A scratch script picked them; the check only tests that a parent qualifies.
- That each subject is new. I searched the past passages and learning notes for key words.
- No blind answer yet: that is the next two notes.

**What I need (a decision for the planning chat):** both reading passages contain details written for the exercise:
- Set 2: the diet test in its fifth paragraph is invented, not taken from a study.
- Set 1: the magistrate's remark is invented.

The rest stays close to known facts. Should a passage "of our own writing" be allowed to state invented findings like these?

My scratch folder `scratch-0095/` is left in my copy of the repo, not committed.
