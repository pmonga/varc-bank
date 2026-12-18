# 0137 — The kind of a made passage, said in the rules and held by the check

## Where this stands

The design copy (`docs/What_the_design_says.md`, v1.04, section 6) now names three kinds of made passage (the owner, 18 Dec 2026, 12:45 pm):

1. **Our own writing.** Used now.
2. **An excerpt from writing out of copyright, or under a licence that allows a cut and use in a paid product.** Allowed, but only from a site an entry of the owner's answers names. **No site is named yet.**
3. **An excerpt from a modern magazine or book under copyright: held.** Not fetched, not used.

"Each made passage's record says which kind it is; for kinds 2 and 3, its source, author, work, year, licence and what was cut." Every made passage now has `source: "our own writing"`, which is kind 1. **This note makes the check hold that, and changes no record.** Nothing is fetched on it.

**If 0136 is not on `main` (no 0136 line in `BANK_STATUS.md`), stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/bank/check-made.ts`, `npx tsx scripts/bank/check-notes.ts`, `npx tsx scripts/bank/lists.ts --check`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`: all pass before you change anything. A failing run is named, by test, even if a rerun passes.
2. **The check (`check-made.ts`, a new numbered rule, or a part of the passage rule if one fits; say which).** A made passage's `source` must be exactly `"our own writing"` (kind 1). Anything else, or none, ends with 1, and the message says: kind 2 waits for a site the owner names; kind 3 is held. (The supervisor's rule, the owner's to overrule: when the first site is named, a note opens kind 2 with the fields the design copy lists.)
3. **Tests first, each failing before the change and passing after:** a passage with no `source`; one with another string; one with an object (as a cut would carry) all end with 1. And one passing already: `"our own writing"` passes. No test is removed or loosened; the count goes up.
4. **`made/RULES.md`:** the line that begins "A made passage is our own writing, or a cut from a published source" is replaced by the three kinds as above, in a few plain lines, each with where it comes from (the design copy v1.04, section 6; the owner, 18 Dec), and "`check-made.ts` <n>". Also one line: a made passage of the first kind is on a subject such essays treat, written afresh; it follows no one real essay's run of argument, and puts no real essay into other words.
5. **No record changes.** If a made passage's `source` is not `"our own writing"` today, stop and say which; do not mend it.
6. **Change nothing else.** Only `scripts/bank/check-made.ts`, its tests, `made/RULES.md` and `BANK_STATUS.md`. No made text, status, fact list, brief, learning note, record, list, key, `checks/` file, config, package file or `past_papers/` change. `CLAUDE.md` and `docs/What_the_design_says.md` are not touched. No request to any site. Scratch files in a folder of your own named for this note, never in `/tmp`. Run `tsx` from the repo root.
7. **Never pipe `npm test` into another command** in a gate run.

## The work

Branch `work/0137-passage-kind`, cut from `main`. The tests in their own commit first (failing); then the code and `made/RULES.md`; then `BANK_STATUS.md` (one line).

**The gate.** `npm run types`; `npm test` (say the count, before and after); `npx tsx scripts/bank/check-made.ts` ends with 0 over every made unit; `npx tsx scripts/bank/made-blind.ts` runs; `npx tsx scripts/bank/check-notes.ts` ends with 0; `npx tsx scripts/bank/lists.ts --check` ends with 0; `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `git diff main --stat` shows only rule 6's files; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits, the tests' commit first.
2. The rule's number in `check-made.ts`; the tests added, by name, and which failed before.
3. The count of made passages and the kind each is (all kind 1 expected).
4. The checks and their results; what was not run; any failing run, by name.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
