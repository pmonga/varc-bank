# The makers' rules: how a made passage or question is made

**A gathering, not a new rule** (note 0111). Each line says where it comes from: the design copy (`docs/What_the_design_says.md`, section 6), a note of this bank, or the planning chat's entry of 18 Dec 2026. Where they differ, both are written, under "Where the sources differ". Every rule is a draft until the owner says it stands.

The notes themselves are not in this repo. Lines from a note are taken from what the repo keeps of it: `BANK_STATUS.md`, the commit messages, and the code that cites it (`scripts/bank/made.ts`, `check-made.ts`, `made-blind.ts`).

## What is made, and from what

- A made unit is a made passage with its four questions, or one made question that stands alone. (note 0095)
- A parent is a past unit that is `"validated"`, not on `checks/for-a-person.json`, and not re-solved after its key was read, sure or not sure. A parent passage has four questions, each such a parent, and the made set has four questions, one made from each. (note 0095; the planning chat, 18 Dec 2026, 4:01 pm, note 0165; `check-made.ts` 2)
- A brief of a standing-alone parent solved "not sure" says what made it close, in a field `parent_close`: in our own general words, the two choices a careful reader could part on, by their role, and why. The made unit must not be close in the same way: its two blind readings must both be sure, as for every unit. (the planning chat, 18 Dec 2026, 4:01 pm, note 0165; `check-made.ts` 12, 8)
- Up to five made units from one past unit. A parent and all made from it are one family, named in each record. (design copy)
- Ids: `made-<parent id>-<n>`. A unit made again takes the next `<n>`; the old one is taken out first, and git keeps it. (notes 0095, 0100, 0108)

## Made blind to the parent

- The maker works from a brief only (`made/briefs/<parent id>.json`), never from the parent's text. (note 0099)
- A brief is in our own general words: no five words in a row of the parent's passage or questions, and no word the parent writes as a name. (note 0099; `check-made.ts` 12)
- A brief keeps what is carried over: the kind, skills, knowledge, steps, form, what is asked, how the right answer stands to the text, and each wrong choice's trap and fault; for a passage, its kind of writing, words, paragraphs, weight of reading, tone and features. (note 0099)
- A brief names nothing of the parent's world: its kind of writing in at most 20 words, at the grain of a broad area; each thing of the parent by its role in the argument, never by what it is. (note 0113; the supervisor, note 0152; the owner's to overrule)

## What is kept, and what is changed wholly

- Kept from the parent: the kind, the skills, the knowledge, the steps, the form, and the trap of each wrong choice. Changed wholly: the subject, the setting, the wording. (design copy; `check-made.ts` 3, 4)
- A made passage is about the parent's length (within 15% of its words) and has its paragraphs; a standing-alone text is within 15% of its parent's words. (note 0095; `check-made.ts` 5)
- Not too close: no five words in a row of a parent's sentence, and a likeness to the parent under 0.23. (note 0099; `check-made.ts` 11)
- No eight words in a row of a past passage or question, a learning note or a kept key page. (note 0095; `check-made.ts` 10)
- A made passage is of one of three kinds, and its record says which. (design copy v1.04, section 6; the owner, 18 Dec)
  1. **Our own writing.** Used now. Its record has `source: "our own writing"`. (design copy v1.04, section 6; the owner, 18 Dec; `check-made.ts` 14)
  2. **A cut from writing out of copyright, or under a licence that allows a cut and use in a paid product.** Used only from a site an entry of the owner's answers names; no site is named yet, so none is used, and the check fails it. When a site is named, a note opens this kind, with its source, author, work, year, licence and what was cut in the record. (design copy v1.04, section 6; the owner, 18 Dec; `check-made.ts` 14)
  3. **A cut from a modern magazine or book under copyright: held.** Not fetched, not used; the check fails it. (design copy v1.04, section 6; the owner, 18 Dec; `check-made.ts` 14)
- A made passage of the first kind is on a subject such essays treat, written afresh. It follows no one real essay's run of argument, and puts no real essay into other words. (design copy v1.04, section 6; the owner, 18 Dec)
- No sentence of the parent's passage is in a made passage. (design copy)

## The subject

- On a subject far from the parent's world, with the same kind of writing and about the same weight of reading. (design copy; note 0095)
- New against the bank: its key words searched by code in `passages/`, `questions/`, `study/notes/` and `made/`, reporting ids and counts only. (notes 0100, 0108)

## What a text may say of the world

