// One-Star Reviews of Planet Earth — writes the one-line 1-star review to /output/entry.txt
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: the planet's floor is literally lava, with only a thin crust painted over it.
const LINE =
  "1 star: the floor is literally lava, management just painted a thin crust over it and called it ground.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Never rmSync the output directory itself (the grader mounts it as a volume);
// clear only its children.
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

if (LINE.length < 1 || LINE.length > 159 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`line fails gate: ${LINE.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back and verify byte-for-byte: a silent short write must fail loudly,
// never pass as a valid entry.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
