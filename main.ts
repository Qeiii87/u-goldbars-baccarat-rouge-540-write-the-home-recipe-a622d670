import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Baccarat Rouge 540: Write the Home Recipe
// Writes a DIY inspired-by home recipe for Baccarat Rouge 540
// (built from its public notes) to /output/entry.txt.

const lines: string[] = [
  "Baccarat Rouge 540 at home \u2014 an inspired-by blend, not the commercial formula. Buy from a perfumery supplier: saffron and jasmine absolutes, amberwood, ambergris tincture, fir balsam, cedarwood, ambroxan 10% solution, sugar-cane absolute, oakmoss absolute, perfumer's alcohol, and a 10 ml amber glass bottle.",
  "",
  "Blend the concentrate first, base notes up (40 drops = 2 ml): cedarwood 6, fir balsam 4, oakmoss 2, sugar-cane absolute 3, ambroxan 4, amberwood 8, ambergris tincture 4, jasmine absolute 6, saffron absolute 3. Swirl after each addition.",
  "",
  "Dilute to a wearable 20% eau de parfum: add 8 ml perfumer's alcohol, cap and shake. Macerate 4 weeks in a cool, dark cupboard, shaking once a week. It is ready when the sharp alcohol smell has gone and the scent turns round, sweet-ambery and smooth \u2014 sniff weekly from week 2.",
  "",
  "Wear 1\u20132 sprays on pulse points; it lasts 8+ hours. Patch-test first and keep oakmoss at the listed low dose. Store upright, cool and dark; use within 12 months.",
];

const text = lines.join("\n");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
