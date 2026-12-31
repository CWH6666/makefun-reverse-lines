import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function reverseLines(src) {
  const n = src.length;
  if (n === 0) return src;

  // A final LF terminates the last line without starting another.
  let end = src[n - 1] === 10 ? n - 1 : n;
  const dst = Buffer.allocUnsafe(end + 1);
  let w = 0;

  for (let i = end - 1; i >= -1; --i) {
    if (i >= 0 && src[i] !== 10) continue;
    const start = i + 1;
    if (start < end) w += src.copy(dst, w, start, end);
    dst[w++] = 10;
    end = i;
  }
  return dst;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDir).find(s => s.endsWith('.in'));
if (name === undefined) throw new Error(`Missing .in file in ${inputDir}`);

const src = readFileSync(join(inputDir, name));
writeFileSync(join(outputDir, name.slice(0, -3) + '.out'), reverseLines(src));
