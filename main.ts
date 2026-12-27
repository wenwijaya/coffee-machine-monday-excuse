import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The coffee machine speaks for itself: first person, Monday, slow drip,
// and a complaint that only makes sense coming from an espresso machine.
const excuse: string =
  "Sorry for the slow drip — it's Monday, and I'm pulling your espresso and my will to live through the same tiny hole. Both are coming out bitter.";

function main(): void {
  if (excuse.length < 1 || excuse.length > 160) {
    throw new Error(`excuse must be 1-160 characters, got ${excuse.length}`);
  }
  if (excuse.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
  console.log(excuse);
}

main();
