// Entry for make.fun "Pitch a Game in One Line" bounty: one line pitching an
// original game idea to a publisher, 1-140 characters. Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "ROOTBOUND: you are the dungeon — a gardener who grows mazes from seeds and defends your roots from the heroes who think you're the boss.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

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
