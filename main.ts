import { mkdirSync, writeFileSync } from "node:fs";

// One cookable sentence: exact ratio, rest, bubble cue, lid-steam lift trick.
const line =
  "Mix 1 cup flour, 2 tsp baking powder, pinch salt, 3/4 cup buttermilk, 1 egg till just lumpy; rest 10 min; buttered medium-low pan; flip once when bubbles pop, edges matte; lid 30 sec for lift.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
