# Report on 0023-the-key-program-fit-for-varc-and-its-dry-run.md

- started: 2026-12-17T13:16:54Z
- finished: 2026-12-17T13:26:11Z
- exit code: 0
- main before: c2c0027 · main after: 32abd52
- permission mode: auto

## The agent's report

# Report on note 0023: the key program made fit for VARC, and its dry run

The work is merged to `main` and pushed. The dry run ran once and made 2 requests. The rule found exactly one VARC link for each of the 24 papers. No paper's page was fetched, and no key was read or written.

## 1. Merge and commits
Branch `work/0023-key-program-varc`, merged with a merge commit (`32abd52`). Both the branch and `main` are pushed.
- `30c9a26`: the made-up bank used by the tests moved, unchanged, from `tests/bank.test.ts` to `tests/bank_made_up.ts`, so the key tests can use it too.
- `d9350e1`: the code, the settings and the tests.
- `2202034`: `BANK_STATUS.md`.
- The rule did not need mending, so there is no separate settings commit after the dry run.

## 2. `runKeys`, manner by manner
- **`robots.txt` first, every run:** already held, and stricter than the first source (a redirect of `robots.txt` is not followed). A list or a chosen page that it disallows stops the run before any page. Unchanged.
- **One request at a time, with the wait or the Crawl-delay:** the same client as the first source. Unchanged.
- **No cookie:** the same client; no cookie is sent and none is kept in the headers. Unchanged.
- **A 429 stops the run; so does a run of 403s:** the same client. A 403 or 429 on `robots.txt` or on the list also stops it. Unchanged.
- **Sign-in, weaker than the first source. Mended:** the sign-in marks were only looked for when the page said it was HTML. Now they are looked for on any page, as the first source's reader does. A redirect to a sign-in address is now counted "not open"; before, it was counted "off the list". It is still never fetched.
- **No other host, weaker than the first source. Mended:** an index set on another host would have been fetched. Now that is refused before any request, and nothing on another host is ever fetched.
- **Redirects:** followed only to an address on the list. Unchanged.
- **`most_requests`:** counted across runs. Unchanged.
- **Rules 4 to 6 of the note, all done:**
  - The section now comes from the `choose` rule. No "Quant" is left in the code.
  - The new setting `pages_a_paper_most` is 2.
  - `--papers` refuses the whole run, before any request, unless each named paper is built, passes `check-records --solved`, and has no change under its `questions/` and `passages/` folders. One refused paper refuses the whole run.
  - Without `--papers`, only `--dry` runs. A real run without `--papers` is refused; that is stricter than the note asks.

## 3. Tests
118 before, 130 after. 12 tests were added and 1 was widened; none was loosened.
- **Added:** the rule test, (a) to (i), and (j) twice (rule 5 and rule 6).
- **Widened:** the test that no line of the repo outside `config/` and `past_papers/` holds a real site's address now covers the key source's host.

Against the old code, with no settings: all 12 new tests and the widened one failed.

Against the old code with the new settings:
- **Failed (10):**
  - (f) and (g) failed because of the two mends.
  - (i), (j) rule 5 and (j) rule 6 failed because the new features were missing.
  - (a) to (e) failed only because the old code fetched every paper's page.
- **Passed (2):** the rule test and (h).

The manners that (a) to (e) and (h) prove (robots first, the wait, no cookie, 429, a run of 403s, `most_requests`) were already there before this note.

## 4. The dry run
- One run, two requests, both to `online.2iim.com`:
  - `robots.txt`: status 200, empty file.
  - the list: status 200, HTML.
- `robots.txt` allows the list and all 24 chosen pages. It sets no Crawl-delay.
- No 429, no 403, and no sign-in.

## 5. What the rule found
- Each of the 24 papers has exactly 1 VARC link: 2017 to 2019, slots 1 and 2; 2020 to 2025, slots 1 to 3. No paper had none or two.
- The list holds 173 links; 27 name the VARC section.
- The 3 that were not chosen name a year (2018, 2019 and 2022) but no slot. The rule leaves them out.
- The rule was not mended.

## 6. Nothing of `past_papers/raw-keys/` is tracked
- `git status --ignored` shows `!! past_papers/raw-keys/`.
- `git ls-files past_papers/raw-keys` is empty.
- `git check-ignore` names the `.gitignore` line.
- The kept headers hold no set-cookie.
- No `past_papers/keys/` folder exists, and no record changed.

## 7. Checks
At the start and again before the merge, all passed:
- `npm ci`, `npm run types`, `npm test` (130 passed).
- `scripts/pastpapers/check.ts` ended with 0.
- `check-records.ts --paper <p> --solved` ended with 0 for each of the 9 solved papers (2023, 2024 and 2025, all three slots).

**Not run:** any fetch of a paper's page, a real run with `--papers`, and `key.ts`.

## Not done, and what I need
- **Not done:** fetching the solved papers' pages is left for the next note, as the note says.
- **Need:** nothing. One point to weigh: in the first source's run, a redirect of `robots.txt` is followed to any host. That code was outside this note, so I left it as it was.
