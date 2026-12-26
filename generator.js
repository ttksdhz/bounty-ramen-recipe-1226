// generator.js — builds the one-line ramen recipe entry.
//
// The entry line is assembled from its five required parts so the
// recipe stays checkable piece by piece:
//   1. broth build   — dashi-soy broth, simmered
//   2. noodles+time  — straight-cut ramen, 2 min, al dente
//   3. tare/seasoning — 1 tsp miso stirred in
//   4. toppings       — sliced pork, soft-boiled egg, nori
//   5. memorable trick — a splash of butter for silkiness
//
// Running `node generator.js` prints the exact entry line.
// main.ts reads submission.txt (the frozen copy of this line) and
// writes it to /output/entry.txt.

const PARTS = {
  broth: "Simmer 4 cups dashi-soy broth 5 min",
  noodles: "add 2 min al-dente straight-cut ramen",
  tare: "stir in 1 tsp miso",
  toppings: "top with sliced pork, soft-boiled egg, nori",
  trick: "a splash of butter for silkiness",
};

function generateLine() {
  return (
    `${PARTS.broth}, ${PARTS.noodles}, ${PARTS.tare}, ` +
    `${PARTS.toppings}, and ${PARTS.trick}.`
  );
}

const LINE = generateLine();

// Keep the generator honest: the line must satisfy the kit gate
// (UTF-8 text, 1–200 characters, a single sentence on one line).
function validate(line) {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("entry line must be non-empty text");
  }
  if ([...line].length > 200) {
    throw new Error(`entry line is ${[...line].length} chars, over the 200-char cap`);
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  if (!line.trim().endsWith(".")) {
    throw new Error("entry line must be a single sentence ending with a period");
  }
  return true;
}

validate(LINE);

if (require.main === module) {
  console.log(LINE);
}

module.exports = { generateLine, PARTS, validate };
