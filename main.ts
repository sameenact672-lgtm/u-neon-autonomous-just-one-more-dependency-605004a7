import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Just one more tiny helper, I swear — its 512 transitive cousins are family, and node_modules already has its own zip code.";

// Self-check against the kit gate (1-200 characters, one line) before
// writing, counting code points so the em dash counts as one character.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.includes("\n") || !line.trim()) {
  throw new Error(`entry failed self-check (${chars} characters)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
