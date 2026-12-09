import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Madam Moiselle, inspired-by DIY recipe from the public notes:
// top citrus, heart florals, base woods and musk, with maceration and safety.
// Gate: 1-280 characters (this recipe is 278, verified by running it).
const MAX_CHARS = 280;

const entry =
  "Mix 6 drops bergamot, 4 mandarin and 3 orange blossom into 30ml perfumer's alcohol, " +
  "add 4 Turkish rose, 3 jasmine, 2 ylang ylang, then 3 patchouli, 2 vetiver, 2 vanilla; " +
  "seal in the dark 4 weeks, shaking weekly. Patch-test on skin first — bright citrus over a warm floral heart.";

if (entry.length < 1 || entry.length > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
