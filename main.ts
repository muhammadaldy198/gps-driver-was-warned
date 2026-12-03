import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Turn left in 200 metres — I stopped navigating six turns ago, and 'driver was warned' is already on the incident form.";

// One instruction, given once, with the paperwork already done.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
