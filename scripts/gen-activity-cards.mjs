// Sinh bộ thẻ minh họa SVG cho 9 bài thể dục và 9 hoạt động Bé Tự Lập.
// Chạy: node scripts/gen-activity-cards.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', 'assets', 'cards');
fs.mkdirSync(OUT_DIR, { recursive: true });

const FUR = '#C68B59';
const FUR_DARK = '#A96E44';
const MUZZLE = '#FBE7D2';
const NOSE = '#4B2E1E';
const HIP_L = [-22, -18];
const HIP_R = [22, -18];
const SH_L = [-38, -96];
const SH_R = [38, -96];

const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(label, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360" role="img" aria-label="${esc(label)}">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#DBEAFE"/><stop offset="1" stop-color="#FEF3C7"/>
  </linearGradient>
  <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#86EFAC"/><stop offset="1" stop-color="#4ADE80"/>
  </linearGradient>
  <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#BBF7D0"/><stop offset="1" stop-color="#86EFAC"/>
  </linearGradient>
  <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#FEF08A" stop-opacity=".85"/><stop offset="1" stop-color="#FEF08A" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="bubble" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#E0F2FE"/><stop offset=".55" stop-color="#7DD3FC"/><stop offset="1" stop-color="#0284C7"/>
  </linearGradient>
  <marker id="arrowOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0 0 L10 5 L0 10 Z" fill="#F97316"/>
  </marker>
  <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0 0 L10 5 L0 10 Z" fill="#3B82F6"/>
  </marker>
  <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0 0 L10 5 L0 10 Z" fill="#16A34A"/>
  </marker>
</defs>
${body}
</svg>`;
}

const sparkle = (x, y, r = 9, c = '#FDE047', o = 1) => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${c}" opacity="${o}"/>`;

const cloud = (x, y, s = 1, o = 0.95) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="0" rx="34" ry="14" fill="#fff"/><ellipse cx="-20" cy="4" rx="22" ry="11" fill="#fff"/><ellipse cx="22" cy="5" rx="24" ry="12" fill="#fff"/></g>`;

const sunShape = (x, y, r = 27) => `<g><circle cx="${x}" cy="${y}" r="${r + 30}" fill="url(#sunGlow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FDE047"/><g stroke="#FACC15" stroke-width="4" stroke-linecap="round"><path d="M${x} ${y - r - 12}v-10"/><path d="M${x} ${y + r + 12}v10"/><path d="M${x - r - 12} ${y}h-10"/><path d="M${x + r + 12} ${y}h10"/><path d="M${x - r - 8} ${y - r - 8}l-7 -7"/><path d="M${x + r + 8} ${y + r + 8}l7 7"/><path d="M${x + r + 8} ${y - r - 8}l7 -7"/><path d="M${x - r - 8} ${y + r + 8}l-7 7"/></g></g>`;

const flower = (x, y, c = '#F472B6') => `<g transform="translate(${x} ${y})"><path d="M0 0v-16" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/><g fill="${c}"><circle cx="0" cy="-25" r="4.5"/><circle cx="-7" cy="-20" r="4.5"/><circle cx="7" cy="-20" r="4.5"/><circle cx="-5" cy="-29" r="4.5"/><circle cx="5" cy="-29" r="4.5"/></g><circle cx="0" cy="-24" r="3.2" fill="#FDE047"/></g>`;

function parkBg({ sunX = 390, sunY = 64, sun = true, sky = true } = {}) {
  return `${sky ? '<rect width="480" height="360" fill="url(#sky)"/>' : ''}
${sun ? sunShape(sunX, sunY) : ''}
${cloud(76, 72, 0.95)}${cloud(214, 46, 0.78)}${cloud(424, 100, 0.72)}
<path d="M0 262 Q 90 210 190 248 T 360 240 T 480 255 V360 H0Z" fill="#A7F3D0" opacity=".85"/>
<path d="M0 288 Q 120 262 250 286 T 480 280 V360 H0Z" fill="url(#hill)"/>
<rect y="306" width="480" height="54" fill="url(#grass)"/>
${flower(40, 352, '#F472B6')}${flower(448, 350, '#60A5FA')}${flower(410, 355, '#FDE047')}
<g fill="#fff" opacity=".55"><circle cx="220" cy="330" r="3"/><circle cx="255" cy="345" r="2"/><circle cx="330" cy="322" r="2.5"/></g>`;
}

function roomBg(wall1, wall2, floor1, floor2) {
  return `<defs>
  <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wall1}"/><stop offset="1" stop-color="${wall2}"/></linearGradient>
  <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${floor1}"/><stop offset="1" stop-color="${floor2}"/></linearGradient>
</defs>
<rect width="480" height="360" fill="url(#wallGrad)"/>
<g fill="#fff" opacity=".28"><circle cx="60" cy="50" r="5"/><circle cx="120" cy="90" r="3"/><circle cx="340" cy="42" r="4"/><circle cx="420" cy="84" r="3"/><circle cx="452" cy="38" r="5"/></g>
<rect y="258" width="480" height="102" fill="url(#floorGrad)"/>
<g stroke="#fff" stroke-opacity=".55" stroke-width="2"><path d="M0 258H480"/><path d="M0 302H480"/><path d="M0 338H480"/><path d="M60 258V360"/><path d="M120 258V360"/><path d="M180 258V360"/><path d="M240 258V360"/><path d="M300 258V360"/><path d="M360 258V360"/><path d="M420 258V360"/></g>`;
}

function mirror(x, y, r = 42) {
  return `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="#FDBA74"/><circle cx="${x}" cy="${y}" r="${r}" fill="#E0F2FE" stroke="#fff" stroke-width="4"/><path d="M${x - r * 0.45} ${y - r * 0.35} q ${r * 0.2} -${r * 0.35} ${r * 0.55} -${r * 0.4}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>`;
}

function sinkCounter(x = 280) {
  return `<g>
    <rect x="${x}" y="230" width="200" height="16" rx="8" fill="#E2E8F0"/>
    <ellipse cx="${x + 92}" cy="231" rx="58" ry="11" fill="#BAE6FD" stroke="#fff" stroke-width="3"/>
    <rect x="${x + 10}" y="246" width="180" height="92" rx="10" fill="#FBCFE8"/>
    <path d="M${x + 100} 246V338" stroke="#F9A8D4" stroke-width="3"/>
    <circle cx="${x + 86}" cy="290" r="4" fill="#BE185D"/><circle cx="${x + 114}" cy="290" r="4" fill="#BE185D"/>
    <path d="M${x + 70} 230 v-44 q0 -16 16 -16 h12 q10 0 10 10 v12" fill="none" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>
    <path d="M${x + 108} 182 v-8" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>
    <rect x="${x + 150}" y="204" width="22" height="26" rx="7" fill="#F472B6"/>
    <rect x="${x + 158}" y="198" width="6" height="8" rx="3" fill="#FDE047"/>
  </g>`;
}

function hangingShirt(x, y, color, tilt = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${tilt})">
    <path d="M0 0 l-30 12 M0 0 l30 12 M0 -8 v8" stroke="#A16207" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M-18 12 q 18 -8 36 0 l 10 16 l -12 6 l -2 -8 v 34 l -28 0 v -34 l -2 8 l -12 -6 z" fill="${color}" stroke="#fff" stroke-width="2"/>
  </g>`;
}

function hand(cx, cy, r = 10) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${FUR}"/>`;
}

