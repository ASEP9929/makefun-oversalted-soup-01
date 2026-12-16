import { mkdirSync, writeFileSync } from "node:fs";

// Rescue plan, fourth draft: the step numbers themselves count toward
// the 120-word limit, so trim filler words to land safely under it
// without dropping any amount, timing or the saved-broth step.
const entry = `1. Put kettle on. Ladle out one-third broth, about 3 cups; chill for tomorrow's rice.
2. Add 3 cups hot water, 1 grated carrot, 1 potato in 1cm cubes, 1/3 cup red lentils.
3. Simmer 9 minutes, add 1 cup frozen peas, simmer 3 more minutes until tender.
4. Stir in 1/2 cup cream or milk, 1/2 teaspoon sugar; warm 2 minutes.
5. Taste twice, minute apart. If bland, return broth 1/4 cup at a time.
6. Off heat, add 2 teaspoons lemon juice, 1 tablespoon oil. Serve over unsalted rice or bread.
Why: swapping salty broth for water and unsalted bulk lowers salt per spoonful; acid and fat soften the rest.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars, ${entry.trim().split(/\s+/).length} words`);
