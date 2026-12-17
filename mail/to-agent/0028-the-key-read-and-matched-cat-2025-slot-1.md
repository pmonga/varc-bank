# 0028 — The key read from the kept page and matched to our questions: CAT 2025 slot 1 only, the sample

## Where this stands

Note 0026 fetched, from the second site, the VARC page of each of the 11 solved papers (2022 slots 1 and 2; 2023, 2024 and 2025, all three slots), one page each. They are kept on the box in `past_papers/raw-keys/`, which git ignores. Nobody has opened them. I have read that merge (`e6a36c9`) and it is sound.

The owner's rule for this key is in `CLAUDE.md` ("Past papers: the rules", point 5) and `from-owner.md` (17 Dec, entry 3), which I give here in full where it binds you:

- Only our own key file is committed: one for a paper, `past_papers/keys/<year>-slot<slot>.json`. For each of our questions, by our id: the key as one of our own choices' ids, or the typed value; how it was matched; the source's name; `official: false`. Nothing else of that site.
- Their order may differ from ours. A question is matched to ours **by its words**, then the right choice **by its words**; a passage's questions by their passage first. **A question with no sure match gets no key and is listed. No key is ever guessed.**
- **A check by code:** no eight words in a row of a kept key page in any committed file.
- The site's explanation is read in one case only: where our answer and the key differ, and that is a later note. **In this note no explanation is read at all.**

**This note:** a program that reads the answers out of a kept key page and matches them to our questions, proved on a made-up page first; the copy check; then one run, for **CAT 2025 slot 1 only.** It writes `past_papers/keys/2025-slot1.json` and nothing else. **No record of ours changes, no answer of ours is compared with the key.** The compare, and the other ten papers, come in later notes, after I have read this one.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything. If `e6a36c9` is not on `main`, or `past_papers/raw-keys/` holds no kept page for 2025 slot 1, stop and say so.
2. **No request to any site.** Nothing is fetched in this note. The kept pages are read as they are and never changed.
3. **How you learn the page's shape, without reading what is not yours to read.** You may print, for the 2025 slot 1 page only, its tree of elements: tag, class, id and attributes other than addresses, with every text replaced by its count of words. You may print the text of an element you take to hold the answer mark itself (as "Answer: 3", a marked choice, a typed value) only where that text is six words or fewer. **You never print, open or read a text of the explanation, a hint or a solution, in whole or in part.** If the answer is to be found only inside the explanation's text, stop there: write no key, and report it.
4. **The reader** (`scripts/pastpapers/read-keys.ts`, or a name of your choosing in that folder): for a named paper, it reads the kept page(s) of that paper and takes out, for each of their questions, only: their question's words, their choices' words, the passage it belongs to (its words), and the answer they mark. **The explanation is never taken out, kept or written, not even in memory past the parse.** It refuses a paper that is not built, does not pass `check-records --solved`, or is not committed (reuse `committed` and the check, as `fetch.ts` does).
5. **The matcher, by code, never by a person's eye.**
   - A passage of theirs to one of ours by the passage's words first; then each of their questions to ours within that passage, by the question's words; a question that stands alone, by its words among ours that stand alone.
   - **A match is sure only when** its score is over a bar you set and write in the code, **and** clear of the next best by a margin you set and write. Anything else: no match, no key, listed with its reason.
   - The choice: their marked choice to ours **by its words**, with the same bar and margin. If they mark by a letter or a number, take that choice's words and match them; their position is never our id.
   - A typed answer: if it is an order of numbered sentences, or the number of one sentence, match their sentences to ours by words and write the value **in our numbering.** If any sentence fails to match surely, no key.
   - One of their questions matched to two of ours, or two to one: no key for any of them, listed.
6. **The key file,** `past_papers/keys/2025-slot1.json`, the program's own writing: for each of our 24 question ids, `key` (our choice id, or the typed value in our numbering, or `null`), `matched` (how: passage then question, or alone; and the scores and margins, as numbers), `why_none` (a short reason in our words when `key` is `null`, else `null`), and at the top the source's name (`2iim`) and `official: false`. Nothing else: no address, no text of theirs, no word of the page. It is written in a stable order, so a second run writes the same bytes.
7. **The copy check, by code** (a script of its own, or a mode of `check.ts`; say which): every run of eight words in a row of a kept key page **that is not also in the paper's own read files** (`past_papers/read/`, the paper as CAT set it) must be in no file that git tracks, outside `past_papers/raw/` and `past_papers/read/`. It ends with 0, or 1 and names the file (never the words). Where `past_papers/raw-keys/` is missing it says so and ends with 0 (a copy without the pages has nothing of them to copy). It is run in the gate.
8. **Tests first,** on a made-up key page of your own writing, in the shape you found (tags and classes only; every word made up; no word of the real page). Each fails before its code: a passage and its questions matched when their order differs from ours; a choice matched by its words when their choice order differs; a typed order rewritten into our numbering when their sentences are in another order; a question with a weak or a tied match gets no key and its reason; two-to-one gets no key; the made-up explanation's words are nowhere in the key file or the program's output; the copy check fails on a tracked file that holds eight made-up words in a row of the page, and passes when the same eight words are also in the paper's read file; the reader refuses an unsolved or uncommitted paper. The test count never falls.
9. **One run, for 2025 slot 1 only.** Not the other ten papers: they wait for my read. Run it once; if it is wrong, mend the code with a test and run again, and say so.
10. **No record of ours is opened to compare, or changed.** Do not read our answers against the key; do not count agreements. `metadata.key` stays as it is. The compare is the next note.
11. **`.gitignore`:** `past_papers/raw-keys/` stays ignored; `past_papers/keys/` must be tracked. No other change to it.
12. No change to `scripts/pastpapers/fetch.ts`'s manners or to `config/pastpapers.json` beyond a setting the reader needs (a bar, a margin, a selector); say each.

## The work

Branch `work/0028-key-read-2025-1`, cut from `main`. The tests first, then the reader and matcher, then the copy check, then the one run, then `BANK_STATUS.md` (one line, counts only).

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; the copy check of rule 7 ends with 0; `check-records.ts --paper <p> --solved` still ends with 0 for each paper solved on `main`; `git ls-files past_papers/raw-keys` is empty; `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. The page's shape in a few lines: how a passage, a question, its choices and its answer mark sit (tags and classes, no text); where the explanation sits, and how the reader keeps clear of it. Whether any text of the explanation was printed or read: it must be none.
3. The bars and margins chosen, and why.
4. The run: their passages and questions found; how many of our 24 got a key, how many did not, each by our number with its reason; the lowest score and the smallest margin among those matched. Typed: how many, and whether their numbering differed from ours.
5. **One cross-check that needs no reading:** for the one question whose key the first site's kept page marks (q01, in our `metadata.key`), does the new key file give the same value? Same or not, only that. Nothing more of our records.
6. The tests added, each by its line, and the count before and after.
7. The copy check: how it works in a line, and its result.
8. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
