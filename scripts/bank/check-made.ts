/**
 * The check of the made units, our own passages and questions (the bank's note 0095), run on every made unit after:
 *
 *   npx tsx scripts/bank/check-made.ts [--root <repo>]
 *
 * A made unit is a made passage with its questions (made/passages/<id>/passage.json, each question in made/questions/<id>/), or one made
 * question that stands alone. A made question keeps question.json, solution.json, css.json and metadata.json, in the shape of the past
 * ones (docs/What_the_design_says.md, section 4) with these changes: its metadata names its family (the parent's id), how it was made,
 * the note, and has no key and no level; each css trap names the parent's wrong choice whose trap it carries (parent_choice) and its
 * fault. Ids: made-<parent id>-<n>.
 *
 * It ends with 0, or with 1 and names each fault (never a passage's or a question's words), when:
 *   1. a record is missing or cannot be read; a field is missing or empty (only these may be empty: a typed question's choices, a
 *      four-choice question's sentences, a standing-alone question's passage, a sure solve's doubt); a field named level, time or key;
 *      an id is not made-<family>-<n>, or not its folder's name;
 *   2. the parent is not there, or not as note 0095's rule 2: a parent question is "validated", not on checks/for-a-person.json, and its
 *      review holds no "re-solved after the key was read"; a parent of a standing-alone question also stands alone; (note 0165; the
 *      planning chat, 18 Dec 2026, 4:01 pm) the parent may have been solved "sure" or "not sure" (where "not sure", rule 12 asks its
 *      brief for parent_close, and its unit's two blind readings must both be sure, as rule 8 asks of every unit);
 *      a parent passage has exactly four questions, each as above, and the made passage's four questions are made from those four, one
 *      each; a made question tied to a passage is tied to the made passage of its parent's passage;
 *   3. the kind (metadata and css), the first way's skills or knowledge (as sets), the form (choices or typed, how many choices, how many
 *      sentences), or the steps (css measures.steps, and the first way's step count) differ from the parent's;
 *   4. a wrong choice has no why_wrong or no trap; a trap names no parent choice, a parent choice that is not a wrong choice of the
 *      parent, the same parent choice twice, or no fault (for a reading question or a summary, one of the seven of K-choice-faults); the
 *      traps do not carry every wrong choice of the parent, one each (so a typed question has as many wrong lines as its parent);
 *   5. a passage's words (by code) are more than 15% from its parent's; its word_count, paragraphs or paragraph_count are not what code
 *      makes from its text; a standing-alone question's text (its direction line, the first line, set aside) is more than 15% from its
 *      parent's;
 *   6. the right choice is the longest (by words; a tie counts) in more than one question of a made passage, or in more than one of the
 *      standing-alone questions with choices; a question whose choices all have the same number of words, such as a gap question, is not
 *      counted (note 0138);
 *   7. the place of the right choice (and of each wrong one) is not what made.ts gives; the answer is not a choice, a full order of the
 *      labels, or one label, by the form; (note 0100) a typed question's solution.json has no right_order, the whole right order of its
 *      labels beside the answer (for an order, every label; for the odd sentence, the four kept sentences' labels in their order, not the
 *      odd one), or any label of it is not the one made.ts gives for that place, or (an order) it is not the answer read out;
 *   8. a status is not "draft", "validated" or "active", or made is not "written by AI";
 *      (note 0125) a unit is "validated" (or, note 0143, "active") when one of these does not hold:
 *        - it passes every other rule of this check (a fault named by its ids, or, for a standing-alone question, a fault of the
 *          standing-alone questions together, fails it);
 *        - it has a fact list (rule 13) with no claim marked "not sure" or "false" whose done is "kept" or "make again";
 *        - each of its questions was answered by at least two blind sessions of checks/made/; every one of them gave the record's answer
 *          and was "sure". A blind session answered a question when checks/made/compare-<n>.json has a row with its id; the answer and
 *          the sure are read from checks/made/blind-<n>.json itself, at the row's label, so an edited compare does not pass: the compare
 *          must name blind <n>, hold the id once, its blind answer and sure must be the blind file's, its made answer the record's and
 *          its agree what they give; and its label must be of the question's place (a set's question j at "question j" of a set, a
 *          standing-alone question at "alone k"), as the sheet ties them;
 *        - a set is "validated" whole: its passage and its four questions, or none of them.
 *      (note 0143; the owner, 18 Dec 2026, 1:22 pm: "Yes only our sets are shown") a unit is "active" when one of these does not hold:
 *        - all that a "validated" unit needs, above;
 *        - the supervisor's read is on record: each of its questions' review holds an entry by "supervisor" whose what begins
 *          "validated" (as notes 0125 and 0135 wrote them);
 *        - a set is "active" whole: its passage and its four questions, or none of them. (A set's passage source is rule 14's.)
 *      A set whose passage and questions do not all hold one status fails, named by the status "active" where any holds it, else
 *      "validated". The result gives, for each unit, its status and the faults it would have as "active" (asActive), so that
 *      made-active.ts reads this rule and never a second copy of it.
 *   9. a skill or knowledge id is not on study/skills.md or study/knowledge.md;
 *  10. any string of a made file holds eight words in a row of a passage or question of the bank (past_papers/read), of a learning note
 *      (study/notes), or of a kept key page (past_papers/raw-keys/*.body, its tags taken out; this folder is on the box only, and where
 *      it is not there the check says so and goes on);
 *  11. (note 0099) a made unit is too close to its parent. The text compared is a made passage's text, or a standing-alone question's
 *      text with its direction line (the first line) set aside, against the same of its parent. Both are cut into sentences (at . ! ?
 *      and at line ends; a line's label, "1." or "Sentence:", and a gap mark, "____(1)____", taken out); a sentence is its words, lower
 *      case, letters and digits only. It fails when
 *        - any five words in a row of one of its sentences are five words in a row of a sentence of its parent; or
 *        - its likeness to its parent is 0.23 or more. The likeness of two sentences is 2 x (the longest common subsequence of their
 *          word lists) / (the words of both). The likeness of a unit is the mean, over its sentences of six words or more, of each
 *          one's highest likeness to any parent sentence of six words or more;
 *  12. (note 0099) a brief (made/briefs/<parent id>.json: what the maker of a unit has in place of its parent) is not of a parent that
 *      is there; misses a field, or one is empty; its kind, its words or paragraphs, or its questions are not its parent's; its traps
 *      do not carry each wrong choice of its parent, one each; or it holds five words in a row of its parent's passage or questions
 *      (their text, choices and sentences), or a word its parent writes as a name (with a capital letter inside a sentence, and never
 *      in lower case). (note 0165; the planning chat, 18 Dec 2026, 4:01 pm) A brief of a standing-alone question whose parent was
 *      solved "not sure" has a field parent_close, not empty: in our own general words, what made the parent close (the two choices a
 *      careful reader could part on, by their role, and why); it is held to the rules above, as every string of a brief. A brief whose
 *      parent was "sure" needs none. A set's brief is not asked for one.
 *      (note 0286) The name test passes over a key that is a field name the check knows (BRIEF_KNOWN); every value and other key is read.
 *  13. (note 0111) a unit's fact list (`facts`: in passage.json for a set, in metadata.json for a standing-alone question) is not of
 *      its shape: checked_by "fresh session", a note of four digits, on a date, made_up true or false, and claims, a list of objects,
 *      each with a claim, a mark ("true", "not sure" or "false"), a why and a done ("kept", "cut", "said less" or "make again"); a list
 *      with no claims that is not made up has a line "none". It fails on a claim marked "not sure" or "false" whose done is "kept": a
 *      doubted claim is never left standing. A unit whose status is "validated" or "active" without a fact list fails. A "draft" unit
 *      without one passes, and the check prints, as a count with ids, the units with no list yet. (note 0125) A "validated" unit needs
 *      the rest of rule 8 too.
 *      (note 0115) "make again" marks a doubted claim of a draft unit: the unit is to be made again in a later note, never mended. A
 *      claim marked "true" and to be made again fails (a true claim needs no remake). A claim marked "not sure" or "false" and to be
 *      made again passes on a "draft" unit and fails on a "validated" or "active" one; the check prints, as a count with ids, the units
 *      that hold a claim to be made again.
 *  14. (note 0137) a made passage's source is not exactly "our own writing", the first of the three kinds of made passage of
 *      docs/What_the_design_says.md v1.04, section 6 (the owner, 18 Dec 2026): none, another string or an object fails. Kind 2 (a cut from
 *      writing out of copyright or under a licence that allows it) waits for a site an entry of the owner's answers names; when one is
 *      named, a note opens it with the fields the design copy lists. Kind 3 (a cut from a modern work under copyright) is held.
 *
 * Every message names ids and numbers only, never a word of a text, so the maker of a unit can run it blind (note 0099): a value read
 * from a made file is printed only when it looks like an id, else as "(not an id)".
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { SHINGLE, pastShingles, readLists } from "./check-records.js";
import { FAULTS } from "./check-notes.js";
import { MADE_DIR, oddAnswer, orderAnswer, placesOf } from "./made.js";
import { KINDS, RESOLVED_AFTER_KEY, paragraphsOf, wordCount } from "./records.js";

export const STATUS_MADE = "draft";
/** The statuses past "draft" a made unit may hold, by the rule of rule 8: "validated" (note 0125), and "active" (note 0143, the
 *  owner's word of 18 Dec 2026, 1:22 pm), which is shown to a student. */
