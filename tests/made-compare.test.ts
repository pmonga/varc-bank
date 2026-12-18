/**
 * The proofs of the compare of the made units (the bank's note 0104): made-blind.ts --compare --blind <n> --note <NNNN> ties each label
 * of the sheet to its made question's id by the code that prints the sheet, reads checks/made/blind-<n>.json and each question's
 * solution.json answer, and writes checks/made/compare-<n>.json. On the made-up bank of tests/made_made_up.ts.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { compareMade, madeSheet, readersMade, sheetItems } from "../scripts/bank/made-blind.js";
import { ALONE_ODD, ALONE_ORDER, ALONE_SUMMARY, MADE_PASSAGE, TIED, madeId, madeRepo, writeBriefs, writeSound } from "./made_made_up.js";

const REPO = join(import.meta.dirname, "..");
const roots: string[] = [];
afterEach(() => { for (const r of roots.splice(0)) rmSync(r, { recursive: true, force: true }); });
function sound(): string { const r = madeRepo(); roots.push(r); writeSound(r); writeBriefs(r); return r; }

const get = (p: string): any => JSON.parse(readFileSync(p, "utf8"));
const answerOf = (root: string, id: string): string => get(join(root, "made", "questions", id, "solution.json")).answer;
const blindPath = (root: string, n = 1): string => join(root, "checks", "made", `blind-${n}.json`);
const comparePath = (root: string, n = 1): string => join(root, "checks", "made", `compare-${n}.json`);
const LABELS = ["set 1, question 1", "set 1, question 2", "set 1, question 3", "set 1, question 4", "alone 1", "alone 2", "alone 3"];
const IDS = [...TIED.map(madeId), madeId(ALONE_SUMMARY), madeId(ALONE_ORDER), madeId(ALONE_ODD)];

interface Entry { item: string; answer: unknown; why: string; sure: string; doubt: string | null }
/** A blind file that agrees with every made answer, in our own made-up words. */
function blindAgreeing(root: string): Entry[] {
  return IDS.map((id, i) => ({ item: LABELS[i], answer: answerOf(root, id), why: "our made-up reason, short and plain", sure: "sure", doubt: null }));
}
function putBlind(root: string, v: unknown, n = 1): void { mkdirSync(join(root, "checks", "made"), { recursive: true }); writeFileSync(blindPath(root, n), JSON.stringify(v, null, 2) + "\n"); }

/** Every file under made/, with its text, to show the compare changes none. */
function madeFiles(root: string): Record<string, string> {
  const out: Record<string, string> = {};
  const visit = (d: string): void => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) visit(p); else out[p] = readFileSync(p, "utf8"); } };
  visit(join(root, "made"));
  return out;
}

describe("made-blind: the labels of the sheet", () => {
  it("ties each label to its made id, in the sheet's own order, by the code that prints the sheet", () => {
    const r = sound();
    const items = sheetItems(r);
    expect(items.map((x) => x.label)).toEqual(LABELS);
    expect(items.map((x) => x.id)).toEqual(IDS);
    const sheet = madeSheet(r);
    const printed = [...sheet.matchAll(/^--- (.+) ---$/gm)].map((m) => m[1]);
    expect(printed).toEqual(LABELS);
  });
});

