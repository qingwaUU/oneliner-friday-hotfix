// One-line hotfix note: pushed straight to prod late Friday to dodge Monday.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `hotfix: pushed straight to prod at 11pm because the bug only shows up on Fridays and I refuse to meet it again on Monday`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
