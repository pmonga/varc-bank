# Report on 0040-the-not-sure-that-agree-with-the-key-validated.md

- started: 2026-12-17T15:23:25Z
- finished: 2026-12-17T15:25:21Z
- exit code: 0
- main before: 0c0330b · main after: 0c0330b
- permission mode: auto

## The agent's report

I did not do this note. I made no change, cut no branch and merged nothing.

**Why.** The heart of the note is that a **not sure** solve becomes "validated" when the 2iim key agrees, with no person. `docs/What_the_design_says.md`, section 1, line 24, says: *"A question is 'validated' only when the key agrees with a solve that was sure, or a person has settled it."* CLAUDE.md says that page binds me, and the note itself says not to do any part that page speaks against. Rules 3 and 5 and the `--all` run in rule 7 all depend on that change, so I did none of them. I did not write rule 6's tests either: on their own they would be work no note asks for.

The ruling the note cites does say "Validated" for this case: `from-owner.md` entry 3, the line "Agree, and our solve was not sure". I read only that entry and entry 2, and changed nothing on the `mailbox` branch. So the ruling and the design page disagree. Only the planning chat can mend its page, and I never change it.

**1. Merged or not.** Not merged; no commits. 0036, 0037 and 0038 were all merged on `main` when I began, at `0c0330b`.

**2. Counts on `main`, from the files.** 15 keyed papers. 2020 slot 1 has no key file.

| Paper | Questions | Validated (sure) | Not sure, agrees, still "solved" (would be new) | Agrees, re-solved after the key | Differs | No 2iim key |
|---|---|---|---|---|---|---|
| 2021-1 | 24 | 18 | 2 | 0 | 2 | 2 |
| 2021-2 | 24 | 20 | 2 | 0 | 0 | 2 |
| 2021-3 | 24 | 19 | 3 | 0 | 1 | 1 |
| 2022-1 | 24 | 17 | 1 | 0 | 6 | 0 |
| 2022-2 | 24 | 19 | 4 | 0 | 1 | 0 |
| 2022-3 | 24 | 19 | 1 | 0 | 4 | 0 |
| 2023-1 | 24 | 17 | 3 | 0 | 4 | 0 |
| 2023-2 | 24 | 18 | 2 | 0 | 4 | 0 |
| 2023-3 | 24 | 19 | 4 | 0 | 1 | 0 |
| 2024-1 | 24 | 21 | 1 | 0 | 2 | 0 |
| 2024-2 | 24 | 18 | 2 | 0 | 4 | 0 |
| 2024-3 | 24 | 19 | 1 | 0 | 4 | 0 |
| 2025-1 | 24 | 18 | 4 | 1 | 1 | 0 |
| 2025-2 | 24 | 16 | 4 | 3 | 1 | 0 |
| 2025-3 | 24 | 19 | 3 | 1 | 1 | 0 |
| **Total** | **360** | **277** | **37** | **5** | **36** | **5** |

The note's 29 became 37 after 0038, which added 8. Every one of the 37 keeps its doubt, since the check passes.

**3. Ids validated in this note.** None.

**4. Tests.** None added or mended. The count is 172 before and after.

**5. Checks.** All passed on `main` at the start:
- `npm ci`, `npm run types`, and `npm test` (172 pass).
- `check.ts` and `check-copy.ts`, both ending with 0.
- `check-records --solved` on all 16 solved papers, each ending with 0.

Not run: `key.ts`, `key-compare.ts` and the gate's diff checks, since nothing changed. One finding: the check already fails a not-sure solve with no doubt, whatever its status. It does not check the rival choice as a field of its own.

**What I need.** A decision from the planning chat or the owner: should a not-sure solve that the key agrees with be "validated"? If yes, the planning chat should mend `docs/What_the_design_says.md`, section 1, to say so. Then this note can run as written, with 37 records to validate. If no, entry 3 of `from-owner.md` should be mended to match the page.