describe("made-blind: the compare", () => {
  it("a sound compare: writes the note, each item with its id, the two answers, agree and sure, and the totals; changes no made file", () => {
    const r = sound();
    const before = madeFiles(r);
    const b = blindAgreeing(r);
    const wrongChoice = ["1", "2", "3", "4"].find((c) => c !== b[0].answer)!;
    b[0] = { ...b[0], answer: wrongChoice, sure: "not sure", doubt: "the made-up other choice, for a made-up reason" };
    b[4] = { ...b[4], sure: "not sure", doubt: "a made-up doubt of our own" };
    putBlind(r, b);
    const res = compareMade(r, "1", "0104");
    expect(res.problems).toEqual([]);
    expect(res.code).toBe(0);
    const c = get(comparePath(r));
    expect(c.note).toBe("0104");
    expect(c.items.map((x: any) => x.item)).toEqual(LABELS);
    expect(c.items.map((x: any) => x.id)).toEqual(IDS);
    expect(c.items[0]).toEqual({ item: LABELS[0], id: IDS[0], made_answer: answerOf(r, IDS[0]), blind_answer: wrongChoice, agree: false, blind_sure: "not sure" });
    expect(c.items[1].agree).toBe(true);
    expect(c.totals).toEqual({ items: 7, agree: 6, differ: 1, not_sure: 2 });
    expect(madeFiles(r)).toEqual(before);
  });

  it("an item missing from the blind file is a fault: it writes nothing and ends with 1", () => {
    const r = sound();
    putBlind(r, blindAgreeing(r).filter((x) => x.item !== "alone 2"));
    const res = compareMade(r, "1", "0104");
    expect(res.code).toBe(1);
    expect(res.problems.join("\n")).toMatch(/alone 2/);
    expect(existsSync(comparePath(r))).toBe(false);
  });

  it("a label the sheet does not have is a fault: it writes nothing and ends with 1", () => {
    const r = sound();
    const b = blindAgreeing(r);
    b.push({ item: "alone 4", answer: "1", why: "our made-up reason, short and plain", sure: "sure", doubt: null });
    putBlind(r, b);
    const res = compareMade(r, "1", "0104");
    expect(res.code).toBe(1);
    expect(res.problems.join("\n")).toMatch(/alone 4/);
    expect(existsSync(comparePath(r))).toBe(false);
  });

  it("the same label twice is a fault", () => {
    const r = sound();
    const b = blindAgreeing(r);
    b.push({ ...b[0] });
    putBlind(r, b);
    expect(compareMade(r, "1", "0104").code).toBe(1);
    expect(existsSync(comparePath(r))).toBe(false);
  });

  it("a typed answer is compared as a string: the same digits agree, a near string does not, and a number is a fault", () => {
    const r = sound();
    const order = answerOf(r, madeId(ALONE_ORDER)), odd = answerOf(r, madeId(ALONE_ODD));
    expect(typeof order).toBe("string");
    const b = blindAgreeing(r);
    b[6] = { ...b[6], answer: `0${odd}` };
    putBlind(r, b);
    expect(compareMade(r, "1", "0104").code).toBe(0);
    const c = get(comparePath(r));
    expect(c.items[5]).toMatchObject({ item: "alone 2", made_answer: order, blind_answer: order, agree: true });
    expect(c.items[6]).toMatchObject({ item: "alone 3", made_answer: odd, blind_answer: `0${odd}`, agree: false });
    rmSync(comparePath(r));
    b[5] = { ...b[5], answer: Number(order) };
    b[6] = { ...b[6], answer: odd };
    putBlind(r, b);
    const res = compareMade(r, "1", "0104");
    expect(res.code).toBe(1);
    expect(res.problems.join("\n")).toMatch(/alone 2/);
    expect(existsSync(comparePath(r))).toBe(false);
  });

  it("eight words in a row of a made passage or of a brief in a why or a doubt is a fault", () => {
    const r = sound();
    const b = blindAgreeing(r);
    b[1] = { ...b[1], why: `It says ${MADE_PASSAGE.split("\n")[0].split(" ").slice(2, 12).join(" ")}.` };
    putBlind(r, b);
    expect(compareMade(r, "1", "0104").code).toBe(1);
    expect(existsSync(comparePath(r))).toBe(false);
    const b2 = blindAgreeing(r);
    b2[2] = { ...b2[2], doubt: "maybe: our general words on how the right answer stands to the text" };
    putBlind(r, b2);
    const res = compareMade(r, "1", "0104");
    expect(res.code).toBe(1);
    expect(res.problems.join("\n")).toMatch(/eight words/);
    expect(existsSync(comparePath(r))).toBe(false);
  });

  it("a blind file that is not there, or a --blind that is not a number, is a fault", () => {
    const r = sound();
    expect(compareMade(r, "1", "0104").code).toBe(1);
    putBlind(r, blindAgreeing(r));
    expect(compareMade(r, "x", "0104").code).toBe(1);
    expect(existsSync(comparePath(r))).toBe(false);
  });

  it("from the command line: --note missing or not four digits ends with 1 and writes nothing; with it, ends with 0", () => {
    const r = sound();
    putBlind(r, blindAgreeing(r));
    const run = (...a: string[]) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "made-blind.ts"), "--root", r, "--compare", "--blind", "1", ...a], { encoding: "utf8" });
    expect(run().status).toBe(1);
    expect(run("--note", "104").status).toBe(1);
    expect(run("--note", "01045").status).toBe(1);
    expect(run("--note", "abcd").status).toBe(1);
    expect(existsSync(comparePath(r))).toBe(false);
    const ok = run("--note", "0104");
    expect(ok.status).toBe(0);
    expect(get(comparePath(r)).note).toBe("0104");
    expect(ok.stdout).toMatch(/items 7, agree 7, differ 0, not sure 0/);
  }, 60_000);
});

