# 0055 — Paragraphs cut at a page break joined by the reader, and our paragraph numbers mended

## Where this stands

Your report on 0050 (rule 14): in CAT 2019 slot 1 the reader cut six paragraphs mid-sentence, likely at the site's page breaks (passage 2: 1/2, 3/4, 4/5; passage 3: 5/6; passage 5: 1/2, 3/4). You asked whether to mend the reader in a note of its own. **This is that note.**

**Decided (the supervisor's, the owner's to overrule):** a paragraph cut mid-sentence by the page is one paragraph. The reader joins it, by a closed rule, so every paper is right from the read files on. Our paragraph numbers then follow the passage's own paragraphs, as the planning chat asked (every paragraph keeps its number; `rests_on` points to it). One sign it is right: q13 of 2019 slot 1 names "paragraph 3", which after the joins is the paragraph its record means.

**My own count, on the built passages and a scratch build of 2019 slot 2,** by the rule below: 9 cuts. 2019 slot 1: the 6 above. 2023 slot 3, passage 1: 5/6. 2019 slot 2 (not built on `main`): passage 4, 5/6; passage 5, 1/2. Two more paragraphs end with no full stop but the next begins with a capital (2024 slot 2 p1 3/4, 2024 slot 3 p4 2/3, each ends in an ellipsis): **not joined.** Papers not yet built (2017 to 2019) may hold more; count them all.

**If note 0052 is not merged on `main`, stop and say so.** (This note changes 2019 slot 1's records; the key of that paper must be in first.) It does not wait for 0053 or 0054; if one is not merged, go on and say so.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `npx tsx scripts/bank/check-records.ts --paper <p> --solved` for every paper solved on `main` (19: 2019-1 to 2025-3): all pass before you change anything. Note `check.ts`'s counts.
2. **No request to any site.** The reader runs on the kept pages only (`--kept-only`). `past_papers/raw/` is not touched.
3. **The rule of the join, closed:** two paragraphs in a row of a passage's text are one when **the first ends with no sentence end** (no `.`, `?`, `!`, `:`, `…`, and no closing quote or bracket after one of them) **and the second begins with a lower-case letter.** If the page's own structure marks the break as a page break, you may use that as well; say how. Joined with one space, or none after a dash. Never by judging what a sentence means. A pair the rule does not catch stays as it is: list any you see in the report, do not mend it.
4. **`past_papers/read/` is written only by the program.** Run the reader; do not edit a read file by hand. `check.ts` learns the rule: it fails if a passage's text still holds a pair the rule would join. It still ends with 0, with the same counts of questions, passages, tied, alone, typed and page keys as at the start.
5. **The records follow, by the build.** `passage.json`'s `paragraphs`, `paragraph_count` (and `word_count`, which should not change) come from the read files as before. Run the build for each solved paper the joins touch; `check-records` compares as before.
6. **Our paragraph numbers mended, by code, and nothing else of a record.** Teach `scripts/bank/renumber.ts` the join (as it learned the direction line in 0005): where paragraphs k and k+1 became one, a number k+1 becomes k, every number above k+1 is lowered by one, and a list that then holds k twice holds it once. In `reading.json` (`run[].paragraphs`) and each tied question's `css.json` (`rests_on.paragraphs`). Run it before the build, as 0005 did. Without `--write` it writes nothing.
7. **Paragraph numbers in our sentences.** `renumber.ts` lists, by code, every mention of a paragraph by number in our fields of each paper the joins touch (`solution.json`, `css.json`, `reading.json`). Mend each by hand to the new number. Count them. `checks/` is not changed: say how many paragraph mentions it holds, by the old numbering. A mention of the stem's own words (as q13's "paragraph 3") is the stem's, not ours: it is not changed.
8. **No answer changes, no status changes.** `git diff` of every `solution.json` shows only paragraph numbers. No `sure`, `doubt`'s choice, `answer`, `key` or `status` changes; a validated record stays validated (its answer and its reasons are the same; only the numbers that point into the passage move). `past_papers/keys/` and `checks/*/key-compare.json` are not changed.
9. Do not open the site's solution, explanation or hints, or anything in `past_papers/raw-keys/`. A passage's text is never copied into a test, the report, `BANK_STATUS.md` or a commit message. Tests use made-up text.

## The work

Branch `work/0055-join-cut-paragraphs`, cut from `main`.

**Proof.** Tests on made-up pages and papers, each failing before its code: (a) the reader joins two paragraphs when the first ends with no sentence end and the next begins lower-case; (b) it does not join when the first ends with a full stop, a colon or an ellipsis, or the next begins with a capital; (c) `check.ts` fails on a passage that still holds such a pair; (d) the renumbering of rule 6, with a list that holds both halves of a join, and a number above the join.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for all 19 solved papers (with the order pairs where there are any); `key-compare.ts` gives the same counts as at the start for each keyed paper; `BANK_STATUS.md` (one line under "Notes"); merge to `main` with a merge commit; push.

## In your report

1. Merged or not, and the commit.
2. How the reader knows a cut: the rule alone, or the page's structure too.
3. The joins, by paper and passage, as "2019-1 p2: 1+2, 3+4+5" (numbers only), for every paper in the read files, built or not. Their total. Any pair you saw that the rule does not catch.
4. For each solved passage the joins touch: its paragraph count before and after.
5. Paragraph numbers changed by code (count, by paper); mentions in our sentences mended by hand (count, by question id); mentions in `checks/` left as they were (count).
6. That no answer or status changed: the count of changed `answer`, `sure` and `status` lines (each must be 0).
7. The tests added, by name, and the count before and after. `check.ts`'s counts before and after.
8. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