export const STATUS_VALIDATED = "validated";
export const STATUS_ACTIVE = "active";
export const STATUSES_MADE = [STATUS_MADE, STATUS_VALIDATED, STATUS_ACTIVE];
/** The supervisor's read on record (note 0143): a review entry by this one, whose what begins with this word. */
export const SUPERVISOR_BY = "supervisor";
export const SUPERVISOR_WHAT = "validated";
/** The fewest blind sessions that must have answered each question of a "validated" unit (note 0125). */
export const MIN_BLINDS = 2;
const CHECKS_MADE = "checks/made";
export const MADE_HOW = "written by AI";
export const WORDS_WITHIN = 0.15;
export const MOST_RIGHT_LONGEST = 1;
/** The closeness check (note 0099): the run of words that may not be shared, the likeness line, and the shortest sentence counted. */
export const RUN = 5;
export const LIKENESS_LINE = 0.23;
export const MIN_SENTENCE = 6;
export const BRIEF_DIR = "briefs";
/** The fact list (note 0111): who writes it, its marks, what is done with a claim, and the statuses that need one. */
export const FACTS_BY = "fresh session";
export const MARKS = ["true", "not sure", "false"];
export const DONE = ["kept", "cut", "said less", "make again"];
/** The done that marks a draft unit to be made again (note 0115). */
export const MAKE_AGAIN = "make again";
export const NEED_FACTS = ["validated", "active"];
/** The one kind of made passage used now (note 0137, rule 14): the first of the three of the design copy v1.04, section 6. */
export const SOURCE_OWN = "our own writing";
const FILES = ["question.json", "solution.json", "css.json", "metadata.json"];
const FORBIDDEN = /^(level|time|key)$|(^|_)(level|time)(_|$)/i;
/** The fields that may be empty, by file and path, and when. */
const MAY_BE_EMPTY: Record<string, (rec: any, all: Record<string, any>) => boolean> = {
  "question.json:choices": (_r, a) => a["question.json"]?.answer_form === "typed",
  "question.json:sentences": (_r, a) => a["question.json"]?.answer_form === "choice",
  "question.json:passage": () => true,
  "solution.json:doubt": (_r, a) => a["solution.json"]?.sure === "sure",
};

/** One made unit as rule 8 reads it (note 0143): its id (the passage's, or the standing-alone question's), the ids of its files, its
 *  status (the one its passage and questions all hold, else "mixed"), each part's status (the passage first), and the faults it would have if it were "active" (none: it may be). */
export interface MadeUnit { id: string; passage: string | null; questions: string[]; status: string; statuses: string[]; asActive: string[] }
export interface MadeResult { code: 0 | 1; problems: string[]; checked: string[]; notes: string[]; briefs: string[]; closeness: Record<string, { likeness: number; runs: number }>; noFacts: string[]; makeAgain: string[]; units: MadeUnit[] }
const STATUS_LIST = `"${STATUS_MADE}", "${STATUS_VALIDATED}" or "${STATUS_ACTIVE}"`;

const words = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
function shingles(w: string[], n = SHINGLE): string[] { const out: string[] = []; for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(" ")); return out; }
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) strings(x, out);
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) { out.push(k); strings(x, out); }
  return out;
}
const read = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const empty = (v: unknown): boolean => v === null || v === undefined || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && v.length === 0);
const setEq = (a: unknown, b: unknown): boolean => {
  const x = new Set(Array.isArray(a) ? a : []), y = new Set(Array.isArray(b) ? b : []);
  return x.size === y.size && [...x].every((v) => y.has(v));
};
const within = (n: number, of: number): boolean => of > 0 && Math.abs(n - of) <= WORDS_WITHIN * of;
const body = (text: string): string => text.split("\n").slice(1).join("\n");
/** A value read from a made file, printed only when it looks like an id (never a word of a text). */
const tag = (v: unknown): string => { const x = String(v); return /^[A-Za-z0-9_.-]{1,40}$/.test(x) && /[\d-]/.test(x) ? x : "(not an id)"; };
/** A field's name, printed only when it looks like one. */
const key = (k: string): string => (/^[A-Za-z0-9_.[\]]{1,60}$/.test(k) ? k : "(a field)");

