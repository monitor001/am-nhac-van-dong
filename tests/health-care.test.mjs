import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HEALTH_ACTIVITIES, SELF_CARE_ACTIVITIES, YOGA_POSES } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cardsDir = path.join(root, 'assets', 'cards');
const audioDir = path.join(root, 'assets', 'audio');
const comicDir = path.join(root, 'assets', 'comic');

const groups = ['dinh-duong', 'giac-ngu', 've-sinh', 'van-dong'];
assert.equal(HEALTH_ACTIVITIES.length, 12, 'Cần đúng 12 hoạt động Cơ thể khỏe');

const ids = new Set();
for (const activity of HEALTH_ACTIVITIES) {
  assert.ok(activity.id.startsWith('ck-'), `id phải bắt đầu bằng ck-: ${activity.id}`);
  assert.equal(ids.has(activity.id), false, `id trùng: ${activity.id}`);
  ids.add(activity.id);
  assert.ok(groups.includes(activity.group), `Nhóm không hợp lệ: ${activity.id}`);
  assert.ok(activity.title && activity.short && activity.guide, `Thiếu nội dung: ${activity.id}`);
  assert.equal(activity.steps.length, 3, `Mỗi hoạt động phải có 3 bước: ${activity.id}`);
  for (const step of activity.steps) {
    assert.ok(step.title && step.text, `Bước thiếu nội dung: ${activity.id}`);
  }

  for (const name of [activity.id, `${activity.id}-s1`, `${activity.id}-s2`, `${activity.id}-s3`]) {
    assert.ok(fs.existsSync(path.join(cardsDir, `${name}.jpg`)), `Thiếu ảnh: ${name}.jpg`);
    assert.ok(fs.existsSync(path.join(audioDir, `selfcare-${name}.mp3`)), `Thiếu audio: selfcare-${name}.mp3`);
  }
}

for (const group of groups) {
  assert.equal(HEALTH_ACTIVITIES.filter((activity) => activity.group === group).length, 3, `Nhóm ${group} phải có 3 hoạt động`);
}

const allActivities = [...YOGA_POSES, ...SELF_CARE_ACTIVITIES, ...HEALTH_ACTIVITIES];
assert.equal(allActivities.length, 30, 'Phải có đủ 30 bài tập & hoạt động để dựng truyện tranh');
for (const activity of allActivities) {
  assert.equal(activity.steps?.length, 3, `Mỗi truyện phải có bìa + 3 bước: ${activity.id}`);
  for (const name of [activity.id, `${activity.id}-s1`, `${activity.id}-s2`, `${activity.id}-s3`]) {
    assert.ok(fs.existsSync(path.join(comicDir, `${name}.jpg`)), `Thiếu ảnh truyện tranh: ${name}.jpg`);
  }
  for (const name of [`${activity.id}-s1b`, `${activity.id}-s2b`, `${activity.id}-s3b`]) {
    assert.ok(fs.existsSync(path.join(comicDir, `${name}.jpg`)), `Thiếu ảnh cận cảnh: ${name}.jpg`);
  }
  for (let page = 0; page < 8; page += 1) {
    assert.ok(
      fs.existsSync(path.join(root, 'assets', 'comic-pages', `${activity.id}-p${page}.webp`)),
      `Thiếu trang sách dọc: ${activity.id}-p${page}.webp`,
    );
  }
}
for (const name of ['comic-detail', 'comic-ending']) {
  assert.ok(fs.existsSync(path.join(audioDir, `${name}.mp3`)), `Thiếu audio dùng chung: ${name}.mp3`);
}

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.equal((html.match(/class="activity-section"/g) || []).length, 2, 'Tab chỉ được có 2 chủ đề');
assert.ok(!html.includes('health-section'), 'Không còn mục Cơ thể khỏe riêng');
assert.ok(html.includes('🌞 Thể dục'), 'Thiếu chủ đề Thể dục');
assert.ok(html.includes('🧸 Bé tự lập mỗi ngày'), 'Thiếu chủ đề Bé tự lập mỗi ngày');
assert.ok(html.includes('id="comicReader"'), 'Thiếu trình đọc truyện tranh toàn màn hình');
assert.ok(html.includes('Tập theo bước'), 'Thiếu nút chuyển sang tập theo bước');
assert.ok(fs.existsSync(path.join(root, 'vendor', 'page-flip.browser.js')), 'Thiếu engine lật trang StPageFlip');
const appJs = fs.readFileSync(path.join(root, 'src', 'app.js'), 'utf8');
assert.ok(appJs.includes('function openComic'), 'Thiếu chức năng mở truyện tranh');
assert.ok(appJs.includes('function buildComicBook'), 'Thiếu dựng sách lật trang');
assert.ok(appJs.includes('new PageFlip'), 'Thiếu engine lật trang StPageFlip');

console.log('✓ 30 bài tập/hoạt động: 2 chủ đề, truyện tranh nhiều trang, ảnh và giọng đọc hợp lệ.');
