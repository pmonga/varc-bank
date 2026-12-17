# 0001 — The VARC section read out of the kept pages, with no request made

## Where this stands

This bank is new (17 Dec 2026). It holds the QA bank's fetch program, its settings and its proofs as they stood, and **the 24 past papers' pages, already kept** in `past_papers/raw/` (the QA bank's program kept them on 16 Dec; each page holds the whole paper; they were copied here once, untouched). Nothing has been read out of them for VARC.

**So nothing needs fetching, and this note fetches nothing.** It reads the VARC section out of the kept pages.

If `scripts/pastpapers/fetch.ts`, `config/pastpapers.json`, `tests/pastpapers.test.ts` and `past_papers/raw/index.jsonl` are not on `main`, stop and say so.

## The rules

1. **Start.** `npm ci`, then `npm run types` and `npm test`: both pass before you change anything (15 tests). If not, stop and say what failed.
2. **No request to any site. Not one, not `robots.txt`.** Today a run of the program reads `robots.txt` first, every time, even when every page is kept. That manner stays for any run that may fetch. Add a way to run it that cannot fetch: a flag (say `--kept-only`) under which the program reads only pages already in `raw/`, makes no request of any kind, and stops with a plain message if a page it needs is not kept. **Its proof is a test in which any request at all fails the test.**
3. **Nothing else of the program's manners changes.** Read `CLAUDE.md`, "Past papers: the rules", first. The run that fetches is not used in this note.
4. **Run it for VARC, every year, kept pages only:**
   ```
   npx tsx scripts/pastpapers/fetch.ts --source cracku --section varc --years 2017-2025 --out past_papers --kept-only
   ```
   (or as your flag is named). It writes `past_papers/read/` and `past_papers/inventory.json` as the program does.
5. **What a VARC paper holds, as I expect it; confirm it by count, do not force it:** 34 VARC questions in each paper of 2017, 2018 and 2019; 26 in each of 2020; 24 in each of 2021 to 2025. That would be 642 in 24 papers. Most belong to a reading passage (a passage with several questions); the rest stand alone (sentences to put in order, a sentence that does not belong, a summary of a paragraph, a sentence to place or to complete a paragraph).
6. **A passage is read whole and held once,** with the numbers of the questions that belong to it. Check, for every paper: every question that should have a passage has one, and it is the right one (a question after the last passage's questions must not be given that passage); a question that stands alone has none. A question of sentences to put in order has its sentences whole and in the order the paper gave them. A typed answer is marked as typed.
7. **Check what was read against the kept page,** for three papers of your choosing by a rule you write down (one of 2017 to 2019, one of 2020, one of 2021 to 2025): open every passage and five questions of each. Is the passage whole, with its paragraphs kept apart? Are the questions and choices whole? You may read the kept page to see how it is laid out. **You do not read its solutions, explanations or hints, and you do not open them to check an answer.**
8. **If the read is wrong** (a count is off, a passage is cut or tied to the wrong questions, paragraphs are run together): mend the reading, in `config/pastpapers.json` (`read`) or `scripts/pastpapers/read.ts`, with a test on a made-up page of the same layout, and run rule 4 again. If a paper cannot be read whole from its kept page, **do not fetch it again**: say which, and why.
9. **A check by code, written now and run by every later note:** `scripts/pastpapers/check.ts`. It ends with 0 only if: every paper has its count; every question file is whole (number, text, choices or typed, the passage it names exists); no passage is empty; no read file holds a word of the site's solution fields. Give it a test where each of these, broken, makes it end with 1.
10. **The key the page marks:** the program keeps what the page shows, if anything, marked not official. Say how many VARC questions have one. Do not look for a key anywhere else.
11. Commit `past_papers/read/` and `past_papers/inventory.json` as the program wrote them. **A passage's text is in `past_papers/` only. It is not copied into your report, `BANK_STATUS.md`, a test or a commit message.**

## The work

Branch `work/0001-varc-read-out`, cut from `main`.

**Proof.** (a) With the flag, a run over kept pages makes no request: the test's site fails on any request. (b) With the flag and a page not kept, the run stops and names the paper. (c) Without the flag the manners are as before: the tests that hold them still pass, unchanged. (d) `check.ts` ends with 1 on each broken case of rule 9, and with 0 on the bank as read.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `BANK_STATUS.md` (one line, under "Notes"); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commit.
2. That no request was made, and how you know.
3. The count of VARC questions for each paper, in a table: questions, passages, questions tied to a passage, questions standing alone, typed, with a key from the page. The total.
4. What you found in rule 7, paper by paper. Counts and ids only: no text of a passage or a question.
5. What you mended in the reading, if anything.
6. The kinds of question that stand alone, as you saw them, by count (your own names for them, a first guess).
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
