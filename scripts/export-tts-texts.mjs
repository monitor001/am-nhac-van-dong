import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FOLK_RHYMES, YOGA_POSES, SELF_CARE_ACTIVITIES } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', '.tmp-audio');
fs.mkdirSync(outDir, { recursive: true });

const items = [
  ...FOLK_RHYMES.map((r) => ({ key: `rhyme-${r.id}`, text: `${r.title}. ${r.lines.replace(/\n/g, ', ')}` })),
  ...YOGA_POSES.map((y) => ({ key: `yoga-${y.id}`, text: `${y.title}. ${y.guide}` })),
  ...SELF_CARE_ACTIVITIES.map((s) => ({ key: `selfcare-${s.id}`, text: `${s.title}. ${s.guide}` })),
];

const outPath = path.join(outDir, 'tts-texts.json');
fs.writeFileSync(outPath, JSON.stringify(items, null, 2), 'utf-8');
console.log(`Exported ${items.length} music & yoga TTS texts -> ${outPath}`);
