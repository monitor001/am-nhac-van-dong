// Tạo ảnh truyện tranh màu nước cho cả 30 bài tập & hoạt động.
// Phong cách tham khảo app Truyện Tranh Cổ Tích: watercolor storybook, nét mực mềm.
// Chạy: node scripts/generate-comic-art.mjs [--only <id>] [--force]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const OUT_DIR = path.join(root, 'assets', 'comic');
const API_URL = 'https://api.deepinfra.com/v1/openai/images/generations';
const MODEL = 'black-forest-labs/FLUX-1-schnell';
const SIZE = '1024x768';
const STYLE = "Wordless watercolor children's storybook illustration, cute rounded characters, soft ink outlines, gentle light, warm pastel colors, cozy hand-painted paper texture, clean simple composition, no text, no letters, no numbers, no speech bubbles, no watermark.";

const PROMPT_FILES = [
  'exercise-image-prompts.json',
  'selfcare-image-prompts.json',
  'health-image-prompts.json',
];

const ACTIVITIES = PROMPT_FILES.flatMap((file) =>
  JSON.parse(fs.readFileSync(path.join(__dirname, file), 'utf8')),
);

function watercolor(prompt) {
  return String(prompt).replace(
    /Cute 3D cartoon children's illustration,[\s\S]*$/i,
    STYLE,
  );
}

function readCredential(name) {
  const candidates = [
    process.env.DSH_HOME ? path.join(process.env.DSH_HOME, '.credentials.yaml') : null,
    path.join(os.homedir(), '.dsh', '.credentials.yaml'),
  ].filter(Boolean);
  for (const file of candidates) {
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    const match = new RegExp(`^\\s*${name}:\\s*(\\S+)\\s*$`, 'm').exec(text);
    if (match) return match[1].trim();
  }
  return null;
}

function extensionFor(bytes) {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpg';
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'png';
  return 'jpg';
}

async function generateOne(apiKey, prompt) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: MODEL,
          prompt,
          n: 1,
          size: SIZE,
          response_format: 'b64_json',
        }),
      });
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 300);
        throw new Error(`HTTP ${response.status}: ${detail}`);
      }
      const body = await response.json();
      const item = body?.data?.[0];
      if (item?.b64_json) return Buffer.from(item.b64_json, 'base64');
      if (item?.url) {
        const image = await fetch(item.url);
        if (!image.ok) throw new Error(`download HTTP ${image.status}`);
        return Buffer.from(await image.arrayBuffer());
      }
      throw new Error('response contained no image');
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
    }
  }
  throw lastError;
}

async function runPool(items, limit, worker) {
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      await worker(items[index]);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const args = process.argv.slice(2);
  const onlyIndex = args.indexOf('--only');
  const only = onlyIndex >= 0 ? new Set([args[onlyIndex + 1]]) : null;
  const force = args.includes('--force');
  const apiKey = process.env.DEEPINFRA_API_KEY || readCredential('DEEPINFRA_API_KEY');
  if (!apiKey) {
    console.error('Thiếu DEEPINFRA_API_KEY trong biến môi trường hoặc ~/.dsh/.credentials.yaml');
    process.exitCode = 1;
    return;
  }

  const selected = ACTIVITIES.filter((item) => !only || only.has(item.id));
  const tasks = [];
  for (const activity of selected) {
    tasks.push({ file: activity.id, prompt: watercolor(activity.cover) });
    activity.steps.forEach((prompt, index) => {
      tasks.push({ file: `${activity.id}-s${index + 1}`, prompt: watercolor(prompt) });
    });
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const pending = tasks.filter((task) => {
    if (force) return true;
    return !fs.existsSync(path.join(OUT_DIR, `${task.file}.jpg`))
      && !fs.existsSync(path.join(OUT_DIR, `${task.file}.png`));
  });
  console.log(`Tạo ${pending.length}/${tasks.length} ảnh truyện tranh màu nước (${ACTIVITIES.length} hoạt động)...`);

  let done = 0;
  let failed = 0;
  await runPool(pending, 4, async (task) => {
    try {
      const bytes = await generateOne(apiKey, task.prompt);
      const ext = extensionFor(bytes);
      fs.writeFileSync(path.join(OUT_DIR, `${task.file}.${ext}`), bytes);
      done += 1;
      console.log(`[${done + failed}/${pending.length}] ${task.file}.${ext}`);
    } catch (error) {
      failed += 1;
      console.error(`[LỖI] ${task.file}: ${error.message}`);
    }
  });
  console.log(`Hoàn tất: ${done} ảnh OK, ${failed} lỗi.`);
  if (failed > 0) process.exitCode = 1;
}

main();
