# Report on 0202-the-fact-lists-of-the-three-2024-s1-sets.md

- started: 2026-12-18T14:45:02Z
- finished: 2026-12-18T14:52:12Z
- exit code: 0
- main before: 84f4c7d · main after: b08a06c
- permission mode: auto

## The agent's report

# Report on note 0202: fact lists of the three 2024 slot 1 reading sets

All three sets now have a fact list, and all three now hold a claim to be made again. Every doubted claim sits on a sentence or choice that a question rests on, so no text was changed.

**1. Merged.** Branch `work/0202-facts-2024-s1-sets` was merged to `main` with a merge commit (`b08a06c`). Both are pushed, and `main` matches `origin/main`. The commits:
- `d0d2075`: list for p1
- `0314598`: list for p3
- `d6ea150`: list for p4
- `ffe22ec`: one line in `BANK_STATUS.md`

Before I started, 0199's line was in `BANK_STATUS.md` (`grep -c` gave 1) and none of the three passages had a `facts` list.

**2. Counts.** All three sets are marked `made_up: true`. Nothing was cut and nothing was said less.

| Set | Claims | True | Not sure | False | Make again | From choices |
|---|---|---|---|---|---|---|
| `made-2024-s1-p1-1` | 15 | 14 | 1 | 0 | 1 | 1 |
| `made-2024-s1-p3-1` | 10 | 7 | 3 | 0 | 3 | 1 |
| `made-2024-s1-p4-1` | 7 | 6 | 1 | 0 | 1 | 0 |

**3. Claims not marked true.** All five are "not sure" and all are marked "make again".
- **p1, a choice of 2024 slot 1 q07:** "a company of six or eight players is too small to fill a large hall". As a general rule this is doubtful: small casts play large halls all the time. It says more than the passage's own case. Changing it would change the question. This was a close call on whether to list it at all; the supervisor may overrule it.
- **p3, the first paragraph's closing line:** demography "had a proud age when it sent its method out and took nothing in". This is given as the real field's history, and I doubt it as history. The point q18 asks about and q16's quoted line rest on it.
- **p3, the field's "textbook person":** the claim that demography's standard model has the stage of life settle the great choices. As a picture of the real field it is a caricature. q15 rests on it.
- **p3, a choice of q17:** "no table can count" hope and fear. This is doubtful because surveys measure feelings and count them in tables.
- **p4, how packet yeast acts:** the claim that quick yeast getting into a kitchen makes an old sour ferment nearby stop rising, so the two cannot live side by side. I doubt this as a fact about real yeast. The whole story rests on it, and so do q20, q22 and q23.

One more call in p3: the name "timetable person" is said to come from the invented university's own anthropologists. I counted it as the invented place's and did not list it.

**4. Text.** No text changed. Each passage file gained only its `facts` list. The `version`, `word_count` and `updated` fields are unchanged.

**5. Sets now holding a "make again" claim:** `made-2024-s1-p1-1`, `made-2024-s1-p3-1` and `made-2024-s1-p4-1`. `check-made.ts` prints all three.

**6. Rule 7: does any set retell a real story?**
- **p1:** No. It follows a general trend in theatre: devised work set against copied touring shows. There is no real person or event behind it, and its dates are invented.
- **p3:** No. It follows a general trend of a real field turning to borrow from its neighbours. No real person or event is behind it.
- **p4:** No. It follows a general conservation pattern: a native kind is driven out by an incomer, survives in one refuge, then recovers in a guarded zone. I know no single real case it retells step by step.

**7. What I opened.** I opened only what rule 2 allows: the three sets' passages and questions, `made/RULES.md`, the code, and the `facts` of `made-2025-s2-p4-1` and `made-2025-s2-q23-3` for the shape of a list. I did not open the solutions or metadata of the three sets. I opened no past passage or question, no `past_papers/` file, no brief, nothing in `checks/` or `study/notes/`, no other made unit, and none of 0199's report or scratch files. Nothing was fetched.

**8. Tests and checks.**
- **Before:** `npm ci`, `npm run types`, `npm test` (500 passed), `check-made.ts`, `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all ended with 0.
- **After:** `npm run types` ended with 0 and `npm test` passed 500.
- `check-made.ts` ended with 0. None of the three sets is printed as without a list. It prints 3 units holding a claim to be made again: the three sets above.
- `made-blind.ts --draft` ran. Its sheet holds 3 sets and 10 standing-alone items, and is not saved in the repo.
- `check-notes.ts`, `lists.ts --check`, `pastpapers/check.ts` and `check-copy.ts` all ended with 0.
- `git diff main --stat` shows only the three `passage.json` files and `BANK_STATUS.md`.
- No run failed, and every check the note names was run.

**What I need:** a later note to make the three sets again. The supervisor should also decide whether the q07 choice in p1 should have been listed at all.