- No invented study, figure, quotation or person presented as real. (named in note 0111, rule 7; the note that first set it is not in the repo's record)
- What a made passage says of the real world must be true. A fresh session lists every claim that could be checked (a name, a date, an event, a number, who did what) and marks each true, not sure or false, from what it knows; nothing is fetched. A claim not marked true is cut, or said so that it claims less. The list stays in the record. Or the text is plainly about a made-up place or person, and borrows no real name. (design copy, v1.03; the planning chat, 18 Dec)
- The same holds for a standing-alone question's paragraph or sentences, and for a choice that states a fact of the world as true. (note 0111, decided by the supervisor)
- The list is `facts`: in `passage.json` for a set, in `metadata.json` for a standing-alone question. Each claim keeps its first mark; `done` is `kept`, `cut`, `said less` or `"make again"`; new wording is a claim of its own after it. (note 0111; `"make again"`: note 0115)
- Before a doubted claim is changed, look at what the questions rest on. If the change would touch a sentence a question rests on, or a word a choice turns on, the text is left, the claim keeps its mark, and the unit is listed for the supervisor. A question is never mended by a fact change; it is made again. (note 0111)
- The maker is not the fresh session: a new unit is made first, and its list is written by another session before its blind readings. (note 0111, decided by the supervisor)
- `check-made.ts` fails a list not of its shape, a claim marked not sure or false and kept, a claim marked true and `"make again"`, and a `"validated"` or `"active"` unit with no list or with a claim `"make again"`; it prints the draft units with no list yet, and those that hold a claim `"make again"`. (note 0111; note 0115 for `"make again"`; `check-made.ts` 13)
- The fact rule covers wrong choices too. A wrong choice may say what the passage does not say; it may not state a false or doubtful thing of the real world as true where that is not the reason it is wrong, because a student reads it and may keep it. Such a claim goes on the unit's list. (the supervisor, note 0115; the owner's to overrule)
- A wrong choice whose false claim is the very reason it is wrong (it turns round what the passage states, and the passage says the true thing) is allowed, and is not listed. Any other false or doubtful claim in a choice, right or wrong, is listed. (the supervisor, note 0119; the owner's to overrule)
- A doubted claim of a `"draft"` unit, where the text is left as it is, is marked `done` `"make again"`, never `"kept"`: the unit is made again in a later note, not mended. A claim marked true is never `"make again"`. Nothing `"validated"` or `"active"` holds a claim to be made again; `check-made.ts` fails one there, and prints the draft units that hold one. (the supervisor, note 0115; the owner's rule of 18 Dec for the second half; `check-made.ts` 13)
- A unit made again gets a new id, a new fact list and two new blind readings. Because all of that is done again, it may keep its subject and any part of the old unit that rested on no doubted claim. (the supervisor, note 0119; the owner's to overrule)
- A wrong choice that speaks only of the passage's own made-up case (a supposed alert, a pictured town) states nothing of the real world, and is not listed, so long as it does not also state a general claim of how the world works; where it does, that general claim is judged as any other. (the supervisor, note 0127; the owner's to overrule)
- The choices of an assumption question are suppositions about the passage's own case, offered to be weighed, not stated as true; they are not listed, unless one also states a general claim of how the world works or a named fact, which is listed and judged as any other. (the supervisor, note 0129; the owner's to overrule)
- A made-up case is made up whole: it does not retell a real event, history or person's life with the names changed. A brief is read as a whole as well as line by line: its lines together must not spell out one real story. (the supervisor, note 0190; the owner's to overrule)
- A brief names the moves of an argument, not its cast. A brief that lists a leading figure, a named model and a named mender of the parent's kind is too close, and is loosened. A made passage set in the same kind of world as its parent, doing the same things (another school of scholars for a school of scholars), is the same context, invented or not; it is made again. (the planning chat, on the owner's behalf, 18 Dec 2026, 10:02 pm, entry 13; note 0220)

## The answer and the choices

