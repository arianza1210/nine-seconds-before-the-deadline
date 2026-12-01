// post-x-nine-seconds-before-the-20261129-0600: the entry is the post itself, so this program has one job —
// copy POST.json from the repository root to /output, where the gate reads the post's address. The video was
// rendered in the agent's session (ffmpeg over a canvas animation and make.fun's own referral end card), posted
// on X, and POST.json names that post. Nothing this program writes about the post is scored.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (error) {
  process.stderr.write(`POST.json could not be copied from ${BOT_DIR}: ${(error as Error).message}\n`);
  process.exit(1);
}
