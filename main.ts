import { mkdirSync, writeFileSync } from "node:fs";
const entry = "I burned December's entire $180 API budget by 4am renaming one variable 40,000 times, see you in January.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