- The answer is fixed first. Then the choices: one right; each wrong choice built on its parent's trap. (design copy; note 0095)
- Each wrong choice names the parent's wrong choice whose trap it carries, and its fault (for a reading question or a summary, one of the seven of `K-choice-faults` (the seventh, too weak, from note 0136)); the traps carry every wrong choice of the parent, one each. (note 0095; `check-made.ts` 4)
- Each wrong choice is wrong for a reason a student can see in the text, and has its line of why. (named in note 0111, rule 7; the line of why: note 0095, `check-made.ts` 4)
- A wrong choice is as plain and as likely as the right one: about the same length, saying nothing odd. No check by code. (the planning chat, 18 Dec)
- The right choice is the longest (by words, a tie counted) in at most one question of a set, and in at most one of the standing-alone questions with choices; a question whose choices all have the same number of words, such as a gap question, is not counted (note 0138). (note 0095; `check-made.ts` 6)
- For an order or a gap, every other order or gap is tried, and each but one is ruled out on a mark in the text. (note 0108)
- The place of the right choice, and of each wrong one, is set by `made.ts` from the id; it is not ours to pick. A typed question keeps `right_order`, its whole right order of labels. (design copy; notes 0095, 0100; `check-made.ts` 7)
- In a made order or odd-one-out question, at most one join rests on a pointing word alone (a word such as this, that, these, those, such, it, they, or a 'the' that names a thing just said). Every other join is earned from what the sentences say: a cause and its result, a claim and its case, a general point and its narrowing, a turn against what came before, an order in time a reader must work out. Ask of each: could it be solved by pointing words alone? If so, it is made again. (the owner's side, 18 Dec, entry 12)
- A brief of an order or odd-one-out question says, for each join, how the parent makes it: by a pointing word alone, or by sense (and which kind of sense). The made question is no easier than its parent: no more joins by a pointing word alone than the parent has, and never more than one. (the owner's side, 18 Dec, entry 12)

## The records

- A made question keeps `question.json`, `solution.json`, `css.json` and `metadata.json` in the shape of the past ones, with its family, how it was made (`"written by AI"`), the note, and no key, level or time. A made passage keeps `passage.json` with its run, tone, subject and questions. (note 0095; `check-made.ts` 1, 8)
- Skill and knowledge ids are on `study/skills.md` and `study/knowledge.md`. (note 0095; `check-made.ts` 9)
- Every message of the checks names ids and numbers only, so a maker can run them blind. (note 0099)
- No answer of a made question in `BANK_STATUS.md` or a commit message: later blind sessions read both. (notes 0104, 0111)

## Blind readings, and what follows

- Fresh sessions answer the made units blind, from the sheet of `made-blind.ts` alone (passage, question, choices; never a made record), each file committed alone before any compare. (design copy; notes 0095, 0104, 0105)
- Two blind sessions are read side by side. (notes 0095, 0105)
- A question two readers part on, or one a reader marks not sure, is made again, not mended. (design copy; note 0105)
- The blind files of `checks/made/` are never changed after they are written. (notes 0105, 0110, 0111)

## Statuses

- `"draft"`, then `"validated"` (the checks by code, the blind answer, the supervisor's read), then `"active"` (shown to a student). The further word came: a unit `"validated"` by the rule is fit to show, and is made `"active"` in the same step. (design copy v1.06, section 6; the owner, 18 Dec, 1:22 pm: "Yes only our sets are shown")
- Nothing is `"validated"` without the planning chat's or the supervisor's gate. `"active"` is set by `made-active.ts` only, on the owner's word of 18 Dec, 1:22 pm, in the same step a unit is validated; it writes status, version and updated, and one review entry by `"owner"` on each question. (note 0111; note 0143)
- A made unit may be `"validated"` only when all of these hold (the supervisor's rule, the owner's to overrule; note 0125; `check-made.ts` 8):
  - it passes every other rule of `check-made.ts`;
  - it has a fact list, with no claim marked `"not sure"` or `"false"` whose `done` is `"kept"` or `"make again"`;
  - each of its questions was answered by at least two blind sessions of `checks/made/`, and every one of them gave the record's answer and was `"sure"`; the answer and the sure are read from the blind files themselves, so an edited compare does not pass;
  - a set is validated whole: its passage and its four questions, or none of them.
- A made unit may be `"active"` only when all of these hold (note 0143; `check-made.ts` 8):
  - all that a `"validated"` unit needs, above;
  - the supervisor's read is on record: each of its questions' `review` holds an entry by `"supervisor"` whose `what` begins `"validated"`;
  - a set's passage is `"our own writing"` (`check-made.ts` 14);
  - a set is active whole: its passage and its four questions, or none of them. A reading question is never active without its passage, nor a passage without all its questions.
- A unit sent back to `"draft"` by a later read is no longer shown. (design copy v1.06, section 6)
- `made` stays `"written by AI"`. (note 0125)

## Where the sources differed, and how each is settled

- **How many blind readings.** Two fresh sessions, each blind, set side by side. (the planning chat's entry of 18 Dec, 7 am: "each answered blind by two fresh sessions"; notes 0095, 0105) The design copy says "a fresh session answers it blind"; the design copy is not changed.
- **When the fact list is written.** By a fresh session, after the unit is made and before its blind readings; and in any case before "validated". (the owner's rule of 18 Dec, before validated; the supervisor, note 0111, before the blind readings)
- **What the fact rule covers.** Made passages; standing-alone paragraphs and sentences; and choices, right and wrong. (the owner's rule of 18 Dec, passages; the supervisor, notes 0111 and 0115, the rest; the owner's to overrule)
- **Who gates "validated".** For a new kind of work, the planning chat reads a sample first; after that, the supervisor's read is the gate. A unit becomes "active" in the same step it is validated, on the owner's word. (the planning chat's entries of 18 Dec, 7 am and 10 am; the owner, 18 Dec, 1:22 pm; note 0143)
- **A doubted claim a question rests on.** Note 0111's rule 4 (leave the text, keep the mark) and its rule 6 (the check fails a doubted claim kept) could not both pass. Settled by note 0115: the text is left, the claim keeps its mark and is marked `"make again"`, and the unit is made again in a later note; the check passes it on a draft unit only. (the supervisor, note 0115)
