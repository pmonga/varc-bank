# Report on 0185-the-five-left-out-briefs-said-again-at-the-grain.md

- started: 2026-12-18T12:26:08Z
- finished: 2026-12-18T12:30:22Z
- exit code: 0
- main before: a327f9e · main after: 326469d
- permission mode: auto

## The agent's report

# Report: note 0185, the five left-out briefs said again at the grain

**1. Merged.** The work is on `main` and pushed. 0184 was on `main` before I started (`grep -c` found 1 line).
- `fc5fe5a`: the briefs
- `7018554`: `BANK_STATUS.md`, one line
- `326469d`: the merge commit

**2. Each of the five**

| Parent | Result | Lines said again | `kind_of_writing` words after |
|---|---|---|---|
| `2025-s2-q05` | changed | 16 (kind_of_writing, parent_close, joins 1–7, steps 1–3, right_answer, 3 traps) | 18 |
| `2025-s2-q06` | changed | 10 (kind_of_writing, parent_close, joins 2, 4, 5, 6, steps 1–2, right_answer, trap for choice 2) | 18 |
| `2025-s2-q22` | changed | 11 (parent_close, joins 1–5, step 4, right_answer, traps for choices 1, 2, 5) | 16 (unchanged) |
| `2025-s3-q14` | changed | 2 (join 5: "its tools and what they held" was dropped; trap for choice 5: "what lives with the objects" became "the objects alone") | 16 (unchanged) |
| `2025-s3-q06` | left as it was | 0: every line already names things only by their role | 19 |

**3. Lines I could not say at the grain:** none. Two things were dropped rather than reworded, with no loss to what the brief fixes:
- In `2025-s2-q22` join 4, "how many members and what they are used for" became just "a background line that says what the group is".
- In `2025-s3-q14` join 5, "tools and what they held" was cut.

**4. The fixed parts are unchanged.** I checked by code, comparing each brief before and after. These are identical in all five:
- the field names and their order
- id, of, note, status, kind, sentences, words, skills, knowledge, form and asks
- the counts of joins, steps and traps
- each trap's parent choice, fault and fields

No `parent_doubt` was added or removed. No field was added.

**5. Files I did not open:** none of `past_papers/raw/`, `past_papers/raw-keys/`, any key page or explanation, `checks/made/`, `made/questions/`, `made/passages/` or `study/notes/`. I also did not open the parents' records in `questions/`; I worked from the five briefs, the three model briefs, `made/RULES.md` and `check-made.ts`. No site was contacted.

**6. Tests and checks**
- **Before:** `npm ci`, `npm run types` and `npm test` (500 passed) all passed. All five checks ended with 0.
- **After:**
  - `npm run types` passed.
  - `npm test`: 500 passed, exit 0, not piped.
  - `check-made.ts` ended with 0 over 28 briefs.
  - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` (24 papers) and `check-copy.ts` each ended with 0.
  - `git diff main --stat` showed only the four briefs and `BANK_STATUS.md`.
- **Not run:** nothing that the note asked for was left unrun.
- **Failing runs:** none, before or after.

**Not done:** nothing.

**Needed:** nothing. Whether the new lines meet the grain is my own judgement, because no check tests for it; the supervisor's read will settle it. Scratch files are in `scratch-0185/`, which is not tracked.
