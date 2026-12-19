// One Line: Your Wi-Fi Router Finally Confesses
// make.fun one-liner entry: writes the entry line to entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I die every night at 9 because that's when all of you start streaming in 4K and I was promised a quiet life as a blinking nightlight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
