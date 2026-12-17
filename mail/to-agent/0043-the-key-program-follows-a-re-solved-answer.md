# 0043 — The key program sets `agrees_with_ours` itself after a re-solve

## Where this stands

In note 0037 five records of 2025 were written again with the key's answer. `scripts/bank/key.ts` then refused them: its guard (`check-records.ts` with `keyBeforeFill`) fails a record whose `metadata.key.agrees_with_ours` no longer matches the new answer. So `agrees_with_ours` was set by hand before the program was run. You asked whether the program should set it itself. **Decided (mine, the owner's to overrule): yes.** A field that is "set by code" is never set by hand. More than thirty differs are still to be read again in later notes; each persuaded one meets this.

**If 0036 or 0037 is not merged on `main`, stop and say so.**

## The rules

1. **Start.** `npm ci`, `npm run types`, `npm test`, `npx tsx scripts/pastpapers/check.ts`, `npx tsx scripts/pastpapers/check-copy.ts`, and `check-records.ts --paper <p> --solved` for every paper solved on `main`: all pass before you change anything.
2. **No request to any site. No kept key page is opened.** This note reads only `past_papers/keys/*.json`, our records and the code.
3. **The guard, mended (`check-records.ts`, under `keyBeforeFill` only):** a key whose `value` and `from` are what rule 4 makes, but whose `agrees_with_ours` is not what code finds from the answer, is let by, since `key.ts` is about to set it. **The command line check is unchanged:** without `keyBeforeFill` a stale `agrees_with_ours` still fails. Mend the comment on `keyBeforeFill` to say this, and name this note.
4. **The program (`key.ts`):** it already writes `agrees_with_ours` by code. Make sure that, for a record with the `"re-solved after the key was read"` entry, it does so too: the key's four fields as rule 4 makes them, `agrees_with_ours` from the new answer; **its status is never changed** (it stays "solved"; only a person validates it, rule 9 (b)); no review entry is added; `updated` and `version` change only if the key's bytes change. Nothing else in the record changes. Mend the comment at the top of the file to say this.
5. **Nothing changes on `main`'s records now:** they were set by hand in 0037 to what code finds. Run `key.ts --all` after the mend: it must write the same bytes for every record. If it does not, stop and say which and why.
6. **Tests first,** on a made-up paper in a temporary folder of the repo's own (not `/tmp` loose): (a) a re-solved record whose answer now matches the key but whose `agrees_with_ours` is still false → the program sets it true, status stays "solved", no review entry added; (b) the same the other way (was true, now false); (c) the command line check still fails a stale `agrees_with_ours`; (d) a key whose `value` is not what rule 4 makes still stops the program (the guard lets by only the stale `agrees_with_ours`); (e) a second run writes the same bytes. Each test that proves new behaviour fails before its code; say which passed before and why. No old test is loosened; if one must change, say which and why.

## The work

Branch `work/0043-key-follows-resolve`, cut from `main`. The tests, then the code, then `BANK_STATUS.md` (one line).

**The gate.** `npm run types`; `npm test` (the count never falls); `npx tsx scripts/pastpapers/check.ts` ends with 0; `npx tsx scripts/pastpapers/check-copy.ts` ends with 0; `check-records.ts --paper <p> --solved` ends with 0 for each paper solved on `main`; `key.ts --all` and `key-compare.ts --all` write the same bytes (`git diff main --stat -- questions checks` empty); `BANK_STATUS.md`; merge to `main` with a merge commit; push.

## In your report

1. Merged or not; the commits.
2. What changed in the guard and in the program, in a few lines each.
3. The tests added, by name; which failed before their code; the count before and after.
4. Proof that `--all` changed no record and no compare file.
5. Each check and its result. What was not run.

Anything in this note that the code, `CLAUDE.md` or `docs/What_the_design_says.md` speaks against: do not do that part; say which.
