// One-line excuse after "it works on my machine": names the exact thing
// that differed (an uncommitted .env with a demo API key), the exact hour
// it broke (9:04 a.m.), and the exact person watching (the CEO).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "because the API key on my laptop is still demo123 in an uncommitted .env, and it died at 9:04 a.m. while the CEO watched the demo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
