import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FOLK_RHYMES, YOGA_POSES, SELF_CARE_ACTIVITIES, HEALTH_ACTIVITIES } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', '.tmp-audio');
fs.mkdirSync(outDir, { recursive: true });

const activityAudio = (prefix, list) => list.flatMap((a) => [
  { key: `${prefix}-${a.id}`, text: `${a.title}. ${a.guide}` },
  ...(a.steps || []).map((s, i) => ({
    key: `${prefix}-${a.id}-s${i + 1}`,
    text: `${s.title}. ${s.text}`,
  })),
]);

const items = [
  ...FOLK_RHYMES.map((r) => ({ key: `rhyme-${r.id}`, text: `${r.title}. ${r.lines.replace(/\n/g, ', ')}` })),
  ...activityAudio('yoga', YOGA_POSES),
  ...activityAudio('selfcare', SELF_CARE_ACTIVITIES),
  ...activityAudio('selfcare', HEALTH_ACTIVITIES),
];

const outPath = path.join(outDir, 'tts-texts.json');
fs.writeFileSync(outPath, JSON.stringify(items, null, 2), 'utf-8');
console.log(`Exported ${items.length} music & yoga TTS texts -> ${outPath}`);
