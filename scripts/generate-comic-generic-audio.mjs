// Sinh 2 câu đọc dùng chung cho trang "nhìn kỹ" và trang kết thúc truyện.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const audioDir = path.join(root, 'assets', 'audio');
const vieneu = path.resolve(root, '..', '_tools', 'vieneu-tts', 'vieneu.exe');
const items = [
  ['comic-detail', 'Bé nhìn kỹ hình này và làm chậm lại nhé!'],
  ['comic-ending', 'Bé đã đọc hết truyện. Hãy thử làm theo ba bước hôm nay nhé!'],
];

if (!fs.existsSync(vieneu)) throw new Error(`Không tìm thấy VieNeu-TTS: ${vieneu}`);
fs.mkdirSync(audioDir, { recursive: true });
for (const [key, text] of items) {
  const target = path.join(audioDir, `${key}.mp3`);
  if (fs.existsSync(target) && fs.statSync(target).size > 1000) continue;
  const wav = path.join(os.tmpdir(), `${key}.wav`);
  execFileSync(vieneu, ['speak', '--model', 'q8', '-v', 'ngoc_huyen', '-t', text, '-o', wav], { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wav, '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '48k', target], { stdio: 'inherit' });
  fs.rmSync(wav, { force: true });
  console.log(`[OK] ${key}.mp3`);
}
