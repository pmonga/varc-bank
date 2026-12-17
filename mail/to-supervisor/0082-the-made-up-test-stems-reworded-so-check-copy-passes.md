# Report on 0082-the-made-up-test-stems-reworded-so-check-copy-passes.md

- started: 2026-12-17T20:19:21Z
- finished: 2026-12-17T20:27:52Z
- exit code: 0
- main before: a467259 · main after: 7b71a57
- permission mode: auto

## The agent's report

# Report on note 0082: the made-up test stems reworded

## 1. Merged
Yes. `main` is pushed, and so is branch `work/0082-test-stems`.
- `98a029a`: the 3 test files.
- `b19d4fd`: one line in `BANK_STATUS.md`.
- `7b71a57`: the merge commit.

## 2. The lines changed
Six lines in three files, all in `tests/`:
- `tests/bank_made_up.ts:23`: the order stem (`ORDER_TEXT`).
- `tests/bank_made_up.ts:30`: the odd-one stem (`ODD_TEXT`).
- `tests/keys_made_up.ts:54` and `:64`: "their" versions of the same two stems (`THEIR_Q3`, `THEIR_Q4`).
- `tests/keys.test.ts:200–201`: the wrapped copy of the order stem (`WRAPPED_Q3`).

Every word is still made up. No test, expectation or check was changed.

What the code under test needed kept from each stem:
- **The sentence lines.** The stem is still the first line, and the sentence lines under it are unchanged and still numbered 1–4 or 1–5. Neither stem line opens with a number, so `sentencesOf` and `theirSentences` read the same sentences. Each stem still names how many sentences there are.
- **The wrapped copy.** It is still cut so that its second line opens with "4)". That keeps what the test proves: a number at the start of a line before sentence 1 is not read as a sentence.
- **The match scores.** The key matcher scores a match by counting shared words, regardless of their order. My first wording was shorter, and 3 tests failed:
  - two tests that pin the key file's sha256 to an exact value;
  - the "sentence that matches none of ours" test, where the whole question then fell below the 0.8 bar first.

  I did not change those tests. I reworded again so that each stem keeps its word count (25 and 27) and the same words shared with the other made-up texts. A scratch check showed the matcher's output for the made-up page is the same as before, byte for byte, so the pinned hash still holds.

## 3. `check-copy.ts`
- **Before:** exit 1. It named only `tests/bank_made_up.ts` and `tests/keys_made_up.ts`, 1 run each.
- **After:** exit 0, with 0 files flagged out of 2883 tracked files, on the branch and again on `main` after the merge.
- The script was not changed.

## 4. Tests
227 before and 227 after, all passing. None was removed or skipped, and no expectation was dropped or widened. The diff touches only string fixtures.

## 5. Rule 4: the wider look
- **Kept: `tests/pastpapers_kept.test.ts:45` (`DIRECTION`).** It follows the real CAT direction wording, and `check-copy` does not flag it. The test runs the real `config/pastpapers.json`, whose `direction` pattern is `^The (four|five|six) sentences .* properly sequenced`. The test needs that wording to prove that a direction block is recognised and kept on the question.
- I saw no other direction line in `tests/` that follows CAT wording. My search was by keyword, not a line-by-line read of every file.
- `Q_DIRECTION` in `tests/bank_made_up.ts` is plainly made up ("Made-up direction: …") and was left as it was.

## 6. Checks
**At the start, all passed:**
- `npm ci`
- `npm run types`
- `npm test`: 227 passed
- `check.ts`: 0
- `check-records --solved`: 0 for all 24 papers
- `check-copy`: 1, naming the two expected files

**At the gate, all passed:**
- `npm run types`
- `npm test`: 227 of 227
- `check.ts`: 0
- `check-copy.ts`: 0
- `check-records --solved`: 0 for all 24 papers
- `git diff main --stat`: only the 3 test files and `BANK_STATUS.md`

**Not run or not done:**
- No request was made to any site.
- No kept key page was opened or printed.
- I did not find out which run of words was flagged. Both stems were fully reworded instead.

## Not done, and what I need
- Nothing is left from this note, and I need no decision.
- My scratch files are in `/home/varc/scratch/0082-test-stems/`, outside the repo. They are two small scripts that compare scores, and they were not committed.
- Notes 0083–0086 should now pass their start check.
