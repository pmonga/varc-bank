/**
 * The page for the build's reader, docs/For_the_reader.md, kept whole (the bank's note 0087). The test walks every record of every
 * kind in the bank (questions/, passages/, checks/, past_papers/keys/), collects every field path that occurs, and fails if a path is
 * not named, in backticks, in the page's section for that kind of file. It checks names only, not what the page says of them.
 *
 * A path: field names joined by ".", "[]" for the items of a list (`ways[].skills`, `[].id` for a file that is a list). Where an
 * object's keys are ids, not field names, the key is written as a placeholder: `<id>` in a key file's `questions`, `<qNN>` at the top
 * of order-pairs.json, `<n>` in key-compare.json's `spread.ours` and `spread.key`. No text of a past paper is in this file.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "..");
const PAGE = join(ROOT, "docs", "For_the_reader.md");

/** Each kind of file, by its name; the heading of its section on the page holds `heading`. `maps` names the paths whose keys are ids. */
export const KINDS: Record<string, { heading: string; maps: Record<string, string> }> = {
  "question.json": { heading: "`question.json`", maps: {} },
  "solution.json": { heading: "`solution.json`", maps: {} },
  "css.json": { heading: "`css.json`", maps: {} },
  "metadata.json": { heading: "`metadata.json`", maps: {} },
  "passage.json": { heading: "`passage.json`", maps: {} },
  "reading.json": { heading: "`reading.json`", maps: {} },
  "keys": { heading: "`past_papers/keys/<year>-slot<slot>.json`", maps: { questions: "<id>" } },
  "compare.json": { heading: "`compare.json`", maps: {} },
  "key-compare.json": { heading: "`key-compare.json`", maps: { "spread.ours": "<n>", "spread.key": "<n>" } },
  "order-pairs.json": { heading: "`order-pairs.json`", maps: { "": "<qNN>" } },
  "second-solve.json": { heading: "`second-solve.json`", maps: {} },
  "for-a-person.json": { heading: "`for-a-person.json`", maps: { by_paper: "<paper>" } },
  "apply-idea-read.json": { heading: "`apply-idea-read.json`", maps: { "totals.to": "<skill>" } },
  "notes-blind": { heading: "`checks/notes/<skill>-blind.json`", maps: {} },
  "notes-compare": { heading: "`checks/notes/compare.json`", maps: { by_skill: "<skill>" } },
  "made-blind": { heading: "`checks/made/blind-<n>.json`", maps: {} },
  "made-compare": { heading: "`checks/made/compare-<n>.json`", maps: {} },
  "made-readers": { heading: "`checks/made/readers.json`", maps: {} },
};

/** Every field path of a JSON value. */
export function paths(v: unknown, maps: Record<string, string> = {}, at = "", out = new Set<string>()): Set<string> {
  if (Array.isArray(v)) { for (const x of v) paths(x, maps, `${at}[]`, out); return out; }
  if (v && typeof v === "object") {
    const holder = maps[at];
    for (const [k, x] of Object.entries(v)) {
      const p = `${at ? `${at}.` : ""}${holder ?? k}`;
      out.add(p);
      paths(x, maps, p, out);
    }
  }
  return out;
}

/** The kind of a file of the bank, or null for a file the test does not know. */
export function kindOf(rel: string): string | null {
  if (/^past_papers\/keys\/\d{4}-slot\d\.json$/.test(rel)) return "keys";
  if (/^checks\/notes\/S-[a-z0-9-]+-blind\.json$/.test(rel)) return "notes-blind";
  if (rel === "checks/notes/compare.json") return "notes-compare";
  if (/^checks\/made\/blind-\d+\.json$/.test(rel)) return "made-blind";
  if (/^checks\/made\/compare-\d+\.json$/.test(rel)) return "made-compare";
  if (rel === "checks/made/readers.json") return "made-readers";
  if (/^checks\/made\/readers-\d+(-\d+)+\.json$/.test(rel)) return "made-readers";
  const name = rel.split("/").pop()!;
  return name in KINDS && !/^past_papers\//.test(rel) ? name : null;
}

/** Every file under the four folders of records, by its path from the root. */
function files(): string[] {
  const out: string[] = [];
  const visit = (d: string, rel: string): void => {
    if (!existsSync(d)) return;
    for (const f of readdirSync(d).sort()) {
      const x = join(d, f), r = `${rel}/${f}`;
      if (statSync(x).isDirectory()) visit(x, r); else out.push(r);
    }
  };
  for (const d of ["questions", "passages", "checks", "past_papers/keys"]) visit(join(ROOT, d), d);
  return out;
}

