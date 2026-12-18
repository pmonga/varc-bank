/**
 * The lists, counted by code (the bank's note 0086):
 *
 *   npx tsx scripts/bank/lists.ts            writes study/counts.json
 *   npx tsx scripts/bank/lists.ts --check    checks study/modules.md against the kinds, the lists and the counts; ends with 0 or 1
 *
 * It reads questions/<paper>/<q>/metadata.json (the id, the area, the kind, the year), solution.json (the skills and knowledge of each
 * way) and css.json (its kind, which must be the metadata's), and the lists study/skills.md and study/knowledge.md. study/counts.json
 * holds numbers and ids only: no text of a passage, a question or a choice. Keys are sorted, so a run twice gives the same bytes.
 *
 *   kinds:     for each kind of the list (records.ts): its area; its count by paper, by year and in all; its share (a percent, one
 *              decimal) of each year's questions, of all, and of the last three years'; the skills its questions use, with counts.
 *   skills, knowledge: for each entry of the list: how many questions use it in any way ("any") and in the first way ("first"); by
 *              kind and by year (any way).
 *   habits:    the ids of the skills list under `## Habits` (note 0091): done on every choice, still counted under skills.
 *   missing:   ids used in a record but not on a list. unused: entries on a list that no record uses.
 *   modules:   where study/modules.md is there: for each module, its section, its kinds, and the questions of those kinds, with share.
 *
 * The page study/modules.md is read in this form (the modules decided by the planning chat, 18 Dec 2026):
 *
 *   ## <section name>
 *   ### `M-<id>` — <name>
 *   - Kinds: `kind`, `kind`
 *   - Skills: `S-..`, `S-..`
 *   - Knowledge: `K-..` (or none)
 *   - Needs first: `M-..` (or none)
 *   - Share: <p>% (<n> of <total>)
 *
 * --check also reads checks/apply-idea-read.json (note 0094: the uses of S-apply-idea read against its line), in this form:
 *
 *   { "skill": "S-apply-idea", "read": [{ "id", "fits": "yes" | "no" | "not sure", "to": a skill id or null, "why": at most 25 words }],
 *     "totals": { "read", "yes", "no", "not_sure", "to": { <skill>: n } } }
 *
 * It fails when a question that names S-apply-idea in any way is not in the list (the list may be absent only when none names it), when
 * a question marked "no" still names it, or when an entry is not in shape (to is a skill of the list exactly when fits is "no").
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { readLists } from "./check-records.js";
import { ALL_KINDS, KINDS } from "./records.js";

export const COUNTS_FILE = join("study", "counts.json");
export const MODULES_FILE = join("study", "modules.md");
export const APPLY_IDEA_FILE = "checks/apply-idea-read.json";
const APPLY_IDEA = "S-apply-idea";

/** A share as a percent with one decimal. */
export const share = (n: number, of: number): number => (of === 0 ? 0 : Math.round((n * 1000) / of) / 10);
const fmt = (x: number): string => x.toFixed(1);
const sortObj = <T>(o: Record<string, T>): Record<string, T> => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
const bump = (o: Record<string, number>, k: string, by = 1): void => { o[k] = (o[k] ?? 0) + by; };
const areaOf = (kind: string): string | null => ((KINDS.RC as readonly string[]).includes(kind) ? "RC" : (KINDS.VA as readonly string[]).includes(kind) ? "VA" : null);

interface Rec { id: string; paper: string; year: string; area: string; kind: string; any: { skills: Set<string>; knowledge: Set<string> }; first: { skills: Set<string>; knowledge: Set<string> } }

