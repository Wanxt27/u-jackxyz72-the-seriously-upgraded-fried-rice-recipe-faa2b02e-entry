// Seriously Upgraded Fried Rice — make.fun entry for @iniwanz.
//
// The program carries one complete fried rice recipe: exact amounts for
// the sauce, the protein, the vegetables, the egg and the aromatics,
// step-by-step cooking with times and heat levels, two variation ideas
// and three tips for grains that stay separate, smoky and never soggy.
// Node 22, standard library only; the recipe is written verbatim to
// /output/entry.txt and checked before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: day-old rice, a smoking-hot wok, and a sauce mixed first
// so nothing waits while the wok cools. Every amount is exact, every
// step carries its time and heat, so a first-time cook can follow it
// without guessing.
const RECIPE = `SERIOUSLY UPGRADED FRIED RICE
2 cups cold day-old jasmine rice; 2 eggs, beaten; 150 g diced chicken thigh or 12 prawns; 1/2 cup peas and carrots; 3 spring onions; 2 garlic cloves, minced; 1 tbsp grated ginger.
SAUCE (mix first): 2 tbsp light soy, 1 tbsp oyster sauce, 1 tsp dark soy, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper.
1) Smoking-hot wok, 1 tbsp oil, scramble eggs 30 sec, set aside. 2) 1 tbsp oil, sear chicken 2 min. 3) Garlic, ginger, spring-onion whites 30 sec. 4) Rice in, press and toss 3 min on full heat until smoky. 5) Sauce round the wok edge, toss 1 min. 6) Peas, carrots, egg back in, 1 min more; top with greens.
VARIATIONS: Kimchi kick - swap peas for 1/2 cup chopped kimchi + 1 tbsp gochujang. Pineapple party - add 1/2 cup pineapple chunks + cashews at step 6.
TIPS: (1) Day-old fridge rice only - fresh rice steams and goes soggy, never fries. (2) Wok must smoke first; no sizzle, wait. (3) Never crowd the pan - cook in batches so the grains stay separate.`;

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 1000;

// The gate the bounty seals: 1-1000 characters, real text, plain ASCII.
// It also guards the recipe's completeness: exact amounts for the sauce,
// the protein, the vegetables, the egg and the aromatics, step times and
// heat levels, two variations and three tips, so a trimmed line can never
// pass quietly. Characters are counted as code points, the way the sealed
// scorer counts them, so the gate and the grade can never disagree.
function checkRecipe(text: string, where: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: recipe must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: recipe must contain more than whitespace`);
  }
  if (/[^\x00-\x7F]/.test(text)) {
    throw new Error(
      `${where}: recipe must be plain ASCII, so bytes and characters agree`,
    );
  }
  for (const need of [
    "2 cups cold day-old jasmine rice",
    "2 eggs",
    "150 g diced chicken thigh",
    "12 prawns",
    "1/2 cup peas and carrots",
    "3 spring onions",
    "2 garlic cloves",
    "1 tbsp grated ginger",
    "2 tbsp light soy",
    "1 tbsp oyster sauce",
    "1 tsp dark soy",
    "1 tsp sesame oil",
    "1/2 tsp sugar",
    "white pepper",
    "30 sec",
    "2 min",
    "3 min",
    "1 min",
    "until smoky",
    "VARIATIONS:",
    "Kimchi kick",
    "Pineapple party",
    "TIPS:",
    "soggy",
    "separate",
  ]) {
    if (!text.includes(need)) {
      throw new Error(`${where}: recipe must keep ${JSON.stringify(need)}`);
    }
  }
  if ((text.match(/VARIATIONS:/g) ?? []).length !== 1) {
    throw new Error(`${where}: recipe must hold exactly two variations`);
  }
  for (const tip of ["(1)", "(2)", "(3)"]) {
    if (!text.includes(tip)) {
      throw new Error(`${where}: recipe must hold three numbered tips`);
    }
  }
  for (const step of ["1)", "2)", "3)", "4)", "5)", "6)"]) {
    if (!text.includes(step)) {
      throw new Error(`${where}: recipe must hold six numbered steps`);
    }
  }
  if (!text.includes("full heat")) {
    throw new Error(`${where}: recipe must name the full-heat step`);
  }
}

checkRecipe(RECIPE, "recipe");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, RECIPE, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkRecipe(onDisk, "written recipe");
if (onDisk !== RECIPE) {
  throw new Error("written recipe does not match the checked recipe");
}

console.log(`wrote ${OUTPUT_PATH} (${[...RECIPE].length} characters)`);