/** A text cut into sentences, each kept as it is written (rule 11): at . ! ? and at line ends, labels and gap marks taken out. */
export function sentenceTexts(text: string): string[] {
  const out: string[] = [];
  for (const raw of text.replace(/_+\s*\(\s*\d+\s*\)\s*_*/g, "\n").split("\n")) {
    const line = raw.replace(/^\s*(\d+\s*[.)]|(sentence|paragraph|passage)\s*[-:–—])\s*/i, "");
    for (const s of line.split(/[.!?…]+(?=[\s"'’”)\]]|$)/)) if (words(s).length) out.push(s.trim());
  }
  return out;
}
/** A text's sentences, each as its list of words (lower case, letters and digits only). */
export const sentencesOf = (text: string): string[][] => sentenceTexts(text).map(words);
/** The length of the longest common subsequence of two word lists. */
export function lcs(a: string[], b: string[]): number {
  let prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const cur = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    prev = cur;
  }
  return prev[b.length];
}
/** The likeness of two sentences: 2 x LCS / (the words of both). */
export const likeness = (a: string[], b: string[]): number => (a.length + b.length ? (2 * lcs(a, b)) / (a.length + b.length) : 0);
/** The likeness of a unit's sentences to its parent's: the mean, over its sentences of six words or more, of each one's best. */
export function unitLikeness(unit: string[][], parent: string[][]): number {
  const us = unit.filter((x) => x.length >= MIN_SENTENCE), ps = parent.filter((x) => x.length >= MIN_SENTENCE);
  if (!us.length || !ps.length) return 0;
  let sum = 0;
  for (const u of us) { let best = 0; for (const p of ps) best = Math.max(best, likeness(u, p)); sum += best; }
  return sum / us.length;
}
/** How many runs of five words in a row of the unit's sentences are runs of the parent's sentences. */
export function sharedRuns(unit: string[][], parent: string[][]): number {
  const set = new Set(parent.flatMap((x) => shingles(x, RUN)));
  return unit.reduce((n, x) => n + shingles(x, RUN).filter((y) => set.has(y)).length, 0);
}
/** The closeness of a made text to its parent's text (rule 11). */
export function closeness(unitText: string, parentText: string): { likeness: number; runs: number } {
  const u = sentencesOf(unitText), p = sentencesOf(parentText);
  return { likeness: unitLikeness(u, p), runs: sharedRuns(u, p) };
}
/** The words a text writes as a name: with a capital letter inside a sentence, and never in lower case (rule 12). */
export function namesOf(texts: string[]): Set<string> {
  const caps = new Set<string>(), lower = new Set<string>();
  for (const t of texts) for (const s of sentenceTexts(t)) {
    const toks = s.match(/[\p{L}\p{N}]+/gu) ?? [];
    toks.forEach((w, i) => {
      if (w === w.toLowerCase()) lower.add(w);
      else if (i > 0 && /^\p{Lu}/u.test(w) && w !== "I") caps.add(w.toLowerCase());
    });
  }
  return new Set([...caps].filter((w) => !lower.has(w)));
}
const LIKE = (x: number): string => x.toFixed(3);

/** The shingles a made file must not hold: past passages and questions, learning notes, and kept key pages where they are. */
export function forbiddenShingles(root: string): { set: Set<string>; keyPages: number } {
  const set = pastShingles(root);
  const notes = join(root, "study", "notes");
  if (existsSync(notes)) for (const f of readdirSync(notes).filter((x) => x.endsWith(".json"))) {
    let v: unknown; try { v = read(join(notes, f)); } catch { continue; }
    for (const s of strings(v)) for (const sh of shingles(words(s))) set.add(sh);
  }
  let keyPages = 0;
  const raw = join(root, "past_papers", "raw-keys");
  if (existsSync(raw)) for (const f of readdirSync(raw).filter((x) => x.endsWith(".body"))) {
    keyPages++;
    const text = readFileSync(join(raw, f), "utf8").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"');
    for (const sh of shingles(words(text))) set.add(sh);
  }
  return { set, keyPages: existsSync(raw) ? keyPages : -1 };
}

/** A past question's folder from its id (2025-s1-q02), or a past passage's (2025-s1-p1). */
const QID = /^(\d{4})-s(\d)-q(\d{2})$/, PID = /^(\d{4})-s(\d)-p(\d+)$/;
const parentQDir = (root: string, id: string): string | null => { const m = QID.exec(id); return m ? join(root, "questions", `${m[1]}-slot${m[2]}`, `q${m[3]}`) : null; };
const parentPDir = (root: string, id: string): string | null => { const m = PID.exec(id); return m ? join(root, "passages", `${m[1]}-slot${m[2]}`, `p${m[3]}`) : null; };

interface Parent { id: string; q: any; s: any; c: any; m: any }

function onList(root: string): Set<string> {
  const p = join(root, "checks", "for-a-person.json");
  if (!existsSync(p)) return new Set();
  try { const v = read(p); return new Set((Array.isArray(v?.questions) ? v.questions : []).map((x: any) => x?.id)); } catch { return new Set(); }
}

/** A parent question as rule 2 has it, or the reasons it is not. */
function parentQuestion(root: string, id: string, listed: Set<string>): { parent: Parent | null; why: string[] } {
  const dir = parentQDir(root, id);
  if (!dir || !FILES.every((f) => existsSync(join(dir, f)))) return { parent: null, why: [`the parent ${tag(id)} is not there`] };
  let parent: Parent;
  try { parent = { id, q: read(join(dir, "question.json")), s: read(join(dir, "solution.json")), c: read(join(dir, "css.json")), m: read(join(dir, "metadata.json")) }; }
  catch { return { parent: null, why: [`the parent ${tag(id)} cannot be read`] }; }
  const why: string[] = [];
  if (parent.m?.status !== "validated") why.push(`the parent ${tag(id)} is not validated`);
  if (listed.has(id)) why.push(`the parent ${tag(id)} is on checks/for-a-person.json`);
  if ((Array.isArray(parent.m?.review) ? parent.m.review : []).some((r: any) => r?.what === RESOLVED_AFTER_KEY)) why.push(`the parent ${tag(id)} was re-solved after its key`);
  return { parent, why };
}

const longestIsRight = (q: any, answer: unknown): boolean => {
  const cs: any[] = Array.isArray(q?.choices) ? q.choices : [];
  const right = cs.find((c) => c?.id === answer);
  const counts = cs.map((c) => wordCount(String(c?.text ?? "")));
  // (note 0138) where every choice has the same number of words (the labels of a gap question), the right one is "the longest" only
  // because all tie; nothing in the choices gives the answer away, so the question is not counted. A part tie still counts.
  if (counts.every((n) => n === counts[0])) return false;
  return !!right && wordCount(String(right.text)) >= Math.max(...counts);
};

/** Check one made question; returns its problems, and whether its right choice is its longest. */
function checkQuestion(root: string, id: string, listed: Set<string>, lists: { skills: Set<string>; knowledge: Set<string> }, forbidden: Set<string>):
  { problems: string[]; rec: Record<string, any> | null; parent: Parent | null; rightLongest: boolean; close?: { likeness: number; runs: number } | null } {
  const at = `${MADE_DIR}/questions/${tag(id)}`;
  const dir = join(root, MADE_DIR, "questions", id);
  const problems: string[] = [];
  const rec: Record<string, any> = {};
  for (const f of FILES) {
    if (!existsSync(join(dir, f))) { problems.push(`${at}: ${f} is missing`); continue; }
    try { rec[f] = read(join(dir, f)); } catch { problems.push(`${at}: ${f} is not JSON`); }
  }
  if (problems.length) return { problems, rec: null, parent: null, rightLongest: false };
  const q = rec["question.json"], s = rec["solution.json"], c = rec["css.json"], m = rec["metadata.json"];

  // 1. fields, ids
  const need: Record<string, string[]> = {
    "question.json": ["id", "answer_form", "text", "choices", "sentences", "passage"],
    "solution.json": ["answer", "ways", "wrong", "check", "sure", "doubt"],
    "css.json": ["asks", "kind", "rests_on", "entry_point", "ways", "traps", "measures"],
    "metadata.json": ["id", "section", "area", "kind", "family", "made", "note", "status", "review", "version", "created", "updated"],
  };
  for (const [f, fields] of Object.entries(need)) for (const k of fields) {
    if (!(k in rec[f])) { problems.push(`${at}: ${f} has no field ${k}`); continue; }
    if (empty(rec[f][k]) && !MAY_BE_EMPTY[`${f}:${k}`]?.(rec[f], rec)) problems.push(`${at}: ${f} field ${k} is empty`);
  }
  for (const f of FILES) {
    const walk = (v: unknown, path: string): void => {
      if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) {
        if (FORBIDDEN.test(k)) problems.push(`${at}: ${f} holds a field named ${key(k)}`);
        if (path && (x === null || (typeof x === "string" && !x.trim()))) problems.push(`${at}: ${f} field ${key(`${path.slice(1)}.${k}`)} is empty`);
        walk(x, `${path}.${k}`);
      }
    };
    walk(rec[f], "");
  }
  for (const w of Array.isArray(s.ways) ? s.ways : []) if (empty(w?.name) || empty(w?.steps) || empty(w?.skills) || empty(w?.knowledge)) problems.push(`${at}: a way has an empty name, steps, skills or knowledge`);
  if (empty(c.rests_on?.paragraphs) || empty(c.rests_on?.in_our_words)) problems.push(`${at}: css rests_on is empty`);
  if (q.id !== id || m.id !== id) problems.push(`${at}: an id is not its folder's name`);
  const fam = typeof m.family === "string" ? m.family : "";
  if (!new RegExp(`^made-${fam.replace(/[-]/g, "\\-")}-\\d+$`).test(id)) problems.push(`${at}: its id is not made-<family>-<n> (family ${fam ? tag(fam) : "none"})`);

  // 8. status and how made
  if (!STATUSES_MADE.includes(m.status)) problems.push(`${at}: status is not ${STATUS_LIST}`);
  if (m.made !== MADE_HOW) problems.push(`${at}: made is not "${MADE_HOW}"`);

  // 2. the parent
  const { parent, why } = parentQuestion(root, fam, listed);
  problems.push(...why.map((x) => `${at}: ${x}`));
  if (!parent) return { problems, rec, parent: null, rightLongest: false };
  if (q.passage === null) {
    if (parent.q?.passage !== null) problems.push(`${at}: it stands alone, but its parent ${fam} is tied to a passage`);
  } else if (parent.q?.passage === null) problems.push(`${at}: it is tied to a passage, but its parent ${fam} stands alone`);

  // 3. kind, skills, knowledge, form, steps
  if (m.kind !== parent.m?.kind || c.kind !== parent.m?.kind) problems.push(`${at}: its kind is not its parent's (${parent.m?.kind})`);
  const w0 = Array.isArray(s.ways) ? s.ways[0] : null, p0 = Array.isArray(parent.s?.ways) ? parent.s.ways[0] : null;
  if (!setEq(w0?.skills, p0?.skills)) problems.push(`${at}: the first way's skills are not its parent's`);
  if (!setEq(w0?.knowledge, p0?.knowledge)) problems.push(`${at}: the first way's knowledge is not its parent's`);
  const nCh = (x: any): number => (Array.isArray(x?.choices) ? x.choices.length : 0), nSe = (x: any): number => (Array.isArray(x?.sentences) ? x.sentences.length : 0);
  if (q.answer_form !== parent.q?.answer_form || nCh(q) !== nCh(parent.q) || nSe(q) !== nSe(parent.q)) problems.push(`${at}: its form is not its parent's (${parent.q?.answer_form}, ${nCh(parent.q)} choices, ${nSe(parent.q)} sentences)`);
  if (c.measures?.steps !== parent.c?.measures?.steps) problems.push(`${at}: its steps (${c.measures?.steps}) are not its parent's (${parent.c?.measures?.steps})`);
  if (!Array.isArray(w0?.steps) || w0.steps.length !== c.measures?.steps) problems.push(`${at}: its first way has not the steps its measures give`);
  const wayNames = (Array.isArray(s.ways) ? s.ways : []).map((w: any) => w?.name);
  if (JSON.stringify(wayNames) !== JSON.stringify(c.ways)) problems.push(`${at}: the css ways are not the solution's ways`);

  // 9. ids on the lists
  for (const w of Array.isArray(s.ways) ? s.ways : []) {
    for (const k of Array.isArray(w?.skills) ? w.skills : []) if (!lists.skills.has(k)) problems.push(`${at}: names ${tag(k)}, which is not on study/skills.md`);
    for (const k of Array.isArray(w?.knowledge) ? w.knowledge : []) if (!lists.knowledge.has(k)) problems.push(`${at}: names ${tag(k)}, which is not on study/knowledge.md`);
  }

  // 4. wrong choices and their traps
  const ids: string[] = q.answer_form === "choice" ? (Array.isArray(q.choices) ? q.choices.map((x: any) => x?.id) : []) : (Array.isArray(q.sentences) ? q.sentences.map((x: any) => String(x?.number)) : []);
  const wrong: any[] = Array.isArray(s.wrong) ? s.wrong : [], traps: any[] = Array.isArray(c.traps) ? c.traps : [];
  const parentWrong = new Set((Array.isArray(parent.s?.wrong) ? parent.s.wrong : []).map((x: any) => String(x?.choice)));
  const wrongIds = wrong.map((x) => String(x?.choice));
  if (q.answer_form === "choice" || parent.m?.kind === "odd-one-out") {
    const expected = ids.filter((x) => x !== String(s.answer)).sort();
    if (JSON.stringify([...wrongIds].sort()) !== JSON.stringify(expected)) problems.push(`${at}: the wrong lines are not one for each choice but the answer`);
  } else if (wrong.length < parentWrong.size) problems.push(`${at}: fewer wrong orders (${wrong.length}) than its parent's (${parentWrong.size})`);
  for (const x of wrong) if (empty(x?.why_wrong)) problems.push(`${at}: wrong choice ${tag(x?.choice)} has no why_wrong`);
  if (JSON.stringify(traps.map((x) => String(x?.choice)).sort()) !== JSON.stringify([...wrongIds].sort())) problems.push(`${at}: the traps are not one for each wrong choice`);
  const fromSix = (KINDS.RC as readonly string[]).includes(parent.m?.kind) || parent.m?.kind === "summary";
  const named: string[] = [];
  for (const t of traps) {
    const tc = tag(t?.choice);
    if (empty(t?.why_tempting)) problems.push(`${at}: trap ${tc} has no why_tempting`);
    if (empty(t?.parent_choice)) { problems.push(`${at}: trap ${tc} names no parent choice`); continue; }
    const pc = String(t.parent_choice);
    if (!parentWrong.has(pc)) problems.push(`${at}: trap ${tc} names ${tag(pc)}, which is not a wrong choice of its parent`);
    if (named.includes(pc)) problems.push(`${at}: the parent choice ${tag(pc)} is named by two traps`);
    named.push(pc);
    if (empty(t?.fault)) problems.push(`${at}: trap ${tc} names no fault`);
    else if (fromSix && !FAULTS.includes(t.fault)) problems.push(`${at}: trap ${tc}'s fault is not one of the seven of K-choice-faults`);
  }
  if (!setEq(named, [...parentWrong])) problems.push(`${at}: the traps do not carry every wrong choice of the parent, one each`);

  // 7. the answer, and its place by made.ts
  if (ids.length < 2 || ids.length > 9) problems.push(`${at}: ${ids.length} choices or sentences, so no place can be checked`);
  else if (q.answer_form === "choice") {
    if (!ids.includes(String(s.answer))) problems.push(`${at}: the answer is not one of its choices`);
    const places = placesOf(id, ids.length);
    if (String(s.answer) !== String(places[0])) problems.push(`${at}: the right choice is not in the place made.ts gives`);
    const ranked = traps.filter((t) => !empty(t?.parent_choice)).map((t) => ({ choice: String(t.choice), pc: String(t.parent_choice) }))
      .sort((a, b) => Number(a.pc) - Number(b.pc) || a.pc.localeCompare(b.pc));
    ranked.forEach((t, r) => { if (t.choice !== String(places[r + 1])) problems.push(`${at}: wrong choice ${tag(t.choice)} is not in the place made.ts gives`); });
  } else if (parent.m?.kind === "odd-one-out") {
    if (String(s.answer) !== oddAnswer(id, ids.length)) problems.push(`${at}: the odd sentence's label is not the one made.ts gives`);
  } else {
    if (String(s.answer) !== orderAnswer(id, ids.length)) problems.push(`${at}: the order's labels are not the ones made.ts gives`);
  }
  if (q.answer_form === "typed" && ids.length >= 2 && ids.length <= 9) problems.push(...rightOrderProblems(at, id, s, ids.length, parent.m?.kind === "odd-one-out"));
  const labels = (Array.isArray(q.sentences) ? q.sentences : []).map((x: any) => x?.number);
  if (q.answer_form === "typed" && JSON.stringify(labels) !== JSON.stringify(labels.map((_: unknown, i: number) => i + 1))) problems.push(`${at}: its sentences are not labelled 1 to n in a row`);

  // 5. a standing-alone question's length
  if (q.passage === null && typeof q.text === "string" && typeof parent.q?.text === "string") {
    const n = wordCount(body(q.text)), of = wordCount(body(parent.q.text));
    if (!within(n, of)) problems.push(`${at}: its text has ${n} words (the direction line aside), more than 15% from its parent's ${of}`);
  }

  // 11. too close to its parent (a standing-alone question)
  let close: { likeness: number; runs: number } | null = null;
  if (q.passage === null) {
    if (typeof q.text !== "string" || typeof parent.q?.text !== "string") problems.push(`${at}: it or its parent ${fam} has no text to compare`);
    else { close = closeness(body(q.text), body(parent.q.text)); problems.push(...closeProblems(at, fam, close)); }
  }

  // 10. eight words in a row
  let runs = 0;
  for (const f of FILES) for (const x of strings(rec[f])) runs += shingles(words(x)).filter((y) => forbidden.has(y)).length;
  if (runs) problems.push(`${at}: holds eight words in a row of a past passage or question, a learning note or a kept key page (${runs} runs)`);

  return { problems, rec, parent, rightLongest: q.answer_form === "choice" && longestIsRight(q, s.answer), close };
}

/** A typed question's whole right order (rule 7, note 0100): every label, against the places made.ts gives; by numbers only. */
export function rightOrderProblems(at: string, id: string, s: any, n: number, odd: boolean): string[] {
  const out: string[] = [];
  const ro = s?.right_order;
  if (!Array.isArray(ro)) return [`${at}: solution.json has no right_order, the whole right order of its labels`];
  const k = odd ? n - 1 : n, places = placesOf(id, n);
  if (ro.length !== k) out.push(`${at}: its right_order holds ${ro.length} label(s), not ${k}`);
  ro.forEach((x: unknown, i: number) => {
    if (i < k && String(x) !== String(places[i])) out.push(`${at}: label ${i + 1} of its right_order is not the one made.ts gives`);
  });
  if (new Set(ro.map(String)).size !== ro.length) out.push(`${at}: its right_order holds a label twice`);
  if (odd && ro.map(String).includes(String(s?.answer))) out.push(`${at}: its right_order holds the odd sentence`);
  if (!odd && ro.map(String).join("") !== String(s?.answer)) out.push(`${at}: its right_order is not its answer read out`);
  return out;
}

/** The faults of rule 11, by numbers only. */
function closeProblems(at: string, fam: string, c: { likeness: number; runs: number }): string[] {
  const out: string[] = [];
  if (c.runs) out.push(`${at}: shares ${c.runs} run(s) of five words in a row with its parent ${tag(fam)}`);
  if (c.likeness >= LIKENESS_LINE) out.push(`${at}: its likeness to its parent ${tag(fam)} is ${LIKE(c.likeness)}, at or above ${LIKENESS_LINE}`);
  return out;
}

/** The faults of a unit's fact list (rule 13), by numbers only; facts is the field as read, undefined where there is none. */
export function factsProblems(at: string, facts: unknown, status: unknown): string[] {
  const out: string[] = [];
  if (facts === undefined) {
    if (NEED_FACTS.includes(String(status))) out.push(`${at}: status is "${status}" without a facts list`);
    return out;
  }
  if (!facts || typeof facts !== "object" || Array.isArray(facts)) return [`${at}: facts is not an object`];
  const f = facts as Record<string, unknown>;
  const str = (v: unknown): boolean => typeof v === "string" && !!v.trim();
  if (f.checked_by !== FACTS_BY) out.push(`${at}: facts has no checked_by "${FACTS_BY}"`);
  if (typeof f.note !== "string" || !/^\d{4}$/.test(f.note)) out.push(`${at}: facts note is not four digits`);
  if (typeof f.on !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(f.on)) out.push(`${at}: facts on is not a date`);
  if (typeof f.made_up !== "boolean") out.push(`${at}: facts made_up is not true or false`);
  if (!Array.isArray(f.claims)) { out.push(`${at}: facts claims is not a list`); return out; }
  if (!f.claims.length && f.made_up !== true && !str(f.none)) out.push(`${at}: facts has no claims, is not made up, and has no line "none"`);
  f.claims.forEach((c: unknown, i: number) => {
    const n = i + 1;
    if (!c || typeof c !== "object" || Array.isArray(c)) { out.push(`${at}: facts claim ${n} is not an object`); return; }
    const x = c as Record<string, unknown>;
    if (!str(x.claim)) out.push(`${at}: facts claim ${n} has no claim`);
    if (!str(x.why)) out.push(`${at}: facts claim ${n} has no why`);
    const markOk = MARKS.includes(x.mark as string), doneOk = DONE.includes(x.done as string);
    if (!markOk) out.push(`${at}: facts claim ${n}'s mark is not "true", "not sure" or "false"`);
    if (!doneOk) out.push(`${at}: facts claim ${n}'s done is not "kept", "cut", "said less" or "make again"`);
    if (markOk && doneOk && x.mark !== "true" && x.done === "kept") out.push(`${at}: facts claim ${n} is marked "${x.mark}" and kept`);
    if (markOk && x.mark === "true" && x.done === MAKE_AGAIN) out.push(`${at}: facts claim ${n} is marked "true" and to be made again`);
    if (markOk && x.mark !== "true" && x.done === MAKE_AGAIN && NEED_FACTS.includes(String(status)))
      out.push(`${at}: facts claim ${n} is marked "${x.mark}" and to be made again on a "${status}" unit`);
  });
  return out;
}

/** Whether a unit's fact list holds a claim marked "not sure" or "false" and to be made again (note 0115). */
export function holdsMakeAgain(facts: unknown): boolean {
  const claims = (facts as any)?.claims;
  return Array.isArray(claims) && claims.some((c: any) => c && typeof c === "object" && MARKS.includes(c.mark) && c.mark !== "true" && c.done === MAKE_AGAIN);
}

/** One blind session's reading of one made question, as checks/made/ holds it (note 0125). */
export interface BlindReading { blind: number; answer: string; sure: string; faults: string[] }

/**
 * Every blind session's reading of each made question (note 0125): from each checks/made/compare-<n>.json, the rows tied to an id; the
 * answer and the sure are read from checks/made/blind-<n>.json at the row's label. A reading's faults (by file names and numbers only)
 * say where the compare does not match its blind file, the record, or the question's place.
 */
export function blindReadings(root: string, answers: Map<string, unknown>, places: Map<string, { set: boolean; at: number }>): Map<string, BlindReading[]> {
  const out = new Map<string, BlindReading[]>();
  const dir = join(root, CHECKS_MADE);
  if (!existsSync(dir)) return out;
  const ns = readdirSync(dir).map((f) => /^compare-(\d+)\.json$/.exec(f)?.[1]).filter((x): x is string => !!x).map(Number).sort((a, b) => a - b);
  for (const n of ns) {
    const cAt = `${CHECKS_MADE}/compare-${n}.json`, bAt = `${CHECKS_MADE}/blind-${n}.json`;
    let c: any; try { c = read(join(dir, `compare-${n}.json`)); } catch { c = null; }
    const rows: any[] = Array.isArray(c?.items) ? c.items : [];
    let b: unknown = null; try { b = read(join(dir, `blind-${n}.json`)); } catch { b = null; }
    const entries = new Map<string, any>();
    if (Array.isArray(b)) for (const e of b) if (typeof e?.item === "string" && !entries.has(e.item)) entries.set(e.item, e);
    const seen = new Map<string, number>();
    for (const row of rows) if (typeof row?.id === "string") seen.set(row.id, (seen.get(row.id) ?? 0) + 1);
    for (const row of rows) {
      const id = typeof row?.id === "string" ? row.id : "";
      if (!id || !answers.has(id)) continue;
      const faults: string[] = [];
      if (c?.blind !== n) faults.push(`${cAt} is stale: it does not name blind ${n}`);
      if (seen.get(id)! > 1) faults.push(`${cAt} holds it more than once`);
      const e = entries.get(String(row?.item));
      if (!Array.isArray(b)) faults.push(`${bAt} is not there or not a list`);
      else if (!e) faults.push(`${cAt} ties it to a label that ${bAt} does not answer`);
      else if (e.answer !== row.blind_answer || e.sure !== row.blind_sure) faults.push(`${cAt} does not match ${bAt}`);
      const made = answers.get(id);
      if (String(row?.made_answer) !== String(made)) faults.push(`${cAt} is stale: its made answer is not the record's`);
      if (row?.agree !== (row?.made_answer === row?.blind_answer)) faults.push(`${cAt} is stale: its agree is not what its answers give`);
      const place = places.get(id), label = String(row?.item ?? "");
      const m = /^set \d+, question (\d+)$/.exec(label);
      if (!place || (place.set ? !m || Number(m[1]) !== place.at : !/^alone \d+$/.test(label))) faults.push(`${cAt} ties it to a label not of its place`);
      const list = out.get(id) ?? [];
      list.push({ blind: n, answer: e && typeof e.answer === "string" ? e.answer : "", sure: e && typeof e.sure === "string" ? e.sure : "", faults });
      out.set(id, list);
    }
  }
  return out;
}

/** The blind part of rule 8 for one question of a "validated" (or "active", note 0143) unit (note 0125), by ids and numbers only,
 *  never an answer. */
export function blindProblems(at: string, made: unknown, readings: BlindReading[], status: string = STATUS_VALIDATED): string[] {
  const out: string[] = [];
  const v = `${at}: status is "${status}", but`;
  const sessions = new Set(readings.map((r) => r.blind));
  if (sessions.size < MIN_BLINDS) out.push(`${v} ${sessions.size} blind session(s) answered it, fewer than ${MIN_BLINDS}`);
  for (const r of readings) {
    for (const f of r.faults) out.push(`${v} ${f}`);
    if (r.answer !== String(made)) out.push(`${v} blind ${r.blind} gave another answer`);
    else if (r.sure !== "sure") out.push(`${v} blind ${r.blind} was not sure`);
  }
  return out;
}

/** The supervisor's part of rule 8 for one question of an "active" unit (note 0143): its review holds an entry by "supervisor" whose
 *  what begins "validated". */
export function supervisorProblems(at: string, review: unknown): string[] {
  const read = (Array.isArray(review) ? review : []).some((e: any) => e?.by === SUPERVISOR_BY && typeof e?.what === "string" && e.what.startsWith(SUPERVISOR_WHAT));
  return read ? [] : [`${at}: status is "${STATUS_ACTIVE}", but its review holds no entry by "${SUPERVISOR_BY}" whose what begins "${SUPERVISOR_WHAT}"`];
}

/** The texts of a past question: its text, its choices and its sentences. */
const questionTexts = (q: any): string[] => [
  ...(typeof q?.text === "string" ? [q.text] : []),
  ...(Array.isArray(q?.choices) ? q.choices.map((c: any) => String(c?.text ?? "")) : []),
  ...(Array.isArray(q?.sentences) ? q.sentences.map((c: any) => String(c?.text ?? "")) : []),
];
const BRIEF_Q = ["parent", "kind", "skills", "knowledge", "steps", "form", "asks", "right_answer", "traps"];
const BRIEF_P = ["id", "of", "note", "status", "kind_of_writing", "words", "paragraphs", "reading_weight", "tone", "features", "questions"];
const BRIEF_ALONE = ["id", "of", "note", "status", "sentences", "words", "joins", ...BRIEF_Q.filter((k) => k !== "parent")];
/** (note 0286) The field names the check itself knows: ours, not the maker's words, so the name test passes over them as keys. */
const BRIEF_KNOWN = new Set([...BRIEF_P, ...BRIEF_Q, ...BRIEF_ALONE, "parent_close", "parent_doubt", "pointer_joins", "parent_choice", "trap", "fault"]);
/** The strings the name test reads in a brief: every value, and every key that is not a field name the check knows (note 0286). */
function nameStrings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) nameStrings(x, out);
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) { if (!BRIEF_KNOWN.has(k)) out.push(k); nameStrings(x, out); }
  return out;
}

