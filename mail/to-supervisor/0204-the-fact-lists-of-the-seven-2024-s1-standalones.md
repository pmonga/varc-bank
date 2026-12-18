# Report on 0204-the-fact-lists-of-the-seven-2024-s1-standalones.md

- started: 2026-12-18T14:56:48Z
- finished: 2026-12-18T15:03:18Z
- exit code: 0
- main before: eb6d529 · main after: e201e65
- permission mode: auto

## The agent's report

Waiting for the retried push to report.

# Report: note 0204, fact lists of the seven standing-alone questions of CAT 2024 slot 1

## 1. What happened
All seven lists are written and merged to `main` with a merge commit (`e201e65`), and both the branch and `main` are pushed. One of the seven now holds a claim to be made again: `made-2024-s1-q19-1`.

0201 is on `main`: `grep -c` gave 1. None of the seven had a `facts` list before this note.

Commits on `work/0204-facts-2024-s1-alone`, one per question, then the status line:
- q01-1 `56d4943`
- q10-1 `d94f9e4`
- q24-1 `3040048`
- q02-1 `aab2c29`
- q09-1 `f629b60`
- q19-1 `ae786ad`
- q04-1 `a78c251`
- `BANK_STATUS.md` `6f4f5a6`

The first branch push failed twice with a server error on GitHub's side. A retry about 90 seconds later went through. Nothing was forced.

## 2. The lists

| Question | Claims | True / not sure / false | Cut / said less / make again | Made up | Claims from choices |
|---|---|---|---|---|---|
| q01-1 (gap) | 9 | 9 / 0 / 0 | 0 / 0 / 0 | no | 0 |
| q10-1 (gap) | 1 | 1 / 0 / 0 | 0 / 0 / 0 | yes, plain ("an invented town") | 0 |
| q24-1 (gap) | 4 | 4 / 0 / 0 | 0 / 0 / 0 | yes, plain ("the imagined valley") | 0 |
| q02-1 (summary) | 8 | 8 / 0 / 0 | 0 / 0 / 0 | no | 0 |
| q09-1 (summary) | 2 | 2 / 0 / 0 | 0 / 0 / 0 | yes, plain ("the imagined country") | 0 |
| q19-1 (summary) | 4 | 3 / 1 / 0 | 0 / 0 / 1 | no | 1 |
| q04-1 (odd one out) | 4 | 4 / 0 / 0 | 0 / 0 / 0 | yes, plain ("the imagined town") | 0 |

In all: 32 claims, 31 true, 1 not sure, 0 false. Each made-up text says plainly that its case is invented; none only uses an invented name. For those, only the general claims are listed.

## 3. The claim not marked true
- **q19-1, choice 1:** a system of measure is made to seem natural so as to hide whose interests it serves. Marked "not sure": it is a contested reading, not a known fact. The paragraph says nothing of interests, so the choice does not turn the passage round, and rule 0119 does not take it off the list. It sits in a choice the question turns on, so the text is left and the claim is marked "make again".

## 4. Choice claims left off the lists (rule 5)
**q02-1:**
- Choice 1: its false "because" link is the very reason it is wrong; the passage gives the true cause, the wing.
- Choice 3: "a kite can do more than an aeroplane" overstates the passage's "some powers beyond", which the passage states truly. This is a judgement call: the overstatement is one reason the choice is wrong, not the only one. The supervisor may read it otherwise.
- Choices 2 and 4: they only repeat claims of the text, which are already listed.

**q09-1:**
- Choices 1, 2, 3 and 4 speak only of the made-up country's instructors and learners, with no general claim.

**q19-1:**
- Choice 1, "some systems are natural": it turns the passage round, and the passage says the true thing. Off the list. Its "interests" clause is on the list (section 3).
- Choice 2, "every system": it turns round the passage's "some". Off the list.
- Choice 4, "they come from nature": it turns the passage round. Off the list.
- Choice 3: it only repeats claims of the text.

## 5. Text changes
None. No version, `updated` or `word_count` changed.

## 6. Units holding a "make again" claim
- New from this note: `made-2024-s1-q19-1`.
- `check-made.ts` also lists `made-2024-s1-p1-1`, `-p3-1` and `-p4-1`. These come from 0202 and were already listed before I started.

## 7. Rule 7: does a text retell a real story?
None of the seven does.
- **q01:** a general essay on rivets in industry, not one case.
- **q10:** a pictured airport layout; no real history is followed.
- **q24:** a pictured cheese style and fair; I know of no real history it tracks step by step.
- **q02:** general facts about kites, not a story.
- **q09:** a pictured change in driving teaching, not one real case.
- **q19:** an argument about measure, not a story.
- **q04:** a pictured fall in volunteers. The theme of fewer volunteers is common, but the text retells no one real case.

## 8. What I opened
Only the seven `question.json` and `metadata.json` files, `made/RULES.md`, the code of `check-made.ts`, and the `facts` of `made-2025-s2-q17-1` and `made-2025-s2-q23-3`. I did not open the seven solutions; they were not needed. I opened nothing rule 2 forbids, and no past passage, question or brief. To match the format of the status line, I looked at 0203's diff of `BANK_STATUS.md`.

`made-blind.ts --draft` was saved only in `scratch-0204/`. I counted its headers, and one count command printed about three lines of a draft set's text to my screen by mistake.

## 9. Checks
| Check | Start | End |
|---|---|---|
| `npm ci` | 0 | not rerun |
| `npm run types` | 0 | 0 |
| `npm test` | 0, 500 passed | 0, 500 passed |
| `check-made.ts` | 0 | 0, none of the seven printed as without a list |
| `check-notes.ts` | 0 | 0 |
| `lists.ts --check` | 0 | 0 |
| `pastpapers/check.ts` | 0 | 0 |
| `pastpapers/check-copy.ts` | 0 | 0 |
| `made-blind.ts --draft` | not run | ran, 3 sets and 10 standing-alone items |
| `made-active.ts --dry` | not run | 0 files written; 28 active, 0 validated, 13 draft |

- No run failed.
- `git diff main --stat` showed only the seven `metadata.json` files and `BANK_STATUS.md`.
- Nothing was fetched.

## What I need
Nothing. `made-2024-s1-q19-1` waits for a later note to make it again.