/** The page's sections: each "### " heading with the backticked names in the lines under it, up to the next heading. */
function sections(page: string): { heading: string; named: Set<string> }[] {
  const out: { heading: string; named: Set<string> }[] = [];
  for (const line of page.split("\n")) {
    if (/^#{1,3} /.test(line)) { out.push({ heading: line, named: new Set() }); continue; }
    if (!out.length) continue;
    for (const m of line.matchAll(/`([^`]+)`/g)) out[out.length - 1].named.add(m[1]);
  }
  return out;
}

describe("the paths walker", () => {
  it("names nested fields by path, list items by [], and id keys by their placeholder", () => {
    const made = { a: 1, b: { c: null, d: [{ e: "x", f: [1] }] }, m: { "made-1": { key: "1" }, "made-2": { key: null } } };
    expect([...paths(made, { m: "<id>" })].sort()).toEqual(["a", "b", "b.c", "b.d", "b.d[].e", "b.d[].f", "m", "m.<id>", "m.<id>.key"]);
    expect([...paths([{ id: "x" }, { id: "y", why: "z" }])].sort()).toEqual(["[].id", "[].why"]);
    expect([...paths({ q01: { pairs: [["1", "2"]] } }, { "": "<qNN>" })].sort()).toEqual(["<qNN>", "<qNN>.pairs"]);
  });
});

describe("the kind of a file (note 0096)", () => {
  it("keeps the notes' compare.json apart from a paper's, and knows a note's blind file", () => {
    expect(kindOf("checks/notes/compare.json")).toBe("notes-compare");
    expect(kindOf("checks/2099-slot1/compare.json")).toBe("compare.json");
    expect(kindOf("checks/notes/S-made-up-skill-blind.json")).toBe("notes-blind");
    expect(kindOf("checks/notes/other.json")).toBeNull();
  });
  it("knows the made units' blind and compare files (note 0104), apart from a paper's compare.json", () => {
    expect(kindOf("checks/made/blind-1.json")).toBe("made-blind");
    expect(kindOf("checks/made/compare-2.json")).toBe("made-compare");
    expect(kindOf("checks/made/other.json")).toBeNull();
  });
  it("knows the made units' readings side by side (note 0105)", () => {
    expect(kindOf("checks/made/readers.json")).toBe("made-readers");
    expect(kindOf("checks/made/readers-1.json")).toBeNull();
  });
  it("knows a side by side of any other blinds, readers-<n>-<m>.json, as the same kind (note 0110)", () => {
    expect(kindOf("checks/made/readers-3-4.json")).toBe("made-readers");
    expect(kindOf("checks/made/readers-3-4-5.json")).toBe("made-readers");
    expect(kindOf("checks/made/readers-3-.json")).toBeNull();
  });
});

describe("docs/For_the_reader.md names every field of every record", () => {
  it("knows every file of the records, and every path of each kind is named in its section", () => {
    const all = files();
    const unknown = all.filter((f) => kindOf(f) === null);
    expect(unknown, "files of a kind the test does not know (add the kind here and to the page)").toEqual([]);
    const byKind = new Map<string, Set<string>>();
    for (const f of all) {
      const k = kindOf(f)!;
      const set = byKind.get(k) ?? new Set<string>();
      paths(JSON.parse(readFileSync(join(ROOT, f), "utf8")), KINDS[k].maps, "", set);
      byKind.set(k, set);
    }
    expect(existsSync(PAGE), "docs/For_the_reader.md is not there").toBe(true);
    const secs = sections(readFileSync(PAGE, "utf8"));
    const missing: string[] = [];
    for (const [k, set] of [...byKind].sort()) {
      const sec = secs.find((s) => s.heading.includes(KINDS[k].heading));
      if (!sec) { missing.push(`${k}: no section headed ${KINDS[k].heading}`); continue; }
      for (const p of [...set].sort()) if (!sec.named.has(p)) missing.push(`${k}: ${p}`);
    }
    expect(missing).toEqual([]);
  });
});

describe("docs/For_the_reader.md says where a lone question's direction line is (note 0090)", () => {
  it("the page's line on question.json's `text` states the count, from the records, of questions that stand alone with direction null", () => {
    let count = 0;
    for (const f of files()) {
      if (kindOf(f) !== "question.json") continue;
      const q = JSON.parse(readFileSync(join(ROOT, f), "utf8")) as { passage: string | null; direction: string | null };
      if (q.passage === null && q.direction === null) count++;
    }
    expect(count, "no question stands alone with direction null").toBeGreaterThan(0);
    const secs = sections(readFileSync(PAGE, "utf8"));
    const sec = secs.find((s) => s.heading.includes(KINDS["question.json"].heading));
    expect(sec, "no section headed `question.json`").toBeDefined();
    const page = readFileSync(PAGE, "utf8").split("\n");
    const at = page.findIndex((l) => l === sec!.heading);
    const line = page.slice(at + 1).find((l) => l.startsWith("- `text`:"));
    expect(line, "no line on `text` in the section of question.json").toBeDefined();
    const numbers = (line!.match(/\d+/g) ?? []).map(Number);
    expect(numbers, `the line on \`text\` does not state ${count}, the questions that stand alone with direction null`).toContain(count);
  });
});
