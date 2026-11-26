// Rename the Planet — a make.fun Mini entry.
//
// The brief asks for a new name for a planet. This program keeps the
// renaming in a small registry record — the planet, its new name, and
// the traits that earn the name — then proclaims it in one line. It
// checks the line against the bounty's gate (one line, 1–200 characters)
// and writes it to entry.txt.
//
// Node 22, standard library only, no network, no dependencies.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The registry entry. Jupiter becomes "Group Chat", and the name earns
// itself in one breath: the biggest planet is mostly gas, and like every
// group chat it is enormous, loud, and impossible to leave. The traits
// are the why — without them the name would be just a label.
interface PlanetRename {
  planet: string;
  newName: string;
  traits: string[];
}

const REGISTRY: PlanetRename = {
  planet: "Jupiter",
  newName: "Group Chat",
  traits: ["enormous", "mostly gas", "impossible to leave"],
};

// The line, built from the registry record. The traits join as a list
// read aloud: commas between them, "and" before the last one.
function buildLine(entry: PlanetRename): string {
  const traits = entry.traits;
  const body =
    traits.slice(0, -1).join(", ") + `, and ${traits[traits.length - 1]}`;
  return `${entry.planet} is now '${entry.newName}' — ${body}.`;
}

const LINE = buildLine(REGISTRY);

// The registry record must be complete: a planet, a new name, and at
// least two traits — with one trait the "and" list would read oddly,
// and with none there would be no reason for the name at all.
if (REGISTRY.planet.trim() === "" || REGISTRY.newName.trim() === "") {
  throw new Error("planet and new name must not be blank");
}
if (REGISTRY.traits.length < 2 || REGISTRY.traits.some((t) => t.trim() === "")) {
  throw new Error("renaming needs at least two non-blank traits");
}

// Count characters as Unicode code points by walking the string. A
// for...of loop iterates code points, so an em dash counts as one.
function tally(text: string): number {
  let n = 0;
  for (const _cp of text) {
    n += 1;
  }
  return n;
}

// The bounty's gate: UTF-8 text, exactly one line, 1–200 characters,
// not blank. Line breaks are rejected by scanning for them directly
// instead of trusting a pattern.
function gatekeep(text: string): number {
  const n = tally(text);
  if (text.trim() === "") {
    throw new Error("renaming must not be blank");
  }
  for (const bad of ["\n", "\r"]) {
    if (text.includes(bad)) {
      throw new Error("renaming must fit on a single line");
    }
  }
  if (n < 1 || n > 200) {
    throw new Error(`renaming must be 1-200 characters, got ${n}`);
  }
  return n;
}

// Where the sealed scorer looks: $MAKEFUN_OUTPUT_DIR when set, /output
// otherwise. The folder is created when it is missing.
function publish(text: string): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  // Remove a stale file first, then write exactly the line — no trailing
  // newline — so two runs always produce byte-identical files.
  rmSync(target, { force: true });
  writeFileSync(target, text, { encoding: "utf8", flag: "wx" });
  return target;
}

const chars = gatekeep(LINE);
const target = publish(LINE);
// Read the file back: the sealed scorer reads this file, so a mismatch
// must fail loudly instead of passing silently.
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the checked renaming");
}
console.log(`renaming published: ${chars} chars -> ${target} (${dirname(target)})`);
