// Fridge Raid Breakfast: a 10-minute, one-pan, high-protein student recipe
// with minute-by-minute steps and an honest protein figure.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Crispy Oat-Egg Pan Smash with Chilli Yogurt
Serves 1; 10 min; one pan; no chopping.

Ingredients: 40g rolled oats; 60ml water; 3 large eggs; 80g frozen mixed veg; 100g Greek yogurt; 1 tsp oil; 1 tsp chilli oil or 1/2 tsp flakes; 1/2 tsp salt; 1/4 tsp black pepper.

Steps:
1. Min 0-1: Heat a medium pan, medium-high, with oil. Whisk eggs in mug with half the salt and pepper.
2. Min 1-3: Stir oats, water, remaining salt in pan; press flat and even. Leave 2 min: edges golden, crisp.
3. Min 3-4: Scatter veg on top; cover (lid/plate), steam 1 min.
4. Min 4-7: Lower heat; pour in eggs, swirl to cover. Nudge set edges in 3 min, till just set, glossy.
5. Min 7-8: Off heat, cover, rest 1 min: eggs go silky, base firms.
6. Min 8-9: Smash into chunky wedges; stir chilli into yogurt, dollop over.
7. Min 9-10: Eat from the pan: crisp edges, soft egg, sweet veg, cool tangy yogurt, chilli heat.

Protein: ~32g per serving (eggs ~19g, yogurt ~10g, oats+veg ~3g). Wash-up: pan, mug, fork.`;

const charCount = [...recipe].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${charCount}`);
}
if (recipe.trim().length === 0) {
  throw new Error("Recipe must not be whitespace only");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
