import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `WOK-HEI LAP CHEONG FRIED RICE

The upgrade: smoky wok hei and lap cheong fat, so plain rice tastes street-stall good.

INGREDIENTS
Rice: 3 cups cold day-old jasmine rice, clumps broken.
Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp Shaoxing wine, 1/2 tsp sugar, 1/2 tsp sesame oil, pinch white pepper.
Protein: 2 lap cheong (100 g), sliced thin.
Vegetables: 1/2 cup peas, 1/2 cup diced carrot, 3 spring onions.
Egg: 2 large eggs, beaten with salt.
Aromatics: 3 garlic cloves, 1 tbsp ginger, 1 tsp chilli flakes, minced.

METHOD
1. Wok on HIGH until smoking, 2 minutes. Add 1 tbsp oil.
2. Fry lap cheong 2 min on high heat until edges curl. Lift out; keep fat.
3. Scramble eggs 30 seconds on medium-high until just set. Remove.
4. Fry aromatics 30 seconds on medium-high, then carrot 1 minute.
5. HIGH heat. Add rice, press flat, rest 30 seconds to char, toss. Repeat twice.
6. Sauce around the wok edges, not on the rice. Toss 1 minute on HIGH.
7. Return sausage and egg, add peas and onions, toss 1 minute. Off heat, fold in greens.

VARIATIONS
1. Kimchi spam: 150 g diced spam, 1/2 cup chopped kimchi; skip sugar.
2. Prawn and pineapple: 150 g prawns, 1/2 cup pineapple chunks at step 7.

THREE TIPS
1. Separate grains: day-old rice, cold and dry; fresh rice clumps.
2. Smoky, not steamed: screaming-hot wok, thin layer; crowding kills the char.
3. Never soggy: sauce meets the hot wok edge first, reduces before touching rice.

My brother Dan calls fried rice "lazy food". One bite, then: "Okay. I was wrong. This is a real dish."
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith(".txt") ? join(outDir, "..") : outDir;
mkdirSync(dir, { recursive: true });
const outPath = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
chmodSync(outPath, 0o644); // grader checks output as another identity: must be world-readable

// Self-check: re-read the written file and assert every required part is present.
const written = readFileSync(outPath, "utf8");
const required = [
  "Sauce:",
  "Protein:",
  "Vegetables:",
  "Egg:",
  "Aromatics:",
  "METHOD",
  "HIGH",
  "minutes",
  "seconds",
  "VARIATIONS",
  "THREE TIPS",
  "Separate grains",
  "Smoky",
  "Never soggy",
  "I was wrong",
];
for (const part of required) {
  if (!written.includes(part)) {
    throw new Error(`self-check failed: entry.txt is missing required part: ${part}`);
  }
}
if (written !== RECIPE) {
  throw new Error("self-check failed: entry.txt does not match the recipe exactly");
}
