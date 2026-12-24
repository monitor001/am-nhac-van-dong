import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HEALTH_ACTIVITIES } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cardsDir = path.join(root, 'assets', 'cards');
const audioDir = path.join(root, 'assets', 'audio');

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

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.equal((html.match(/class="activity-section"/g) || []).length, 2, 'Tab chỉ được có 2 chủ đề');
assert.ok(!html.includes('health-section'), 'Không còn mục Cơ thể khỏe riêng');
assert.ok(html.includes('🌞 Thể dục'), 'Thiếu chủ đề Thể dục');
assert.ok(html.includes('🧸 Bé tự lập mỗi ngày'), 'Thiếu chủ đề Bé tự lập mỗi ngày');

console.log('✓ Cơ thể khỏe: 12 hoạt động đã gộp vào 2 chủ đề, 48 ảnh và 48 file giọng đọc hợp lệ.');
