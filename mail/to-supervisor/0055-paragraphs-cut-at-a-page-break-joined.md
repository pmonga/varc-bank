# Report on 0055-paragraphs-cut-at-a-page-break-joined.md

- started: 2026-12-17T17:12:11Z
- finished: 2026-12-17T17:22:28Z
- exit code: 0
- main before: aacdf3f · main after: b104dce
- permission mode: auto

## The agent's report

# Report on note 0055: paragraphs cut by a page break are joined, and our paragraph numbers are mended

## 1. Merged
The work is merged to `main` as commit `b104dce`, and `main` is pushed. The branch was `work/0055-join-cut-paragraphs`, with 5 commits. Notes 0052, 0053 and 0054 were already merged before I started.

## 2. How the reader finds a cut
- **By the rule alone.** Two paragraphs are one when the first ends with no sentence end and the next begins with a lower-case letter. A sentence end is `.`, `?`, `!`, `:` or `…`, with any closing quote or bracket after it.
- **The join:** one space between the parts, or none after a dash.
- **The page's structure is not used.** But I looked: all 9 cuts were a `<br>` inside one `<p>`.

## 3. The joins (9 in all)
| Paper | Joins | Built |
|---|---|---|
| 2019-1 | p2: 1+2, 3+4+5; p3: 5+6; p5: 1+2, 3+4 (6 joins) | yes |
| 2019-2 | p4: 5+6; p5: 1+2 (2 joins) | no |
| 2023-3 | p1: 5+6 (1 join) | yes |

- No other paper has a cut, including 2017 and 2018.
- **One pair the rule does not catch:** 2017-1 p2, 5/6. The first ends with no sentence end, but the next begins with a capital, and the page breaks there with a new `<p>`. It is left as read.

## 4. Paragraph counts of the solved passages touched
| Passage | Before | After |
|---|---|---|
| 2019-1 p2 | 7 | 4 |
| 2019-1 p3 | 6 | 5 |
| 2019-1 p5 | 6 | 4 |
| 2023-3 p1 | 6 | 5 |

**One word count changed, where the note expected none:** 2019-1 p5 went from 502 to 501. The note's rule joins with no space after a dash, so the two words either side of that dash now count as one word. The word counter already counts every other unspaced dash that way. I followed the note's rule.

## 5. Paragraph numbers
- **Moved by code:** 30 in all.
  - 2019-1: 29, with 7 repeats left out.
  - 2023-3: 1, with 1 repeat left out.
- **Mended by hand in our sentences:** 27, all in 2019-1.
  - q10: 7
  - q12: 1
  - q13: 2
  - q15: 1
  - q18: 3
  - q29: 3
  - q30: 1
  - q31: 3
  - q32: 1
  - q33: 5
  - 2023-3: 0, because no sentence there names the old paragraph 6.
- **Two mends changed words as well as a number:**
  - 2019-1 q18: "paragraphs 5 and 6" became "paragraph 5", since both are now one paragraph.
  - 2019-1 q13 (`css.json`): our note said the stem's paragraph 3 "is paragraph 6 here, since the reader split the passage at page breaks". That is no longer true, so it now says "is paragraph 3 here".
- **The stem's own "paragraph 3" in q13 is not changed.** It now matches our numbering, as the note expected.
- **`checks/`:** it holds 0 paragraph mentions for 2019-1 and 2023-3.

## 6. No answer or status changed
- Changed `answer`, `sure` and `status` lines: 0, 0 and 0.
- No `metadata.json` changed, and nothing in `past_papers/keys/` or `checks/`.
- The `solution.json` diffs show only paragraph numbers, apart from the q18 wording above.

## 7. Tests and counts
- **Tests:** 202 before, 209 after. All 7 new tests failed before their code.
  - `pastpapers_kept.test.ts`, "a paragraph cut mid-sentence by the page, joined (note 0055)": (a) the reader joins, one space and none after a dash; (a) a kept-only run writes the joined text; (b) no join after a sentence end, or before a capital or a quote; (c) `check.ts` ends with 1 on a cut that is left.
  - `bank.test.ts`, "paragraphs cut by the page, joined: our numbers follow (note 0055)": (d) the renumbering, with both halves of a join in one list and a number above the join; (d) a passage the join does not explain is named and nothing of it is moved; (d) `joinNumbers`.
  - One of my new (d) tests first expected 6 moved numbers. The right count is 8, and I corrected the test before the code was written.
- **`check.ts` counts are the same before and after:** 642 questions, 102 passages, 438 tied, 204 alone, 111 typed, 15 page keys.

## 8. Checks run
- **Passed:**
  - `npm ci`
  - `npm run types`
  - `npm test` (209)
  - `check.ts` (ends with 0)
  - `check-copy.ts` (ends with 0)
  - `check-records --solved` on all 19 solved papers, with order pairs (all end with 0, before and after)
  - `key-compare --all` (output the same as at the start)
  - `renumber` run a second time after the build (moves nothing)
- **Not run:** no request was made to any site. `raw/` and `raw-keys/` were not touched, and no solution, explanation or hint was opened. 2019-2 is not built, so its 2 joins are in the read files only.

## What I need
A decision from the owner on the 2017-1 p2 pair the rule does not catch: should it be joined too?
