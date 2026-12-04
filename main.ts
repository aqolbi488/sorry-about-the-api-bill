import { mkdirSync, writeFileSync } from "node:fs";
const amount = "$180";
const entry = `I torched ${amount} in December API credits by 4am renaming x to data2 40,000 times, January is on you.`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
