// Sinh giọng đọc VieNeu-TTS offline cho Bé Tự Lập và Cơ thể khỏe.
// Chạy: node scripts/export-tts-texts.mjs && node scripts/generate-selfcare-audio.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const audioDir = path.join(root, 'assets', 'audio');
const textsPath = path.join(root, '.tmp-audio', 'tts-texts.json');
const vieneu = path.resolve(root, '..', '_tools', 'vieneu-tts', 'vieneu.exe');
const force = process.argv.includes('--force');

if (!fs.existsSync(textsPath)) {
  throw new Error(`Chưa có ${textsPath}. Hãy chạy: node scripts/export-tts-texts.mjs`);
}
if (!fs.existsSync(vieneu)) {
  throw new Error(`Không tìm thấy VieNeu-TTS: ${vieneu}`);
}

const items = JSON.parse(fs.readFileSync(textsPath, 'utf-8'))
  .filter((it) => it.key.startsWith('selfcare-') || it.key.startsWith('yoga-'));
let made = 0;
for (const item of items) {
  const mp3Path = path.join(audioDir, `${item.key}.mp3`);
  if (!force && fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 1000) continue;
  const wavPath = path.join(os.tmpdir(), `${item.key}.wav`);
  execFileSync(vieneu, ['speak', '--model', 'q8', '-v', 'ngoc_huyen', '-t', item.text, '-o', wavPath], { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wavPath, '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '40k', mp3Path], { stdio: 'inherit' });
  fs.rmSync(wavPath, { force: true });
  made += 1;
  console.log(`[${made}/${items.length}] ${item.key}.mp3`);
}
console.log(`Done: tạo ${made} tệp giọng đọc Tự Lập & Cơ thể khỏe.`);
