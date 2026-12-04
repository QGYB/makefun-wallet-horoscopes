// make.fun entry: Wallet Horoscopes for Next Week.
// Writes one horoscope line (14 words, 82 characters; limits 20 words, 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  'Jupiter enters your seed phrase next week. So does a man named "MetaMask Support."';

// The grader reads /output; OUT_DIR only redirects the file for local testing.
const outDir = process.env.OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOROSCOPE + "\n", "utf8");
