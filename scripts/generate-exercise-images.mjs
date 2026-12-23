// Tạo ảnh AI cho 9 bài thể dục (bìa + 3 bước) từ FLUX-1-schnell qua DeepInfra.
// Chạy: node scripts/generate-exercise-images.mjs [--only <id>] [--force]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'cards');
const PROMPT_FILE = path.join(__dirname, 'exercise-image-prompts.json');
const API_URL = 'https://api.deepinfra.com/v1/openai/images/generations';
const MODEL = 'black-forest-labs/FLUX-1-schnell';
const SIZE = '1024x768';

const STYLE = "Cute 3D cartoon children's illustration, soft rounded shapes, warm bright pastel colors, gentle shadows, clean simple composition, cheerful child-friendly mood, no text, no letters, no numbers, no speech bubbles, no watermark.";
const ROOM = 'a bright sunny playroom with a light wooden floor, a big window with soft morning light, and a few plants and wooden shelves in the background';
const BEAR = 'a cute fluffy brown bear cub mascot with round ears, a cream muzzle, big friendly eyes and rosy cheeks, wearing a mint-green t-shirt and orange shorts';
const art = (scene) => `The image shows ${scene}. ${STYLE}`;

const EXERCISES = [
  {
    id: 'td-vuon-tho',
    cover: art(`${BEAR} standing in ${ROOM}, holding a colorful pinwheel and gently blowing it, the pinwheel spinning with little blue breeze swirls`),
    steps: [
      art(`${BEAR} standing in ${ROOM}, feet shoulder-width apart, arms hanging relaxed at the sides and shoulders loose, calm gentle smile`),
      art(`${BEAR} standing in ${ROOM}, eyes gently closed and lips closed, taking a deep breath in through the nose, chest and belly puffed slightly, peaceful expression`),
      art(`${BEAR} standing in ${ROOM}, lips pursed, blowing gently toward a colorful pinwheel, the pinwheel spinning with little blue breeze swirls`),
    ],
  },
  {
    id: 'td-tay-cao',
    cover: art(`${BEAR} standing in ${ROOM}, stretching both arms high overhead and reaching up toward the warm morning sunlight, standing tall and happy`),
    steps: [
      art(`${BEAR} standing in ${ROOM}, feet shoulder-width apart, arms relaxed at the sides, ready to stretch`),
      art(`${BEAR} standing in ${ROOM}, raising both arms high overhead, body stretched tall and straight, hands open, cheerful smile`),
      art(`${BEAR} standing in ${ROOM}, slowly lowering both arms to the sides, relaxed shoulders, gentle exhale and calm smile`),
    ],
  },
  {
    id: 'td-xoay-vai',
    cover: art(`${BEAR} standing in ${ROOM}, both hands resting on the shoulders and elbows out, rotating the shoulders in soft circles, curved motion arrows around the shoulders`),
    steps: [
      art(`${BEAR} standing in ${ROOM}, both paws resting lightly on the shoulders, elbows pointing out, calm smile`),
      art(`${BEAR} standing in ${ROOM}, rotating both shoulders forward in a circular motion, soft curved arrows showing the movement`),
      art(`${BEAR} standing in ${ROOM}, rotating both shoulders backward and relaxing the arms, gentle wrist circles, happy expression`),
    ],
  },
  {
    id: 'td-nghieng-luon',
    cover: art(`${BEAR} standing in ${ROOM}, feet shoulder-width apart and hands on hips, gently bending the torso sideways with a soft curved arrow showing the stretch`),
    steps: [
      art(`${BEAR} standing straight in ${ROOM}, feet shoulder-width apart, hands on hips and elbows out`),
      art(`${BEAR} standing in ${ROOM}, leaning the torso to the left with the right arm arched overhead and the left hand on the hip, a soft curved arrow showing the side bend`),
      art(`${BEAR} standing in ${ROOM}, returning to the center, arms relaxed and breathing calmly, gentle smile`),
    ],
  },
  {
    id: 'td-cui-gap',
    cover: art(`${BEAR} standing in ${ROOM}, bending forward from the hips and reaching both paws toward the knees, a gentle back and leg stretch`),
    steps: [
      art(`${BEAR} standing tall in ${ROOM}, feet together, arms down at the sides, inhaling calmly`),
      art(`${BEAR} standing in ${ROOM}, bending forward and touching both knees with the paws, rounded back, looking down`),
      art(`${BEAR} standing in ${ROOM}, slowly standing up straight, arms relaxing, exhaling gently, happy calm face`),
    ],
  },
  {
    id: 'td-giam-chan',
    cover: art(`${BEAR} marching in place in ${ROOM}, lifting the left knee high and swinging the right arm forward, cheerful rhythmic motion`),
    steps: [
      art(`${BEAR} standing straight in ${ROOM}, feet together, arms relaxed and ready to march`),
      art(`${BEAR} standing in ${ROOM}, lifting the left knee high and swinging the right arm forward, left arm back, happy smile`),
      art(`${BEAR} standing in ${ROOM}, lifting the right knee high and swinging the left arm forward, right arm back, marching cheerfully`),
    ],
  },
  {
    id: 'td-bat-nhay',
    cover: art(`${BEAR} jumping in the air in ${ROOM}, both arms raised high overhead and legs apart, tiny sparkles around, big joyful smile`),
    steps: [
      art(`${BEAR} standing in ${ROOM}, feet shoulder-width apart, knees slightly bent, arms swung back and ready to jump`),
      art(`${BEAR} jumping high in the air in ${ROOM}, arms raised overhead and legs apart, joyful energetic expression`),
      art(`${BEAR} landing softly on the toes in ${ROOM}, knees bent and arms out to the sides, gentle cushioned landing, happy face`),
    ],
  },
  {
    id: 'td-tha-long',
    cover: art(`${BEAR} standing relaxed in ${ROOM}, gently shaking both arms and legs, soft wavy motion lines around the limbs, calm happy face`),
    steps: [
      art(`${BEAR} standing comfortably in ${ROOM}, eyes closed, arms relaxed at the sides and taking a slow gentle breath`),
      art(`${BEAR} standing in ${ROOM}, shaking both arms and one leg gently, soft wavy motion lines around the limbs`),
      art(`${BEAR} standing calmly in ${ROOM}, slow deep breathing, relaxed smile, soft warm glow around, peaceful end of exercise`),
    ],
  },
  {
    id: 'td-tap-tho-bong',
    cover: art(`${BEAR} sitting cross-legged on a round cushion in ${ROOM}, hands resting on the belly, calm eyes closed, soft floating bubbles in the air`),
    steps: [
      art(`${BEAR} sitting cross-legged on a round cushion in ${ROOM}, back straight and both paws resting on the belly`),
      art(`${BEAR} sitting cross-legged in ${ROOM}, inhaling deeply, belly gently puffed like a round ball, a soft blue balloon inflating beside the bear, eyes closed`),
      art(`${BEAR} sitting cross-legged in ${ROOM}, exhaling slowly, belly relaxed, the blue balloon deflating, peaceful smile`),
    ],
  },
];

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
        const detail = (await response.text()).slice(0, 400);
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
      await new Promise(resolve => setTimeout(resolve, 1500 * attempt));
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

  const selected = EXERCISES.filter(exercise => !only || only.has(exercise.id));
  const tasks = [];
  for (const exercise of selected) {
    tasks.push({ file: exercise.id, prompt: exercise.cover });
    exercise.steps.forEach((prompt, index) => {
      tasks.push({ file: `${exercise.id}-s${index + 1}`, prompt });
    });
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(
    PROMPT_FILE,
    JSON.stringify(EXERCISES.map(exercise => ({
      id: exercise.id,
      cover: exercise.cover,
      steps: exercise.steps,
    })), null, 2) + '\n',
    'utf8',
  );

  const pending = tasks.filter(task => {
    if (force) return true;
    return !fs.existsSync(path.join(OUT_DIR, `${task.file}.jpg`))
      && !fs.existsSync(path.join(OUT_DIR, `${task.file}.png`));
  });
  console.log(`Tạo ${pending.length}/${tasks.length} ảnh thể dục bằng ${MODEL} (${SIZE})...`);

  let done = 0;
  let failed = 0;
  await runPool(pending, 4, async (task) => {
    try {
      const bytes = await generateOne(apiKey, task.prompt);
      const ext = extensionFor(bytes);
      const target = path.join(OUT_DIR, `${task.file}.${ext}`);
      fs.writeFileSync(target, bytes);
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

await main();