/** Every question's records, in sorted order, as lists.ts needs them; and what is wrong with them. */
export function readRecords(root: string): { records: Rec[]; problems: string[] } {
  const records: Rec[] = [], problems: string[] = [];
  const qroot = join(root, "questions");
  if (!existsSync(qroot)) return { records, problems: ["questions/ is not there"] };
  for (const paper of readdirSync(qroot).filter((x) => statSync(join(qroot, x)).isDirectory()).sort()) {
    for (const q of readdirSync(join(qroot, paper)).filter((x) => /^q\d+$/.test(x)).sort()) {
      const d = join(qroot, paper, q), at = `questions/${paper}/${q}`;
      let m: any, s: any, c: any;
      try { m = JSON.parse(readFileSync(join(d, "metadata.json"), "utf8")); s = JSON.parse(readFileSync(join(d, "solution.json"), "utf8")); c = JSON.parse(readFileSync(join(d, "css.json"), "utf8")); }
      catch { problems.push(`${at}: a record is missing or not JSON`); continue; }
      const kind = m?.kind, year = m?.source?.year;
      if (typeof kind !== "string" || typeof year !== "number") { problems.push(`${at}: no kind or no year in metadata.json`); continue; }
      if (c?.kind !== kind) problems.push(`${at}: css.json kind is not metadata.json kind`);
      const ways: any[] = Array.isArray(s?.ways) ? s.ways : [];
      const ids = (w: any, k: "skills" | "knowledge"): string[] => (Array.isArray(w?.[k]) ? w[k].filter((x: unknown): x is string => typeof x === "string") : []);
      records.push({ id: String(m.id), paper, year: String(year), area: String(m.area), kind,
        any: { skills: new Set(ways.flatMap((w) => ids(w, "skills"))), knowledge: new Set(ways.flatMap((w) => ids(w, "knowledge"))) },
        first: { skills: new Set(ids(ways[0], "skills")), knowledge: new Set(ids(ways[0], "knowledge")) } });
    }
  }
  return { records, problems };
}

export interface Module { id: string; name: string; section: string | null; kinds: string[]; skills: string[]; knowledge: string[]; needs: string[]; shareText: string | null }

/** The modules of study/modules.md, in the order of the page; and what is not in the form. */
export function readModules(root: string): { present: boolean; modules: Module[]; problems: string[] } {
  const p = join(root, MODULES_FILE);
  if (!existsSync(p)) return { present: false, modules: [], problems: [] };
  const modules: Module[] = [], problems: string[] = [];
  let section: string | null = null, cur: Module | null = null;
  const idsOf = (v: string): string[] => (/^\s*none\s*$/i.test(v) ? [] : [...v.matchAll(/`([^`]+)`/g)].map((x) => x[1]));
  for (const line of readFileSync(p, "utf8").split("\n")) {
    const sec = /^## (.+?)\s*$/.exec(line);
    if (sec) { section = sec[1]; cur = null; continue; }
    const mod = /^### `(M-[a-z0-9]+(?:-[a-z0-9]+)*)` — (.+?)\s*$/.exec(line);
    if (mod) { cur = { id: mod[1], name: mod[2], section, kinds: [], skills: [], knowledge: [], needs: [], shareText: null }; modules.push(cur); continue; }
    if (line.startsWith("### ")) { problems.push(`study/modules.md: a module heading not in the form \`M-id\` — name`); cur = null; continue; }
    const f = /^- (Kinds|Skills|Knowledge|Needs first|Share): (.*)$/.exec(line);
    if (f && cur) {
      if (f[1] === "Kinds") cur.kinds = idsOf(f[2]);
      else if (f[1] === "Skills") cur.skills = idsOf(f[2]);
      else if (f[1] === "Knowledge") cur.knowledge = idsOf(f[2]);
      else if (f[1] === "Needs first") cur.needs = idsOf(f[2]);
      else cur.shareText = f[2].trim();
    }
  }
  return { present: true, modules, problems };
}

