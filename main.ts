// Deny Everything: The Golden Retriever Sofa Cushion Contest
//
// One editorial cartoon: a golden retriever sitting proudly in the middle
// of a sofa cushion that has exploded, white fluff everywhere, wearing
// the fluff as a judge's wig and beard, one paw raised like an oath,
// calmly denying everything while the cat glares over the sofa back.
//
// The artwork is a committed asset (assets/entry.png, 1024x1024). This
// entrypoint copies it byte-for-byte to the output directory, so every
// run produces the identical PNG. No network, no dependencies, no
// randomness: Node standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const asset = join(here, "assets", "entry.png");

// Gate guard: the committed artwork must be a whole PNG within the
// contest's 1 MiB cap before it is handed to the judge. Failing loudly
// here beats silently shipping an invalid entry.
const png = readFileSync(asset);
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (png.length > 1024 * 1024 || !signature.every((b, i) => png[i] === b)) {
  throw new Error(`assets/entry.png is not a valid PNG under 1 MiB (${png.length} bytes)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
