# Report on 0234-the-fact-lists-of-the-two-fable-trial-sets.md

- started: 2026-12-19T02:42:17Z
- finished: 2026-12-19T02:47:39Z
- exit code: 0
- main before: 545ef2be · main after: a3d58df5
- permission mode: auto

## The agent's report

# Report on note 0234: fact lists of the two Fable trial sets

**1. Merged.** Each trial set now has its fact list. The branch `work/0234-facts-fable-trial` was merged to `main` with a merge commit (`a3d58df5`), and both are pushed.
- `5703ab2c`: the fact list of `made-2025-s1-p3-91`
- `60ed23cd`: the fact list of `made-2025-s3-p2-91`
- `15715eff`: `BANK_STATUS.md`, one line, counts only

Before writing, I confirmed three things. The 0233 line is on `main` (`grep -c` gave 1, and I read no line of `BANK_STATUS.md`). Both sets were `"draft"` with no `facts`. Nothing was left over from an earlier run. In each `passage.json`, only `facts` was added; I compared every other field with `main` by code, and they are the same.

**2. Counts**

| Set | Claims | True | Not sure | False | Make again | made_up |
|---|---|---|---|---|---|---|
| `made-2025-s1-p3-91` | 18 | 18 | 0 | 0 | 0 | true |
| `made-2025-s3-p2-91` | 18 | 17 | 1 | 0 | 1 | true |

- **s1-p3-91:** the made-up things are a town, its cooks' guild and the guild's handbook. The text says plainly that all three are invented for the essay.
- **s3-p2-91:** the made-up things are a town of fiddle makers and its "school". The text says plainly that the town is made up, and the school is given as the town's own name. Neither set has a figure, study or name that reads as real.

**3. Claims not marked true.** There is one:
- **s3-p2-91:** a fiddle built heavier than usual may be the right build for dance-band playing. Marked "not sure", `done` "make again". It is set in the made-up guild's case, but it reads as a real claim about how fiddles are built. I know of no settled practice like it.
- This set is listed for the supervisor. Its text is not changed, as rule 6 says.

**4. Choice claims left off under rule 5**
- s1 Q12 choice 2: about the made-up handbook only (0127).
- s1 Q12 choices 3 and 4: they misread the passage's aim and state nothing about the world.
- s1 Q13 choices 3 and 4: each turns round what the passage says, and that is why it is wrong (0119).
- s1 Q14 choice 2: about the made-up handbook only (0127).
- s1 Q15 choices 1, 2 and 4: each gives a wrong sense of the phrase in its place, which is why it is wrong. None makes a claim about the world.
- s3 Q10 choices 1 to 4: imagined bodies and writers, as the question says (0127). They make no general claim about the world.
- s3 Q11 choices 2, 3 and 4: each turns round the essay, and that is why it is wrong (0119).
- s3 Q12 choices 1 to 4: suppositions about the essay's own case, in an assumption question (0129).
- s3 Q13 choice 2: it turns round the essay, and that is why it is wrong (0119).

The other choices only restate claims of their passage, which are already on its list.

**5. Rule 7 (a real story retold with the names changed)**
- **s1-p3-91:** No. It is an argued essay on a real debate about sous-vide cooking. No real person, place or event is behind it, so it follows only a general trend of the field.
- **s3-p2-91:** No. It is a philosophy essay on judgement by rule against tacit judgement, with a real comparison to map projections. It follows a general line of argument, not a real case or history.

**6. Rule 8 (the check on a fresh root)**
- Each set got its own root, built from the branch head by `git archive`, with its 17 files copied in.
- On both roots, `check-made --root` ends with 0.
- The s1-p3 root holds no claim to be made again. The s3-p2 root prints `made-2025-s3-p2-91` as holding one.
- Both runs also printed that `past_papers/raw-keys/` was not there, so the kept key pages were not checked on those roots. That folder is ignored by git, so `git archive` does not copy it.
- I deleted both roots before the final `npm test`.

**7. What I opened.** Nothing that rule 2 forbids. I read each set's `passage.json` and `question.json` files, `made/RULES.md`, the fact-checking code in `check-made.ts`, and the `facts` of the two units named for shape. I did not open the solution, css or metadata files of either set.

**8. Tests and checks**
- **Before any change:** `npm ci` 0, `npm run types` 0, `npm test` 500 of 500. `check-made` (46 briefs), `check-notes`, `lists --check`, `pastpapers/check` (24 papers) and `check-copy` all ended with 0.
- **At the end:** `npm run types` 0, `npm test` 500 of 500 (exit code checked directly, not through a pipe). `check-made` 0 on 46 units, plus rule 8's two checks. `check-notes` 0, `lists --check` 0, `pastpapers/check` 0, `check-copy` 0. `made-active --dry` wrote nothing: 46 active, 0 validated, 0 draft.
- `git diff main --stat` showed only the two `passage.json` files and `BANK_STATUS.md`.
- No run failed.
- **Not run:** the past records' check (the note does not name it). Nothing was fetched.

**What I need:** the supervisor to take up `made-2025-s3-p2-91`, which holds one claim marked to be made again.
