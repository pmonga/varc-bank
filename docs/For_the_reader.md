# For the reader: what each field of the VARC bank means, and what may be shown

**Written:** 17 Dec 2026, note 0087, from the code (`scripts/bank/records.ts`, `build.ts`, `key.ts`, `key-compare.ts`, `compare.ts`, `check-records.ts`, `scripts/pastpapers/read-keys.ts`) and the records as they stand. Where an earlier note and the code differ, the code is written here. The counts are of the bank on that day: 24 papers, 642 questions, 102 passages.

`tests/for-the-reader.test.ts` walks every record and fails if a field path that occurs is not named on this page, in the section of its file. It checks names, not meanings.

How paths are written: fields joined by `.`; `[]` for each item of a list (`ways[].skills`); a placeholder in angle brackets where an object's keys are ids, not field names (`questions.<id>.key`).

## 1. What may be shown: the rulings as they stand

- **"validated" may be shown as settled. "solved" may not.** Nothing is shown to a student as settled before a key agrees with our blind solve or a person has settled it (the planning chat, 17 Dec; `docs/What_the_design_says.md` v1.02, section 1).
- **The key is the site's reading, not an official key.** Wherever it is shown, it is shown as such. `key.official` is `false` in every record, and the check fails any other value.
- **What a student is shown from this bank at all is open with the owner.** In the QA bank he ruled that past questions are held for a section of their own and only our made ones are shown; for VARC he has not said. The design copy (section 1, 16 Dec) says students see the past papers with the answer the paper marks and our own solution; how that sits with the QA ruling is his to say. A reader must not decide it.
- **A past paper's passage is someone else's writing.** Its text is in `passages/` (`passage.json`) and in the question's own record (`question.json`) only, as it was. Whether it may be shown word for word is open (a lawyer's look). Not decided here.
- **No site's solution, explanation or hints is in any record.** The reader must never look for one. Every solution, way, trap and reading is our own, written from our own solve. A re-solve written after the key was seen says so in `review[].what`. `CLAUDE.md` (rule 5) allows reading the second site's explanation of a question where our answer and the key differ; the notes of the re-solves so far say none was read, and nothing of any explanation is kept.
- **No level and no time** is kept in any record (the design, section 1). The check fails a field so named.

## 2. Where things are

| Where | What | Written by |
|---|---|---|
| `questions/<year>-slot<slot>/q<NN>/` | one folder a question, four files: `question.json`, `solution.json`, `css.json`, `metadata.json`. `NN` is the question's number in its paper, two digits (`q01` to `q34`). | `question.json` and most of `metadata.json` by code (`build.ts`); `solution.json` and `css.json` by our solve; `metadata.json`'s key and status by `key.ts` or a person |
| `passages/<year>-slot<slot>/p<n>/` | one folder a passage, two files: `passage.json` (code) and `reading.json` (ours). `n` is the passage's place in its paper, from 1, not padded. | as said |
| `checks/<year>-slot<slot>/` | the paper's checks: `key-compare.json` (all 24 papers), `order-pairs.json` (22 papers; not 2025 slot 1 or 2025 slot 2), `second-solve.json` and `compare.json` (the 3 papers of 2025 only) | code, except `order-pairs.json` and `second-solve.json` (ours) |
| `past_papers/keys/<year>-slot<slot>.json` | the second site's key, one file a paper, 24 files | `read-keys.ts` |
| `study/skills.md`, `study/knowledge.md` | the shared lists of skill and knowledge ids that a way names; `S-eliminate` is a habit, under its own heading of `skills.md`, with the same id | ours; decided by the planning chat, 18 Dec 2026, a teacher's look to come |
| `study/kinds.md`, `study/modules.md`, `study/lists-proposal.md`, `study/counts.json` | the lists of kinds and modules, what was proposed in note 0086 and what was decided, and their counts by code | ours and `lists.ts`; decided by the planning chat, 18 Dec 2026, a teacher's look to come |
| `checks/for-a-person.json` | the list for a person (note 0088): every question a person must settle or glance at, in three groups; ids and short fields only. `for-a-person.ts --check` ends with 1 if it is not what the records give | `for-a-person.ts` |
| `checks/apply-idea-read.json` | the uses of `S-apply-idea` read against its line (note 0094): for each question that named it, whether it fits, and the skill it moved to; ids and our short lines only. `lists.ts --check` ends with 1 if a question naming the skill is not on it, or one marked `no` still names it | ours |
| `checks/notes/<skill>-blind.json` | the blind answers to a learning note's examples and try (note 0093), one file a note of `study/notes/`, answered from the sheets of `notes-blind.ts` only (passage, question, choices; never the note's answers). Not shown to a student | ours (the blind session) |
| `checks/notes/compare.json` | each learning note's answers set against its blind answers (note 0093), with counts and whether a note may be `"validated"`. Not a paper's `compare.json`: its fields differ. Not shown to a student | `notes-blind.ts --compare` |
| `checks/made/blind-<n>.json` | the blind answers to the made units (note 0104), one file a blind session `<n>`, answered from the sheet of `made-blind.ts` only (passage, question, choices; never a made record). Not shown to a student | ours (the blind session) |
| `checks/made/compare-<n>.json` | each made question's answer set against the answers of blind session `<n>` (note 0104), with the totals. It makes no unit `"validated"`. Not shown to a student | `made-blind.ts --compare` |
| `checks/made/readers.json` | the readings side by side (note 0105): for each made question, the made answer and each blind session's answer and sure, with the totals. It makes no unit `"validated"`. Not shown to a student | `made-blind.ts --readers` |
| `checks/made/readers-<n>-<m>.json` | the readings side by side of any blinds but 1 and 2 (note 0110), in the shape of `checks/made/readers.json`; `readers.json` stays the record of blinds 1 and 2. It makes no unit `"validated"`. Not shown to a student | `made-blind.ts --readers` |

