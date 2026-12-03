// The One Percent Excuse — make.fun entry.
//
// One original line, in the laptop's own voice: the excuse a laptop gives
// as it dies at one percent battery. The joke is a dialogue the laptop
// kept count of — it warned its user it was dying, the user said "five
// more minutes", and this is the fifth minute. The program writes that
// line to /output/entry.txt (the file the gate scorer checks and the judge
// reads) and prints it to stdout.
//
// The line is a fixed string: no randomness, no clock, no network, no
// input. Every run produces byte-identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  'I told you I was dying at one percent. You said "five more minutes". This is the fifth minute.';

const OUTPUT_PATH = "/output/entry.txt";

// Gate: /output/entry.txt is UTF-8 text of 1 to 200 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} chars, outside the 1-200 gate`);
}
// Judge criterion 1: the line must be an excuse spoken by a laptop about
// dying at one percent battery. Guard the subject in code so a future
// edit can never silently ship an off-topic line.
if (!/percent/i.test(ENTRY) || !/final|last|dying|die/i.test(ENTRY)) {
  throw new Error("entry must name the one-percent dying premise");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single tight line");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be one line");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf-8" });

// Read back what was written: the file the judge reads must be exactly
// the entry, byte for byte, or the run should fail loudly.
const written = readFileSync(OUTPUT_PATH, "utf-8");
if (written !== ENTRY) {
  throw new Error("written entry differs from the entry");
}

console.log(ENTRY);
