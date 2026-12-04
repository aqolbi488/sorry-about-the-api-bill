import { mkdirSync, writeFileSync } from "node:fs";
const entry = "I torched $180 in December API credits by 4am renaming x to data2 40,000 times, see you in January.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