/** The counts, as study/counts.json holds them. */
export function counts(root: string) {
  const { records, problems } = readRecords(root);
  const lists = readLists(root);
  const total = records.length;
  const years: Record<string, { questions: number; papers: string[] }> = {};
  const papers = [...new Set(records.map((r) => r.paper))].sort();
  for (const r of records) { years[r.year] ??= { questions: 0, papers: [] }; years[r.year].questions++; if (!years[r.year].papers.includes(r.paper)) years[r.year].papers.push(r.paper); }
  for (const y of Object.values(years)) y.papers.sort();
  const yearIds = Object.keys(years).sort();
  const lastThree = yearIds.slice(-3), lastThreeTotal = lastThree.reduce((a, y) => a + years[y].questions, 0);

  const kindIds = [...new Set([...ALL_KINDS, ...records.map((r) => r.kind)])].sort();
  const kinds: Record<string, { area: string | null; all: number; share: number; share_last_three: number; by_year: Record<string, { count: number; share: number }>; by_paper: Record<string, number>; skills: Record<string, number> }> = {};
  for (const k of kindIds) {
    const rs = records.filter((r) => r.kind === k);
    const byYear: Record<string, { count: number; share: number }> = {}, byPaper: Record<string, number> = {}, skills: Record<string, number> = {};
    for (const y of yearIds) { const n = rs.filter((r) => r.year === y).length; byYear[y] = { count: n, share: share(n, years[y].questions) }; }
    for (const p of papers) byPaper[p] = rs.filter((r) => r.paper === p).length;
    for (const r of rs) for (const s of r.any.skills) bump(skills, s);
    const area = areaOf(k);
    for (const r of rs) if (r.area !== area) problems.push(`${r.id}: area ${r.area} is not the area of ${k}`);
    kinds[k] = { area, all: rs.length, share: share(rs.length, total), share_last_three: share(rs.filter((r) => lastThree.includes(r.year)).length, lastThreeTotal),
      by_year: byYear, by_paper: byPaper, skills: sortObj(skills) };
  }

  const tally = (which: "skills" | "knowledge", list: Set<string>) => {
    const out: Record<string, { any: number; first: number; by_kind: Record<string, number>; by_year: Record<string, number> }> = {};
    for (const id of [...list].sort()) out[id] = { any: 0, first: 0, by_kind: {}, by_year: {} };
    const used = new Set<string>();
    for (const r of records) {
      for (const id of r.any[which]) { used.add(id); const e = out[id]; if (!e) continue; e.any++; bump(e.by_kind, r.kind); bump(e.by_year, r.year); }
      for (const id of r.first[which]) if (out[id]) out[id].first++;
    }
    for (const e of Object.values(out)) { e.by_kind = sortObj(e.by_kind); e.by_year = sortObj(e.by_year); }
    return { out, missing: [...used].filter((x) => !list.has(x)).sort(), unused: [...list].filter((x) => !used.has(x)).sort() };
  };
  const sk = tally("skills", lists.skills), kn = tally("knowledge", lists.knowledge);

  const result: any = {
    made_by: "scripts/bank/lists.ts",
    total,
    years,
    kinds,
    skills: sk.out,
    habits: [...lists.habits].sort(),
    knowledge: kn.out,
    missing: { skills: sk.missing, knowledge: kn.missing },
    unused: { skills: sk.unused, knowledge: kn.unused },
  };
  const mods = readModules(root);
  if (mods.present) {
    const modules: Record<string, { section: string | null; kinds: string[]; questions: number; share: number }> = {};
    for (const m of mods.modules) { const n = records.filter((r) => m.kinds.includes(r.kind)).length; modules[m.id] = { section: m.section, kinds: m.kinds, questions: n, share: share(n, total) }; }
    result.modules = sortObj(modules);
  }
  result.problems = [...problems, ...lists.problems].sort();
  return result as {
    made_by: string; total: number; years: typeof years; kinds: typeof kinds; skills: typeof sk.out; habits: string[]; knowledge: typeof kn.out;
    missing: { skills: string[]; knowledge: string[] }; unused: { skills: string[]; knowledge: string[] };
    modules?: Record<string, { section: string | null; kinds: string[]; questions: number; share: number }>; problems: string[];
  };
}

