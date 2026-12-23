// Nhập 48 bài thiếu nhi VN + âm thanh nhạc cụ thật MP3 + 18 bài đồng dao mới từ D:\APP KIDPLUS
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const KIDPLUS_ROOT = 'D:\\APP KIDPLUS';

const MUSIC_JSON = path.join(KIDPLUS_ROOT, 'content', 'amnhac', 'tu-lieu', 'data', 'music.json');
const MUSIC_SND_DIR = path.join(KIDPLUS_ROOT, 'content', 'amnhac', 'tu-lieu', 'sounds', 'effect', 'music');
const LANG_JSON = path.join(KIDPLUS_ROOT, 'content', 'ngonngu', 'tu-lieu', 'data', 'language_data.json');

function slugify(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

// 1. Copy âm thanh nhạc cụ thật MP3 (xylo, piano, guitar, flute, beat)
const instOutDir = path.join(APP_ROOT, 'assets', 'instruments');
ensureDir(instOutDir);

const NOTE_KEYS = ['c1', 'd1', 'e1', 'f1', 'g1', 'a1', 'b1', 'c2', 'd2', 'e2', 'f2', 'g2'];
const INST_PREFIXES = ['xylo', 'piano', 'guitar', 'flute'];

let copiedInst = 0;
for (const inst of INST_PREFIXES) {
  const dir = path.join(instOutDir, inst);
  ensureDir(dir);
  for (const nk of NOTE_KEYS) {
    const candidates = [`${inst}_2${nk}.mp3`, `${inst}_1${nk}.mp3`, `${inst}_3${nk}.mp3`];
    for (const cand of candidates) {
      const src = path.join(MUSIC_SND_DIR, cand);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(dir, `${nk}.mp3`));
        copiedInst += 1;
        break;
      }
    }
  }
}

const beatDir = path.join(instOutDir, 'beat');
ensureDir(beatDir);
const BEAT_MAP = {
  kick: 'beat_drum_01.mp3',
  shaker: 'beat_tambourine_01.mp3',
  clap: 'beat_clapping_01.mp3',
};
for (const [key, fname] of Object.entries(BEAT_MAP)) {
  const src = path.join(MUSIC_SND_DIR, fname);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(beatDir, `${key}.mp3`));
    copiedInst += 1;
  }
}

// 2. Trích xuất 48 bài hát thiếu nhi Việt Nam chuẩn nốt + lời từ music.json
const rawMusic = JSON.parse(fs.readFileSync(MUSIC_JSON, 'utf8'));
const EMOJI_BY_KW = [
  ['bà', '👵'], ['cá', '🐠'], ['cháu', '👶'], ['cô', '👩‍🏫'], ['mẹ', '💐'], ['mèo', '🐱'],
  ['vịt', '🦆'], ['nắng', '☀️'], ['hoa', '🌸'], ['học', '🎒'], ['thuyền', '⛵'], ['bác hồ', '⭐'],
  ['gà', '🐓'], ['tết', '🧧'], ['bắc kim thang', '🥁'], ['khăn', '🧣'], ['mặt trời', '☀️'],
  ['đếm', '🔢'], ['xuân', '🌺'], ['hà nội', '🏛️'], ['múa', '💃'], ['kèn', '🎺'], ['bộ đội', '🎖️'],
  ['trường', '🏫'], ['đèn', '🏮'], ['ếch', '🐸'], ['chim', '🐦'], ['ong', '🐝'], ['hòa bình', '🕊️'],
  ['ngón tay', '🖐️'], ['chân', '👣'], ['trời mưa', '🌧️'], ['kéo cưa', '🪵'], ['bóng', '⚽'],
];

function pickSongEmoji(name) {
  const low = name.toLowerCase();
  for (const [kw, em] of EMOJI_BY_KW) {
    if (low.includes(kw)) return em;
  }
  return '🎵';
}

