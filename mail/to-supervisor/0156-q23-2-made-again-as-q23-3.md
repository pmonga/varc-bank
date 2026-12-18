# Report on 0156-q23-2-made-again-as-q23-3.md

- started: 2026-12-18T09:31:26Z
- finished: 2026-12-18T09:35:47Z
- exit code: 0
- main before: d907442 · main after: 5df994d
- permission mode: auto

## The agent's report

# Report on note 0156: `made-2025-s2-q23-2` made again as `made-2025-s2-q23-3`

## 1. Merged
The work is merged to `main` with a merge commit, and both the branch and `main` are pushed. `main` matches `origin/main`.
- `9d45ac5`: the old unit taken out, in a commit of its own (git keeps it).
- `5735eb9`: the new unit `made-2025-s2-q23-3` added. Status draft, `written by AI`, family `2025-s2-q23`, note 0156, version 1, no `facts` list.
- `84b1b9d`: `BANK_STATUS.md`, one line, counts only.
- `5df994d`: the merge.

Before starting I checked that note 0155's line is in `BANK_STATUS.md`, and that the old unit was on `main` with status draft.

## 2. The sentence
- **What changed:** the bond used to come in as something new. Now the sentence points back to the bond already told ("that same …") and to its loosening in the plague years, as told before.
- **Words changed:** 1 word out and 8 words in. One article became two pointing words, and one short clause on the plague years' loosening was added. The sentence goes from 52 to 59 words.
- **Checked by code:** the paragraph and the lead line are the same as before. The text differs only inside those words of the given sentence.
- The choice words are kept as they were. Their places were set by `made.ts` for the new id.

## 3. Each wrong gap
- **Gap 1:** nothing comes before it. The narrower and wider words, the centuries and the bond all point back to nothing.
- **Gap 2** fails on three grounds a reader can point to, and a fourth from before:
  - (a) "those centuries": no centuries are named yet.
  - (b) "that same legal bond": no bond has been told yet.
  - (c) the plague years and the loosening: neither is told until the next line.
  - (d) it still splits the change the opener promises from the line that says what that change was.

  The line after gap 2 reads whole without the sentence.
- **Gap 4:** it would give a "first gain" after the line that has already given the second gain. By that point the paragraph has turned to a further matter, and the sentence's pointers would reach back across that turn.

## 4. The solution
Only these were written again:
- **The lines on why gaps 1 and 2 are wrong:** gap 1's line now names the bond too. Gap 2's line now gives the three pointers with nothing before them, and keeps the split-pair ground.
- **The `check` line:** it now names the plague, the bond and its loosening, and the extra pointers at gap 2.
- **`css.entry_point`:** it now adds the bond pointer.

The rest was not reworded. Only the choice numbers in the answer, the `wrong` list, the traps and the `best_wrong` choice moved, to follow the new places. The `wrong` list and traps still match the choices. The steps, the way, the knowledge and the skills are unchanged.

## 5. How sure I am
Sure. Once the new words point back, no gap but the record's can be defended.

On rule 6: the new words say nothing of the world that the paragraph does not already say. The plague years did see the bond loosen.

## 6. What I opened
I opened only what rule 2 allows: the brief, the old unit, `made/RULES.md`, the code, and the 0154/0155 lines of `BANK_STATUS.md` (to find where to add mine). I did not open `checks/made/`, any past passage, question or record, `past_papers/`, or `study/notes/`. No program printed a sentence of a past paper to me.

## 7. Tests and checks
- **`npm test`:** 495 passed before and 495 after. No failing run.
- **`npm ci` and `npm run types`:** both passed, before and after.
- **The five checks** (`check-made.ts` with the closeness check, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts`, `pastpapers/check-copy.ts`): all ended with 0, before and after.
  - At the end, `check-made.ts` gave the new unit a likeness of 0.183 to its parent, with 0 shared runs of five words.
  - It lists the new unit as having no facts list yet.
- **The blind sheet:** `made-blind.ts --draft` ran. Its sheet holds the new words and not the old (the sheet shows labels, not ids). The sheet was deleted and is not saved in the repo.
- **What changed against `main`:** only the old unit out, the new unit in, and `BANK_STATUS.md`. The study lists (`study/skills.md`, `knowledge.md`, `kinds.md`) and the design copy were not opened; the work did not need them.

## Not done, and what is needed
- The new unit has no fact list yet. A fresh session writes it in the next note.
- After that, it needs two new blind readings.

I need no decision from the owner.
