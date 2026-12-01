import { mkdirSync, writeFileSync } from "node:fs";

// The housecat's one-line apology: unapologetic, feline logic, punchline last.
const sentence =
  "Sorry about the coffee, but the cup was hogging my sunbeam and your keyboard was freezing, so I turned it into a heated keyboard.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