**Ids.** A question: `<year>-s<slot>-q<NN>` (made up: `2099-s1-q07`). A passage: `<year>-s<slot>-p<n>` (`2099-s1-p2`). A paper on the command line: `<year>-<slot>`; in a folder name: `<year>-slot<slot>`.

**A question and its passage.** `question.json`'s `passage` holds the passage's id, or `null` for a question that stands alone. `passage.json`'s `questions` lists the ids of its questions, in order. A passage is held once.

**Areas.** RC: a question tied to a passage (438). VA: a question that stands alone (204). The area is by code: no passage, VA.

**A made unit's `facts`** (note 0111; `made/`, which this page's test does not walk): the list of what the unit's text says of the real world, written by a fresh session from what it knows, nothing fetched; in `passage.json` for a made set, in `metadata.json` for a made question that stands alone. `checked_by` (`fresh session`), `note`, `on`, `made_up` (true: a plainly made-up case, which names no real person), `none` (where there is no claim at all, why), and `claims[]`, each with `claim` (our words), `mark`, `why` and `done`. `mark` is `true` (the session would stake the bank's name on it), `not sure` (it hesitates) or `false`. `done` is `kept`, `cut`, `said less` or `make again`; a claim cut or said less keeps its first mark, and its new wording follows as a claim of its own. `make again` (note 0115) marks a claim marked `not sure` or `false` in a `draft` unit whose text is left as it is: the unit is to be made again, and is never `validated` or `active` while it holds one. A claim marked `not sure` or `false` and kept is a fault (`check-made.ts` fails it, and fails `make again` on a `true` claim or on a `validated` or `active` unit); the makers' rules are in `made/RULES.md`.

**A made unit's `status`** (notes 0125, 0143; `check-made.ts` 8): `draft`, `validated` or `active`, never anything else. `validated` only when the unit passes every other rule of the check, has a fact list with no doubted claim kept or to be made again, and each of its questions was answered by two blind sessions or more, every one agreeing with the record and sure (read from `checks/made/blind-<n>.json` itself); a set is validated whole. **`active` is shown to a student** (the owner, 18 Dec 2026, 1:22 pm: "Yes only our sets are shown"): `made-active.ts` sets it on a `validated` unit in the same step, when the supervisor's read is also on record (a review entry by `supervisor` whose `what` begins `validated`, on each question); it adds one review entry by `owner`, note `0143`. A set is active whole: a reading question is never active without its passage. A unit sent back to `draft` by a later read is no longer shown.

### `for-a-person.json` (by `for-a-person.ts`; one file, in `checks/`)

- `made_by`: string. The program that wrote it.
- `settled`: boolean, always `false`. Nothing on the list is settled.
- `key_source`: string, closed: `2iim`. `key_official`: boolean, always `false`.
- `counts`: object. `counts.all`, `counts.settle`, `counts.glance`, `counts.no_key`.
- `by_paper`: object, by paper `<year>-<slot>`, newest first; `by_paper.<paper>` holds `by_paper.<paper>.settle`, `by_paper.<paper>.glance`, `by_paper.<paper>.no_key`.
- `questions`: list, ordered by group (`settle`, `glance`, `no_key`), then newest paper first, then by number.
- `questions[].id`, `questions[].year`, `questions[].slot`, `questions[].number`: the question's id, year, slot and number.
- `questions[].group`: string, closed: `settle` (`key-compare.json` says `differ`: a person decides between the two cases), `glance` (re-solved after the key was read, and now agrees: a person checks the new solution holds), `no_key` (the key has no entry: a person gives the answer or confirms ours).
- `questions[].kind`: string. The kind, from `metadata.json`.
- `questions[].ours`: string. Our answer. `questions[].key`: string or null. The second site's key.
- `questions[].sure`: string, `sure` or `not sure`. `questions[].status`: string, the record's status.
- `questions[].cases_in`: list of strings. The fields of the record where the cases are written (`solution.json: doubt`, `solution.json: ways`).

