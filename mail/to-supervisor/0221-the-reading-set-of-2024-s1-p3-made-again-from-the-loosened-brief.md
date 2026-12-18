# Report on 0221-the-reading-set-of-2024-s1-p3-made-again-from-the-loosened-brief.md

- started: 2026-12-18T17:11:10Z
- finished: 2026-12-18T17:21:11Z
- exit code: 0
- main before: cc8d0e5d · main after: a1a9836a
- permission mode: auto

## The agent's report

I took the old draft set out and made the set again from the loosened brief as `made-2024-s1-p3-3`. All checks pass and it is merged to `main` and pushed.

**1. Merged: yes, with a merge commit.** I checked the three start conditions first, and all held: a 0220 line is in `BANK_STATUS.md` (by `grep -c`), the brief has `"note": "0220"`, and all five old ids were `"draft"` (I printed the status field only). Commits:
- `04e0cf1f`: the old set `made-2024-s1-p3-2` and its four questions taken out with `git rm`, 17 files.
- `5c96bd0d`: the new set: `made-2024-s1-p3-3` with `q15-3`, `q16-4`, `q17-3`, `q18-3`. All `"draft"`, no facts list.
- `a397c0f2`: `BANK_STATUS.md`, one line, counts only.
- `a1a9836a`: the merge to `main`.

**2. The subject:** the grand hotels of a made-up city. Walk of life: a trade (hotel keeping). It runs 538 words against the brief's 507 (+6%), in 5 paragraphs against 5. The closeness check gives a likeness of 0.166 and 0 shared five-word runs. I am fairly sure of it. My first draft ran 674 words, so I cut it down and ran the check again.

**3. Who fills the three moves, by kind:**
- The practice once sure of itself: one hotel, not a person, lends its ways out to a hospital and to homes for the old, and takes nothing back.
- The picture doubted: a guest with settled wants who chooses by reason, named by a trade term set in the made-up city. Café keepers outside the trade doubt it.
- The repair: booking screens carry the guest's written word straight to the managers. They are faulted for dropping the staff in the middle.

The passage names no person.

**4. The questions.** In each, the right choice is not the longest, so the set's count of "right longest" is 0.
- **q15-3 (meaning-in-context):** the closest wrong choice adds a lack of care for other guests, which the text never says.
- **q16-4 (tone):** the closest wrong choice keeps the paragraph's content but sets the writer against the borrowing. A later paragraph welcomes help from outside.
- **q17-3 (fact-stated):** the closest wrong choice names the right staff but calls their part small. The text calls it vital.
- **q18-3 (purpose-of-part):** the closest wrong choice gives the two directions the wrong way round.

**5. The search** (by code, ids and counts only):
- **Restaurant words:** dropped for real hits. Kitchen had 22 hits in 7 ids; diner, restaurant, menu and waiter were mostly in the learning notes `S-test-argument` and `S-main-point`.
- **Cab trade:** dropped. Taxi had 10 hits in 5 ids, including `2017-slot2/p3`; driver had 55 hits in 17 ids.
- **Tailoring:** dropped. Tailor had 9 hits in `2025-slot3/q08`.
- **Used, with these counts:**
  - hotel, concierge, housekeeping, inn, lodging, booking and room service had 0 hits each.
  - guest had 4 hits in 3 ids (`2024-slot3/p3` 2, `2022-slot1/q01` 1, `2023-slot2/q20` 1), all passing.
  - linen had 2 hits in `2019-slot1/p1`, passing.
- **Words left out of the text:**
  - "lobby" (8 hits in 4 ids, among them the parent passage `2024-slot1/p3`).
  - "porter" (12 hits in 3 made ids).
  - "reception" (9 hits in 3 ids).
  - "hospitality" (3 hits in one made id).
- Rule 6 dropped nothing else.

**6. Rule 7:**
- **Invented:** the city, its greatest hotel, the hospital and homes, the nurse and the soap, the café keepers, the trade term, and the screens as that city uses them. The text says the city is made up.
- **Said less in 3 places:** the term set in the city's trade, not the real trade; the outsiders' doubt set on the city's hotels; and the screens as the city's, not "every large hotel".

**7. The tone question:** the line is a light, dry joke. The right choice's attitude word fits a light, dry line. Two wrong choices carry the same attitude word and are wrong only by content: each gives a cause of the fall that the text never names. The fourth is wrong by direction. No choice is wrong only by a shade of strength.

**8. Brief lines I followed without knowing the parent, with some doubt:**
- `features` / `kind_of_writing`: "closing a chain of three links". I read it as completing the chain with the guest's own word.
- `features`: "middle links", plural, in a chain of three. I made the middle link the staff, three kinds of them.
- q15 `knowledge`: `K-academic-vocabulary` is kept as the brief gives it, though the term here is a trade's word.

**9. I opened nothing rule 2 forbids.** I opened no past passage, question or record, nothing in `past_papers/`, `checks/` or `study/notes/`, no other brief, and no file of the old set. No program printed a sentence of a past paper to me.

**10. Checks:**
- **Before:** `npm ci`, `npm run types` and `npm test` (500 of 500) passed, and `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
- **After:**
  - `npm run types` passed.
  - `npm test`: 500 of 500, exit code 0.
  - `check-made`, `check-notes`, `lists --check`, `pastpapers/check` and `check-copy` all ended with 0.
  - `made-blind --draft` ran. Its sheet holds the new set as set 1 with four questions, the harbour set as set 2, and 8 questions standing alone; the old set is not on it. The sheet is kept in `scratch-0221/` and not committed.
  - `made-active --dry` would write 0 files.
  - `git diff main` shows only the old set, the new set and `BANK_STATUS.md`.
- No run failed. Nothing in the gate was skipped.
- Made units by status after: 37 active, 0 validated, 10 draft.

**Not done, as the note says:** the set's facts list and its two blind readings are for later notes. I need no decision from the owner.
