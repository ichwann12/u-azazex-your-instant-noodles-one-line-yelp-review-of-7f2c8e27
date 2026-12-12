import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One pack of instant noodles, reviewing its owner at 2am.
const review =
  "★★☆☆☆ Third packet this week, boiled at 2:07am in the mug unwashed since Tuesday, eaten over an essay due at nine. I came with a flavour sachet and an expiry date; only one of us respects theirs.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
