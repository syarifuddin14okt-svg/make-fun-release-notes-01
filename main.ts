// release-notes-01 entry (Node 22, standard library only).
// Writes one fixed, original release-notes line to /output/entry.txt.
// Deterministic: the same bytes on every run. No network, no model call,
// no randomness, no clock, no environment input beyond MAKEFUN_OUTPUT_DIR.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'v1.9.7 — Fixed: 47 tabs marked "read later", oldest open since 2019. Root cause: optimism. Tabs closed: 0. Memory leak promoted to a feature.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