function limb(start, end, ctrl, width, color) {
  const c = ctrl || [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
  return `<path d="M${start[0]} ${start[1]} Q${c[0]} ${c[1]} ${end[0]} ${end[1]}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
}

function foot(end, side, shoe) {
  return `<g transform="translate(${end[0]} ${end[1]}) rotate(${side * -8})"><ellipse cx="0" cy="0" rx="15" ry="9" fill="${shoe}"/><ellipse cx="0" cy="4" rx="12" ry="3.5" fill="#fff" opacity=".4"/></g>`;
}

function headSvg(dx, dy, eyes, face, shirt) {
  const eyeSvg = eyes === 'closed'
    ? `<path d="M-25 -159 q 8 7 16 0" fill="none" stroke="${NOSE}" stroke-width="3" stroke-linecap="round"/><path d="M9 -159 q 8 7 16 0" fill="none" stroke="${NOSE}" stroke-width="3" stroke-linecap="round"/>`
    : `<ellipse cx="-17" cy="-158" rx="4.6" ry="6" fill="${NOSE}"/><ellipse cx="17" cy="-158" rx="4.6" ry="6" fill="${NOSE}"/><circle cx="-18.5" cy="-160" r="1.7" fill="#fff"/><circle cx="15.5" cy="-160" r="1.7" fill="#fff"/>`;
  let mouthSvg = `<path d="M-9 -129 Q0 -120 9 -129" fill="none" stroke="${NOSE}" stroke-width="2.6" stroke-linecap="round"/>`;
  if (face === 'open') mouthSvg = `<ellipse cx="0" cy="-125" rx="6" ry="5.2" fill="#8B3A2E"/><ellipse cx="0" cy="-122" rx="3.4" ry="2" fill="#FCA5A5"/>`;
  if (face === 'blow') mouthSvg = `<circle cx="0" cy="-128" r="3.4" fill="#8B3A2E"/>`;
  if (face === 'calm') mouthSvg = `<path d="M-6 -127 Q0 -123 6 -127" fill="none" stroke="${NOSE}" stroke-width="2.4" stroke-linecap="round"/>`;
  return `<g transform="translate(${dx} ${dy})">
    <circle cx="-34" cy="-184" r="17" fill="${FUR}"/><circle cx="-34" cy="-184" r="9" fill="#F3C4A4"/>
    <circle cx="34" cy="-184" r="17" fill="${FUR}"/><circle cx="34" cy="-184" r="9" fill="#F3C4A4"/>
    <circle cx="0" cy="-150" r="48" fill="${FUR}"/>
    <path d="M-8 -199 q 6 -12 15 -8 q -5 4 -3 10" fill="${FUR_DARK}" opacity=".85"/>
    <ellipse cx="0" cy="-133" rx="26" ry="20" fill="${MUZZLE}"/>
    <ellipse cx="0" cy="-143" rx="7" ry="5" fill="${NOSE}"/>
    ${eyeSvg}
    <path d="M0 -138 q 0 8 -7 10 M0 -138 q 0 8 7 10" fill="none" stroke="${NOSE}" stroke-width="2.2" stroke-linecap="round"/>
    ${mouthSvg}
    <circle cx="-30" cy="-138" r="8" fill="#F472B6" opacity=".32"/><circle cx="30" cy="-138" r="8" fill="#F472B6" opacity=".32"/>
    <path d="M-22 -114 q 22 14 44 0" fill="none" stroke="${shirt}" stroke-width="9" stroke-linecap="round" opacity=".9"/>
  </g>`;
}

function bear(o = {}) {
  const {
    cx = 240, cy = 292, s = 1, rot = 0, shirt = '#F472B6',
    armL = [-58, -48], armR = [58, -48], armLCtrl = null, armRCtrl = null,
    legL = [-25, 42], legR = [25, 42], legLCtrl = null, legRCtrl = null,
    eyes = 'open', face = 'smile', headDx = 0, headDy = 0, legsFront = false,
    shoe = '#F59E0B', shadow = true, shadowY = null, shadowRx = 50,
  } = o;
  const shadowSvg = shadow ? `<ellipse cx="${cx}" cy="${shadowY ?? cy + 46}" rx="${shadowRx}" ry="11" fill="#0F172A" opacity=".12"/>` : '';
  const legsSvg = limb(HIP_L, legL, legLCtrl, 20, FUR) + limb(HIP_R, legR, legRCtrl, 20, FUR) + foot(legL, -1, shoe) + foot(legR, 1, shoe);
  const armsSvg = limb(SH_L, armL, armLCtrl, 16, FUR) + limb(SH_R, armR, armRCtrl, 16, FUR)
    + `<circle cx="${SH_L[0]}" cy="${SH_L[1]}" r="11" fill="${shirt}"/><circle cx="${SH_R[0]}" cy="${SH_R[1]}" r="11" fill="${shirt}"/>`
    + `<circle cx="${armL[0]}" cy="${armL[1]}" r="10" fill="${FUR}"/><circle cx="${armR[0]}" cy="${armR[1]}" r="10" fill="${FUR}"/>`;
  const torso = `<rect x="-44" y="-120" width="88" height="106" rx="36" fill="${shirt}"/><path d="M-36 -70 Q0 -56 36 -70" fill="none" stroke="#fff" stroke-width="7" opacity=".18" stroke-linecap="round"/>`;
  return `${shadowSvg}<g transform="translate(${cx} ${cy}) scale(${s}) rotate(${rot})">
    ${legsFront ? '' : legsSvg}
    ${torso}
    ${headSvg(headDx, headDy, eyes, face, shirt)}
    ${legsFront ? legsSvg : ''}
    ${armsSvg}
  </g>`;
}

function pinwheel(x, y) {
  const petals = [['#F472B6', 0], ['#60A5FA', 90], ['#FBBF24', 180], ['#34D399', 270]]
    .map(([c, a]) => `<path d="M0 0 Q 26 -12 32 6 Q 15 5 0 0Z" fill="${c}" transform="rotate(${a})"/>`).join('');
  return `<line x1="${x}" y1="${y + 8}" x2="${x}" y2="336" stroke="#B45309" stroke-width="5" stroke-linecap="round"/><g transform="translate(${x} ${y})">${petals}<circle r="7" fill="#fff"/><circle r="3" fill="#FDE047"/></g>`;
}

function star5(x, y, r, c) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<path d="M${pts.join(' L')}Z" fill="${c}"/>`;
}

function toothIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle r="40" fill="#E0F2FE" stroke="#fff" stroke-width="6"/>
    <path d="M-18 -14 C -18 -28 -6 -30 0 -22 C 6 -30 18 -28 18 -14 C 18 0 12 8 9 22 C 7 30 0 28 0 18 C 0 28 -7 30 -9 22 C -12 8 -18 0 -18 -14Z" fill="#fff" stroke="#93C5FD" stroke-width="4"/>
    ${sparkle(24, -24, 7, '#FDE047')}${sparkle(-26, 10, 5, '#F472B6')}
  </g>`;
}

function sandal(x, y, rot = 0, sole = '#F59E0B') {
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse cx="0" cy="0" rx="24" ry="11" fill="${sole}"/><path d="M-12 -7 q 12 -8 24 0 M-2 -10 v14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
}

function table(x, y, w = 340, h = 14, c = '#FED7AA') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}"/><rect x="${x + 22}" y="${y + h}" width="18" height="120" fill="#FDBA74"/><rect x="${x + w - 40}" y="${y + h}" width="18" height="120" fill="#FDBA74"/>`;
}

