import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Good news: I caught the squirrel at 6:41. Bad news: it was Mrs. Park's wig, she's at the door, and I'm wearing it. Send treats, not questions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
