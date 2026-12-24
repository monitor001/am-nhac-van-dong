// Tạo ảnh AI cho 9 hoạt động Bé Tự Lập (bìa + 3 bước) từ FLUX-1-schnell qua DeepInfra.
// Chạy: node scripts/generate-selfcare-images.mjs [--only <id>] [--force]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'cards');
const PROMPT_FILE = path.join(__dirname, 'selfcare-image-prompts.json');
const API_URL = 'https://api.deepinfra.com/v1/openai/images/generations';
const MODEL = 'black-forest-labs/FLUX-1-schnell';
const SIZE = '1024x768';

const STYLE = "Cute 3D cartoon children's illustration, soft rounded shapes, warm bright pastel colors, gentle shadows, clean simple composition, cheerful child-friendly mood, no text, no letters, no numbers, no speech bubbles, no watermark.";
const BEAR = 'a cute fluffy brown bear cub mascot with round ears, a cream muzzle, big friendly eyes and rosy cheeks, wearing a mint-green t-shirt and orange shorts';
const BEAR_DRESSING = 'a cute fluffy brown bear cub mascot with round ears, a cream muzzle, big friendly eyes and rosy cheeks, wearing orange shorts and a plain white undershirt';
const BATHROOM = 'a bright clean child-friendly bathroom with a small child-height sink, a wooden step stool, a round mirror, a cup with toothbrushes, soft pastel walls and a few plants';
const DINING = 'a bright sunny kitchen and dining corner with a low wooden table, a small chair, a colorful bowl and cup, a big window with soft morning light and plants in the background';
const BEDROOM = 'a bright sunny child bedroom with a low wooden bed, a small bench, soft pastel walls, a big window with morning light and a few toys on the floor';
const ENTRANCE = 'a bright sunny home entrance with a small wooden bench, a shoe rack, a woven mat by the door and a big window with soft morning light';
const PLAYROOM = 'a bright sunny playroom with a light wooden floor, a big window with soft morning light, and a few plants and wooden shelves in the background';
const BATHROOM_TOILET = 'a bright clean child-friendly bathroom with a small child-size toilet, a toilet-paper roll, a child-height sink, soft pastel walls and a small plant';
const OUTDOOR = 'a sunny safe backyard playground with soft green grass, a few trees, a low wooden fence, colorful flowers and a small wooden bench';
const art = (scene) => `The image shows ${scene}. ${STYLE}`;