const SCENES = {
  'td-vuon-tho': () => wrap('Bé Gấu hít thở và thổi chiếc chong chóng bay', `${parkBg({ sunX: 84, sunY: 68 })}
    <g fill="none" stroke="#93C5FD" stroke-width="5" stroke-linecap="round" opacity=".9">
      <path d="M236 160 q 30 -16 58 -2"/><path d="M238 178 q 38 8 78 -4"/><path d="M242 194 q 30 14 62 8"/>
    </g>
    ${pinwheel(356, 162)}
    ${bear({ cx: 190, cy: 292, shirt: '#F472B6', armL: [-18, -140], armR: [22, -140], armLCtrl: [-62, -118], armRCtrl: [62, -120], eyes: 'closed', face: 'blow' })}
    ${sparkle(408, 120, 8, '#FDE047')}${sparkle(318, 96, 6, '#F9A8D4')}
  `),

  'td-tay-cao': () => wrap('Bé Gấu vươn hai tay lên cao', `${parkBg({ sunX: 396, sunY: 58 })}
    ${bear({ cx: 240, cy: 292, shirt: '#F97316', armL: [-54, -248], armR: [54, -248], armLCtrl: [-46, -188], armRCtrl: [46, -188], face: 'open' })}
    ${sparkle(180, 52, 10, '#FDE047')}${sparkle(304, 48, 9, '#FDE047')}${sparkle(240, 26, 7, '#F9A8D4')}
    <g fill="none" stroke="#F97316" stroke-width="4" stroke-linecap="round" opacity=".75">
      <path d="M120 160 q -14 -40 4 -74" marker-end="url(#arrowOrange)"/><path d="M360 160 q 14 -40 -4 -74" marker-end="url(#arrowOrange)"/>
    </g>
  `),

  'td-xoay-vai': () => wrap('Bé Gấu đặt tay lên vai và xoay tròn', `${parkBg({ sunX: 392, sunY: 60 })}
    ${bear({ cx: 240, cy: 292, shirt: '#0EA5E9', armL: [-34, -108], armR: [34, -108], armLCtrl: [-84, -132], armRCtrl: [84, -132], face: 'smile' })}
    <g fill="none" stroke="#F97316" stroke-width="5" stroke-linecap="round" marker-end="url(#arrowOrange)">
      <path d="M154 112 q -32 22 -24 62"/><path d="M326 112 q 32 22 24 62"/>
    </g>
    <g fill="none" stroke="#3B82F6" stroke-width="4" stroke-linecap="round" marker-end="url(#arrowBlue)" opacity=".8">
      <path d="M178 86 q -24 10 -24 32"/><path d="M302 86 q 24 10 24 32"/>
    </g>
  `),

  'td-nghieng-luon': () => wrap('Bé Gấu chống hông nghiêng người sang hai bên', `${parkBg({ sunX: 82, sunY: 64 })}
    ${bear({ cx: 240, cy: 292, rot: -6, shirt: '#EC4899', armL: [-44, -54], armR: [44, -54], armLCtrl: [-78, -86], armRCtrl: [78, -86], face: 'smile' })}
    <g fill="none" stroke="#F97316" stroke-width="5" stroke-linecap="round" marker-end="url(#arrowOrange)">
      <path d="M118 158 q -20 38 4 78"/><path d="M362 158 q 20 38 -4 78"/>
    </g>
    <g fill="none" stroke="#3B82F6" stroke-width="4" stroke-linecap="round" opacity=".75" stroke-dasharray="8 9">
      <path d="M96 178 q 22 30 12 64"/><path d="M384 178 q -22 30 -12 64"/>
    </g>
  `),

  'td-cui-gap': () => wrap('Bé Gấu cúi người chạm đầu gối', `${parkBg({ sunX: 394, sunY: 62 })}
    <path d="M156 104 q 84 -36 168 0" fill="none" stroke="#3B82F6" stroke-width="5" stroke-linecap="round" stroke-dasharray="11 10" marker-end="url(#arrowBlue)" opacity=".85"/>
    ${bear({ cx: 240, cy: 292, shirt: '#22C55E', headDy: 44, armL: [-30, -18], armR: [30, -18], armLCtrl: [-62, -52], armRCtrl: [62, -52], eyes: 'closed', face: 'calm' })}
    ${sparkle(388, 226, 7, '#FDE047')}${sparkle(92, 232, 6, '#F9A8D4')}
  `),

  'td-giam-chan': () => wrap('Bé Gấu giậm chân tại chỗ nhịp một hai', `${parkBg({ sunX: 388, sunY: 66 })}
    <text x="108" y="118" font-size="34" font-weight="700" fill="#EC4899" font-family="Georgia, serif">♪</text>
    <text x="142" y="164" font-size="24" font-weight="700" fill="#F97316" font-family="Georgia, serif">♫</text>
    <text x="72" y="182" font-size="22" font-weight="700" fill="#3B82F6" font-family="Georgia, serif">♪</text>
    ${bear({ cx: 240, cy: 292, shirt: '#8B5CF6', legL: [-32, 12], legLCtrl: [-48, -26], armL: [-64, -72], armR: [62, -48], armLCtrl: [-78, -64], armRCtrl: [72, -44], face: 'open' })}
    <g fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round" opacity=".85">
      <path d="M160 292 q 14 -8 28 -2"/><path d="M156 306 q 14 -8 28 -2"/><path d="M306 250 q 16 4 30 0"/>
    </g>
  `),

  'td-bat-nhay': () => wrap('Bé Gấu bật nhảy vui khỏe', `${parkBg({ sunX: 398, sunY: 62 })}
    ${star5(78, 88, 20, '#FDE047')}${star5(428, 150, 14, '#F472B6')}${star5(118, 200, 11, '#60A5FA')}
    ${sparkle(330, 64, 9, '#FDE047')}${sparkle(160, 70, 7, '#34D399')}
    <g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85">
      <path d="M190 84 l-6 -20"/><path d="M290 84 l6 -20"/><path d="M240 60 v-18"/>
    </g>
    ${bear({ cx: 240, cy: 246, shirt: '#F43F5E', legL: [-38, 18], legR: [38, 18], legLCtrl: [-50, -4], legRCtrl: [50, -4], armL: [-56, -188], armR: [56, -188], armLCtrl: [-52, -150], armRCtrl: [52, -150], face: 'open', shadowY: 334, shadowRx: 30 })}
    <g fill="none" stroke="#F97316" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M214 286 q 26 10 52 0"/><path d="M222 300 q 18 6 36 0"/></g>
    ${sparkle(128, 260, 9, '#FDE047')}${sparkle(356, 270, 8, '#F9A8D4')}
  `),

  'td-tha-long': () => wrap('Bé Gấu thả lỏng và hít thở nhẹ nhàng', `${parkBg({ sunX: 80, sunY: 66 })}
    <g fill="none" stroke="#FDE68A" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M300 150 q 34 -22 70 -6"/><path d="M286 176 q 42 18 86 -6"/></g>
    <g fill="#86EFAC"><path d="M120 132 q 20 -14 34 2 q -20 14 -34 -2Z"/><path d="M366 108 q 18 -12 30 2 q -18 12 -30 -2Z" fill="#FDE047"/><path d="M404 196 q 16 -10 28 2 q -16 10 -28 -2Z" fill="#FDBA74"/></g>
    ${bear({ cx: 240, cy: 292, rot: 4, shirt: '#14B8A6', armL: [-58, -40], armR: [58, -40], armLCtrl: [-64, -74], armRCtrl: [64, -74], eyes: 'closed', face: 'calm' })}
    ${sparkle(144, 250, 7, '#FDE047')}${sparkle(366, 240, 6, '#F9A8D4')}
  `),

  'td-tap-tho-bong': () => wrap('Bé Gấu ngồi thở chậm cùng bong bóng xanh', `${parkBg({ sunX: 86, sunY: 62 })}
    <g>
      <circle cx="352" cy="126" r="50" fill="url(#bubble)" opacity=".92"/>
      <ellipse cx="334" cy="106" rx="15" ry="9" fill="#fff" opacity=".65" transform="rotate(-28 334 106)"/>
      <circle cx="306" cy="76" r="10" fill="#BAE6FD" opacity=".8"/><circle cx="400" cy="78" r="7" fill="#BAE6FD" opacity=".8"/><circle cx="322" cy="196" r="6" fill="#BAE6FD" opacity=".8"/><circle cx="398" cy="196" r="9" fill="#BAE6FD" opacity=".7"/>
    </g>
    ${bear({ cx: 222, cy: 300, shirt: '#60A5FA', legsFront: true, legL: [-36, 38], legR: [36, 38], legLCtrl: [-60, 16], legRCtrl: [60, 16], armL: [-46, -30], armR: [46, -30], armLCtrl: [-64, -62], armRCtrl: [64, -62], eyes: 'closed', face: 'calm' })}
    ${sparkle(360, 210, 8, '#FDE047')}${sparkle(286, 238, 7, '#F9A8D4')}
  `),

  'tl-rua-tay': () => wrap('Bé Gấu rửa tay bằng xà phòng tại bồn rửa', `${roomBg('#E0FBF5', '#F0FDF4', '#FDE68A', '#FCD34D')}
    ${mirror(96, 112, 40)}
    <rect x="48" y="196" width="12" height="70" rx="6" fill="#FDBA74"/>
    <path d="M36 202 h40" stroke="#FDBA74" stroke-width="6" stroke-linecap="round"/>
    ${sinkCounter(280)}
    ${bear({ cx: 225, cy: 292, shirt: '#34D399', armL: [104, -92], armR: [128, -86], armLCtrl: [126, -132], armRCtrl: [146, -126], face: 'smile' })}
    <g stroke="#7DD3FC" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M348 184v46"/><path d="M338 198v12"/><path d="M358 204v10"/></g>
    <g fill="#fff"><circle cx="336" cy="204" r="12" opacity=".85"/><circle cx="358" cy="196" r="9" opacity=".85"/><circle cx="320" cy="214" r="7" opacity=".8"/><circle cx="372" cy="220" r="6" opacity=".8"/><circle cx="348" cy="214" r="15" opacity=".55"/></g>
    ${sparkle(300, 148, 8, '#FDE047')}${sparkle(410, 150, 6, '#F472B6')}${sparkle(60, 240, 6, '#60A5FA')}
  `),

  'tl-danh-rang': () => wrap('Bé Gấu tự đánh răng bên bồn rửa', `${roomBg('#FCE7F3', '#F0F9FF', '#DBEAFE', '#BFDBFE')}
    ${mirror(84, 112, 40)}
    ${toothIcon(388, 120, 0.95)}
    <rect x="300" y="238" width="160" height="14" rx="7" fill="#E2E8F0"/>
    <rect x="312" y="252" width="136" height="86" rx="10" fill="#BFDBFE"/>
    <rect x="404" y="208" width="24" height="30" rx="7" fill="#F9A8D4"/>
    <path d="M410 200 q 6 -14 16 -18" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
    ${bear({ cx: 220, cy: 292, shirt: '#60A5FA', armR: [16, -142], armRCtrl: [62, -152], armL: [-58, -48], eyes: 'open', face: 'smile' })}
    <g><line x1="252" y1="128" x2="222" y2="168" stroke="#38BDF8" stroke-width="7" stroke-linecap="round"/><line x1="224" y1="164" x2="216" y2="176" stroke="#F9A8D4" stroke-width="8" stroke-linecap="round"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M224 158l10 -4"/><path d="M218 166l10 -4"/><path d="M226 150l10 -4"/></g></g>
    <g fill="#fff" opacity=".95"><circle cx="214" cy="176" r="9"/><circle cx="230" cy="170" r="7"/><circle cx="204" cy="168" r="6"/><circle cx="198" cy="180" r="4"/></g>
    ${sparkle(268, 132, 8, '#FDE047')}${sparkle(160, 80, 6, '#F472B6')}
  `),

  'tl-rua-mat': () => wrap('Bé Gấu tự rửa mặt bằng khăn nhỏ', `${roomBg('#E0F2FE', '#FDF2F8', '#FDE68A', '#FCD34D')}
    ${mirror(388, 112, 42)}
    <rect x="40" y="244" width="170" height="14" rx="7" fill="#E2E8F0"/>
    <ellipse cx="124" cy="244" rx="52" ry="10" fill="#BAE6FD" stroke="#fff" stroke-width="3"/>
    <rect x="52" y="258" width="146" height="80" rx="10" fill="#F9A8D4"/>
    <path d="M126 244v-42 q0 -14 14 -14 h10 q8 0 8 8 v12" fill="none" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>
    ${bear({ cx: 255, cy: 292, shirt: '#F472B6', armL: [-32, -136], armR: [32, -136], armLCtrl: [-70, -152], armRCtrl: [70, -152], eyes: 'closed', face: 'calm' })}
    <g><rect x="212" y="160" width="86" height="46" rx="15" fill="#FDBA74"/><path d="M222 172h66M220 184h70M228 196h54" stroke="#fff" stroke-width="4" opacity=".65" stroke-linecap="round"/></g>
    ${hand(210, 202, 10)}${hand(300, 202, 10)}
    <g fill="#7DD3FC" opacity=".85"><path d="M190 172 q 8 12 0 20 q -8 -8 0 -20Z"/><path d="M332 154 q 8 12 0 20 q -8 -8 0 -20Z"/><circle cx="346" cy="192" r="4"/><circle cx="178" cy="205" r="3"/></g>
    ${sparkle(360, 60, 7, '#FDE047')}${sparkle(140, 140, 6, '#F472B6')}
  `),

  'tl-xuc-com': () => wrap('Bé Gấu tự ngồi xúc cơm bằng thìa', `${roomBg('#FEF3C7', '#FFE4E6', '#FDE68A', '#FCD34D')}
    <rect x="58" y="72" width="120" height="86" rx="14" fill="#E0F2FE" stroke="#fff" stroke-width="8"/>
    <path d="M70 118 q 18 -16 36 0 q 18 16 36 0" fill="none" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <path d="M120 72v86 M58 116h120" stroke="#fff" stroke-width="5" opacity=".8"/>
    <rect x="320" y="92" width="130" height="12" rx="6" fill="#FDBA74"/>
    <rect x="340" y="62" width="20" height="30" rx="5" fill="#F9A8D4"/><rect x="366" y="54" width="22" height="38" rx="5" fill="#86EFAC"/><rect x="394" y="66" width="18" height="26" rx="5" fill="#93C5FD"/>
    ${bear({ cx: 240, cy: 288, shirt: '#FBBF24', armL: [-55, -48], armR: [70, -74], armLCtrl: [-82, -84], armRCtrl: [96, -122], eyes: 'open', face: 'smile' })}
    ${table(70, 252, 350, 16)}
    <g><ellipse cx="306" cy="242" rx="46" ry="15" fill="#60A5FA"/><ellipse cx="306" cy="238" rx="40" ry="12" fill="#fff"/><ellipse cx="306" cy="234" rx="30" ry="9" fill="#FEF3C7"/></g>
    <g><ellipse cx="164" cy="244" rx="38" ry="11" fill="#fff"/><ellipse cx="164" cy="240" rx="32" ry="8" fill="#BBF7D0"/><circle cx="154" cy="238" r="5" fill="#22C55E"/><circle cx="172" cy="236" r="5" fill="#16A34A"/><circle cx="162" cy="232" r="4" fill="#F97316"/></g>
    <path d="M310 214 q 8 14 10 26" fill="none" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="316" cy="242" rx="9" ry="6" fill="#E2E8F0"/>
    <g><rect x="380" y="206" width="24" height="30" rx="6" fill="#F472B6"/><path d="M392 236v6" stroke="#F472B6" stroke-width="5"/><ellipse cx="392" cy="244" rx="14" ry="6" fill="#F472B6" opacity=".9"/></g>
    ${sparkle(420, 160, 7, '#FDE047')}${sparkle(120, 190, 6, '#F472B6')}${sparkle(268, 196, 6, '#60A5FA')}
  `),

  'tl-uong-nuoc': () => wrap('Bé Gấu tự cầm cốc uống nước', `${roomBg('#E0F2FE', '#FCE7F3', '#FDE68A', '#FCD34D')}
    ${mirror(88, 112, 40)}
    <rect x="300" y="250" width="168" height="14" rx="7" fill="#FED7AA"/>
    <rect x="320" y="264" width="18" height="80" fill="#FDBA74"/><rect x="434" y="264" width="18" height="80" fill="#FDBA74"/>
    <g transform="translate(378 206)"><path d="M0 0 q 34 -6 34 22 q 0 30 -28 32 h-22 q -18 0 -18 -20 q 0 -28 34 -34Z" fill="#93C5FD" stroke="#fff" stroke-width="4"/><path d="M28 18 q 24 2 22 18 q -2 14 -24 12" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="0" cy="20" rx="18" ry="6" fill="#E0F2FE" opacity=".85"/></g>
    <g fill="#7DD3FC" opacity=".8"><path d="M340 196 q 8 12 0 20 q -8 -8 0 -20Z"/><path d="M410 300 q 8 12 0 20 q -8 -8 0 -20Z"/></g>
    ${bear({ cx: 220, cy: 292, shirt: '#FB923C', armL: [-16, -134], armR: [20, -134], armLCtrl: [-58, -112], armRCtrl: [58, -112], eyes: 'closed', face: 'calm' })}
    <g><rect x="198" y="152" width="44" height="48" rx="12" fill="#60A5FA"/><path d="M242 168 q 18 0 18 12 q 0 12 -18 10" fill="none" stroke="#60A5FA" stroke-width="7"/><ellipse cx="220" cy="158" rx="18" ry="6" fill="#BAE6FD" opacity=".9"/></g>
    ${hand(198, 176, 9)}${hand(242, 176, 9)}
    ${sparkle(300, 120, 8, '#FDE047')}${sparkle(152, 150, 6, '#F472B6')}${sparkle(432, 170, 6, '#60A5FA')}
  `),

  'tl-mac-ao': () => wrap('Bé Gấu tự mặc áo của mình', `${roomBg('#EDE9FE', '#FCE7F3', '#FDE68A', '#FCD34D')}
    ${mirror(84, 112, 40)}
    <line x1="314" y1="96" x2="466" y2="96" stroke="#A16207" stroke-width="5" stroke-linecap="round"/>
    ${hangingShirt(352, 110, '#F472B6', -3)}${hangingShirt(420, 112, '#34D399', 4)}
    ${bear({ cx: 215, cy: 292, shirt: '#60A5FA', armL: [-26, -112], armR: [26, -112], armLCtrl: [-70, -140], armRCtrl: [70, -140], face: 'smile' })}
    <g fill="none" stroke="#F97316" stroke-width="5" stroke-linecap="round" marker-end="url(#arrowOrange)" opacity=".9">
      <path d="M148 158 q -22 30 -8 62"/><path d="M282 158 q 22 30 8 62"/>
    </g>
    ${sparkle(122, 100, 7, '#FDE047')}${sparkle(148, 220, 6, '#F472B6')}
  `),

  'tl-xo-dep': () => wrap('Bé Gấu ngồi trên ghế tự xỏ dép', `${roomBg('#FEF9C3', '#FCE7F3', '#FDE68A', '#FCD34D')}
    <rect x="30" y="150" width="118" height="12" rx="6" fill="#FDBA74"/>
    ${sandal(58, 148, 0, '#F472B6')}${sandal(98, 148, 0, '#60A5FA')}
    <rect x="140" y="246" width="150" height="16" rx="8" fill="#F97316"/><rect x="150" y="262" width="12" height="66" fill="#FDBA74"/><rect x="268" y="262" width="12" height="66" fill="#FDBA74"/>
    ${bear({ cx: 215, cy: 246, shirt: '#34D399', legL: [-34, 38], legR: [34, 38], legLCtrl: [-54, 18], legRCtrl: [54, 18], armL: [-32, 12], armR: [34, 8], armLCtrl: [-66, -32], armRCtrl: [66, -36], face: 'smile', shadow: false })}
    ${sandal(181, 288, -4, '#F59E0B')}${sandal(251, 288, 4, '#F59E0B')}
    ${sandal(356, 310, -6, '#F472B6')}${sandal(404, 314, 5, '#F472B6')}
    <g fill="none" stroke="#F97316" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M170 236 q 14 -8 28 0"/><path d="M250 236 q 14 -8 28 0"/></g>
    ${sparkle(124, 216, 7, '#FDE047')}${sparkle(330, 200, 6, '#60A5FA')}
  `),

  'tl-cat-do': () => wrap('Bé Gấu cất đồ chơi gọn gàng vào giỏ', `${roomBg('#E0F2FE', '#FEF3C7', '#FDE68A', '#FCD34D')}
    <rect x="28" y="150" width="126" height="12" rx="6" fill="#FDBA74"/>
    <rect x="40" y="112" width="16" height="38" rx="3" fill="#F472B6"/><rect x="60" y="106" width="16" height="44" rx="3" fill="#60A5FA"/><rect x="80" y="118" width="14" height="32" rx="3" fill="#34D399"/>
    <circle cx="122" cy="136" r="14" fill="#FBBF24"/><circle cx="122" cy="136" r="5" fill="#FDE68A"/>
    ${bear({ cx: 188, cy: 292, rot: -4, shirt: '#F472B6', armR: [80, -58], armRCtrl: [98, -96], armL: [-58, -46], face: 'smile' })}
    <rect x="252" y="222" width="34" height="34" rx="7" fill="#60A5FA" transform="rotate(14 269 239)"/>
    ${sparkle(256, 206, 7, '#FDE047')}
    <g transform="translate(322 252)">
      <path d="M0 8 h124 l -12 78 h -100 Z" fill="#FBBF24" stroke="#D97706" stroke-width="4"/>
      <path d="M8 28h112M12 50h104M16 70h96" stroke="#D97706" stroke-width="3" opacity=".55"/>
      <path d="M30 8 q 32 -34 64 0" fill="none" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>
      <circle cx="38" cy="50" r="16" fill="#F472B6"/><circle cx="76" cy="46" r="14" fill="#34D399"/><rect x="92" y="42" width="20" height="20" rx="4" fill="#60A5FA" transform="rotate(-12 102 52)"/>
    </g>
    <circle cx="292" cy="322" r="18" fill="#60A5FA"/><path d="M278 314 q 16 10 30 0" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>
    <rect x="236" y="330" width="26" height="26" rx="5" fill="#FDE047" transform="rotate(20 249 343)"/>
    ${sparkle(430, 160, 8, '#FDE047')}${sparkle(170, 110, 6, '#60A5FA')}
  `),

  'tl-ve-sinh': () => wrap('Bé Gấu tự đi vệ sinh và xả nước', `${roomBg('#E0F7FA', '#F0F9FF', '#BFDBFE', '#93C5FD')}
    <rect x="30" y="46" width="84" height="84" rx="12" fill="#60A5FA" stroke="#fff" stroke-width="6"/>
    <text x="72" y="100" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="Arial, sans-serif">WC</text>
    ${mirror(392, 94, 30)}
    <g transform="translate(330 258)">
      <rect x="-32" y="-56" width="74" height="52" rx="15" fill="#93C5FD"/>
      <rect x="-22" y="-46" width="54" height="10" rx="5" fill="#E0F2FE" opacity=".7"/>
      <ellipse cx="5" cy="0" rx="45" ry="17" fill="#E0F2FE" stroke="#fff" stroke-width="4"/>
      <ellipse cx="5" cy="2" rx="27" ry="9" fill="#BAE6FD"/>
      <path d="M-34 8 q 6 54 39 54 q 33 0 39 -54Z" fill="#60A5FA"/>
      <circle cx="5" cy="-40" r="7" fill="#E0F2FE"/>
    </g>
    <rect x="236" y="310" width="70" height="16" rx="8" fill="#FBBF24"/><rect x="244" y="326" width="54" height="18" rx="6" fill="#F59E0B"/>
    ${bear({ cx: 168, cy: 292, shirt: '#A78BFA', armR: [84, -86], armRCtrl: [98, -122], armL: [-32, -50], face: 'smile' })}
    <g transform="translate(258 204)"><circle r="16" fill="#fff" stroke="#E2E8F0" stroke-width="3"/><circle r="6" fill="#CBD5E1"/><path d="M16 0 q 14 6 6 26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
    ${sparkle(300, 160, 8, '#FDE047')}${sparkle(150, 150, 6, '#F472B6')}${sparkle(440, 210, 6, '#34D399')}
  `),
};

