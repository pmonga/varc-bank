# Report on 0162-fact-lists-of-the-four-slot-3-sets.md

- started: 2026-12-18T10:32:23Z
- finished: 2026-12-18T10:37:45Z
- exit code: 0
- main before: 9e0b5b7 · main after: 8904e62
- permission mode: auto

## The agent's report

# Report: note 0162, the fact lists of the four slot 3 reading sets

## 1. Merged
Yes. Branch `work/0162-facts-2025-s3-sets` is merged to `main` with a merge commit (`8904e62`), and both are pushed. `main` matches `origin/main`.

Commits:
- `1bdfb07`: facts of p1
- `a4c3561`: facts of p2
- `df87bc9`: facts of p3
- `4e72a8e`: facts of p4
- the `BANK_STATUS.md` line

Before starting I checked: 0158 is on `main`, and no earlier run had left work behind (only the old scratch folders).

## 2. Counts for each set
| Set | Claims | True | Not sure | False | Cut | Said less | Make again | Made up | From choices |
|---|---|---|---|---|---|---|---|---|---|
| `made-2025-s3-p1-1` | 9 | 9 | 0 | 0 | 0 | 0 | 0 | no | 1 |
| `made-2025-s3-p2-1` | 18 | 17 | 1 | 0 | 0 | 0 | 1 | no | 2 |
| `made-2025-s3-p3-1` | 6 | 6 | 0 | 0 | 0 | 0 | 0 | yes | 0 |
| `made-2025-s3-p4-1` | 6 | 6 | 0 | 0 | 0 | 0 | 0 | yes | 1 |

For p3 and p4, only general claims about how the real world works are listed. Nothing said only of the invented city or republic is listed.

## 3. The one claim not marked true
- **Set:** p2, in 2025 slot 3, q10-1, choice 3.
- **Claim:** that "tasting for character" is the stance most often set against counting faults.
- **Mark:** not sure.
- **Why:** setting character against a faultless wine is a common idea in wine talk. But I cannot stand behind "most often", over other stances such as the vineyard or pleasure. The doubt is also not the reason the choice is wrong.
- **What was done:** the claim is in a choice, and a question is never mended by a fact change. So the text is left as it is, and the claim is marked `"make again"`.

Two judgement calls, for the supervisor to rule on if wanted:
- **Not listed: 2025 slot 3, q03-1, choice 2,** which says one of the passage's two "powers" is "the older and gentler". The powers are the writer's own rough division, and I found no fact there that could be checked.
- **Not listed: 2025 slot 3, q04-1, choice 3,** which says planners "will in the end" pave the tracks. The passage says the true thing ("sometimes", and afterwards), and that is the reason the choice is wrong.

## 4. Text
No text changed in any set. Word count, version and date are unchanged.

## 5. Sets that now hold a `"make again"` claim
`made-2025-s3-p2-1`. It needs to be made again in a later note.

## 6. What I opened
Only:
- the four sets' `passage.json` files and their questions' `question.json` files;
- `made/RULES.md`;
- `BANK_STATUS.md`;
- the code of `check-made.ts`;
- the `facts` of `made-2025-s2-p4-1` and `made-2025-s2-q23-3`, for the shape of a list.

I did not open the sets' solutions or other records, so each list was written before I saw anything else of that set's making. I opened nothing that rule 2 forbids: no past passage or question, no `passages/`, `questions/` or `past_papers/`, no brief, no `checks/`, no `study/notes/`, no slot 3 standing-alone question, and no 0158 report or scratch file. The output of `made-blind.ts --draft` was written to a log in my scratch folder; I saw only its last three lines, which are made text. Nothing was fetched.

## 7. Tests and checks
| Check | Before | After |
|---|---|---|
| `npm ci` | 0 | not rerun |
| `npm run types` | 0 | 0 |
| `npm test` | 495 pass | 495 pass |
| `check-made.ts` | 0 | 0 |
| `made-blind.ts --draft` | not run | runs, exit 0 |
| `check-notes.ts` | 0 | 0 |
| `lists.ts --check` | 0 | 0 |
| `pastpapers/check.ts` | 0 | 0 |
| `pastpapers/check-copy.ts` | 0 | 0 |

- `check-made.ts` after the work no longer lists any of the four sets as without a facts list. It lists 4 units still without one (q07-1, q08-1, q09-1 and q15-1, which are the next note's). It lists 1 unit holding a claim to be made again: `made-2025-s3-p2-1`.
- `git diff main --stat`, run before the merge, shows only the four `passage.json` files and `BANK_STATUS.md`.
- No run failed.

## What I need
A later note to make `made-2025-s3-p2-1` again, and a ruling if the supervisor disagrees with either of the two choices I left off the lists.
