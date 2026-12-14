import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Doable today in any kitchen: one spoon-waving lap for one finished small thing.
const ENTRY =
  "Tiny Victory Parade Day: march once around your kitchen, waving a spoon, for one small thing you actually finished.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