/** The bytes of study/counts.json. */
export const countsText = (root: string): string => JSON.stringify(counts(root), null, 2) + "\n";
export function writeCounts(root: string): void { writeFileSync(join(root, COUNTS_FILE), countsText(root)); }

/** The check of checks/apply-idea-read.json against the records (note 0094); the problems found, none when it holds. */
export function checkApplyIdeaRead(root: string): string[] {
  const { records } = readRecords(root);
  const lists = readLists(root);
  const naming = records.filter((r) => r.any.skills.has(APPLY_IDEA)).map((r) => r.id);
  const file = join(root, APPLY_IDEA_FILE);
  if (!existsSync(file)) return naming.length ? [`${APPLY_IDEA_FILE} is not there, and ${naming.length} questions name ${APPLY_IDEA}`] : [];
  let doc: any;
  try { doc = JSON.parse(readFileSync(file, "utf8")); } catch { return [`${APPLY_IDEA_FILE} is not JSON`]; }
  const read: any[] = Array.isArray(doc?.read) ? doc.read : [];
  if (!Array.isArray(doc?.read)) return [`${APPLY_IDEA_FILE}: no list of what was read`];
  const problems: string[] = [];
  const byId = new Map(records.map((r) => [r.id, r]));
  const seen = new Set<string>();
  const to: Record<string, number> = {};
  for (const e of read) {
    const id = String(e?.id);
    if (seen.has(id)) problems.push(`${id}: listed twice`);
    seen.add(id);
    const rec = byId.get(id);
    if (!rec) problems.push(`${id}: not a question of the bank`);
    if (!["yes", "no", "not sure"].includes(e?.fits)) problems.push(`${id}: fits is not "yes", "no" or "not sure"`);
    if (e?.fits === "no") {
      if (typeof e.to !== "string") problems.push(`${id}: marked "no" with no skill to move to`);
      else if (!lists.skills.has(e.to) || e.to === APPLY_IDEA) problems.push(`${id}: to ${e.to} is not in study/skills.md`);
      if (rec?.any.skills.has(APPLY_IDEA)) problems.push(`${id}: marked "no" in ${APPLY_IDEA_FILE} and still names ${APPLY_IDEA}`);
    } else if (e?.to !== null) problems.push(`${id}: to is set, but fits is not "no"`);
    if (typeof e?.to === "string") bump(to, e.to);
    if (typeof e?.why !== "string" || !e.why.trim()) problems.push(`${id}: why is empty`);
    else if (e.why.trim().split(/\s+/).length > 25) problems.push(`${id}: why is more than 25 words`);
  }
  for (const id of naming) if (!seen.has(id)) problems.push(`${id}: names ${APPLY_IDEA} and is not in ${APPLY_IDEA_FILE}`);
  const want = { read: read.length, yes: read.filter((e) => e?.fits === "yes").length, no: read.filter((e) => e?.fits === "no").length,
    not_sure: read.filter((e) => e?.fits === "not sure").length, to: sortObj(to) };
  const got = doc?.totals ?? {};
  if (JSON.stringify({ read: got.read, yes: got.yes, no: got.no, not_sure: got.not_sure, to: sortObj(got.to ?? {}) }) !== JSON.stringify(want))
    problems.push(`${APPLY_IDEA_FILE}: totals are not the count of the entries`);
  return problems;
}

/** The check of study/modules.md: every kind taught by a module, every skill of the list in a module, every module names a kind, and
 *  every module, kind, skill and knowledge entry named exists; the share on the page is the share by code; counts.json is current. */