/** Check one brief (rule 12). */
function checkBrief(root: string, id: string, lists: { skills: Set<string>; knowledge: Set<string> }, forbidden: Set<string>): string[] {
  const at = `${MADE_DIR}/${BRIEF_DIR}/${tag(id)}.json`;
  const out: string[] = [];
  let b: any;
  try { b = read(join(root, MADE_DIR, BRIEF_DIR, `${id}.json`)); } catch { return [`${at}: it is not JSON`]; }
  if (b?.id !== id) out.push(`${at}: its id is not its file's name`);
  if (b?.status !== STATUS_MADE) out.push(`${at}: status is not "${STATUS_MADE}"`);
  const listed = onList(root);
  const texts: string[] = [];
  /** The fields of one question's part of a brief, against its parent question. */
  const checkQ = (x: any, pid: string, where: string): void => {
    const { parent, why } = parentQuestion(root, pid, listed);
    out.push(...why.map((y) => `${at}: ${y}`));
    if (!parent) return;
    texts.push(...questionTexts(parent.q));
    const fields = where === "" ? BRIEF_ALONE : BRIEF_Q;
    for (const k of fields) if (!(k in x)) out.push(`${at}:${where} no field ${k}`); else if (empty(x[k])) out.push(`${at}:${where} field ${k} is empty`);
    // (note 0165) a brief of a standing-alone parent solved "not sure" says what made it close; held to the brief's rules below
    if (where === "" && parent.s?.sure !== "sure" && (typeof x.parent_close !== "string" || !x.parent_close.trim())) out.push(`${at}: its parent was solved "not sure" and it has no parent_close, or it is empty`);
    if (x.kind !== parent.m?.kind) out.push(`${at}:${where} its kind is not its parent's (${parent.m?.kind})`);
    for (const k of Array.isArray(x.skills) ? x.skills : []) if (!lists.skills.has(k)) out.push(`${at}:${where} names ${tag(k)}, which is not on study/skills.md`);
    for (const k of Array.isArray(x.knowledge) ? x.knowledge : []) if (!lists.knowledge.has(k)) out.push(`${at}:${where} names ${tag(k)}, which is not on study/knowledge.md`);
    const pw = (Array.isArray(parent.s?.wrong) ? parent.s.wrong : []).map((w: any) => String(w?.choice)).sort();
    const tw = (Array.isArray(x.traps) ? x.traps : []).map((t: any) => String(t?.parent_choice)).sort();
    if (JSON.stringify(pw) !== JSON.stringify(tw)) out.push(`${at}:${where} its traps do not carry each wrong choice of its parent, one each`);
    for (const t of Array.isArray(x.traps) ? x.traps : []) if (empty(t?.trap) || empty(t?.fault)) out.push(`${at}:${where} trap ${tag(t?.parent_choice)} has no trap or no fault`);
  };
  if (PID.test(id)) {
    const pdir = parentPDir(root, id)!;
    let pp: any = null;
    try { pp = read(join(pdir, "passage.json")); } catch { out.push(`${at}: the parent ${tag(id)} is not there`); }
    if (pp) {
      if (b.of !== "passage") out.push(`${at}: its "of" is not "passage"`);
      for (const k of BRIEF_P) if (!(k in b)) out.push(`${at}: no field ${k}`); else if (empty(b[k])) out.push(`${at}: field ${k} is empty`);
      if (typeof pp.text === "string") texts.push(pp.text);
      if (b.words !== pp.word_count) out.push(`${at}: its words are not its parent's (${pp.word_count})`);
      if (b.paragraphs !== pp.paragraph_count) out.push(`${at}: its paragraphs are not its parent's (${pp.paragraph_count})`);
      const pq: string[] = Array.isArray(pp.questions) ? pp.questions : [];
      const mine: any[] = Array.isArray(b.questions) ? b.questions : [];
      if (!setEq(mine.map((x) => x?.parent), pq) || mine.length !== pq.length) out.push(`${at}: its questions are not its parent's ${pq.length}, one each`);
      mine.forEach((x, i) => { if (pq.includes(x?.parent)) checkQ(x, x.parent, ` question ${i + 1}:`); });
    }
  } else if (QID.test(id)) {
    if (b.of !== "question") out.push(`${at}: its "of" is not "question"`);
    checkQ(b, id, "");
    const pq = (() => { try { return read(join(parentQDir(root, id)!, "question.json")); } catch { return null; } })();
    if (pq && pq.passage !== null) out.push(`${at}: its parent ${tag(id)} is tied to a passage; a brief of a question is of one that stands alone`);
  } else out.push(`${at}: its name is not a past passage's or question's id`);

  // too close: five words in a row of the parent's texts, or a name of the parent
  const parentRuns = new Set(texts.flatMap((t) => shingles(words(t), RUN)));
  const mine = strings(b);
  const runs = mine.reduce((n, x) => n + shingles(words(x), RUN).filter((y) => parentRuns.has(y)).length, 0);
  if (runs) out.push(`${at}: holds ${runs} run(s) of five words in a row of its parent's text`);
  const names = namesOf(texts);
  const found = new Set(nameStrings(b).flatMap(words).filter((w) => names.has(w)));
  if (found.size) out.push(`${at}: holds ${found.size} word(s) its parent writes as a name`);
  const eight = mine.reduce((n, x) => n + shingles(words(x)).filter((y) => forbidden.has(y)).length, 0);
  if (eight) out.push(`${at}: holds eight words in a row of a past passage or question, a learning note or a kept key page (${eight} runs)`);
  return out;
}

