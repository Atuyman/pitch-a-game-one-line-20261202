// Entry for make.fun "Pitch a Game in One Line" bounty: one line pitching an
// original game idea to a publisher, 1-140 characters. Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "ROOTBOUND: you are the dungeon — a gardener who grows mazes from seeds and defends your roots from the heroes who think you're the boss.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// 140 is the bounty spec's gate for a one-line pitch (1-140 characters),
// not an arbitrary limit — fail hard instead of writing an entry the
// judge would reject for exceeding it.
function assertWithinGate(text: string): void {
  if (text.length > MAX_CHARS) {
    throw new RangeError(
      `entry is ${text.length} characters, over the 140-character gate`,
    );
  }
}

assertWithinGate(ENTRY);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");
const outFile = join(outDir, "entry.txt");

if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  console.error(
    `entry is ${ENTRY.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY);
console.log(ENTRY);
