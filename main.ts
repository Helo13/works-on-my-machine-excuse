import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The excuse after "it works on my machine": the local test was never local.
const LINE =
  "— because my .env quietly pointed at production, so my 'local' test at 2:47 a.m. passed by emailing 312 real customers their invoices twice; staging, innocent, sent nothing.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside 1..200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