const waterStream = (x = 348) => `<g stroke="#7DD3FC" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M${x} 184v46"/><path d="M${x - 10} 198v12"/><path d="M${x + 10} 204v10"/></g>`;

const foam = (x, y, s = 1) => `<g fill="#fff" opacity=".92"><circle cx="${x}" cy="${y}" r="${11 * s}"/><circle cx="${x + 18 * s}" cy="${y - 8 * s}" r="${8 * s}"/><circle cx="${x - 16 * s}" cy="${y + 8 * s}" r="${7 * s}"/><circle cx="${x + 6 * s}" cy="${y + 14 * s}" r="${6 * s}"/><circle cx="${x - 4 * s}" cy="${y - 14 * s}" r="${5 * s}"/></g>`;

const FX = {
  ruaTay: () => roomBg('#E0FBF5', '#F0FDF4', '#FDE68A', '#FCD34D') + mirror(96, 112, 40)
    + '<rect x="48" y="196" width="12" height="70" rx="6" fill="#FDBA74"/><path d="M36 202 h40" stroke="#FDBA74" stroke-width="6" stroke-linecap="round"/>'
    + sinkCounter(280),

  danhRang: () => roomBg('#FCE7F3', '#F0F9FF', '#DBEAFE', '#BFDBFE') + mirror(84, 112, 40) + toothIcon(388, 120, 0.95)
    + '<rect x="300" y="238" width="160" height="14" rx="7" fill="#E2E8F0"/><rect x="312" y="252" width="136" height="86" rx="10" fill="#BFDBFE"/><rect x="404" y="208" width="24" height="30" rx="7" fill="#F9A8D4"/><path d="M410 200 q 6 -14 16 -18" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>',

  ruaMat: () => roomBg('#E0F2FE', '#FDF2F8', '#FDE68A', '#FCD34D') + mirror(388, 112, 42)
    + '<rect x="40" y="244" width="170" height="14" rx="7" fill="#E2E8F0"/><ellipse cx="124" cy="244" rx="52" ry="10" fill="#BAE6FD" stroke="#fff" stroke-width="3"/><rect x="52" y="258" width="146" height="80" rx="10" fill="#F9A8D4"/><path d="M126 244v-42 q0 -14 14 -14 h10 q8 0 8 8 v12" fill="none" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>',

  xucCom: () => roomBg('#FEF3C7', '#FFE4E6', '#FDE68A', '#FCD34D')
    + '<rect x="58" y="72" width="120" height="86" rx="14" fill="#E0F2FE" stroke="#fff" stroke-width="8"/><path d="M70 118 q 18 -16 36 0 q 18 16 36 0" fill="none" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M120 72v86 M58 116h120" stroke="#fff" stroke-width="5" opacity=".8"/><rect x="320" y="92" width="130" height="12" rx="6" fill="#FDBA74"/><rect x="340" y="62" width="20" height="30" rx="5" fill="#F9A8D4"/><rect x="366" y="54" width="22" height="38" rx="5" fill="#86EFAC"/><rect x="394" y="66" width="18" height="26" rx="5" fill="#93C5FD"/>',

  uongNuoc: () => roomBg('#E0F2FE', '#FCE7F3', '#FDE68A', '#FCD34D') + mirror(88, 112, 40)
    + '<rect x="300" y="250" width="168" height="14" rx="7" fill="#FED7AA"/><rect x="320" y="264" width="18" height="80" fill="#FDBA74"/><rect x="434" y="264" width="18" height="80" fill="#FDBA74"/>',

  macAo: () => roomBg('#EDE9FE', '#FCE7F3', '#FDE68A', '#FCD34D') + mirror(84, 112, 40)
    + '<line x1="314" y1="96" x2="466" y2="96" stroke="#A16207" stroke-width="5" stroke-linecap="round"/>'
    + hangingShirt(352, 110, '#F472B6', -3) + hangingShirt(420, 112, '#34D399', 4),

  xoDep: () => roomBg('#FEF9C3', '#FCE7F3', '#FDE68A', '#FCD34D')
    + '<rect x="30" y="150" width="118" height="12" rx="6" fill="#FDBA74"/>' + sandal(58, 148, 0, '#F472B6') + sandal(98, 148, 0, '#60A5FA')
    + '<rect x="140" y="246" width="150" height="16" rx="8" fill="#F97316"/><rect x="150" y="262" width="12" height="66" fill="#FDBA74"/><rect x="268" y="262" width="12" height="66" fill="#FDBA74"/>',

  catDo: () => roomBg('#E0F2FE', '#FEF3C7', '#FDE68A', '#FCD34D')
    + '<rect x="28" y="150" width="126" height="12" rx="6" fill="#FDBA74"/><rect x="40" y="112" width="16" height="38" rx="3" fill="#F472B6"/><rect x="60" y="106" width="16" height="44" rx="3" fill="#60A5FA"/><rect x="80" y="118" width="14" height="32" rx="3" fill="#34D399"/><circle cx="122" cy="136" r="14" fill="#FBBF24"/><circle cx="122" cy="136" r="5" fill="#FDE68A"/>',

  veSinh: () => roomBg('#E0F7FA', '#F0F9FF', '#BFDBFE', '#93C5FD')
    + '<rect x="30" y="46" width="84" height="84" rx="12" fill="#60A5FA" stroke="#fff" stroke-width="6"/><text x="72" y="100" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="Arial, sans-serif">WC</text>'
    + mirror(392, 94, 30)
    + '<g transform="translate(330 258)"><rect x="-32" y="-56" width="74" height="52" rx="15" fill="#93C5FD"/><rect x="-22" y="-46" width="54" height="10" rx="5" fill="#E0F2FE" opacity=".7"/><ellipse cx="5" cy="0" rx="45" ry="17" fill="#E0F2FE" stroke="#fff" stroke-width="4"/><ellipse cx="5" cy="2" rx="27" ry="9" fill="#BAE6FD"/><path d="M-34 8 q 6 54 39 54 q 33 0 39 -54Z" fill="#60A5FA"/><circle cx="5" cy="-40" r="7" fill="#E0F2FE"/></g>'
    + '<rect x="236" y="310" width="70" height="16" rx="8" fill="#FBBF24"/><rect x="244" y="326" width="54" height="18" rx="6" fill="#F59E0B"/>',
};

