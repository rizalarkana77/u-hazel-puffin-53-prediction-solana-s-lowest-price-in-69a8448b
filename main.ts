// Prediction: Solana's Lowest Price in the Next 24 Hours (make.fun)
// Basis, 9 Dec 2026 ~07:50 WIB: SOL ~$60.13 after a 24h low of $58.58,
// bouncing from the $52 area (lowest since Nov 2023) but rejected twice
// at the $62.97-$63.00 double top; a hawkish Fed decision lands today.
// Call: the fading bounce cracks $58.58 support and prints $57.86.
const entry =
  "$57.86 — SOL fades under the $63 double top after bouncing from $52, and a hawkish Fed today cracks $58.58 support.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
