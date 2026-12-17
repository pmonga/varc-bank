# Report on 0001-the-varc-section-read-out-of-the-kept-pages.md

- started: 2026-12-17T09:22:39Z
- finished: 2026-12-17T09:33:28Z
- exit code: 0
- main before: bebbe9d · main after: 81431d6
- permission mode: auto

## The agent's report

# Report: note 0001, the VARC section read out of the kept pages

## 1. Merged
The work is merged to `main` with a merge commit and pushed. Merge commit `81431d6`, work commit `3143f5e`, branch `work/0001-varc-read-out`. All four files the note named were on `main` before I started. At the start, `npm ci`, `npm run types` and `npm test` passed (15 tests).

## 2. No request was made
- The new flag is `--kept-only`. Under it the program never calls fetch: any request throws before it is sent. It reads only `raw/`, and it obeys the kept `robots.txt` (the latest copy) without asking the site again. It needs no contact, because nothing is sent.
- How I know:
  - The real run ended with "done: 0 requests (kept-only)", and `inventory.json` says `requests: 0` and `kept_only: true`.
  - `past_papers/raw/` is unchanged (git shows no difference).
  - In the tests, the program's fetch and the global fetch both fail the test if anything is asked.

## 3. Counts (each slot of a year is the same)

| Paper | Questions | Passages | Tied to a passage | Standing alone | Typed | Key from the page |
|---|---|---|---|---|---|---|
| 2017 slot 1 / slot 2 | 34 / 34 | 5 / 5 | 24 / 24 | 10 / 10 | 7 / 7 | 1 / 0 |
| 2018 slot 1 / slot 2 | 34 / 34 | 5 / 5 | 24 / 24 | 10 / 10 | 7 / 7 | 1 / 0 |
| 2019 slot 1 / slot 2 | 34 / 34 | 5 / 5 | 24 / 24 | 10 / 10 | 7 / 7 | 0 / 1 |
| 2020 slots 1, 2, 3 | 26 each | 4 each | 18 each | 8 each | 5 each | 1, 0, 1 |
| 2021 slots 1, 2, 3 | 24 each | 4 each | 16 each | 8 each | 5 each | 1, 0, 0 |
| 2022 slots 1, 2, 3 | 24 each | 4 each | 16 each | 8 each | 3 each | 1, 1, 0 |
| 2023 slots 1, 2, 3 | 24 each | 4 each | 16 each | 8 each | 4 each | 1, 1, 1 |
| 2024 slots 1, 2, 3 | 24 each | 4 each | 16 each | 8 each | 2 each | 1, 1, 1 |
| 2025 slots 1, 2, 3 | 24 each | 4 each | 16 each | 8 each | 4 each | 0, 1, 0 |
| **Total** | **642** | **102** | **438** | **204** | **111** | **15** |

- Every paper has the count you expected; the total is 642.
- 15 questions carry a key from the page, all marked not official. I did not look for a key anywhere else.
- No VARC question has a picture.

## 4. Rule 7: three papers checked against the kept page
**My rule:** slot 2 of the latest year in each band, which gives 2019 slot 2, 2020 slot 2 and 2025 slot 2. The five questions were numbers 1, 6, 12, 18 and 24 of each paper. I compared what was read with a second, independent read of the page (Python's own HTML parser). That read skipped the site's solution and explanation blocks.

- **2019 slot 2:** all 5 passages are the same as the independent read, word for word and paragraph for paragraph. Each starts with the paper's own opening line, ends at a full stop, and has its paragraphs kept apart. Its questions are 1–5, 6–10, 11–15, 20–23 and 24–28. The 5 questions and their choices match. q18 is typed, stands alone and keeps its direction.
- **2020 slot 2:** all 4 passages match. Their questions are 2–6, 12–16, 17–20 and 23–26. The 5 questions match. q1 is typed and stands alone.
- **2025 slot 2:** all 4 passages match. Their questions are 1–4, 8–11, 13–16 and 18–21. The 5 questions match. q6, q12 and q24 stand alone.
- **Across all 24 papers:** for each of the 642 questions I checked that its passage is the nearest block before it on the page. There were no mismatches.
- **Typed questions:** 98 of the 111 have their numbered sentences whole and in order. In the other 13 the oddities are the page's own (a missing full stop, "l." where "1." is meant, "2 ." with a space, a label at the start of a line), and the read text matches the HTML. Examples are 2017 slot 1 q15, 2018 slot 1 q20, 2019 slot 1 q27 and 2023 slot 1 q24.

## 5. What I mended in the reading
- **Paragraphs ran together** in 33 of 2958 passages, questions and choices, where the page's source had no space between paragraphs. Text is now read with each paragraph, and each line break, on its own line.
- **Blocks taken as passages that were not passages:** 112 "answer them individually" blocks, and 2 direction blocks in 2019 slot 2. Now an "individually" block is not kept, and the questions after it stand alone. A direction is kept on its questions as `direction`. The patterns are in `config/pastpapers.json` (`read.alone` and `read.direction`).
- **No passage runs past the end of its section** any more.
- **Each passage file now lists its questions.**
- Each of these has a test on a made-up page in the same layout.

## 6. Standalone kinds (my first guess, 204 in all)
- Sentences to put in order, answer typed: 63
- The sentence that does not belong, answer typed: 48
- Summary of a paragraph, with choices: 66
- Where a sentence fits in a paragraph, with choices: 27 (2022–2025 only)
- Sentence to complete a paragraph: none seen

## 7. Checks
| Check | Result |
|---|---|
| `npm run types` | passes |
| `npm test` | 26 pass (the 15 old tests unchanged, 11 new) |
| `npx tsx scripts/pastpapers/check.ts` | ends with 0 |
| (a) a kept-only run makes no request | test passes |
| (b) a page not kept: the run stops, names the paper, nothing written | test passes; also tested with nothing kept, and with a picture not kept |
| (c) without the flag the manners are as before | the old tests pass unchanged |
| (d) `check.ts` ends with 1 on each broken case, 0 on the bank | test passes on 14 broken cases (one or more for each part of rule 9), and on the real bank |

- **How `check.ts` tests for the site's solution:** it looks at the page's solution fields by code only and prints nothing from them. It fails if any run of 8 words from them, not also in the paper's own words, is in a read file. It also fails on a field named for them, or on the page marks of where they sit.
- **Two rules I added beyond the note:** a passage must have at least 150 words, so a direction cannot pass as one, and a typed question must not be tied to a passage.
- **Not run:** the run that fetches, as the note said.
- **Not checked by me:** any answer, and any solution text.

## Not done
Nothing the note asked for is left.

## What I need
No decision is needed for this note. One thing I noticed: `CLAUDE.md` says the contact in the user agent is `Alchemist, New Delhi`, but the code takes it from `ATP_PASTPAPERS_CONTACT` on the box. I left that as it is; a run that fetches would need that variable set to match.
