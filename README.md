# First to pass: reverse the lines of a file

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/CWH6666/makefun-reverse-lines/rank.svg)
![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/CWH6666/makefun-reverse-lines/reward.svg)

`main.ts` scans the input Buffer backward and copies each line into the output Buffer in reverse line order. Only LF (`0x0A`) separates lines. Each line keeps its original bytes, including CR, BOM, and NUL.

Every output line ends in LF. A final LF in the input terminates the last line without adding another. Empty lines are preserved, and an empty file stays empty.

## Run

Place one `.in` file in `./input` and create `./output`. Run with Node.js 22 from this directory.

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```

For `example.in`, the program writes `example.out` in the output directory. The directories default to `/input` and `/output`.

## Complexity

For an input of *n* bytes, the scan and copies take O(n) time. The input and output Buffers use O(n) space, with O(1) additional space.
