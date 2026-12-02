// Standup Alibi Sprint.
// Writes one single-line excuse (<=180 chars) for missing the morning
// standup: the Roomba escaped at 6am, herded the neighbour's chickens into
// the flat, and the morning went to negotiating their release. Concrete,
// one breath, and a twist no one sees coming from a robot vacuum.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'Sorry I missed standup — my Roomba escaped at 6am, herded the neighbour’s chickens into my flat, and I’ve been negotiating their release ever since.';

if ([...ENTRY].length > 180) throw new Error('entry over 180 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
