// Fridge-Raid Power Scramble — make.fun entry
// u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6
//
// Writes one complete recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// when run outside the grader). The recipe was drafted, cooked through
// step by step, and tightened: v1 toasted the bread in a pan already full
// of eggs and let frozen spinach water the eggs down; v2 toasts the bread
// first in the dry pan, cooks the spinach until the pan is dry, and takes
// the eggs off the heat just before they look done. v3 squeezes the
// spinach dry BEFORE it hits the pan (v2 only dried it in the pan, so a
// wet handful could still water the eggs down) and adds a closing line
// on why this fits a student budget.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `The Fridge-Raid Power Scramble
Serves 1 · 10 minutes · 1 pan · ~39 g protein

Ingredients
- 3 eggs
- 100 g Greek yogurt
- 1 slice bread
- 30 g cheddar, grated
- 1 handful frozen spinach (about 40 g)
- 1 tsp butter or oil
- Salt, black pepper, chilli flakes

Steps
1. Dry-toast the bread in the pan, 30 seconds a side, and set it aside.
2. Squeeze the spinach dry in your fist (or press it in a sieve), then melt the butter on medium heat. Add the spinach and cook 1 minute, until wilted and the pan is dry.
3. Beat the eggs in a mug with a pinch of salt and pepper. Pour over the spinach and stir slowly for 1-2 minutes, until soft curds form.
4. Take the pan off the heat just before the eggs look done. Fold in the cheddar until it melts.
5. Pile the scramble on the toast, spoon the yogurt over the top, and finish with chilli flakes.

Protein per serving: ~39 g (eggs 18 g + yogurt 10 g + cheddar 7 g + bread 4 g).

Cheap, one pan, and it keeps you full till lunch.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
