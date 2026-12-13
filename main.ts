// Coco Mademoiselle copycat perfume recipe — entry for make.fun competition
// Writes the 516-char DIY recipe text to entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-bottle, one-afternoon blend: top notes first, heart next, base last,
// then a paper-strip test so a beginner can check the scent as it dries.
// Rest is overnight only — no long maceration, no lab gear.
const ENTRY =
  "Coco Mademoiselle at home. You need: perfumer's alcohol, Sicilian orange and bergamot oils, May rose water, jasmine oil, lychee syrup, patchouli and vetiver oils, vanilla extract, white musk oil, a spray bottle. Add in this order: 4 drops orange, 3 drops bergamot, 3 drops rose water, 2 drops jasmine, 2 drops lychee syrup, 2 drops patchouli, 1 drop vetiver, 2 drops vanilla, 2 drops white musk. Top up, cap, shake 30 seconds, rest overnight. Test on paper: citrus, then rose and lychee, vanilla and musk at bedtime.";

// Guard: the competition caps the entry at 800 chars and rejects
// whitespace-only text; fail loudly instead of submitting a line
// the judge would reject.
if (ENTRY.length < 1 || ENTRY.length > 800 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-800 non-whitespace chars, got ${ENTRY.length}`);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

// Read-back: the file the judge reads must be byte-identical to ENTRY —
// no trailing newline, no encoding surprise.
import { readFileSync } from "node:fs";
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