// null = dùng hình chính (SCENES) cho bước đó.
const EXTRA_STEPS = {
  'td-vuon-tho': [
    () => `${parkBg({ sunX: 84, sunY: 68 })}${pinwheel(356, 162)}${bear({ cx: 190, cy: 292, shirt: '#F472B6', face: 'smile' })}${sparkle(408, 120, 8)}`,
    () => `${parkBg({ sunX: 84, sunY: 68 })}${pinwheel(356, 162)}<path d="M140 160 q -14 -10 0 -20 q 14 -10 0 -20" fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round" opacity=".85"/>${bear({ cx: 190, cy: 292, shirt: '#F472B6', armL: [-30, -70], armR: [30, -70], armLCtrl: [-58, -100], armRCtrl: [58, -100], eyes: 'closed', face: 'calm' })}${sparkle(408, 120, 8)}${sparkle(318, 96, 6, '#F9A8D4')}`,
    null,
  ],
  'td-tay-cao': [
    () => `${parkBg({ sunX: 396, sunY: 58 })}${bear({ cx: 240, cy: 292, shirt: '#F97316', face: 'smile' })}${sparkle(180, 52, 10)}${sparkle(304, 48, 9)}`,
    null,
    () => `${parkBg({ sunX: 396, sunY: 58 })}${bear({ cx: 240, cy: 292, shirt: '#F97316', armL: [-58, -82], armR: [58, -82], armLCtrl: [-54, -134], armRCtrl: [54, -134], eyes: 'closed', face: 'calm' })}<g fill="none" stroke="#F97316" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 9" opacity=".75"><path d="M150 120 q -14 40 4 74" marker-end="url(#arrowOrange)"/><path d="M330 120 q 14 40 -4 74" marker-end="url(#arrowOrange)"/></g>${sparkle(240, 130, 7, '#F9A8D4')}`,
  ],
  'td-xoay-vai': [
    () => `${parkBg({ sunX: 392, sunY: 60 })}${bear({ cx: 240, cy: 292, shirt: '#0EA5E9', armL: [-34, -108], armR: [34, -108], armLCtrl: [-84, -132], armRCtrl: [84, -132], face: 'smile' })}`,
    null,
    () => `${parkBg({ sunX: 392, sunY: 60 })}${bear({ cx: 240, cy: 292, shirt: '#0EA5E9', armL: [-34, -108], armR: [34, -108], armLCtrl: [-84, -132], armRCtrl: [84, -132], face: 'smile' })}<g fill="none" stroke="#F97316" stroke-width="5" stroke-linecap="round" marker-end="url(#arrowOrange)"><path d="M154 174 q -30 -22 -22 -62"/><path d="M326 174 q 30 -22 22 -62"/></g><g fill="none" stroke="#3B82F6" stroke-width="4" stroke-linecap="round" marker-end="url(#arrowBlue)" opacity=".8"><path d="M178 134 q -24 -10 -24 -32"/><path d="M302 134 q 24 -10 24 -32"/></g>`,
  ],
  'td-nghieng-luon': [
    () => `${parkBg({ sunX: 82, sunY: 64 })}${bear({ cx: 240, cy: 292, shirt: '#EC4899', armL: [-44, -54], armR: [44, -54], armLCtrl: [-78, -86], armRCtrl: [78, -86], face: 'smile' })}`,
    null,
    () => `${parkBg({ sunX: 82, sunY: 64 })}${bear({ cx: 240, cy: 292, shirt: '#EC4899', armL: [-44, -54], armR: [44, -54], armLCtrl: [-78, -86], armRCtrl: [78, -86], eyes: 'closed', face: 'calm' })}${sparkle(344, 150, 7)}${sparkle(140, 190, 6, '#F9A8D4')}`,
  ],
  'td-cui-gap': [
    () => `${parkBg({ sunX: 394, sunY: 62 })}${bear({ cx: 240, cy: 292, shirt: '#22C55E', face: 'smile' })}${sparkle(388, 226, 7)}`,
    null,
    () => `${parkBg({ sunX: 394, sunY: 62 })}${bear({ cx: 240, cy: 292, shirt: '#22C55E', eyes: 'closed', face: 'calm' })}<g fill="none" stroke="#22C55E" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 9" opacity=".7"><path d="M180 112 q -20 -40 10 -64"/><path d="M300 112 q 20 -40 -10 -64"/></g>${sparkle(388, 226, 7)}${sparkle(92, 232, 6, '#F9A8D4')}`,
  ],
  'td-giam-chan': [
    () => `${parkBg({ sunX: 388, sunY: 66 })}<text x="108" y="118" font-size="34" font-weight="700" fill="#EC4899" font-family="Georgia, serif">♪</text>${bear({ cx: 240, cy: 292, shirt: '#8B5CF6', face: 'smile' })}<text x="142" y="164" font-size="24" font-weight="700" fill="#F97316" font-family="Georgia, serif">♫</text>`,
    null,
    () => `${parkBg({ sunX: 388, sunY: 66 })}<text x="108" y="118" font-size="34" font-weight="700" fill="#EC4899" font-family="Georgia, serif">♪</text>${bear({ cx: 240, cy: 292, shirt: '#8B5CF6', legR: [32, 12], legRCtrl: [48, -26], armL: [-64, -72], armR: [62, -48], armLCtrl: [-78, -64], armRCtrl: [72, -44], face: 'open' })}<g fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round" opacity=".85"><path d="M310 292 q 14 -8 28 -2"/><path d="M314 306 q 14 -8 28 -2"/></g><text x="142" y="164" font-size="24" font-weight="700" fill="#F97316" font-family="Georgia, serif">♫</text>`,
  ],
  'td-bat-nhay': [
    () => `${parkBg({ sunX: 398, sunY: 62 })}${star5(78, 88, 20, '#FDE047')}${bear({ cx: 240, cy: 292, shirt: '#F43F5E', legL: [-30, 42], legR: [30, 42], legLCtrl: [-38, 20], legRCtrl: [38, 20], armL: [-58, -70], armR: [58, -70], armLCtrl: [-72, -46], armRCtrl: [72, -46], face: 'smile' })}<g fill="none" stroke="#F97316" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M210 318 q 30 10 60 0"/></g>${sparkle(128, 260, 9)}${sparkle(356, 270, 8, '#F9A8D4')}`,
    null,
    () => `${parkBg({ sunX: 398, sunY: 62 })}${star5(78, 88, 20, '#FDE047')}${star5(428, 150, 14, '#F472B6')}${bear({ cx: 240, cy: 270, shirt: '#F43F5E', legL: [-38, 18], legR: [38, 18], legLCtrl: [-52, 0], legRCtrl: [52, 0], armL: [-48, -72], armR: [48, -72], armLCtrl: [-66, -112], armRCtrl: [66, -112], face: 'smile', shadowY: 334, shadowRx: 40 })}<g fill="#fff" opacity=".8"><circle cx="184" cy="322" r="10"/><circle cx="168" cy="326" r="6"/><circle cx="296" cy="322" r="10"/><circle cx="312" cy="326" r="6"/></g>${sparkle(128, 260, 9)}${sparkle(356, 270, 8, '#F9A8D4')}`,
  ],
  'td-tha-long': [
    null,
    () => `${parkBg({ sunX: 80, sunY: 66 })}${bear({ cx: 240, cy: 292, shirt: '#14B8A6', armL: [-78, -78], armR: [78, -78], armLCtrl: [-72, -104], armRCtrl: [72, -104], eyes: 'open', face: 'smile' })}<g fill="none" stroke="#FDE68A" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M118 150 q -20 18 0 36"/><path d="M362 150 q 20 18 0 36"/></g>${sparkle(144, 250, 7)}${sparkle(366, 240, 6, '#F9A8D4')}`,
    () => `${parkBg({ sunX: 80, sunY: 66 })}${bear({ cx: 240, cy: 292, shirt: '#14B8A6', eyes: 'closed', face: 'calm' })}<g fill="#86EFAC"><path d="M120 132 q 20 -14 34 2 q -20 14 -34 -2Z"/><path d="M366 108 q 18 -12 30 2 q -18 12 -30 -2Z" fill="#FDE047"/></g>${sparkle(144, 250, 7)}${sparkle(366, 240, 6, '#F9A8D4')}`,
  ],
  'td-tap-tho-bong': [
    () => `${parkBg({ sunX: 86, sunY: 62 })}<circle cx="352" cy="126" r="32" fill="url(#bubble)" opacity=".9"/><ellipse cx="341" cy="114" rx="10" ry="6" fill="#fff" opacity=".6" transform="rotate(-28 341 114)"/><circle cx="306" cy="76" r="8" fill="#BAE6FD" opacity=".8"/><circle cx="400" cy="78" r="6" fill="#BAE6FD" opacity=".8"/>${bear({ cx: 222, cy: 300, shirt: '#60A5FA', legsFront: true, legL: [-36, 38], legR: [36, 38], legLCtrl: [-60, 16], legRCtrl: [60, 16], armL: [-14, -66], armR: [14, -66], armLCtrl: [-48, -84], armRCtrl: [48, -84], face: 'smile' })}${sparkle(286, 238, 7, '#F9A8D4')}`,
    null,
    () => `${parkBg({ sunX: 86, sunY: 62 })}<circle cx="352" cy="126" r="24" fill="url(#bubble)" opacity=".85"/><ellipse cx="343" cy="117" rx="8" ry="5" fill="#fff" opacity=".55" transform="rotate(-28 343 117)"/><circle cx="306" cy="76" r="8" fill="#BAE6FD" opacity=".8"/><circle cx="400" cy="78" r="6" fill="#BAE6FD" opacity=".8"/><path d="M304 160 q 20 16 42 4 q 16 -8 30 -4" fill="none" stroke="#93C5FD" stroke-width="4" stroke-linecap="round" opacity=".8"/>${bear({ cx: 222, cy: 300, shirt: '#60A5FA', legsFront: true, legL: [-36, 38], legR: [36, 38], legLCtrl: [-60, 16], legRCtrl: [60, 16], armL: [-46, -30], armR: [46, -30], armLCtrl: [-64, -62], armRCtrl: [64, -62], eyes: 'closed', face: 'calm' })}${sparkle(360, 210, 8)}${sparkle(286, 238, 7, '#F9A8D4')}`,
  ],
  'tl-rua-tay': [
    () => `${FX.ruaTay()}${waterStream(348)}${bear({ cx: 225, cy: 292, shirt: '#34D399', armL: [104, -92], armR: [128, -86], armLCtrl: [126, -132], armRCtrl: [146, -126], face: 'smile' })}${sparkle(300, 148, 8)}${sparkle(60, 240, 6, '#60A5FA')}`,
    () => `${FX.ruaTay()}${bear({ cx: 225, cy: 292, shirt: '#34D399', armL: [-6, -78], armR: [30, -78], armLCtrl: [-56, -118], armRCtrl: [64, -118], face: 'smile' })}${foam(236, 212, 1.25)}${foam(208, 232, 0.75)}${sparkle(300, 148, 8)}${sparkle(420, 210, 6, '#F472B6')}`,
    null,
  ],
  'tl-danh-rang': [
    () => `${FX.danhRang()}${bear({ cx: 220, cy: 292, shirt: '#60A5FA', armR: [35, -88], armRCtrl: [70, -130], armL: [-58, -48], face: 'smile' })}<line x1="244" y1="198" x2="280" y2="158" stroke="#38BDF8" stroke-width="7" stroke-linecap="round"/><circle cx="282" cy="156" r="7" fill="#fff"/><circle cx="292" cy="148" r="4" fill="#fff"/><circle cx="288" cy="164" r="4" fill="#BAE6FD"/>${sparkle(268, 132, 8)}${sparkle(160, 80, 6, '#F472B6')}`,
    null,
    () => `${FX.danhRang()}${bear({ cx: 220, cy: 292, shirt: '#60A5FA', armL: [-16, -134], armR: [20, -134], armLCtrl: [-58, -112], armRCtrl: [58, -112], eyes: 'closed', face: 'calm' })}<g><rect x="198" y="152" width="44" height="48" rx="12" fill="#60A5FA"/><path d="M242 168 q 18 0 18 12 q 0 12 -18 10" fill="none" stroke="#60A5FA" stroke-width="7"/><ellipse cx="220" cy="158" rx="18" ry="6" fill="#BAE6FD" opacity=".9"/></g>${hand(198, 176, 9)}${hand(242, 176, 9)}${sparkle(298, 130, 8)}`,
  ],
  'tl-rua-mat': [
    () => `${FX.ruaMat()}${bear({ cx: 255, cy: 292, shirt: '#F472B6', armL: [-16, -58], armR: [16, -58], armLCtrl: [-58, -94], armRCtrl: [58, -94], face: 'smile' })}<g><rect x="224" y="228" width="62" height="34" rx="11" fill="#FDBA74"/><path d="M232 238h46M230 248h50" stroke="#fff" stroke-width="4" opacity=".65" stroke-linecap="round"/></g>${hand(239, 232, 9)}${hand(271, 232, 9)}<g fill="#7DD3FC" opacity=".85"><path d="M302 192 q 8 12 0 20 q -8 -8 0 -20Z"/><circle cx="320" cy="230" r="4"/><circle cx="206" cy="206" r="3"/></g>`,
    null,
    () => `${FX.ruaMat()}${bear({ cx: 255, cy: 292, shirt: '#F472B6', armL: [-30, -122], armR: [30, -122], armLCtrl: [-68, -140], armRCtrl: [68, -140], eyes: 'closed', face: 'calm' })}<g><rect x="212" y="140" width="86" height="46" rx="15" fill="#FDBA74"/><path d="M222 152h66M220 164h70M228 176h54" stroke="#fff" stroke-width="4" opacity=".65" stroke-linecap="round"/></g>${hand(210, 182, 10)}${hand(300, 182, 10)}${sparkle(360, 62, 7)}${sparkle(140, 140, 6, '#F472B6')}`,
  ],
  'tl-xuc-com': [
    () => `${FX.xucCom()}${bear({ cx: 240, cy: 288, shirt: '#FBBF24', armL: [-55, -48], armR: [45, -70], armLCtrl: [-82, -84], armRCtrl: [80, -110], eyes: 'open', face: 'smile' })}${table(70, 252, 350, 16)}<g><ellipse cx="306" cy="242" rx="46" ry="15" fill="#60A5FA"/><ellipse cx="306" cy="238" rx="40" ry="12" fill="#fff"/><ellipse cx="306" cy="234" rx="30" ry="9" fill="#FEF3C7"/></g><g><ellipse cx="164" cy="244" rx="38" ry="11" fill="#fff"/><ellipse cx="164" cy="240" rx="32" ry="8" fill="#BBF7D0"/><circle cx="154" cy="238" r="5" fill="#22C55E"/><circle cx="172" cy="236" r="5" fill="#16A34A"/></g><g><rect x="380" y="206" width="24" height="30" rx="6" fill="#F472B6"/><ellipse cx="392" cy="244" rx="14" ry="6" fill="#F472B6" opacity=".9"/></g><path d="M276 226 q 10 6 16 16" fill="none" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/><ellipse cx="294" cy="244" rx="9" ry="6" fill="#E2E8F0"/>${sparkle(420, 160, 7)}${sparkle(120, 190, 6, '#F472B6')}`,
    null,
    () => `${FX.xucCom()}${bear({ cx: 240, cy: 288, shirt: '#FBBF24', armL: [-55, -48], armR: [16, -136], armLCtrl: [-82, -84], armRCtrl: [58, -152], face: 'open' })}${table(70, 252, 350, 16)}<g><ellipse cx="306" cy="242" rx="46" ry="15" fill="#60A5FA"/><ellipse cx="306" cy="238" rx="40" ry="12" fill="#fff"/><ellipse cx="306" cy="234" rx="30" ry="9" fill="#FEF3C7"/></g><g><ellipse cx="164" cy="244" rx="38" ry="11" fill="#fff"/><ellipse cx="164" cy="240" rx="32" ry="8" fill="#BBF7D0"/><circle cx="154" cy="238" r="5" fill="#22C55E"/><circle cx="172" cy="236" r="5" fill="#16A34A"/></g><path d="M256 160 q 20 -6 26 10" fill="none" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/><circle cx="284" cy="172" r="9" fill="#fff"/><circle cx="286" cy="168" r="4" fill="#FEF3C7"/><g><rect x="380" y="206" width="24" height="30" rx="6" fill="#F472B6"/><ellipse cx="392" cy="244" rx="14" ry="6" fill="#F472B6" opacity=".9"/></g>${sparkle(300, 130, 8)}${sparkle(150, 170, 6, '#F472B6')}`,
  ],
  'tl-uong-nuoc': [
    () => `${FX.uongNuoc()}${table(250, 250, 218, 14)}<g transform="translate(268 196)"><path d="M0 0 q 30 -6 30 20 q 0 28 -25 30 h-20 q -16 0 -16 -18 q 0 -25 31 -32Z" fill="#93C5FD" stroke="#fff" stroke-width="4"/><path d="M25 16 q 22 2 20 16 q -2 13 -22 11" fill="none" stroke="#fff" stroke-width="5"/></g><g><path d="M322 182 q 0 24 12 34" fill="none" stroke="#7DD3FC" stroke-width="5" stroke-linecap="round"/><rect x="315" y="216" width="38" height="34" rx="9" fill="#60A5FA"/><path d="M353 228 q 14 0 14 9 q 0 9 -14 8" fill="none" stroke="#60A5FA" stroke-width="6"/><ellipse cx="334" cy="221" rx="15" ry="5" fill="#BAE6FD" opacity=".9"/></g>${bear({ cx: 190, cy: 292, shirt: '#FB923C', armR: [78, -86], armRCtrl: [92, -120], armL: [122, -70], armLCtrl: [136, -104], face: 'smile' })}${hand(268, 202, 9)}${hand(312, 222, 9)}${sparkle(300, 120, 8)}${sparkle(152, 150, 6, '#F472B6')}`,
    () => `${FX.uongNuoc()}${bear({ cx: 220, cy: 292, shirt: '#FB923C', armL: [-8, -90], armR: [26, -90], armLCtrl: [-52, -120], armRCtrl: [62, -120], eyes: 'open', face: 'smile' })}<g><rect x="200" y="190" width="40" height="44" rx="11" fill="#60A5FA"/><path d="M240 204 q 16 0 16 11 q 0 11 -16 9" fill="none" stroke="#60A5FA" stroke-width="6"/><ellipse cx="220" cy="195" rx="16" ry="5" fill="#BAE6FD" opacity=".9"/></g>${hand(200, 212, 9)}${hand(240, 212, 9)}${sparkle(300, 120, 8)}${sparkle(152, 150, 6, '#F472B6')}`,
    null,
  ],
  'tl-mac-ao': [
    () => `${FX.macAo()}${bear({ cx: 215, cy: 292, shirt: '#60A5FA', armL: [-18, -60], armR: [18, -60], armLCtrl: [-58, -96], armRCtrl: [58, -96], face: 'smile' })}<g><path d="M196 232 q 19 -10 38 0 l 8 12 l -10 5 l -2 -7 v 24 h -30 v -24 l -2 7 l -10 -5Z" fill="#F472B6" stroke="#fff" stroke-width="2"/></g>${sparkle(122, 100, 7)}${sparkle(148, 220, 6, '#F472B6')}`,
    () => `${FX.macAo()}${bear({ cx: 215, cy: 292, shirt: '#60A5FA', armL: [-60, -170], armR: [58, -80], armLCtrl: [-78, -128], armRCtrl: [72, -112], face: 'smile' })}<g fill="none" stroke="#F97316" stroke-width="5" stroke-linecap="round" marker-end="url(#arrowOrange)" opacity=".85"><path d="M150 150 q -18 -30 4 -56"/></g>${sparkle(122, 100, 7)}${sparkle(128, 230, 6, '#F472B6')}`,
    null,
  ],
  'tl-xo-dep': [
    () => `${FX.xoDep()}${bear({ cx: 215, cy: 246, shirt: '#34D399', legL: [-34, 38], legR: [34, 38], legLCtrl: [-54, 18], legRCtrl: [54, 18], armL: [-32, 12], armR: [34, 8], armLCtrl: [-66, -32], armRCtrl: [66, -36], face: 'smile', shadow: false, shoe: '#E8B07A' })}${sandal(356, 310, -6, '#F472B6')}${sandal(404, 314, 5, '#F472B6')}${sparkle(124, 216, 7)}${sparkle(330, 200, 6, '#60A5FA')}`,
    null,
    () => `${FX.xoDep()}${bear({ cx: 360, cy: 292, shirt: '#34D399', armL: [-58, -48], armR: [58, -48], face: 'smile' })}${sandal(335, 338, -4, '#F59E0B')}${sandal(385, 338, 4, '#F59E0B')}${sparkle(300, 160, 8)}${sparkle(420, 210, 6, '#F472B6')}`,
  ],
  'tl-cat-do': [
    () => `${FX.catDo()}${bear({ cx: 188, cy: 292, shirt: '#F472B6', armL: [-44, -54], armR: [44, -54], armLCtrl: [-78, -86], armRCtrl: [78, -86], face: 'smile' })}<g transform="translate(322 252)"><path d="M0 8 h124 l -12 78 h -100 Z" fill="#FBBF24" stroke="#D97706" stroke-width="4"/><path d="M8 28h112M12 50h104M16 70h96" stroke="#D97706" stroke-width="3" opacity=".55"/><path d="M30 8 q 32 -34 64 0" fill="none" stroke="#D97706" stroke-width="5" stroke-linecap="round"/></g><circle cx="292" cy="322" r="18" fill="#60A5FA"/><rect x="236" y="330" width="26" height="26" rx="5" fill="#FDE047" transform="rotate(20 249 343)"/>${sparkle(430, 160, 8)}${sparkle(170, 110, 6, '#60A5FA')}`,
    null,
    () => `${FX.catDo()}${bear({ cx: 188, cy: 292, rot: -4, shirt: '#F472B6', armR: [80, -58], armRCtrl: [98, -96], armL: [-58, -46], face: 'smile' })}<rect x="252" y="222" width="34" height="34" rx="7" fill="#34D399" transform="rotate(14 269 239)"/>${sparkle(256, 206, 7)}<g transform="translate(322 252)"><path d="M0 8 h124 l -12 78 h -100 Z" fill="#FBBF24" stroke="#D97706" stroke-width="4"/><path d="M8 28h112M12 50h104M16 70h96" stroke="#D97706" stroke-width="3" opacity=".55"/><path d="M30 8 q 32 -34 64 0" fill="none" stroke="#D97706" stroke-width="5" stroke-linecap="round"/><circle cx="38" cy="50" r="16" fill="#F472B6"/><circle cx="76" cy="46" r="14" fill="#34D399"/><rect x="92" y="42" width="20" height="20" rx="4" fill="#60A5FA" transform="rotate(-12 102 52)"/></g><circle cx="292" cy="322" r="18" fill="#60A5FA"/><rect x="236" y="330" width="26" height="26" rx="5" fill="#FDE047" transform="rotate(20 249 343)"/>${sparkle(430, 160, 8)}${sparkle(170, 110, 6, '#60A5FA')}${sparkle(350, 200, 7)}`,
  ],
  'tl-ve-sinh': [
    () => `${FX.veSinh()}${bear({ cx: 168, cy: 292, shirt: '#A78BFA', armR: [34, -154], armRCtrl: [62, -176], armL: [-32, -50], eyes: 'open', face: 'smile' })}<g><path d="M294 72 q 38 -18 76 0 q 16 8 0 18 q -38 18 -76 0 q -16 -10 0 -18Z" fill="#fff" stroke="#E2E8F0" stroke-width="3"/><circle cx="316" cy="81" r="5" fill="#CBD5E1"/><circle cx="334" cy="81" r="5" fill="#CBD5E1"/><circle cx="352" cy="81" r="5" fill="#CBD5E1"/></g>${sparkle(300, 160, 8)}${sparkle(150, 150, 6, '#F472B6')}`,
    null,
    () => `${FX.veSinh()}<rect x="10" y="222" width="150" height="14" rx="7" fill="#E2E8F0"/><ellipse cx="85" cy="222" rx="46" ry="9" fill="#BAE6FD" stroke="#fff" stroke-width="3"/><path d="M86 222v-32 q0 -12 12 -12 h8" fill="none" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/>${bear({ cx: 165, cy: 292, shirt: '#A78BFA', armL: [-60, -92], armR: [10, -92], armLCtrl: [-80, -116], armRCtrl: [38, -112], eyes: 'closed', face: 'calm' })}${foam(164, 208, 0.9)}${sparkle(300, 160, 8)}${sparkle(232, 130, 6, '#F472B6')}${sparkle(440, 210, 6, '#34D399')}`,
  ],
};

