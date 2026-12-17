// "The Fridge Photo Truce" — one message that ends a heated group chat
// (Node 22, standard library only). The program writes the single reply to
// entry.txt in the output directory, after checking it against the gate:
// 1 to 280 characters, and the brief's limit of 25 words or fewer.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The reply works because it never takes a side: it adjourns the argument
// on a snack technicality, then gives everyone a sillier contest to enter
// instead — with the loser feeding the group, so nobody wants to win twice.
const LINE =
  'Motion to table this until snacks arrive. Everyone send a fridge photo — emptiest fridge wins the argument, fullest fridge feeds us.';

const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..280 gate`);
}
if (words > 25) throw new Error(`line is ${words} words, over the 25-word brief`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} characters, ${words} words) — truce by fridge photo`);
