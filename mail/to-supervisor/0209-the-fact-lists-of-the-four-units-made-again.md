# Report on 0209-the-fact-lists-of-the-four-units-made-again.md

- started: 2026-12-18T15:35:57Z
- finished: 2026-12-18T15:42:17Z
- exit code: 0
- main before: 94d2687 · main after: 630b0eb
- permission mode: auto

## The agent's report

# Report on note 0209: fact lists for the four 2024 slot 1 units

## 1. Merged
Merged into `main` with a merge commit (`630b0eb`) and pushed. The branch `work/0209-facts-2024-s1-again` is pushed too. The 0207 and 0208 lines were each found once in `BANK_STATUS.md`, and none of the four units had a fact list before this note.

Commits:
- `fee8d29` p1-2 list
- `0e10b45` p3-2 list
- `d14a7ca` p4-2 list
- `302a5ac` q19-2 list
- `b344763` the `BANK_STATUS.md` line

## 2. The units

| Unit | Claims | True / not sure / false | Cut / said less / make again | Made up | From choices |
|---|---|---|---|---|---|
| made-2024-s1-p1-2 | 11 | 11 / 0 / 0 | 0 / 0 / 0 | yes; the first sentence says the country is invented | 3 (shared with the passage: q06 choice 2, q07 choice 4, q08 choice 4) |
| made-2024-s1-p3-2 | 8 | 8 / 0 / 0 | 0 / 0 / 0 | yes; it says the university exists only in the essay | 0 |
| made-2024-s1-p4-2 | 8 | 8 / 0 / 0 | 0 / 0 / 0 | yes; it says the town exists only in the story | 0 |
| made-2024-s1-q19-2 | 5 | 5 / 0 / 0 | 0 / 0 / 0 | no; it makes real claims about the metric system | 1 (shared: choice 4) |

In the three made-up passages, I listed only the general claims about the real world, for example how theatre staging, archives, spam bots and closed networks work. Claims made only about the invented case were left off.

## 3. Claims not marked true
None.

## 4. Choice claims left off (rule 5)
- **p1-2:**
  - q05, choices 1–4: they speak only of the made-up case.
  - q06, choices 1 and 4: made-up case only.
  - q06, choice 3: its false claim is the reason it is wrong, because the passage says the opposite. The true claim is listed from the passage.
  - q07, choices 1–3: made-up case only.
  - q08, choices 1–3: made-up case only.
- **p3-2:**
  - q15, q17 and q18, all choices: made-up case only.
  - q16, choices 1–4: made-up case only. Choice 4's fire and flood is the invented school's and not in the passage.
- **p4-2:**
  - q20 to q23, all choices: made-up case only.
- **q19-2:**
  - Choices 1, 2 and 3: each one's false claim (that measures come from nature, that every system spreads widely, that some systems are natural) is the reason it is wrong, because the paragraph says the reverse.

## 5. Text changes
None. Every `version` and `word_count` is unchanged.

## 6. Units holding a "make again" claim
None. `check-made.ts` prints none.

## 7. Does a text retell a real story? (rule 7)
- **p1-2: no.** It follows a general trend in real theatre (small companies making their own pieces against copied touring shows). Its three revivals and the old companies belong to an invented country, and I know of no real history they match.
- **p3-2: no, as far as I can judge, but I list it for the supervisor.** No real person, place or event is told with only the names changed. However, its run of argument closely resembles a real debate in another social science: one field spreading its methods, then borrowing back, a model of the rational chooser, and one account of it faulted for leaving out the people in between. I take this as the parent's run carried over by its brief, set in a different field. The supervisor should judge it against the 0190 rule and the design copy's line that a made passage follows no one real essay's run of argument.
- **p4-2: no.** It follows general trends of the web (spam bots, guard questions, closed networks). No real case is behind it.
- **q19-2: no.** It is an argument with real facts, not a story.

## 8. What I opened
Nothing that rule 2 forbids. I opened only:
- the four units' passages, questions and records
- `made/RULES.md`
- the code of `check-made.ts`
- the shape of the `facts` of `made-2025-s2-p4-1` and `made-2025-s2-q23-3`

I wrote each list before opening anything else about that unit's making, and I did not open the solutions at all. I also read only the 0208 line of `BANK_STATUS.md`, to place the new line after it.

## 9. Tests and checks
- **Before any change:** `npm ci`, `npm run types` and `npm test` passed (500 tests), and the five start checks all exited 0.
- **After:**
  - `npm run types`: passed.
  - `npm test`: 500 passed, exit 0.
  - `check-made.ts`: exit 0. It prints no unit without a list and none to be made again.
  - `made-blind.ts --draft`: ran. Its sheet holds 3 sets (12 questions) and 10 standing-alone items, and was kept in `scratch-0209/`, not committed.
  - `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `pastpapers/check-copy.ts`: each exit 0.
  - `made-active.ts --dry`: writes 0 files.
  - `git diff main --stat`: only the four units' files and `BANK_STATUS.md`.
- **Failing runs:** none.
- **Not run:** nothing in the gate was skipped.

## What is not done, and what I need
- All four units stay `"draft"`. Their blind readings are not done; that is for a later note.
- The `facts` records only say whether a text is made up. Whether each text makes that plain is in section 2 of this report, not in the records.
- **What I need:** the supervisor's judgment on p3-2 under rule 7.