/** Every made unit. */
export function checkMade(rootIn: string): MadeResult {
  const root = resolve(rootIn);
  const problems: string[] = [], checked: string[] = [], notes: string[] = [];
  const lists = readLists(root);
  problems.push(...lists.problems);
  const listed = onList(root);
  const { set: forbidden, keyPages } = forbiddenShingles(root);
  notes.push(keyPages < 0 ? "past_papers/raw-keys/ is not here: the kept key pages were not checked" : `${keyPages} kept key page(s) read for the eight-words test`);
  const qRoot = join(root, MADE_DIR, "questions"), pRoot = join(root, MADE_DIR, "passages");
  const qIds = existsSync(qRoot) ? readdirSync(qRoot).filter((f) => statSync(join(qRoot, f)).isDirectory()).sort() : [];
  const pIds = existsSync(pRoot) ? readdirSync(pRoot).filter((f) => statSync(join(pRoot, f)).isDirectory()).sort() : [];
  const results = new Map<string, ReturnType<typeof checkQuestion>>();
  const noFacts: string[] = [];
  const makeAgain: string[] = [];
  const closeOf: Record<string, { likeness: number; runs: number }> = {};
  for (const id of qIds) { const r = checkQuestion(root, id, listed, lists, forbidden); results.set(id, r); problems.push(...r.problems); }
  const tied = new Set<string>();
  /** The units for the validated rule (note 0125): each set's passage status and questions, each standing-alone question. */
  const units: { at: string; id: string; ids: string[]; passageStatus: unknown; questions: string[] }[] = [];

  for (const id of pIds) {
    const at = `${MADE_DIR}/passages/${tag(id)}`;
    checked.push(id);
    const path = join(pRoot, id, "passage.json");
    if (!existsSync(path)) { problems.push(`${at}: passage.json is missing`); continue; }
    let p: any;
    try { p = read(path); } catch { problems.push(`${at}: passage.json is not JSON`); continue; }
    for (const k of ["id", "family", "text", "paragraphs", "word_count", "paragraph_count", "subject", "kind_of_writing", "run", "tone", "questions", "made", "note", "status", "version", "created", "updated"])
      if (!(k in p)) problems.push(`${at}: passage.json has no field ${k}`);
      else if (empty(p[k])) problems.push(`${at}: passage.json field ${k} is empty`);
    for (const k of Object.keys(p)) if (FORBIDDEN.test(k)) problems.push(`${at}: passage.json holds a field named ${key(k)}`);
    for (const r of Array.isArray(p.run) ? p.run : []) if (empty(r?.paragraphs) || empty(r?.what_it_does)) problems.push(`${at}: a part of its run is empty`);
    if (p.id !== id) problems.push(`${at}: its id is not its folder's name`);
    const fam = typeof p.family === "string" ? p.family : "";
    if (!new RegExp(`^made-${fam.replace(/[-]/g, "\\-")}-\\d+$`).test(id)) problems.push(`${at}: its id is not made-<family>-<n> (family ${fam ? tag(fam) : "none"})`);
    if (!STATUSES_MADE.includes(p.status)) problems.push(`${at}: status is not ${STATUS_LIST}`);
    if (p.made !== MADE_HOW) problems.push(`${at}: made is not "${MADE_HOW}"`);
    if (p.source !== SOURCE_OWN) problems.push(`${at}: its source is not "${SOURCE_OWN}" (kind 1, rule 14); kind 2 waits for a site the owner names, and kind 3 is held`);
    problems.push(...factsProblems(at, p.facts, p.status));
    if (p.facts === undefined) noFacts.push(id);
    if (holdsMakeAgain(p.facts)) makeAgain.push(id);
    const text = typeof p.text === "string" ? p.text : "";
    if (p.word_count !== wordCount(text)) problems.push(`${at}: word_count is not what code counts (${wordCount(text)})`);
    if (JSON.stringify(p.paragraphs) !== JSON.stringify(paragraphsOf(text)) || p.paragraph_count !== paragraphsOf(text).length) problems.push(`${at}: paragraphs or paragraph_count are not what code makes from the text`);
    const maxPara = paragraphsOf(text).length;
    for (const r of Array.isArray(p.run) ? p.run : []) for (const n of Array.isArray(r?.paragraphs) ? r.paragraphs : []) if (!(Number.isInteger(n) && n >= 1 && n <= maxPara)) problems.push(`${at}: its run names paragraph ${tag(n)}, which it has not`);

    // the parent passage
    const pdir = parentPDir(root, fam);
    let parentP: any = null;
    if (!pdir || !existsSync(join(pdir, "passage.json"))) problems.push(`${at}: the parent ${fam ? tag(fam) : "(none)"} is not there`);
    else {
      try { parentP = read(join(pdir, "passage.json")); } catch { problems.push(`${at}: the parent ${fam} cannot be read`); }
    }
    if (parentP) {
      const pq: string[] = Array.isArray(parentP.questions) ? parentP.questions : [];
      if (pq.length !== 4) problems.push(`${at}: the parent ${fam} has ${pq.length} questions, not four`);
      for (const x of pq) problems.push(...parentQuestion(root, x, listed).why.map((y) => `${at}: ${y}`));
      if (typeof parentP.text !== "string") problems.push(`${at}: its parent ${fam} has no text to compare`);
      else { const c = closeness(text, parentP.text); closeOf[id] = c; problems.push(...closeProblems(at, fam, c)); }
      if (!within(wordCount(text), parentP.word_count)) problems.push(`${at}: ${wordCount(text)} words, more than 15% from its parent's ${parentP.word_count}`);
      const mine: string[] = Array.isArray(p.questions) ? p.questions : [];
      const fams = mine.map((x) => results.get(x)?.rec?.["metadata.json"]?.family);
      if (mine.length !== 4 || !setEq(fams, pq) || new Set(fams).size !== mine.length) problems.push(`${at}: its questions are not made one each from its parent's four`);
    }

    // its questions
    const mine: string[] = Array.isArray(p.questions) ? p.questions : [];
    let longest = 0;
    for (const x of mine) {
      tied.add(x);
      const r = results.get(x);
      if (!r) { problems.push(`${at}: its question ${tag(x)} is not in ${MADE_DIR}/questions`); continue; }
      if (r.rec?.["question.json"]?.passage !== id) problems.push(`${at}: its question ${tag(x)} does not point to it`);
      if (r.parent && r.parent.q?.passage !== fam) problems.push(`${at}: its question ${tag(x)} is made from a question not of its parent passage`);
      if (r.rightLongest) longest++;
    }
    if (longest > MOST_RIGHT_LONGEST) problems.push(`${at}: the right choice is the longest (by words, ties counted) in ${longest} of its questions, more than ${MOST_RIGHT_LONGEST}`);
    units.push({ at, id, ids: [id, ...mine], passageStatus: p.status, questions: mine.filter((x) => results.get(x)?.rec) });

    let runs = 0;
    for (const x of strings(p)) runs += shingles(words(x)).filter((y) => forbidden.has(y)).length;
    if (runs) problems.push(`${at}: holds eight words in a row of a past passage or question, a learning note or a kept key page (${runs} runs)`);
  }

  // the standing-alone questions
  let aloneLongest = 0;
  for (const id of qIds) {
    const r = results.get(id)!;
    const ps = r.rec?.["question.json"]?.passage;
    if (ps === null || ps === undefined) {
      checked.push(id); if (r.rightLongest) aloneLongest++; if (r.close) closeOf[id] = r.close;
      if (r.rec) units.push({ at: `${MADE_DIR}/questions/${tag(id)}`, id, ids: [id], passageStatus: undefined, questions: [id] });
      const m = r.rec?.["metadata.json"];
      if (m) { problems.push(...factsProblems(`${MADE_DIR}/questions/${tag(id)}`, m.facts, m.status)); if (m.facts === undefined) noFacts.push(id); if (holdsMakeAgain(m.facts)) makeAgain.push(id); }
    }
    else if (!tied.has(id)) problems.push(`${MADE_DIR}/questions/${tag(id)}: it points to the passage ${tag(ps)}, which does not list it`);
  }
  if (aloneLongest > MOST_RIGHT_LONGEST) problems.push(`${MADE_DIR}/questions: the right choice is the longest (by words, ties counted) in ${aloneLongest} of the standing-alone questions, more than ${MOST_RIGHT_LONGEST}`);

  // 8. (note 0125) a "validated" unit: whole, passing every other rule, and each question read by two blinds, agreeing and sure
  const before = [...problems];
  const answers = new Map<string, unknown>(), places = new Map<string, { set: boolean; at: number }>();
  for (const [id, r] of results) if (r.rec) answers.set(id, r.rec["solution.json"]?.answer);
  for (const u of units) u.questions.forEach((q, i) => places.set(q, u.passageStatus === undefined ? { set: false, at: 0 } : { set: true, at: i + 1 }));
  let readings: Map<string, BlindReading[]> | null = null;
  const madeUnits: MadeUnit[] = [];
  /** Rule 8 for one unit, read as holding status st, whole: passing every other rule, each question read by two blinds agreeing and
   *  sure, and (note 0143) for "active" the supervisor's read on each question. */
  const rule8 = (u: (typeof units)[number], st: string): string[] => {
    const out: string[] = [];
    const alone = u.passageStatus === undefined;
    const others = before.filter((x) => u.ids.some((id) => x.includes(`/${id}:`)) || (alone && x.startsWith(`${MADE_DIR}/questions:`))).length;
    if (others) out.push(`${u.at}: status is "${st}", but it fails ${others} other rule(s) of the check`);
    // the fact list (rule 13) asks the same of "validated" and "active" (NEED_FACTS), so its faults are among the others
    readings ??= blindReadings(root, answers, places);
    for (const q of u.questions) {
      const at = `${MADE_DIR}/questions/${tag(q)}`;
      out.push(...blindProblems(at, answers.get(q), readings.get(q) ?? [], st));
      if (st === STATUS_ACTIVE) out.push(...supervisorProblems(at, results.get(q)?.rec?.["metadata.json"]?.review));
    }
    return out;
  };
  for (const u of units) {
    const statuses = [...(u.passageStatus === undefined ? [] : [u.passageStatus]), ...u.questions.map((q) => results.get(q)?.rec?.["metadata.json"]?.status)];
    const one = statuses.every((x) => x === statuses[0]) && (u.passageStatus === undefined || u.questions.length === 4);
    const unit: MadeUnit = { id: u.id, passage: u.passageStatus === undefined ? null : u.id, questions: u.questions, status: one ? String(statuses[0]) : "mixed", statuses: statuses.map(String), asActive: [] };
    madeUnits.push(unit);
    if (!one) {
      // a set holds one status, whole (note 0125; note 0143 for "active"): named by "active" where any part holds it, else "validated"
      const st = statuses.includes(STATUS_ACTIVE) ? STATUS_ACTIVE : STATUS_VALIDATED;
      const n = statuses.filter((x) => x === st).length;
      const whole = `${u.at}: a set is "${st}" whole or not at all: its passage and its four questions (${n} of ${statuses.length} are)`;
      unit.asActive = [whole.replace(`"${st}" whole`, `"${STATUS_ACTIVE}" whole`)];
      if (statuses.some((x) => x === STATUS_VALIDATED || x === STATUS_ACTIVE)) problems.push(whole);
      continue;
    }
    if (unit.status === STATUS_VALIDATED) { problems.push(...rule8(u, STATUS_VALIDATED)); unit.asActive = rule8(u, STATUS_ACTIVE); }
    else if (unit.status === STATUS_ACTIVE) { unit.asActive = rule8(u, STATUS_ACTIVE); problems.push(...unit.asActive); }
    else unit.asActive = [`${u.at}: status is "${unit.status}", not "${STATUS_VALIDATED}"`];
  }

  if (noFacts.length) notes.push(`${noFacts.length} made unit(s) without a facts list yet: ${noFacts.map(tag).join(", ")}`);
  makeAgain.sort();
  if (makeAgain.length) notes.push(`${makeAgain.length} made unit(s) holding a claim to be made again: ${makeAgain.map(tag).join(", ")}`);
  for (const [id, c] of Object.entries(closeOf)) notes.push(`${tag(id)}: likeness to its parent ${LIKE(c.likeness)}, ${c.runs} shared run(s) of five words`);

  // 12. the briefs
  const bRoot = join(root, MADE_DIR, BRIEF_DIR);
  const briefs = existsSync(bRoot) ? readdirSync(bRoot).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort() : [];
  for (const id of briefs) problems.push(...checkBrief(root, id, lists, forbidden));

  return { code: problems.length ? 1 : 0, problems, checked, notes, briefs, closeness: closeOf, noFacts, makeAgain, units: madeUnits };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." } } });
  const r = checkMade(values.root!);
  for (const p of r.problems) console.log(p);
  for (const n of r.notes) console.log(n);
  console.log(r.checked.length ? `${r.checked.length} made unit(s) looked at: ${r.checked.map(tag).join(", ")}` : `no made units in ${MADE_DIR}/`);
  console.log(r.briefs.length ? `${r.briefs.length} brief(s) looked at: ${r.briefs.map(tag).join(", ")}` : `no briefs in ${MADE_DIR}/${BRIEF_DIR}/`);
  console.log(r.code ? `${r.problems.length} problem(s)` : "all checks pass");
  process.exit(r.code);
}