export function checkModules(root: string): { code: 0 | 1; problems: string[] } {
  const mods = readModules(root);
  if (!mods.present) return { code: 1, problems: ["study/modules.md is not there"] };
  const c = counts(root), lists = readLists(root);
  const problems: string[] = [...mods.problems, ...c.problems, ...checkApplyIdeaRead(root)];
  const kindIds = new Set(Object.keys(c.kinds)), modIds = new Set<string>();
  for (const m of mods.modules) {
    if (modIds.has(m.id)) problems.push(`${m.id}: named twice`);
    modIds.add(m.id);
  }
  for (const m of mods.modules) {
    if (!m.section) problems.push(`${m.id}: sits in no section`);
    if (!m.kinds.length) problems.push(`${m.id}: names no kind`);
    for (const k of m.kinds) if (!kindIds.has(k)) problems.push(`${m.id}: kind ${k} is not a kind`);
    for (const s of m.skills) if (!lists.skills.has(s)) problems.push(`${m.id}: skill ${s} is not in study/skills.md`);
    for (const k of m.knowledge) if (!lists.knowledge.has(k)) problems.push(`${m.id}: knowledge ${k} is not in study/knowledge.md`);
    for (const n of m.needs) { if (n === m.id) problems.push(`${m.id}: needs itself`); else if (!modIds.has(n)) problems.push(`${m.id}: needs ${n}, which is not a module`); }
    const got = c.modules?.[m.id];
    if (got) {
      const want = `${fmt(got.share)}% (${got.questions} of ${c.total})`;
      if (m.shareText !== want) problems.push(`${m.id}: the page says ${m.shareText ?? "no share"}; by code it is ${want}`);
    }
  }
  // what a module needs first never comes round to itself
  const needs = new Map(mods.modules.map((m) => [m.id, m.needs.filter((n) => modIds.has(n))]));
  const state = new Map<string, number>();
  const visit = (id: string, path: string[]): void => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) { problems.push(`a ring of needs: ${[...path.slice(path.indexOf(id)), id].join(" → ")}`); return; }
    state.set(id, 1);
    for (const n of needs.get(id) ?? []) visit(n, [...path, id]);
    state.set(id, 2);
  };
  for (const id of [...modIds].sort()) visit(id, []);
  const taught = new Set(mods.modules.flatMap((m) => m.kinds));
  for (const k of [...kindIds].sort()) if (!taught.has(k)) problems.push(`kind ${k} is taught by no module`);
  const inModule = new Set(mods.modules.flatMap((m) => m.skills));
  for (const s of [...lists.skills].sort()) if (!inModule.has(s)) problems.push(`skill ${s} is in no module`);
  const file = join(root, COUNTS_FILE);
  if (!existsSync(file) || readFileSync(file, "utf8") !== countsText(root)) problems.push("study/counts.json is not what lists.ts writes now: run it again");
  return { code: problems.length ? 1 : 0, problems };
}

function main(): void {
  const { values } = parseArgs({ options: { root: { type: "string", default: "." }, check: { type: "boolean", default: false } } });
  const root = values.root!;
  if (values.check) {
    const r = checkModules(root);
    const m = readModules(root).modules;
    console.log(`study/modules.md: ${m.length} modules in ${new Set(m.map((x) => x.section)).size} sections`);
    for (const x of r.problems) console.log(`FAIL ${x}`);
    console.log(r.code === 0 ? "all checks pass" : `${r.problems.length} problems`);
    process.exitCode = r.code;
    return;
  }
  writeCounts(root);
  const c = counts(root);
  console.log(`wrote ${COUNTS_FILE}: ${c.total} questions, ${Object.keys(c.kinds).length} kinds, ${Object.keys(c.skills).length} skills (${c.habits.length} a habit), ${Object.keys(c.knowledge).length} knowledge entries; missing ${c.missing.skills.length + c.missing.knowledge.length}, unused ${c.unused.skills.length + c.unused.knowledge.length}; problems ${c.problems.length}`);
  for (const x of c.problems) console.log(`PROBLEM ${x}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