describe("made-blind: the readings side by side (note 0105)", () => {
  const readersPath = (root: string): string => join(root, "checks", "made", "readers.json");
  /** Two blind sessions and their compares, on the made-up bank: blind 2 parts from the made answer on the first item, blind 1 is not sure of the fifth. */
  function twoBlinds(): string {
    const r = sound();
    const b1 = blindAgreeing(r);
    b1[4] = { ...b1[4], sure: "not sure", doubt: "a made-up doubt of our own" };
    putBlind(r, b1, 1);
    const b2 = blindAgreeing(r);
    const other = ["1", "2", "3", "4"].find((c) => c !== b2[0].answer)!;
    b2[0] = { ...b2[0], answer: other };
    putBlind(r, b2, 2);
    expect(compareMade(r, "1", "0104").code).toBe(0);
    expect(compareMade(r, "2", "0105").code).toBe(0);
    return r;
  }

  it("writes each item with the made answer, each blind's answer and sure, whether all agree, and the totals; changes no made file", () => {
    const r = twoBlinds();
    const before = madeFiles(r);
    const blindsBefore = [readFileSync(blindPath(r, 1), "utf8"), readFileSync(blindPath(r, 2), "utf8")];
    const res = readersMade(r, ["1", "2"], "0105");
    expect(res.problems).toEqual([]);
    expect(res.code).toBe(0);
    const x = get(readersPath(r));
    expect(x.note).toBe("0105");
    expect(x.blinds).toEqual([1, 2]);
    expect(x.items.map((i: any) => i.item)).toEqual(LABELS);
    expect(x.items.map((i: any) => i.id)).toEqual(IDS);
    const made0 = answerOf(r, IDS[0]);
    expect(x.items[0]).toEqual({
      item: LABELS[0], id: IDS[0], made_answer: made0,
      blinds: [{ blind: 1, answer: made0, sure: "sure" }, { blind: 2, answer: get(blindPath(r, 2))[0].answer, sure: "sure" }],
      all_agree: false, all_sure: true,
    });
    expect(x.items[4]).toMatchObject({ all_agree: true, all_sure: false });
    expect(x.items[1]).toMatchObject({ all_agree: true, all_sure: true });
    expect(x.totals).toEqual({ items: 7, all_agree_and_sure: 5, part: 1, not_sure: 1 });
    expect(x.part).toEqual([IDS[0]]);
    expect(x.not_sure).toEqual([IDS[4]]);
    expect(madeFiles(r)).toEqual(before);
    expect([readFileSync(blindPath(r, 1), "utf8"), readFileSync(blindPath(r, 2), "utf8")]).toEqual(blindsBefore);
  });

  it("a compare that is not there, or whose made answer is no longer the made record's, is a fault: it writes nothing and ends with 1", () => {
    const r = twoBlinds();
    rmSync(comparePath(r, 2));
    const res = readersMade(r, ["1", "2"], "0105");
    expect(res.code).toBe(1);
    expect(res.problems.join("\n")).toMatch(/compare-2\.json/);
    expect(existsSync(readersPath(r))).toBe(false);
    const r2 = twoBlinds();
    const c = get(comparePath(r2, 1));
    c.items[1].made_answer = "9";
    writeFileSync(comparePath(r2, 1), JSON.stringify(c, null, 2) + "\n");
    expect(readersMade(r2, ["1", "2"], "0105").code).toBe(1);
    expect(existsSync(readersPath(r2))).toBe(false);
  });

  it("a compare whose items are not the sheet's, in its order, is a fault", () => {
    const r = twoBlinds();
    const c = get(comparePath(r, 2));
    c.items.reverse();
    writeFileSync(comparePath(r, 2), JSON.stringify(c, null, 2) + "\n");
    expect(readersMade(r, ["1", "2"], "0105").code).toBe(1);
    expect(existsSync(readersPath(r))).toBe(false);
  });

  it("fewer than two blinds, a blind that is not a number, or a note that is not four digits is a fault", () => {
    const r = twoBlinds();
    expect(readersMade(r, ["1"], "0105").code).toBe(1);
    expect(readersMade(r, ["1", "x"], "0105").code).toBe(1);
    expect(readersMade(r, ["1", "2"], "105").code).toBe(1);
    expect(existsSync(readersPath(r))).toBe(false);
  });

  it("from the command line: --readers --blinds 1,2 --note 0105 ends with 0 and writes the file", () => {
    const r = twoBlinds();
    const run = (...a: string[]) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "made-blind.ts"), "--root", r, "--readers", ...a], { encoding: "utf8" });
    expect(run("--blinds", "1,2").status).toBe(1);
    expect(existsSync(readersPath(r))).toBe(false);
    const ok = run("--blinds", "1,2", "--note", "0105");
    expect(ok.status).toBe(0);
    expect(ok.stdout).toMatch(/items 7, all agree and sure 5, part 1, not sure 1/);
    expect(get(readersPath(r)).note).toBe("0105");
  }, 60_000);

  /** Blinds 3 and 4 beside blinds 1 and 2 (note 0110): blind 4 parts from the made answer on the second item, blind 3 is not sure of the sixth. */
  function fourBlinds(): string {
    const r = twoBlinds();
    const b3 = blindAgreeing(r);
    b3[5] = { ...b3[5], sure: "not sure", doubt: "another made-up doubt of ours" };
    putBlind(r, b3, 3);
    const b4 = blindAgreeing(r);
    b4[1] = { ...b4[1], answer: ["1", "2", "3", "4"].find((c) => c !== b4[1].answer)! };
    putBlind(r, b4, 4);
    expect(compareMade(r, "3", "0109").code).toBe(0);
    expect(compareMade(r, "4", "0110").code).toBe(0);
    return r;
  }
  const pairPath = (root: string, name: string): string => join(root, "checks", "made", name);

  it("blinds 3,4 write readers-3-4.json and leave readers.json as it was; blinds 1,2 still write readers.json (note 0110)", () => {
    const r = fourBlinds();
    expect(readersMade(r, ["1", "2"], "0105").code).toBe(0);
    const old = readFileSync(readersPath(r), "utf8");
    expect(existsSync(pairPath(r, "readers-1-2.json"))).toBe(false);
    const res = readersMade(r, ["3", "4"], "0110");
    expect(res.problems).toEqual([]);
    expect(res.code).toBe(0);
    expect(readFileSync(readersPath(r), "utf8")).toBe(old);
    const x = get(pairPath(r, "readers-3-4.json"));
    expect(x.note).toBe("0110");
    expect(x.blinds).toEqual([3, 4]);
    expect(x.items.map((i: any) => i.id)).toEqual(IDS);
    expect(x.items[1]).toMatchObject({ all_agree: false, all_sure: true });
    expect(x.items[5]).toMatchObject({ all_agree: true, all_sure: false });
    expect(x.totals).toEqual({ items: 7, all_agree_and_sure: 5, part: 1, not_sure: 1 });
    expect(x.part).toEqual([IDS[1]]);
    expect(x.not_sure).toEqual([IDS[5]]);
  });

  it("a fault on blinds 3,4 writes neither readers-3-4.json nor readers.json", () => {
    const r = fourBlinds();
    rmSync(comparePath(r, 4));
    expect(readersMade(r, ["3", "4"], "0110").code).toBe(1);
    expect(existsSync(pairPath(r, "readers-3-4.json"))).toBe(false);
    expect(existsSync(readersPath(r))).toBe(false);
  });

  it("from the command line: --readers --blinds 3,4 --note 0110 writes readers-3-4.json and prints its totals", () => {
    const r = fourBlinds();
    const run = (...a: string[]) => spawnSync(join(REPO, "node_modules", ".bin", "tsx"), [join(REPO, "scripts", "bank", "made-blind.ts"), "--root", r, "--readers", ...a], { encoding: "utf8" });
    const ok = run("--blinds", "3,4", "--note", "0110");
    expect(ok.status).toBe(0);
    expect(ok.stdout).toMatch(/items 7, all agree and sure 5, part 1, not sure 1/);
    expect(get(pairPath(r, "readers-3-4.json")).note).toBe("0110");
    expect(existsSync(readersPath(r))).toBe(false);
  }, 60_000);
});
