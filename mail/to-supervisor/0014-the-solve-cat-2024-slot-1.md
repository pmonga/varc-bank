# Report on 0014-the-solve-cat-2024-slot-1.md

- started: 2026-12-17T12:17:05Z
- finished: 2026-12-17T12:17:24Z
- exit code: 0
- main before: b8972c2 · main after: b8972c2
- permission mode: auto

## The agent's report

I stopped before starting the work. Note 0013 is not merged on `main`, and the note says to stop in that case.

**What happened**
- Read `CLAUDE.md` and `BANK_STATUS.md`. `git status` was clean on `main`; no earlier run had left work behind.
- Checked whether 0013 is in:
  - The last merge on `main` and `origin/main` is 0011 (b8972c2).
  - There is no `work/0013-*` branch, here or on the remote.
  - Nothing in `scripts/` or `tests/` mentions `order-pairs`, so `check-records.ts --solved` does not read `checks/<paper>/order-pairs.json`.
  - `checks/` has only `2025-slot1`, `2025-slot2` and `2025-slot3`.
- Note 0012 is not merged either. Its branch is pushed (3 commits, the last says "on the branch, not merged").

**What was checked and what was not**
- Checked: the repo state and whether 0013 is on `main`, as above.
- Not run: the start checks (`npm ci`, `npm run types`, `npm test`, `check.ts`, `check-records --solved` for the three 2025 papers), the build of 2024-1, the solve, the key and the gate.

**What is not done**
- All of note 0014. No branch was cut, nothing was built, solved or committed, and `BANK_STATUS.md` is unchanged. No request went to any site.

**What I need**
- Note 0013 merged on `main`, so that `check-records.ts --paper <p> --solved` reads `checks/<paper>/order-pairs.json`. Then send 0014 again.
- A ruling on 0012's branch: merge it first or leave it. It touches the records of 2025 slots 1 and 2, which the start checks run `--solved` over.
