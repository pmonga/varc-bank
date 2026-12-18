# Report on 0108-two-made-units-made-again.md

- started: 2026-12-18T04:26:42Z
- finished: 2026-12-18T04:36:37Z
- exit code: 0
- main before: 5c530e1 · main after: ab2a946
- permission mode: auto

## The agent's report

# Report on note 0108: two made units made again as `-3`

The work is merged to `main` with a merge commit, and both `main` and `work/0108-made-again-3` are pushed. Note 0105 was on `main` (`checks/made/readers.json` is there), so the work went ahead.

## 1. Commits
- `b55991b`: the two `-2` units taken out, in a commit of their own. `checks/made/` is not changed.
- `85d9eef`: `made-2025-s1-q19-3` added.
- `2768c7c`: `made-2025-s1-q11-3` added.
- `d08f2ba`: one line in `BANK_STATUS.md`, counts only.
- `ab2a946`: the merge.
- While I worked, `main` gained one commit from the planning chat: design copy v1.03 (`41cc499`). I merged after it and ran the whole gate again on the merged `main`.

## 2. The units
- **`q19-3`:** children of big families. Field: family life, a common belief.
  - Likeness 0.138 (the line is 0.23), 0 shared runs of five words.
  - Sure.
- **`q11-3`:** barn raisings in old farm districts. Field: rural history and custom.
  - Likeness 0.128, 0 shared runs of five words.
  - Sure.
- Both are `draft`, note `0108`, version 1, "written by AI". Places and answers were set by `made.ts`.

## 3. `q19-3`: the orders
I tried all 24 orders. The record is `scratch-0108/orders.md`, not committed.
- **18 orders open with a sentence other than the opener.** Each fails on its first word or words: a pointer back ("such"), a pronoun with nothing named before it, a "that" pointing to a scene not yet told, or a turn word ("Yet").
- **Five orders keep the opener first and are wrong:**
  - The nearest, with the closer before the change: the closer's "that …" points to a change that has not yet been told.
  - The change straight after the opener: its "that …" points to the scene that comes next.
  - The change second, the closer third: the same unpartnered pointer.
  - The closer second, then scene, then change: the turn word and its pointer come straight after the opener, with nothing to turn on.
  - The closer second, then change, then scene: two unpartnered pointers.
- The closer has a turn word and a pointer, and widens the point to anyone. Nothing in it sets up a later sentence.
- **The code would not let me do one part of rule 4.** `check-made.ts` (its rule 4) allows a typed question exactly one wrong line for each of the parent's wrong choices, each tied to a different one; that means two here. So `wrong` holds the brief's two traps: the closer put first, and the change straight after the opener. The nearest other order is weighed in the solution's `check` text instead.

## 4. `q11-3`: the gaps
The given sentence brings in "a raising day", and the line after gap 1 says "that day", which points straight back to it. The second half of the sentence looks forward, so it cannot sum up any part that comes later.
- **Gap 2:** it comes after the day has been told and praised, bringing the day in again as new. That leaves "that day" with nothing before it.
- **Gap 3:** it breaks the run on the beams, where "Each piece" needs the beams just before it. "That day" is again left without a partner.
- **Gap 4:** nothing on sharing on either side. It promises a test that does not follow, and "that day" is left without a partner.

## 5. The right choice's place and length
- The answer of `q11-3` is choice 3.
- All four choices are "Gap n", so the right choice ties as the longest, and a tie counts.
- Among the standing-alone questions with choices, the right choice is the longest in 1 of 2 (`q18-2` is typed, so it has no choices). The limit is 1.

## 6. The search
I searched by code, printing counts and ids only, in `passages/`, `questions/`, `study/notes/` and `made/`. There were 0 hits in either parent's slot.
- Words searched: big or large families, only child, brood, sibling, Sunday lunch, left or leaving home, shout, crowded table, barn, raising, proverb, many hands, light work, burden, halved, master builder, beam, footing, timber, sawmill, neighbour, settler, frame, that move, voices.
- One change came from this: the "many hands" proverb appears in one learning note, so I used another real saying instead.

## 7. What I opened
I opened only the two briefs, the two `-2` units, `checks/made/`, and the code. I did not open any past passage or question, `passages/`, `questions/`, `past_papers/` or `study/notes/`.

## 8. Tests and checks
- **Tests:** 423 pass before, and 423 pass after, on the branch and again on the merged `main`.
- **Each check ended with 0, at the start, on the branch and on the merged `main`:** `npm run types`, `check-made` (and the closeness check), `check-notes`, `lists --check`, `pastpapers/check`, `check-copy`.
- **`made-blind`** printed its sheet with 12 items and ended with 0. The sheet is kept only in `scratch-0108/`, not in the repo.
- **`git diff main --stat`** showed only the two `-2` folders gone, the two `-3` folders added, and `BANK_STATUS.md`. Git shows the two metadata files as renames.
- **Not run:** no blind reading of the `-3` units. That is for a later note.

## What I need
1. **A decision on the `wrong` list.** Should an order question's `wrong` list be able to hold more lines than its parent's traps? If yes, `check-made.ts` has to change, by a note.
2. **The new design line (v1.03) on real-world claims.** `q11-3` makes claims about the real world that a fresh session should mark before it is validated:
   - barn raisings in North American farm districts;
   - the beams cut beforehand, and the pieces marked;
   - the custom fading once farm work was paid for;
   - a few communities keeping it still.

   I believe all of these, but the causal one (fading once work was paid) is a simplification.
