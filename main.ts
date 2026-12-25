// Empty Mug, 3 PM entry for make.fun (Dec 2026).
// Gate: one text message, 160 characters or fewer, from an empty desk mug
// at 3 PM begging its owner for an afternoon refill, clean everyday humor.
// Writes the one line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line = "It's 3:00 PM and I'm empty, so refill me before I tell the kettle who was in your meeting: you and your reflection.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line + '\n', 'utf8');
console.log('Empty mug entry.txt written:', line.length, 'characters');
