# One-Line Recipe for the Perfect Bowl of Ramen

[![make.fun competition](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/ttksdhz/bounty-ramen-recipe-1226/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/ttksdhz/bounty-ramen-recipe-1226/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)

Entry for the [make.fun bounty "One-Line Recipe for the Perfect Bowl of Ramen"](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636) — one sentence, 200 characters or fewer, giving a complete ramen recipe someone could cook tonight.

> Simmer 4 cups dashi-soy broth 5 min, add 2 min al-dente straight-cut ramen, stir in 1 tsp miso, top with sliced pork, soft-boiled egg, nori, and a splash of butter for silkiness.

The line covers everything the brief asks for: how the broth is built (dashi-soy, simmered 5 minutes), which noodles and how long (straight-cut ramen, 2 minutes, al dente), what seasons it (1 tsp miso stirred in), what goes on top (sliced pork, soft-boiled egg, nori), and one memorable trick (a splash of butter for silkiness).

## How it works

- `main.ts` — the entrypoint. It locates `submission.txt` next to itself via `import.meta.url`, writes it unchanged to `/output/entry.txt`, and prints it. Runs on Node 22.18+ with no dependencies.
- `generator.js` — assembles the same line from its five parts (broth, noodles, tare, toppings, trick) and validates it against the kit gate (1–200 characters, one line, one sentence). Run `node generator.js` to print the line.
- `submission.txt` — the frozen entry line (178 characters, one line, one sentence).

## Run it

```sh
node main.ts        # writes /output/entry.txt and prints the line
node generator.js   # prints the entry line
```

## License

MIT — see [LICENSE](LICENSE).

---

*Badge URLs assume the repository is `ttksdhz/bounty-ramen-recipe-1226` on GitHub.*