### `apply-idea-read.json` (ours, note 0094; one file, in `checks/`)

- `made_by`: string. The note that wrote it. `skill`: string, the skill read, `S-apply-idea`. `line`: string, the page that holds the skill's line.
- `test`: string. The test of fit, in our words.
- `read`: list, one entry a question that named the skill when it was read, sorted by id.
- `read[].id`: string. The question's id.
- `read[].fits`: string, closed: `yes` (the question carries an idea of the passage to a case it does not name, or to the idea's opposite: the record is not changed), `no` (the case is in the passage: the skill was moved), `not sure` (left as it is).
- `read[].to`: string or null. The skill that now names the work, set only where `fits` is `no`.
- `read[].why`: string. One line, our words, at most 25 words. No text of a passage, a question or a choice.
- `totals`: object. `totals.read`, `totals.yes`, `totals.no`, `totals.not_sure`: counts of the entries. `totals.to`: object, by skill id; `totals.to.<skill>` is how many moved to it.

### `checks/notes/<skill>-blind.json` (ours, note 0093; one file a learning note, in `checks/notes/`)

The blind answers to a learning note (`study/notes/<skill>.json`), written from the note's sheet (`notes-blind.ts --skill <id>`), which shows only each item's passage, question and choices. Committed before the compare. `check-notes.ts` reads it again (rule 13). **Not shown to a student.**

- `[]`: the file is a list, one entry an item of the note: each example and the try, once each.
- `[].item`: string. The item: `example 1`, `example 2`, ... in the note's order, or `try`.
- `[].answer`: string. The blind answer: the id of one of the item's choices.
- `[].why`: string. One line, our words, why that choice. No eight words in a row of a past passage, question or choice, or of the note's own items.
- `[].sure`: string, closed: `sure` or `not sure`.
- `[].doubt`: string or null. The rival and the case for it; never null when `sure` is `not sure`.

### `checks/notes/compare.json` (by `notes-blind.ts --compare --note <NNNN>`, note 0093; one file, in `checks/notes/`)

Each learning note's answers set against its blind answers. Not a paper's `compare.json` (section 7): its fields differ. `notes-blind.ts --compare --note <NNNN>` writes it again from the notes and the blind files; it changes no note. **Not shown to a student.** A learning note's `status` is `"draft"` or `"validated"`, and it is `"validated"` only when every item agrees with a blind reader who was sure (`check-notes.ts`, rule 13: the blind file is read again, so an edited compare does not pass).

- `note`: string. The note of the bank that made the compare, `0093`.
- `items`: list, one entry an item of a note that has blind answers, by skill, then in the note's order.
- `items[].skill`: string. The skill id of the learning note.
- `items[].item`: string. `example N` or `try`, as in the blind file.
- `items[].note_answer`: string. The answer the note gives.
- `items[].blind_answer`: string. The blind answer.
- `items[].agree`: boolean. The two answers are the same.
- `items[].blind_sure`: string, closed: `sure` or `not sure`. As the blind file says.
- `totals`: object, over all items. `totals.items`, `totals.agree`, `totals.differ` (do not agree), `totals.not_sure` (the blind answer was not sure).
- `by_skill`: object, by skill id; `by_skill.<skill>` holds the same counts for one note: `by_skill.<skill>.items`, `by_skill.<skill>.agree`, `by_skill.<skill>.differ`, `by_skill.<skill>.not_sure`.
- `by_skill.<skill>.list`: list of strings. The items that differ or were not sure: each waits for a person.
- `by_skill.<skill>.may_be_validated`: boolean. True only when every item of the note was answered, agrees, and was sure.
- `not_answered`: list of strings. The skill ids of notes with no blind file yet.

### `checks/made/blind-<n>.json` (ours, note 0104; one file a blind session, in `checks/made/`)

The blind answers of one blind session `<n>` to the made units, written from the sheet of `made-blind.ts` alone, which shows only each set's passage and each question with its choices, under a neutral label. Committed before the compare. **Not shown to a student.**

- `[]`: the file is a list, one entry a question of the sheet, in the sheet's order, each once.
- `[].item`: string. The sheet's own label: `set 1, question 2`, or `alone 3`.
- `[].answer`: string. The blind answer: a choice id, or for a typed question the typed value (digits, as written).
- `[].why`: string. Two or three lines, our words, why that answer. No eight words in a row of a made passage, question or brief, or of a past passage or question.
- `[].sure`: string, closed: `sure` or `not sure`.
- `[].doubt`: string or null. The other answer a careful reader could pick, and why; never null when `sure` is `not sure`.

### `checks/made/compare-<n>.json` (by `made-blind.ts --compare --blind <n> --note <NNNN>`, note 0104, with `--draft` for the draft sheet, note 0142; one file a blind session, in `checks/made/`)

Each made question's answer (its `solution.json`) set against the answers of blind session `<n>`. Each label is tied to its made id by the same code that prints the sheet. It changes no made file and makes no unit `"validated"`. **Not shown to a student.**

- `note`: string. The note of the bank that made the compare, four digits.
- `blind`: number. The blind session `<n>`.
- `sheet`: string, closed: `draft` or `all`. `draft` when the compare was of the draft sheet (`--draft`, note 0142: only the made sets whose passage is `"draft"` and the standing-alone made questions whose metadata is `"draft"`); `all` when of the sheet of every made unit. A compare written before 0142 has no `sheet` and is read as `all`. `made-blind.ts --readers` takes only compares of its own sheet.
- `items`: list, one entry a question of the sheet, in the sheet's order.
- `items[].item`: string. The sheet's label, as in the blind file.
- `items[].id`: string. The made question's id.
- `items[].made_answer`: string. The answer the made question's `solution.json` gives.
- `items[].blind_answer`: string. The blind answer.
- `items[].agree`: boolean. The two answers are the same string.
- `items[].blind_sure`: string, closed: `sure` or `not sure`. As the blind file says.
- `totals`: object. `totals.items`, `totals.agree`, `totals.differ` (do not agree), `totals.not_sure` (the blind answer was not sure).

### `checks/made/readers.json` (by `made-blind.ts --readers --blinds <n>,<m> --note <NNNN>`, note 0105; one file, in `checks/made/`)

The readings side by side: for each question of the sheet, the made answer (its `solution.json`) and each blind session's answer and sure, taken from the compares, which must still match the made records and the blind files. It changes no made file and no blind file, and makes no unit `"validated"`. **Not shown to a student.**

- `note`: string. The note of the bank that wrote it, four digits.
- `blinds`: list of numbers. The blind sessions set side by side, in order.
- `items`: list, one entry a question of the sheet, in the sheet's order.
- `items[].item`: string. The sheet's label.
- `items[].id`: string. The made question's id.
- `items[].made_answer`: string. The answer the made question's `solution.json` gives.
- `items[].blinds`: list, one entry a blind session, in the order of `blinds`. `items[].blinds[].blind` (number), `items[].blinds[].answer` (string), `items[].blinds[].sure` (string, closed: `sure` or `not sure`).
- `items[].all_agree`: boolean. Every blind answer is the made answer, as the same string.
- `items[].all_sure`: boolean. Every blind session was `sure`.
- `totals`: object. `totals.items`, `totals.all_agree_and_sure` (all agree, every blind sure), `totals.part` (some blind answer is not the made answer), `totals.not_sure` (some blind session was not sure).
- `part`: list of strings. The made ids whose readings part.
- `not_sure`: list of strings. The made ids some blind session was not sure of.


## 3. The files of a question

### `question.json` (by code, from the read file; never changed by hand)

- `id`: string. The question's id. Never empty.
- `year`: whole number. The year of the paper (2017 to 2025).
- `slot`: whole number. The slot (1, 2 or 3).
- `number`: whole number. The question's number in its paper's VARC section, from 1.
- `answer_form`: string, closed: `choice` (531) or `typed` (111). A typed question has no choices: the student types digits.
- `direction`: string or null. A line of the paper's directions set apart from the question's words (6 set, 636 null). Of the 204 questions that stand alone, only 6 have it set, all in 2019 slot 2 (`2019-s2-q17` to `q19`, orders; `2019-s2-q30` to `q32`, summaries); the other 198 have it null, and their direction line is inside `text` (below). A question tied to a passage has it null too: its direction line, where the paper gave one, is the passage's `direction` (section 5). So a reader never looks for a lone question's direction anywhere else.
- `text`: string. The question's words, as the paper gave them; for a typed question, with its numbered sentences in it. Never empty. **What a reader meets in it:** in all 198 questions that stand alone with `direction` null, the paper's direction line sits at the head of `text`, inside it, not set apart (by kind: 63 summaries, 27 where a sentence is placed, 60 orders, 48 where a sentence does not belong). The rest of the question's matter is in `text` too: for a summary, the short passage to be summed up; for placing a sentence, the sentence and the paragraph; for a typed question, its sentences. So `text` is shown whole, as it is. In the 6 with `direction` set, `text` starts after the line. Moving the line out of `text` would change the record's shape, which is the planning chat's to decide; it is not done.
- `choices`: list. Empty for a typed question; four for every choice question in the bank.
- `choices[].id`: string. The choice's number by its place: `"1"`, `"2"`, `"3"`, `"4"`, in that order. Our answer and the key name a choice by this id.
- `choices[].text`: string. The choice's words, as the paper gave them.
- `sentences`: list. For a typed question, its numbered sentences as read by code (4 or 5: 55 have 4, 56 have 5); empty for a choice question.
- `sentences[].number`: whole number. The sentence's label, 1 to n in a row.
- `sentences[].text`: string. The sentence's words, without its label.
- `passage`: string or null. The id of its passage (438), or null (204).
- `from`: string. The path of the read file it was made from (`past_papers/read/...`).

**How a typed answer is written** (in `solution.json`'s `answer`, the key's value, and the checks): digits only, no spaces. For putting sentences in order (`order-sentences`, 63), every sentence number once, in the order chosen: made up, `"3142"`. For the sentence that does not belong (`odd-one-out`, 48), one sentence number: `"5"`. Two answers agree only when their digits are the same, in the same order (spaces left out).

### `solution.json` (ours: our blind solve)

- `answer`: string. A choice id, or typed digits as above. Never empty once solved.
- `ways`: list. Every way a student could really use to reach the answer, the shortest sound one first. Every record has 2.
- `ways[].name`: string. The way's name, unique within the record (made up: "test each choice against the main idea").
- `ways[].steps`: list of strings. The steps, in order; at least one, none empty.
- `ways[].skills`: list of strings. Skill ids (`S-...`) from `study/skills.md`.
- `ways[].knowledge`: list of strings. Knowledge ids (`K-...`) from `study/knowledge.md`.
- `wrong`: list. For a choice question, and for the sentence that does not belong: one entry for every other choice (or sentence), no more. For a typed order: one entry or more, each another full order, the nearest ones.
- `wrong[].choice`: string. The wrong choice's id, the other sentence number, or the other order.
- `wrong[].why_wrong`: string. Why it is wrong, in a line. Never empty.
- `check`: string. A check of the answer, its own line. Never empty.
- `sure`: string, closed: `sure` (503) or `not sure` (139). Our solver's own word on the blind solve.
- `doubt`: string or null. What the doubt is: the rival choice and the case for it. Set on every "not sure" record (the check fails one without), and on 5 "sure" ones as a note; null on 498.

### `css.json` (ours: the structure record)

- `asks`: string. What the question asks, in our words.
- `kind`: string, closed: one of the kinds in `records.ts` (counts in section 6). An RC kind for RC, a VA kind for VA.
- `rests_on`: object. Where the answer rests.
- `rests_on.paragraphs`: list of whole numbers. The passage's paragraph numbers, from 1, as in `passage.json`'s `paragraphs` (paragraph 1 is that list's first item; the direction line is not a paragraph). Never empty. For a question that stands alone, all 204 hold `[1]`: the question's own words taken as one. This stands: the planning chat ruled it on 17 Dec (a question that stands alone pointing at paragraph 1 of its own text is fine).
- `rests_on.in_our_words`: string. Where and what, said in our words, never copied.
- `entry_point`: string. Where a reader should start.
- `ways`: list of strings. The names of `solution.json`'s ways, the same, in the same order.
- `traps`: list. What makes a wrong choice tempting. For a choice question, one for every wrong choice; for a typed question, at least one.
- `traps[].choice`: string. A wrong choice id, sentence number or order, once each.
- `traps[].why_tempting`: string. Why it tempts.
- `measures`: object. The measures; no level and no time.
- `measures.steps`: whole number. The count of steps on the first way (2 to 6 in the bank: 84, 351, 161, 42, 4).
- `measures.reading_needed`: string, closed: `one sentence` (19), `one paragraph` (177), `whole paragraph` (173), `some paragraphs` (172), `whole passage` (101).
- `measures.best_wrong`: object. The wrong choice nearest to the answer.
- `measures.best_wrong.choice`: string. Which one (a wrong choice, as in `traps[].choice`).
- `measures.best_wrong.closeness`: string, closed: `far` (109), `near` (426), `very near` (107).

### `metadata.json` (by code, but for the status a solve or a person sets)

- `id`: string. The question's id, as in `question.json`.
- `section`: string, closed: `VARC` (642).
- `area`: string, closed: `RC` (438) or `VA` (204).
- `kind`: string or null. The css's `kind`, copied by the build. Null only before a solve (0 now).
- `source`: object. Where the question came from.
- `source.exam`: string, closed: `CAT` (642).
- `source.year`, `source.slot`, `source.number`: whole numbers, as in `question.json`.
- `source.site`: string. The name of the site whose page the paper was kept from (one value, 642). A name, not an address.
- `source.read_file`: string. The path of its read file, as `question.json`'s `from`.
- `key`: object. The key, by code (`key.ts`, rule 4 of note 0036).
- `key.value`: string or null. The key's answer, written as our answers are (a choice id, or typed digits). Null where no key was found (7).
- `key.from`: string or null, closed: `2iim` (the second site's key, 635), `the kept page` (the first site's mark, used only where the second site keys nothing; 0 now), or null with no key (7).
- `key.official`: boolean, always `false`.
- `key.agrees_with_ours`: boolean or null. Set by code only: true when `key.value` and `solution.json`'s `answer` agree (605), false when not (30), null with no key (7).
- `status`: string, closed: `draft`, `solved`, `validated`, `active`. See section 4.
- `review`: list. The record's history, oldest first. Never empty past "draft".
- `review[].by`: string, closed: `agent` (the bank's agent, solving; 713 entries), `code` (`key.ts`; 566), `person` (a person who settled it; 0 so far).
- `review[].note`: string. The number of the note under which it was done (made up: `"0099"`).
- `review[].what`: string. What was done, in a line. The lines that code reads or writes, word for word: `first blind solve` (642), `the 2iim key agrees with a sure solve` (491), `the 2iim key agrees with a not-sure solve; its doubt is kept` (75), `re-solved after the key was read` (69). Two other lines are in the bank (1 record each: a note for a person, and the change of a knowledge id in note 0091).
- `review[].on`: string. The day, `YYYY-MM-DD`.
- `made`: string, closed: `taken as it is` (642). How the item was made; our own questions will take other values.
- `created`, `updated`: string. Days, `YYYY-MM-DD`.
- `version`: whole number from 1. Raised by one each time the record is changed after its first solve: when `key.ts` validates it, when a re-solve after the key rewrites it, and when `key.ts` then writes that record's key again; and when a note changes an id the record names (note 0091). Not a count of `review` (1: 7, 2: 600, 3: 35).

## 4. The status, `sure` and the key: what each allows

**`status`** (`STATUS` in `records.ts`; the rule is rule 9 of `check-records.ts`):

- `draft` (0): built by code, not solved.
- `solved` (76): our blind solve has filled `solution.json` and `css.json`, with a review entry. **May not be shown as settled.** A record stays here when there is no key (7), when the key differs (30, each re-read and not persuaded), or when it was re-solved after the key was read, whatever the key now says (69 in all; 39 of them now agree and wait for a person).
- `validated` (566): **may be shown as settled.** Only when (a) the record has a key, `key.agrees_with_ours` is true, and its review holds no `re-solved after the key was read`: `key.ts` sets this, with a review entry by `code` (491 sure, 75 not sure); or (b) a review entry by `person`, with its note, what and on set (0 so far). **A record whose review holds "re-solved after the key was read" is never validated by code: only a person validates it.** Sources: from-owner.md entry 3; `docs/What_the_design_says.md` v1.02, section 1; notes 0007, 0036, 0043, 0053.
- `active` (0): **never, for a past record** (note 0143; the owner, 18 Dec 2026, 1:22 pm: "Yes only our sets are shown"). Past units are held, for a section of their own (the past papers) not built yet; they are not shown in practice. `active` stays in `STATUS`, but `check-records.ts` (rule 11) fails a past record that holds it. Only made units are `active` (section 2, a made unit's `status`).

**`sure` / `doubt`.** "not sure" means our solver could not rule out a rival choice on the passage: `doubt` names the rival and the case for it. A not-sure record that a key validates keeps its doubt and its rival (from-owner.md entry 3): a tutor will meet students who pick it. The check fails a "not sure" record with no doubt, whatever its status.

**The key.** The second site's reading (`key.from` `2iim`), **not an official key**, shown as such wherever shown. `key.agrees_with_ours` is set by code only, never by hand. The key was read only after the paper's solve was committed, so the first solve is blind. A key file's question whose match was not sure has no key (`questions.<id>.why_none` says why), and its record keeps `key.value` null.

## 5. The files of a passage

### `passage.json` (by code, from the read file)

- `id`: string. The passage's id.
- `year`, `slot`: whole numbers, as above.
- `direction`: string or null. The paper's direction line above the passage, set apart from its text (97 set, 5 null).
- `text`: string. The passage as the paper gave it, the direction line apart. Someone else's writing: see section 1.
- `paragraphs`: list of strings. The text split at its line breaks, empty lines left out. Paragraph n is the list's item n, counting from 1; `rests_on.paragraphs` and `run[].paragraphs` use these numbers.
- `questions`: list of strings. The ids of its questions, in order.
- `word_count`: whole number. Words, by code: each run between spaces that holds a letter or a digit.
- `paragraph_count`: whole number. The length of `paragraphs` (1 to 8).
- `from`: string. The path of its read file.

### `reading.json` (ours)

- `subject`: string. What the passage is about, in our words.
- `kind_of_writing`: string. The kind of writing (made up: "an argument against a common view").
- `run`: list. How the argument runs, part by part, in order. Never empty.
- `run[].paragraphs`: list of whole numbers. The paragraphs of the part, numbered as in `passage.json`.
- `run[].what_it_does`: string. What that part does.
- `tone`: string. The tone, in our words.

## 6. The kinds (`css.json` `kind`, `metadata.json` `kind`)

A closed list in `records.ts` (`KINDS`), with the count of records of each:

- RC (438): `main-idea` 49, `author-agrees` 34, `inference` 112, `purpose-of-part` 40, `strengthen-weaken` 41, `assumption` 3, `tone` 4, `fact-stated` 118, `meaning-in-context` 37.
- VA (204): `order-sentences` 63 (typed), `odd-one-out` 48 (typed), `summary` 66, `place-sentence` 27. (`complete-paragraph`, held by no record, was dropped from the list on 18 Dec 2026.)

Skills and knowledge: `study/skills.md` holds one line a skill, `` - `S-<id>` — name — what she can do — rests on: `K-..`, `K-..` ``; `study/knowledge.md` one line an entry, `` - `K-<id>` — name — what she must know ``. 15 skills (one of them, `S-eliminate`, a habit: the line under `## Habits` of `skills.md`, read as a skill like the others) and 13 knowledge entries (`K-ethics-terms` was dropped on 18 Dec 2026); every id a way names is on them (`check-records.ts`).

## 7. The checks of a paper

### `past_papers/keys/<year>-slot<slot>.json` (the second site's key, read by code)

- `source`: string, closed: `2iim` (24 files).
- `official`: boolean, always `false`.
- `questions`: object, by question id: one entry for each question of the paper (642).
- `questions.<id>`: object. The key of one question.
- `questions.<id>.key`: string or null. The key, written as our answers are (635), or null where the match was not sure (7).
- `questions.<id>.matched`: object or null. How their question was matched to ours by words; null where none was (1).
- `questions.<id>.matched.how`: string, closed: `passage then question` (426), `alone` (196), `passage then question then choice by the same words in order` (11), `alone, their block before it joined as its direction line` (5), `alone then choice by the same words in order` (3).
- `questions.<id>.matched.passage`, `questions.<id>.matched.question`, `questions.<id>.matched.choice`: object or null. The match of the passage, the question and the marked choice (null where not used: no passage, or a typed question).
- `questions.<id>.matched.passage.score`, `questions.<id>.matched.question.score`, `questions.<id>.matched.choice.score`: number, 0 to 1. How alike the words are.
- `questions.<id>.matched.passage.margin`, `questions.<id>.matched.question.margin`, `questions.<id>.matched.choice.margin`: number. How far clear of the next best.
- `questions.<id>.matched.sentences`: object or null. For a typed question, the match of its numbered sentences (108).
- `questions.<id>.matched.sentences.count`: whole number. How many sentences (4 or 5).
- `questions.<id>.matched.sentences.lowest_score`: number. The lowest score among them.
- `questions.<id>.matched.sentences.smallest_margin`: number. The smallest margin among them.
- `questions.<id>.why_none`: string or null. Why there is no key (7), in a line; null where keyed.

### `key-compare.json` (by `key-compare.ts`; every paper)

Our answers against the second site's key. Nothing is settled by it, and it reads no status.

- `paper`: string. `<year>-<slot>`.
- `key_source`: string, closed: `2iim`.
- `key_official`: boolean, always `false`.
- `settled`: boolean, always `false`.
- `questions`: list, one for each question.
- `questions[].id`: string. The question's id.
- `questions[].ours`: string. Our answer.
- `questions[].sure`: string, closed: `sure` (503) or `not sure` (139).
- `questions[].key`: string or null. The key (null: 7).
- `questions[].result`: string, closed: `agree` (605), `differ` (30), `no key` (7).
- `questions[].second`: string. The second solve's answer, only where there is one (72).
- `questions[].first_site`: object. Only where the first site's page marks a key (15).
- `questions[].first_site.key`: string. The first site's mark.
- `questions[].first_site.agrees_with_2iim`: boolean or null. Whether it agrees with the second site's key (true for all 15).
- `totals`: object. Counts: `totals.questions`, `totals.agree`, `totals.differ`, `totals.no_key`.
- `totals.sure`, `totals.not_sure`: objects. The same counts for sure and for not-sure solves: `totals.sure.questions`, `totals.sure.agree`, `totals.sure.differ`, `totals.sure.no_key`, `totals.not_sure.questions`, `totals.not_sure.agree`, `totals.not_sure.differ`, `totals.not_sure.no_key`.
- `totals.first_site`: object. The first site's marks against the second's key: `totals.first_site.marks`, `totals.first_site.agree_with_2iim`, `totals.first_site.differ_from_2iim`, `totals.first_site.no_2iim_key`.
- `spread`: object. Over the questions with four choices: how often each place (1 to 4) is our answer, and the key's.
- `spread.questions`: whole number. How many such questions.
- `spread.ours`, `spread.key`: objects, by place `"1"` to `"4"`; `spread.ours.<n>` and `spread.key.<n>` are counts.

### `order-pairs.json` (ours; 22 papers)

For each typed order, the pairs of sentences that its first way fixes, as numbers only. Checked against the answer by `check-records.ts --solved`.

- `<qNN>`: object, by the question's folder name (made up: `q07`), not its full id.
- `<qNN>.pairs`: list of pairs of sentence numbers (strings), each pair to sit next to each other, in that order, in the answer.
- `<qNN>.first`: string. The sentence the answer begins with; may be absent.
- `<qNN>.way`: string. The name of the solution's first way.

### `second-solve.json` (ours; 2025 only)

A second blind solve of a whole paper, written before the compare. A list.

- `[].id`: string. The question's id.
- `[].answer`: string. The second solve's answer.
- `[].sure`: string, closed: `sure` (56) or `not sure` (16).
- `[].why`: string. Its reason, in our words.
- `[].wrong`: list. Wrong choices, as in `solution.json`.
- `[].wrong[].choice`: string. A wrong choice.
- `[].wrong[].why_wrong`: string. Why it is wrong.
- `[].doubt`: string or null; may be an empty string (36), which means none.

### `compare.json` (by `compare.ts`; 2025 only)

The first and second blind solves compared, on the day it was written. Not kept up to date: 5 of its 72 `first` answers are no longer the record's answer. Settles nothing.

- `paper`: string. `<year>-<slot>`.
- `settled`: boolean, always `false`.
- `questions`: list.
- `questions[].id`: string.
- `questions[].first`: string. The first solve's answer then.
- `questions[].second`: string. The second solve's answer.
- `questions[].agree`: boolean.
- `questions[].first_sure`, `questions[].second_sure`: string, closed: `sure` or `not sure`.
- `totals`: object. `totals.questions`, `totals.agree`, `totals.disagree`, `totals.disagree_rc`, `totals.disagree_va`, `totals.first_not_sure`, `totals.second_not_sure`, `totals.either_not_sure`.

## 8. What is not settled yet

- **The lists** (kinds, skills, knowledge, modules) are decided by the planning chat, 18 Dec 2026; a teacher's look is still to come (`study/kinds.md`, `study/modules.md`; what was proposed and what was decided in `study/lists-proposal.md`). `complete-paragraph` and `K-ethics-terms` are gone; `S-eliminate` is a habit, with the same id; the three sentence skills were not merged. A reader should take the ids from the files, not from this page.
- **The shape of the records** (`records.ts`) is not open: it stands. The planning chat decided it on the owner's behalf on 17 Dec, after the sample paper ("the shape of the records: keep it"); the owner may change it. The lists are decided, as said above.
- **What a student is shown,** and **whether a passage may be shown word for word**: open (section 1).
- **76 records are "solved", not settled:** 7 with no key, 30 where the key differs, 39 re-solved after the key that now agree. Each waits for a person.
