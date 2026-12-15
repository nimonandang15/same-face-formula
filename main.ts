import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Paste FACE+STYLE verbatim; change only {slots}.",
  "FACE (never change): Mara Vale, 34, oval 1.32:1, soft-square jaw, eyes 1-width apart, low straight brows, narrow bridge, full lower lip, olive freckled porous skin, widow's-peak black bob; 4mm mole 8mm under left eye, 12mm scar through right brow. No lookalike/age-shift/reshaping/filter.",
  "STYLE+LIGHT LOCK: matte gouache, ink grain; ink/ochre #C98A2D/teal #146B66/bone #EFE6D0 only; 3200K key left 45°, teal rim rear-right, 4:1 contrast. No neon/3D gloss.",
  "TEMPLATE: FACE+STYLE+{POSE=standing}+{WARDROBE=rust trench}+{CAMERA=50mm waist-up}+{SCENE=rainy tram, dusk}.",
  "SCENES (same locks): 1) rainy tram, rust trench, 50mm waist-up; 2) bakery, apron, laughing 3/4, 85mm; 3) observatory, parka, pointing up, 35mm full-body.",
  "SWAP: replace face block only; keep style/slots/checks. CHECK pass/fail: mole+scar present? gap/brows/jaw/lips same? key left, rim teal? 4 colours, no creep? grain, no plastic skin? hands 5 fingers? Any no: reseed only.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
