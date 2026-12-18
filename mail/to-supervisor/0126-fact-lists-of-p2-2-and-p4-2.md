# Report on 0126-fact-lists-of-p2-2-and-p4-2.md

- started: 2026-12-18T06:39:57Z
- finished: 2026-12-18T06:45:27Z
- exit code: 0
- main before: 14cbb2a · main after: 7f78e3d
- permission mode: auto

## The agent's report

# Report on note 0126: fact lists for `made-2025-s1-p2-2` and `made-2025-s1-p4-2`

Both fact lists are written and merged to `main`. One set, `made-2025-s1-p4-2`, now holds claims to be made again and is listed for the supervisor.

## 1. Merge and commits
- The 0124 sets were on `main`, so I went ahead.
- Branch `work/0126-facts-p2-p4`. Commits: `c196791` (the two lists), `0ade366` (`BANK_STATUS.md`, one line, counts only). Merge commit `7f78e3d`. Branch and `main` are pushed.

## 2. Counts

| | `made-2025-s1-p2-2` | `made-2025-s1-p4-2` |
|---|---|---|
| Claims | 15 | 28 |
| True / not sure / false | 15 / 0 / 0 | 24 / 3 / 1 |
| From the passage | 14 | 18 (one is the new wording, below) |
| From choices | 1 | 10 |
| Cut / said less / make again | 0 / 0 / 0 | 0 / 1 / 3 |
| Made up | no | no |

## 3. Claims not marked true (all in `made-2025-s1-p4-2`)
- **Paragraph 1, "a patch of the sun's surface releases a flare": not sure.** Flares start in the sun's lower atmosphere above active regions, not strictly at the surface. No question rests on it, so I said it less: "a patch of it releases…". The new wording is listed and marked true.
- **`made-2025-s1-q23-2`, choice 3, "households won't act on an alert at all unless it forecasts the storm exactly": false.** People act on warnings that are far from exact. The passage does not speak to this. The question turns on this choice, so it is left and marked "make again".
- **`made-2025-s1-q23-2`, choice 1, "most households let the alert pass or act at scattered times": not sure.** It is a flat claim about how real households behave, and I cannot say either way. Left, marked "make again".
- **`made-2025-s1-q23-2`, choice 4, "households respond at about the same time, so their demand adds up to a peak": not sure.** Same reason as choice 1. Left, marked "make again".

## 4. Text changed
- Only `made-2025-s1-p4-2`, paragraph 1: one word cut. `word_count` went from 570 to 569, version from 1 to 2, `updated` set. The closeness check still passes (likeness 0.147, no shared runs of five words).
- No question or choice uses that sentence or its word "surface".
- `made-2025-s1-p2-2`: no text change.

## 5. Sets holding a "make again" claim
- `made-2025-s1-p4-2`, all three in question `made-2025-s1-q23-2`.

**Question for the supervisor:** are the choices of an assumption question claims about the world at all, or only suppositions about the passage's pictured alert?
- I judged them as claims, under the round 104 ruling.
- If they are not claims, the three marks on `made-2025-s1-q23-2` drop away.
- A remade question whose choices state flat behaviour claims of the same kind would be marked the same way again.

## 6. What I opened
- Only the two `-2` sets' passage and question files, `made/RULES.md`, `BANK_STATUS.md` and the code of `check-made.ts`.
- I did not open the `-1` sets or their lists (git history included), any past passage, question or record, `past_papers/`, any brief, `checks/` or `study/notes/`.
- No request was made to any site.

## 7. Checks
- **Tests:** 456 before, 456 after, all pass. `npm test` was not piped.
- **Before the change:** `npm ci`, `npm run types`, `check-made`, `check-notes`, `lists --check`, `check`, `check-copy` all ended with 0.
- **After the change:**
  - `npm run types`: 0.
  - `check-made`: 0. It no longer prints either set as without a list, and it prints `made-2025-s1-p4-2` as holding a claim to be made again.
  - `made-blind`: ran with 0 and changed no file.
  - `check-notes`, `lists --check`, `check`, `check-copy`: 0.
- `git diff main --stat` showed only the two `passage.json` files and `BANK_STATUS.md`.
- No run failed. Nothing in the gate was skipped.
- Both sets stay `"draft"`. Their blind readings are not done; they are a later note's work.