const SELF_CARE = [
  {
    id: 'tl-rua-tay',
    cover: art(`${BEAR} standing at a small child-height sink in ${BATHROOM}, lathering both paws with soap and lots of soft bubbles, smiling, a clean towel nearby`),
    steps: [
      art(`${BEAR} in ${BATHROOM}, turning up the sleeves and reaching to open the faucet, water running gently into the sink`),
      art(`${BEAR} at the sink in ${BATHROOM}, lathering soap on both paws and scrubbing palms and between the fingers, lots of bubbles`),
      art(`${BEAR} at the sink in ${BATHROOM}, rinsing both paws under running water and drying them with a small clean towel, proud smile`),
    ],
  },
  {
    id: 'tl-danh-rang',
    cover: art(`${BEAR} standing at the sink in ${BATHROOM}, brushing teeth with a colorful toothbrush and a little foam, holding a small cup, happy eyes`),
    steps: [
      art(`${BEAR} in ${BATHROOM}, putting a small amount of toothpaste on a colorful toothbrush, holding a cup of water ready`),
      art(`${BEAR} in ${BATHROOM}, brushing teeth gently in small circles with a little foam, focused and happy`),
      art(`${BEAR} in ${BATHROOM}, rinsing the mouth with a cup of water and placing the toothbrush in the holder, proud clean smile`),
    ],
  },
  {
    id: 'tl-rua-mat',
    cover: art(`${BEAR} leaning over the sink in ${BATHROOM}, gently washing the face with a small soft towel, fresh water drops, cheerful`),
    steps: [
      art(`${BEAR} in ${BATHROOM}, wetting a small soft towel under the running faucet`),
      art(`${BEAR} in ${BATHROOM}, gently wiping the face with the damp towel: eyes, nose, mouth and cheeks, calm expression`),
      art(`${BEAR} in ${BATHROOM}, wringing the small towel and hanging it neatly on a hook, tidy and proud`),
    ],
  },
  {
    id: 'tl-xuc-com',
    cover: art(`${BEAR} sitting on a small chair at the low wooden table in ${DINING}, holding a colorful bowl with one paw and a spoon with the other, eating rice happily`),
    steps: [
      art(`${BEAR} sitting upright at the low wooden table in ${DINING}, one paw holding the bowl and the other holding the spoon, ready to eat`),
      art(`${BEAR} in ${DINING}, scooping a small spoonful of rice from the bowl, careful and focused`),
      art(`${BEAR} in ${DINING}, bringing the spoon to the mouth carefully and chewing, then placing the spoon in the bowl, satisfied smile`),
    ],
  },
  {
    id: 'tl-uong-nuoc',
    cover: art(`${BEAR} sitting at the low wooden table in ${DINING}, holding a colorful cup with both paws and drinking water calmly`),
    steps: [
      art(`${BEAR} in ${DINING}, holding a colorful cup with both paws at the table`),
      art(`${BEAR} in ${DINING}, pouring water from a small child-size pitcher into the cup, careful and concentrated`),
      art(`${BEAR} in ${DINING}, placing the small pitcher back on the table and holding the cup with both paws, proud smile`),
    ],
  },
  {
    id: 'tl-mac-ao',
    cover: art(`${BEAR_DRESSING} standing in ${BEDROOM}, putting a mint-green t-shirt on, one arm through a sleeve, cheerful`),
    steps: [
      art(`${BEAR_DRESSING} in ${BEDROOM}, holding a mint-green t-shirt and finding the sleeve, sliding one arm inside`),
      art(`${BEAR_DRESSING} in ${BEDROOM}, sliding the other arm into the sleeve and pulling the mint-green t-shirt down`),
      art(`${BEAR_DRESSING} now wearing the mint-green t-shirt in ${BEDROOM}, smoothing the shirt and smiling proudly`),
    ],
  },
  {
    id: 'tl-xo-dep',
    cover: art(`${BEAR} sitting on the small wooden bench in ${ENTRANCE}, putting on a pair of cute colorful sandals, smiling`),
    steps: [
      art(`${BEAR} in ${ENTRANCE}, placing a pair of cute colorful sandals side by side on the woven mat and looking at them`),
      art(`${BEAR} in ${ENTRANCE}, sitting on the bench and lining up the left and right sandals with both feet`),
      art(`${BEAR} in ${ENTRANCE}, sliding both feet into the sandals and fastening the straps, standing proudly`),
    ],
  },
  {
    id: 'tl-cat-do',
    cover: art(`${BEAR} in ${PLAYROOM}, putting colorful toys into a woven basket, tidy and cheerful`),
    steps: [
      art(`${BEAR} in ${PLAYROOM}, carrying a small stack of books to a low wooden shelf and placing them neatly`),
      art(`${BEAR} in ${PLAYROOM}, putting small colorful toys into a storage box`),
      art(`${BEAR} in ${PLAYROOM}, placing a colorful ball into the woven basket and smiling at the tidy play corner`),
    ],
  },
  {
    id: 'tl-ve-sinh',
    cover: art(`${BEAR} standing next to a small child-size toilet in ${BATHROOM_TOILET}, fully dressed, smiling confidently and showing the clean bathroom`),
    steps: [
      art(`${BEAR} standing at the open bathroom door in ${BATHROOM_TOILET}, raising one paw to speak with a gentle adult bear parent listening nearby`),
      art(`${BEAR} in ${BATHROOM_TOILET}, pressing the flush button on the small child-size toilet, fully dressed, clean and proud`),
      art(`${BEAR} in ${BATHROOM_TOILET}, washing both paws with soap and running water at the child-height sink, happy clean smile`),
    ],
  },
];

