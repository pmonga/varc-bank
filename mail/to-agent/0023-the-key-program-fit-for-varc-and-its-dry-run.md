# 0023 — The key program made fit for VARC, proved on the made-up site, and its dry run

## Where this stands

The owner has allowed the key from one second site (`from-owner.md`, 17 Dec entry 3; the rules page, `CLAUDE.md`, "Past papers: the rules", point 5, changed on `main` in `0b3d0ca`; the design copy v1.01). The site is `online.2iim.com`. **All that may ever be fetched from it:** its `robots.txt`, its list of past papers at the path `/CAT-question-paper/`, and for each paper the page (or pages) that hold the VARC section's questions with their answers. No PDF, no video, no page of another section. A paper's page is fetched **only after that paper's solve is committed.** Its pages are kept on the box only, in `past_papers/raw-keys/`, which git ignores.

The fetch program already has a second source mode, `--keys` (`scripts/pastpapers/fetch.ts`, `runKeys`, from the QA bank). In this repo:

- `config/pastpapers.json` has no `key_sources`;
- **no test proves `--keys`** (the tests of `tests/pastpapers.test.ts` cover the first source only);
- it looks for one **Quant** link a paper, and stops unless there is exactly one;
- it fetches every paper's page in one run; it cannot be held to the papers already solved.

**This note:** make `--keys` fit for VARC and for the owner's rules, prove every manner of it on the made-up site, then run **the dry run only**: `robots.txt` and the list. **No paper's page is fetched in this note, and no key is read or written.** A later note fetches the pages of the solved papers, after I have read this report.

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`: all pass before you change anything.
2. **The manners are the bank's own, unchanged, and none is loosened** (`CLAUDE.md`, point 2): `robots.txt` first, every run; one request at a time with the wait; no sign-in, no cookie sent or kept, no gate got round; a 429 stops the run, so does a run of 403s; nothing tried again in this note; the contact is the company's name, given as `ATP_PASTPAPERS_CONTACT='Alchemist, New Delhi'`. Read `runKeys` whole first. **Where a manner is weaker in `--keys` than in the first source's run, mend it to match, with a test, and say which.**
3. **The settings** go in `config/pastpapers.json`, under `key_sources`, one source named `2iim`:
   - `base` the site's address; `index` `/CAT-question-paper/`; `years` 2017 to 2025; `slots` as the first source's (2 a year for 2017–2019, 3 after): 24 papers;
   - `choose`: the rule that picks, from the list, a paper's VARC page by its link's words (year, slot, the VARC section) and leaves out any other section, a single question, a solution, a PDF or a video;
   - `folder` `past_papers/raw-keys`; `key_official` false; `not_open` as the first source's;
   - `most_requests` **80** in all runs together (about one `robots.txt` a run for up to 24 runs, the list once, up to two pages a paper), with the reason in `_about`.
   - The site's address is in `config/` only; the test that no line of the repo outside `config/` and `past_papers/` holds a real site's address must cover this host too.
4. **The section from the settings.** The program says "Quant" in its words and comments only; the section is what `choose` says. Make its words general ("the section's page").
5. **More than one page a paper.** The owner allows a paper's VARC to be on more than one page (say, the passages on one and the questions that stand alone on another). Add a setting `pages_a_paper_most` (set it to **2**): a paper for which the rule finds no link, or more than that, stops the run before any page is fetched, and the dry run's file lists what was found. A test for each side.
6. **Only papers whose solve is committed.** Add `--papers <list>` (as `2025-1,2025-2`). A page is fetched only for a paper named there, and **the program refuses a named paper,** before any request, unless its records exist, `check-records.ts --paper <p> --solved` passes, and `git status` shows no change under its `questions/` and `passages/` folders. Without `--papers`, no paper's page is fetched (only `robots.txt` and the list). A test: a paper not solved, or solved and not committed, is refused and nothing is fetched for it.
7. **The proofs, on the made-up site** (`tests/pastpapers_site.ts`; reuse its way; each test's temp folder removed after it). At least: (a) `robots.txt` first, every run, and a list it disallows stops the run with nothing more fetched; (b) one request at a time, with the wait, or the site's Crawl-delay if longer; (c) no cookie sent on the next request, none kept in the headers kept; (d) a 429 stops the run, nothing after it fetched, nothing retried; (e) a run of 403s stops the run; (f) a page that asks for a sign-in is not open, skipped, counted, the sign-in page never fetched; (g) a redirect to an address off the list is not followed; (h) `most_requests` holds across runs; (i) the dry run makes two requests at most (`robots.txt`, the list), fetches no paper's page, and a second dry run does not fetch the list again; (j) rules 5 and 6. **A test of a change you make fails before the change;** say which tests passed before by nature (they prove a manner that was already there).
8. **The dry run, on the real site, once the gate's tests pass and the code is committed:**
   `ATP_PASTPAPERS_CONTACT='Alchemist, New Delhi' npx tsx scripts/pastpapers/fetch.ts --keys 2iim --out past_papers/raw-keys --dry`
   - It may be run **at most three times in this note** (each run fetches `robots.txt` again; the list is fetched once and then read from what was kept). Run again only to mend the `choose` rule from the kept list, with no other change. **At most 4 requests in all**, all to that one host.
   - **Stop and report, fetching nothing more,** if: `robots.txt` disallows the list or any chosen page; the list is not at that path; the rule cannot find a VARC link for each of the 24 papers within `pages_a_paper_most`; a 429 or a 403 comes; the list asks for a sign-in.
   - The kept list and `robots.txt` stay in `past_papers/raw-keys/`. **Nothing of that folder is committed.** Prove it: `git status --ignored` shows it ignored, and `git ls-files past_papers/raw-keys` is empty.
   - You may read the kept list to mend the rule. **You do not open any page of a paper, any explanation or any answer of that site.** You read no key of any kind.
9. **No key file** (`past_papers/keys/`) is written. No record of any paper is changed.
10. **Our words only**, no secret, no person's name; nothing copied from the site into any committed file beyond the link words the `choose` rule needs (a year, a slot, a section's name).
11. No request to any other site; no other request than rule 8's.

## The work

Branch `work/0023-key-program-varc`, cut from `main`. The code and its tests in one or more commits; the dry run after; a commit of the settings if the rule was mended by it.

**The gate.** `npm run types`; `npm test`; `npx tsx scripts/pastpapers/check.ts` ends with 0; `check-records.ts --paper <p> --solved` still ends with 0 for each paper solved on `main`; nothing of `past_papers/raw-keys/` tracked; `BANK_STATUS.md` (one line under "Notes", counts only); merge to `main` with a merge commit; push. If the dry run stopped under rule 8, still merge the code if the gate passes, and say so.

## In your report

1. Merged or not; the commits.
2. What you found in `runKeys` against each manner, and each mend, by manner.
3. The tests: each added, by its letter; which failed before their change and which passed by nature; the count before and after.
4. The dry run(s): how many runs; how many requests, each by what it was (`robots.txt` or the list), its status, and the host (no address beyond the host); does `robots.txt` allow the list and every chosen page; any Crawl-delay.
5. What the rule found: for each of the 24 papers, by year and slot, how many VARC links (no address); any paper with none or with two, and why, as far as the link's words say; any mend of the rule and why.
6. The proof that nothing of `past_papers/raw-keys/` is tracked.
7. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