const seenSongs = new Set();
const vnSongs = [];
for (const s of rawMusic) {
  const name = String(s.name || '').trim();
  if (!name) continue;
  // Lọc các bài tiếng Việt (có dấu tiếng Việt hoặc nằm trong 48 bài đầu trước Baa baa black sheep)
  if (/^(Baa baa|The wheels|Are you sleeping|Twinkle|Alphabet|Bingo|Five little|The finger|Rain, rain|Row a boat|Jingle|London|The Hokey|Clean up|Baby shark|If you're|One litte|This is the way|Itsy|Mary had)/i.test(name)) {
    continue;
  }
  const key = slugify(name);
  if (seenSongs.has(key)) continue;
  seenSongs.add(key);

  const tokens = String(s.notes || '').trim().split(/\s+/).filter(Boolean);
  const parsedNotes = [];
  for (const tk of tokens) {
    const m = tk.match(/^(\d+)([a-g][12])$/i);
    if (!m) continue;
    parsedNotes.push({ n: m[2].toLowerCase(), d: Number(m[1]) });
  }
  if (parsedNotes.length < 4) continue;

  const lyric = String(s.lyric || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  vnSongs.push({
    id: `vn-${key}`,
    name: `${pickSongEmoji(name)} ${name}`,
    tempo: Number(s.speed) === 4 ? 220 : 250,
    lyric,
    seq: parsedNotes, // [{ n: 'c1', d: 2 }, ...]
  });
}

// 3. Lọc thêm 18 bài Đồng dao Việt Nam hay nhất từ language_data.json (không trùng 12 bài cũ)
const EXISTING_RHYME_SLUGS = new Set([
  'dung-dang-dung-de', 'chi-chi-chanh-chanh', 'keo-cua-lua-xe', 'tap-tam-vong',
  'nu-na-nu-nong', 'con-co-be-be', 'muoi-qua-trung-tron', 'rong-ran-len-may',
  'canh-cam-di-lac', 'doi-ban-tay-nho', 'yeu-me', 'ong-trang-tron',
]);

const langRaw = JSON.parse(fs.readFileSync(LANG_JSON, 'utf8'));
const dongDaoSec = langRaw.find((x) => String(x.category || '').toLowerCase().includes('đồng dao'));
const extraRhymes = [];
const RHYME_EMOJIS = ['🐱', '🦀', '🐸', '🐜', '🐔', '🦆', '🐄', '🐟', '🐢', '🐝', '🌞', '🌧️', '🌙', '⭐', '🎋', '🌾', '🥁', '🪁'];

if (dongDaoSec && Array.isArray(dongDaoSec.item)) {
  for (const it of dongDaoSec.item) {
    if (extraRhymes.length >= 18) break;
    const title = String(it.name || '').trim();
    if (!title) continue;
    const id = slugify(title);
    if (EXISTING_RHYME_SLUGS.has(id) || extraRhymes.some((r) => r.id === id)) continue;
    const rawLines = Array.isArray(it.desc) ? it.desc : [];
    const cleanLines = rawLines
      .map((ln) => String(ln).replace(/\[([^:\]]+):[^\]]+\]/g, '$1').replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    if (cleanLines.length < 4 || cleanLines.length > 14) continue;

    extraRhymes.push({
      id,
      title,
      emoji: RHYME_EMOJIS[extraRhymes.length % RHYME_EMOJIS.length],
      lines: cleanLines.join('\n'),
      tip: 'Ba mẹ vỗ tay giữ nhịp đều và đọc cùng bé để luyện ngữ điệu thật vui nhé!',
    });
  }
}

// Ghi src/kidplus-music-pack.js
fs.writeFileSync(
  path.join(APP_ROOT, 'src', 'kidplus-music-pack.js'),
  `// 48 bài hát thiếu nhi Việt Nam chuẩn nốt + lời và 18 bài đồng dao mở rộng\nexport const VN_PIANO_SONGS = ${JSON.stringify(vnSongs, null, 2)};\n\nexport const EXTRA_FOLK_RHYMES = ${JSON.stringify(extraRhymes, null, 2)};\n`,
  'utf8',
);

// Xuất danh sách câu cần tạo VieNeu-TTS cho 18 bài đồng dao mới + 1 bài Tập thở thư giãn
const ttsNew = [
  ...extraRhymes.map((r) => ({ key: `rhyme-${r.id}`, text: `${r.title}. ${r.lines.replace(/\n/g, ', ')}` })),
  {
    key: 'yoga-td-tap-tho-bong',
    text: 'Tập thở thư giãn cùng bóng tròn. Bé ngồi thật ngay ngắn, khi bóng tròn phồng to lên bé hít vào thật sâu bằng mũi, giữ một nhịp, rồi khi bóng xẹp xuống bé thở ra thật chậm và êm nhé!',
  },
];
ensureDir(path.join(APP_ROOT, '.tmp-audio'));
fs.writeFileSync(path.join(APP_ROOT, '.tmp-audio', 'tts-new.json'), JSON.stringify(ttsNew, null, 2), 'utf8');

function dirSize(dir) {
  let s = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    s += e.isDirectory() ? dirSize(p) : fs.statSync(p).size;
  }
  return s;
}
console.log(`Copied ${copiedInst} real instrument/beat MP3 files (${(dirSize(instOutDir) / 1048576).toFixed(2)} MB)`);
console.log(`Exported ${vnSongs.length} VN songs with notes & lyrics`);
console.log(`Exported ${extraRhymes.length} new folk rhymes + 1 breathing exercise -> .tmp-audio/tts-new.json (${ttsNew.length} TTS clips)`);