// 12 hoạt động "Cơ thể khỏe – Con tự chăm mình" (dinh dưỡng, giấc ngủ, vệ sinh, vận động).
const HEALTH_CARE = [
  {
    id: 'ck-an-da-dang',
    cover: art(`${BEAR} sitting at the low wooden table in ${DINING}, in front of a colorful plate with leafy greens, rice, egg and fruit, smiling and ready to eat`),
    steps: [
      art(`${BEAR} in ${DINING}, choosing a green vegetable and a bright fruit from a small basket on the table`),
      art(`${BEAR} in ${DINING}, adding a spoonful of egg and rice to the colorful plate`),
      art(`${BEAR} in ${DINING}, eating happily from the colorful plate with a small spoon and a cup of water nearby`),
    ],
  },
  {
    id: 'ck-uong-du-nuoc',
    cover: art(`${BEAR} in ${DINING}, holding a colorful cup of water with both paws and drinking calmly, smiling`),
    steps: [
      art(`${BEAR} in ${DINING}, gently touching the throat and noticing thirst after playing, a cup nearby`),
      art(`${BEAR} in ${DINING}, pouring clean water from a small child-size pitcher into a colorful cup`),
      art(`${BEAR} in ${DINING}, drinking water slowly from the colorful cup, calm and refreshed`),
    ],
  },
  {
    id: 'ck-bua-sang',
    cover: art(`${BEAR} sitting at the low wooden table in ${DINING} for breakfast, with bread, a small bowl of egg, fruit and a glass of water`),
    steps: [
      art(`${BEAR} in ${DINING}, choosing bread, a small bowl of egg and a bright fruit for breakfast`),
      art(`${BEAR} in ${DINING}, washing paws at the small sink then placing a bowl and spoon on the table`),
      art(`${BEAR} in ${DINING}, sitting upright and eating breakfast happily at the low wooden table`),
    ],
  },
  {
    id: 'ck-ngu-ngon',
    cover: art(`${BEAR} in ${BEDROOM} at bedtime, wearing soft pajamas, sitting on the low wooden bed with a storybook and a warm little lamp`),
    steps: [
      art(`${BEAR} in ${BATHROOM}, brushing teeth and washing the face before bedtime, calm and sleepy`),
      art(`${BEAR} in ${BEDROOM}, reading a picture book on the low wooden bed under a warm lamp`),
      art(`${BEAR} in ${BEDROOM}, lying peacefully on the bed with eyes closed, lights dimmed, gentle moonlight`),
    ],
  },
  {
    id: 'ck-ngu-du-giac',
    cover: art(`${BEAR} in ${BEDROOM} at night, sleeping peacefully in the low wooden bed with a soft blanket, a small clock nearby`),
    steps: [
      art(`${BEAR} in ${BEDROOM}, pointing at a small clock and getting ready for bedtime at the agreed hour`),
      art(`${BEAR} in ${BEDROOM}, putting a tablet on a shelf and turning off the screen, a paper book nearby`),
      art(`${BEAR} in ${BEDROOM}, sleeping deeply under a soft blanket, calm and cozy`),
    ],
  },
  {
    id: 'ck-thuc-day-vui',
    cover: art(`${BEAR} in ${BEDROOM} in the morning, waking up with a big stretch in the low wooden bed, sunlight coming through the window`),
    steps: [
      art(`${BEAR} in ${BEDROOM}, stretching both arms high and opening the curtains to let the sunlight in`),
      art(`${BEAR} in ${BATHROOM}, washing the face and brushing teeth, looking bright and awake`),
      art(`${BEAR} in ${DINING}, eating breakfast with a small backpack waiting nearby`),
    ],
  },
  {
    id: 'ck-che-mieng',
    cover: art(`${BEAR} in ${PLAYROOM}, covering the nose and mouth with a tissue while sneezing, turning away politely`),
    steps: [
      art(`${BEAR} in ${PLAYROOM}, taking a soft tissue from a small box`),
      art(`${BEAR} in ${PLAYROOM}, sneezing into the tissue with the mouth and nose covered, turned politely to the side`),
      art(`${BEAR} in ${BATHROOM}, dropping the tissue into the trash bin and washing both paws with soap`),
    ],
  },
  {
    id: 'ck-tam-sach',
    cover: art(`${BEAR} in ${BATHROOM}, bath time with a soft towel, clean clothes and gentle bubbles, smiling`),
    steps: [
      art(`${BEAR} in ${BEDROOM}, choosing a clean towel and clean clothes before bath time`),
      art(`${BEAR} in ${BATHROOM}, washing carefully with gentle soap and clean water, bubbles around`),
      art(`${BEAR} in ${BEDROOM}, drying hair and feet with a soft towel and putting on clean clothes`),
    ],
  },
  {
    id: 'ck-rua-rau',
    cover: art(`${BEAR} in ${DINING}, washing fresh leafy greens and bright fruit at the sink with clean water`),
    steps: [
      art(`${BEAR} in ${BATHROOM}, washing both paws with soap before helping in the kitchen`),
      art(`${BEAR} in ${DINING}, rinsing each leafy green and fruit under clean running water`),
      art(`${BEAR} in ${DINING}, putting washed greens in a colander and fruit on a clean plate, proud smile`),
    ],
  },
  {
    id: 'ck-van-dong-ngoai-troi',
    cover: art(`${BEAR} in ${OUTDOOR}, wearing a sun hat and comfortable clothes, running and jumping happily on the safe grassy yard`),
    steps: [
      art(`${BEAR} in ${OUTDOOR}, wearing a sun hat and comfortable shoes, ready to play outside`),
      art(`${BEAR} in ${OUTDOOR}, jogging and jumping happily across the soft green grass`),
      art(`${BEAR} in ${OUTDOOR}, resting on the small wooden bench, drinking water and wiping sweat with a towel`),
    ],
  },
  {
    id: 'ck-thang-bang',
    cover: art(`${BEAR} in ${PLAYROOM}, standing on one foot with both arms out to keep balance, cheerful and focused`),
    steps: [
      art(`${BEAR} in ${PLAYROOM}, standing on one foot with arms spread wide for balance`),
      art(`${BEAR} in ${PLAYROOM}, walking slowly along a straight line on the floor, looking ahead`),
      art(`${BEAR} in ${PLAYROOM}, switching feet and walking along the line again, smiling`),
    ],
  },
  {
    id: 'ck-vuon-vai',
    cover: art(`${BEAR} in ${PLAYROOM} in the morning, stretching both arms high overhead, happy and awake`),
    steps: [
      art(`${BEAR} in ${PLAYROOM}, standing tall and stretching both arms high overhead`),
      art(`${BEAR} in ${PLAYROOM}, rolling both shoulders gently forward and backward`),
      art(`${BEAR} in ${PLAYROOM}, lowering the arms and breathing slowly with a calm smile`),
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
  const setIndex = args.indexOf('--set');
  const set = setIndex >= 0 ? args[setIndex + 1] : 'selfcare';
  const source = set === 'health' ? HEALTH_CARE : SELF_CARE;
  const promptFile = set === 'health'
    ? path.join(__dirname, 'health-image-prompts.json')
    : PROMPT_FILE;
  const force = args.includes('--force');

  const apiKey = process.env.DEEPINFRA_API_KEY || readCredential('DEEPINFRA_API_KEY');
  if (!apiKey) {
    console.error('Thiếu DEEPINFRA_API_KEY trong biến môi trường hoặc ~/.dsh/.credentials.yaml');
    process.exitCode = 1;
    return;
  }

  const selected = source.filter(activity => !only || only.has(activity.id));
  const tasks = [];
  for (const activity of selected) {
    tasks.push({ file: activity.id, prompt: activity.cover });
    activity.steps.forEach((prompt, index) => {
      tasks.push({ file: `${activity.id}-s${index + 1}`, prompt });
    });
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(
    promptFile,
    JSON.stringify(source.map(activity => ({
      id: activity.id,
      cover: activity.cover,
      steps: activity.steps,
    })), null, 2) + '\n',
    'utf8',
  );

  const pending = tasks.filter(task => {
    if (force) return true;
    return !fs.existsSync(path.join(OUT_DIR, `${task.file}.jpg`))
      && !fs.existsSync(path.join(OUT_DIR, `${task.file}.png`));
  });
  console.log(`Tạo ${pending.length}/${tasks.length} ảnh ${set === 'health' ? 'Cơ thể khỏe' : 'tự lập'} bằng ${MODEL} (${SIZE})...`);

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