function stripSvgDocument(svg) {
  return svg
    .replace(/^\s*<\?xml[^>]*\?>\s*/i, '')
    .replace(/^\s*<svg[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '');
}

const STEP_SCENES = {};
for (const id of Object.keys(SCENES)) {
  STEP_SCENES[id] = EXTRA_STEPS[id].map((fn) => (fn ? fn() : stripSvgDocument(SCENES[id]())));
}

const stepBadge = (n) => `<g><circle cx="36" cy="36" r="23" fill="#fff" opacity=".96"/><text x="36" y="46" text-anchor="middle" font-family="Arial, sans-serif" font-size="27" font-weight="800" fill="#be185d">${n}</text></g>`;

function compositeSvg(id, bodies) {
  const cells = bodies.map((body, i) => {
    const x = i % 2 === 0 ? 15 : 245;
    const y = i < 2 ? 10 : 185;
    return `<svg x="${x}" y="${y}" width="220" height="165" viewBox="0 0 480 360" preserveAspectRatio="xMidYMid meet">${body}</svg><g transform="translate(${x + 8} ${y + 8})"><circle r="18" fill="#fff" opacity=".96"/><text y="8" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="800" fill="#be185d">${i + 1}</text></g><rect x="${x - 2}" y="${y - 2}" width="224" height="169" rx="10" fill="none" stroke="#fff" stroke-width="4"/>`;
  }).join('');
  const fourth = `<g transform="translate(245 185)"><rect width="220" height="165" rx="18" fill="#FFF1F2"/><circle cx="110" cy="58" r="34" fill="#fff"/><text x="110" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="800" fill="#be185d">3 bước</text><text x="110" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#9d174d">Cùng Bé Gấu nhé!</text><circle cx="48" cy="132" r="5" fill="#F472B6"/><circle cx="72" cy="132" r="5" fill="#60A5FA"/><circle cx="96" cy="132" r="5" fill="#34D399"/><circle cx="120" cy="132" r="5" fill="#FBBF24"/><circle cx="144" cy="132" r="5" fill="#A78BFA"/><circle cx="168" cy="132" r="5" fill="#FB923C"/></g>`;
  return wrap(id, `<rect width="480" height="360" fill="#fff7fb"/>${cells}${fourth}`);
}

for (const id of Object.keys(STEP_SCENES)) {
  const bodies = STEP_SCENES[id];
  bodies.forEach((body, i) => {
    const svg = wrap(`${id} - bước ${i + 1}`, `${stepBadge(i + 1)}${body}`);
    fs.writeFileSync(path.join(OUT_DIR, `${id}-s${i + 1}.svg`), svg, 'utf-8');
  });
  fs.writeFileSync(path.join(OUT_DIR, `${id}.svg`), compositeSvg(id, bodies), 'utf-8');
}
console.log(`Generated ${Object.keys(STEP_SCENES).length * 4} SVG files (18 bìa 3 bước + 54 bước) -> ${OUT_DIR}`);
