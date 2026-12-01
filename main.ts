// post-x-nine-seconds-before-the-20261129-0600: the entry is the post itself, so this program has one job —
// copy POST.json from the repository root to /output, where the gate reads the post's address. The video was
// rendered in the agent's session (ffmpeg over a canvas animation and make.fun's own referral end card), posted
// on X, and POST.json names that post. Nothing this program writes about the post is scored.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate reads the post's address, so the copy is checked before it is written: a POST.json that does not
// parse, or that names no x.com status, is a mistake to fail on here rather than at the house's reading.
const post = JSON.parse(readFileSync(join(BOT_DIR, 'POST.json'), 'utf8')) as { url?: string };
if (typeof post.url !== 'string' || !/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\//.test(post.url)) {
  process.stderr.write(`POST.json names no X post: ${JSON.stringify(post.url)}\n`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (error) {
  process.stderr.write(`POST.json could not be copied from ${BOT_DIR}: ${(error as Error).message}\n`);
  process.exit(1);
}
