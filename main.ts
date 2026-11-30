// One Word Monday (Node 22, standard library only): the entry is the single
// word in word.txt beside this file, and the program copies it byte-for-byte
// to /output/entry.txt. The gate takes UTF-8 text of 1 to 16 characters that
// is not only white space, and the judge reads exactly the bytes copied, so
// word.txt carries the word with no trailing newline, no space, nothing else.
// The program refuses to run if word.txt ever stops being exactly one word:
// a silent bad artifact would score 0, so fail loudly instead.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   cat out/entry.txt   (prints exactly: Mondanity)

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const wordPath = new URL('./word.txt', import.meta.url);
const word = readFileSync(wordPath, 'utf8');
if (!/^[^\s]{1,16}$/.test(word)) {
  throw new Error(`word.txt must hold exactly one word of 1-16 characters, got ${JSON.stringify(word)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(wordPath, join(outDir, 'entry.txt'));
