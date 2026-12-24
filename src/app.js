import { NOTES, GUIDED_SONGS, FOLK_RHYMES, YOGA_POSES, SELF_CARE_ACTIVITIES, HEALTH_ACTIVITIES } from './data.js?v=11';

const STORAGE_KEY = 'am-nhac-van-dong-v1';
const EXERCISE_ACTIVITIES = YOGA_POSES.map((p) => ({
  ...p,
  kind: 'exercise',
  seconds: p.breathing ? 24 : (p.seconds || 15),
}));
const SELF_CARE = SELF_CARE_ACTIVITIES.map((p) => ({ ...p, kind: 'selfcare' }));
const HEALTH_CARE = HEALTH_ACTIVITIES.map((p) => ({ ...p, kind: 'selfcare' }));
const MOVEMENT_HEALTH = HEALTH_CARE.filter((p) => p.group === 'van-dong');
const SELF_CARE_HEALTH = HEALTH_CARE.filter((p) => p.group !== 'van-dong');
const ACTIVITIES = [...EXERCISE_ACTIVITIES, ...HEALTH_CARE, ...SELF_CARE];
const VALID_DONE_IDS = new Set([...FOLK_RHYMES.map((x) => x.id), ...ACTIVITIES.map((x) => x.id)]);
const AI_ART_IDS = new Set([
  'td-vuon-tho',
  'td-tay-cao',
  'td-xoay-vai',
  'td-nghieng-luon',
  'td-cui-gap',
  'td-giam-chan',
  'td-bat-nhay',
  'td-tha-long',
  'td-tap-tho-bong',
  'tl-rua-tay',
  'tl-danh-rang',
  'tl-rua-mat',
  'tl-xuc-com',
  'tl-uong-nuoc',
  'tl-mac-ao',
  'tl-xo-dep',
  'tl-cat-do',
  'tl-ve-sinh',
  'ck-an-da-dang',
  'ck-uong-du-nuoc',
  'ck-bua-sang',
  'ck-ngu-ngon',
  'ck-ngu-du-giac',
  'ck-thuc-day-vui',
  'ck-che-mieng',
  'ck-tam-sach',
  'ck-rua-rau',
  'ck-van-dong-ngoai-troi',
  'ck-thang-bang',
  'ck-vuon-vai',
]);
const cardArt = (id, suffix = '') => (
  AI_ART_IDS.has(id)
    ? `./assets/cards/${id}${suffix}.jpg`
    : `./assets/cards/${id}${suffix}.svg`
);
const comicArt = (id, suffix = '') => `./assets/comic/${id}${suffix}.jpg`;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

let audioCtx = null;
let voiceEl = null;
let voiceToken = 0;

function ensureCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

const instAudioCache = new Map();
function playRealSample(url, fallbackFn) {
  try {
    let base = instAudioCache.get(url);
    if (!base) {
      base = new Audio(url);
      base.preload = 'auto';
      instAudioCache.set(url, base);
    }
    const clone = base.cloneNode();
    clone.play().catch(() => { if (fallbackFn) fallbackFn(); });
  } catch {
    if (fallbackFn) fallbackFn();
  }
}

function playSynthNote(freq, timbre = 'triangle') {
  const ctx = ensureCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = timbre;
  osc.frequency.value = freq;
  const peak = timbre === 'square' ? 0.14 : 0.35;
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.68);
}

function playNote(noteObj, inst = 'xylo') {
  if (!noteObj) return;
  const realInsts = ['xylo', 'piano', 'guitar', 'flute'];
  if (realInsts.includes(inst) && noteObj.key) {
    playRealSample(`./assets/instruments/${inst}/${noteObj.key}.mp3`, () => playSynthNote(noteObj.freq, 'triangle'));
    return;
  }
  playSynthNote(noteObj.freq, inst);
}

function playDrum(kind) {
  if (kind === 'kick' || kind === 'shaker' || kind === 'clap') {
    playRealSample(`./assets/instruments/beat/${kind}.mp3`, () => playDrumSynth(kind));
    return;
  }
  playDrumSynth(kind);
}

function playDrumSynth(kind) {
  const ctx = ensureCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  if (kind === 'kick') {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.18);
    g.gain.setValueAtTime(0.5, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.24);
  } else if (kind === 'bell') {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 1046.5;
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.72);
  } else {
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < ch.length; i += 1) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = kind === 'clap' ? 1400 : 3200;
    const g = ctx.createGain();
    g.gain.value = 0.35;
    src.connect(f); f.connect(g); g.connect(ctx.destination);
    src.start(now);
  }
}

function stopVoice() {
  voiceToken += 1;
  if (voiceEl) {
    voiceEl.onended = null;
    voiceEl.onerror = null;
    try { voiceEl.pause(); voiceEl.currentTime = 0; } catch { /* ignore */ }
    voiceEl = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}

function speakAudio(key, fallbackText, onEnd, rate = 1.0) {
  stopVoice();
  const token = voiceToken;
  let fellBack = false;
  const fallback = () => {
    if (fellBack || token !== voiceToken) return;
    fellBack = true;
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(fallbackText);
    u.lang = 'vi-VN';
    u.rate = rate;
    if (onEnd) {
      u.onend = () => {
        if (token === voiceToken) onEnd();
      };
    }
    window.speechSynthesis.speak(u);
  };
  const el = new Audio(`./assets/audio/${key}.mp3?v=12`);
  el.defaultPlaybackRate = rate;
  el.playbackRate = rate;
  if ('preservesPitch' in el) el.preservesPitch = true;
  voiceEl = el;
  el.onended = () => {
    if (token !== voiceToken) return;
    voiceEl = null;
    if (onEnd) onEnd();
  };
  el.onerror = () => {
    if (token !== voiceToken) return;
    voiceEl = null;
    fallback();
  };
  el.play().catch((err) => {
    if (token !== voiceToken || err?.name === 'AbortError') return;
    voiceEl = null;
    fallback();
  });
}

const state = {
  tab: 'piano',
  songId: GUIDED_SONGS[1]?.id || 'free',
  songStep: 0,
  timbre: 'piano',
  rhymeRate: 0.75,
  autoPlaying: false,
  autoPlayTimer: null,
  activeYoga: null,
  comicPage: 0,
  comicAuto: false,
  comicSpeaking: false,
  comicFlip: null,
  comicShowCover: true,
  stepIndex: 0,
  yogaSec: 15,
  yogaRunning: false,
  yogaInterval: null,
  breathInterval: null,
  doneIds: loadDone(),
};

function stopSongAutoPlay() {
  state.autoPlaying = false;
  if (state.autoPlayTimer) {
    clearTimeout(state.autoPlayTimer);
    state.autoPlayTimer = null;
  }
  const btn = $('#btnAutoPlaySong');
  if (btn) {
    btn.setAttribute('aria-pressed', 'false');
    btn.textContent = '▶️ Tự chơi bài này';
  }
}

function startSongAutoPlay() {
  stopSongAutoPlay();
  let song = GUIDED_SONGS.find((s) => s.id === state.songId);
  if (!song || !song.seq?.length) {
    state.songId = GUIDED_SONGS[1]?.id || 'free';
    song = GUIDED_SONGS.find((s) => s.id === state.songId);
  }
  if (!song || !song.seq?.length) return;
  state.autoPlaying = true;
  state.songStep = 0;
  const btn = $('#btnAutoPlaySong');
  if (btn) {
    btn.setAttribute('aria-pressed', 'true');
    btn.textContent = '⏹️ Dừng tự chơi';
  }

  const stepPlay = () => {
    if (!state.autoPlaying) return;
    if (state.songStep >= song.seq.length) {
      stopSongAutoPlay();
      state.songStep = 0;
      updatePianoUI();
      showToast(`🎵 Đã tự chơi xong bài ${song.name}!`);
      return;
    }
    const item = song.seq[state.songStep];
    const note = NOTES.find((n) => n.key === item.n);
    updatePianoUI();
    if (note) {
      playNote(note, state.timbre);
      const keyEl = $(`.xylo-key[data-note="${note.id}"]`);
      if (keyEl) {
        keyEl.classList.add('hit');
        setTimeout(() => keyEl.classList.remove('hit'), 180);
      }
    }
    state.songStep += 1;
    const waitMs = Math.max(180, (song.tempo || 220) * (item.d || 1));
    state.autoPlayTimer = setTimeout(stepPlay, waitMs);
  };

  stepPlay();
}

function loadDone() {
  try {
    const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!Array.isArray(p?.completedIds)) return [];
    return [...new Set(p.completedIds.filter((id) => VALID_DONE_IDS.has(id)))];
  } catch { return []; }
}

function markDone(id) {
  if (!state.doneIds.includes(id)) {
    state.doneIds.push(id);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ completedIds: state.doneIds })); } catch { /* ignore */ }
    updateTopProgress();
  }
}

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { t.hidden = true; }, 2200);
}

function updateTopProgress() {
  const total = FOLK_RHYMES.length + ACTIVITIES.length;
  $('#topProgress').textContent = `${state.doneIds.length}/${total}`;
}

function updatePianoUI() {
  $$('.song-chip', $('#songPicks')).forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.song === state.songId);
  });

  const activeSong = GUIDED_SONGS.find((s) => s.id === state.songId);
  const expectedKey = activeSong?.seq?.[state.songStep]?.n || null;
  const expectedNoteObj = expectedKey ? NOTES.find((n) => n.key === expectedKey) : null;

  const lyricsEl = $('#songLyrics');
  if (lyricsEl) {
    if (activeSong?.lyric) {
      lyricsEl.hidden = false;
      lyricsEl.innerHTML = `<strong>🎤 Lời bài hát ${activeSong.name}:</strong>${activeSong.lyric}`;
    } else {
      lyricsEl.hidden = true;
      lyricsEl.textContent = '';
    }
  }

  if (state.autoPlaying && activeSong?.seq?.length) {
    $('#pianoGuide').textContent = `🎵 Đang tự chơi: ${activeSong.name} — Nốt ${Math.min(state.songStep + 1, activeSong.seq.length)}/${activeSong.seq.length}`;
  } else {
    $('#pianoGuide').textContent = expectedNoteObj
      ? `✨ Bấm phím đang phát sáng (${expectedNoteObj.label}) — Bước ${state.songStep + 1}/${activeSong.seq.length}`
      : '✨ Chạm phím bất kỳ để tạo giai điệu vui tai!';
  }

  $$('.xylo-key', $('#xylophone')).forEach((btn) => {
    btn.classList.toggle('hint', Boolean(expectedNoteObj && expectedNoteObj.id === btn.dataset.note));
  });
}

function renderSongList(filterText = '') {
  const q = filterText.trim().toLowerCase();
  const list = q
    ? GUIDED_SONGS.filter((s) => s.name.toLowerCase().includes(q))
    : GUIDED_SONGS;

  $('#songPicks').innerHTML = list.length
    ? list.map((s) => `<button class="song-chip${s.id === state.songId ? ' active' : ''}" data-song="${s.id}" type="button">${s.name}</button>`).join('')
    : '<div style="padding:10px;text-align:center;color:#9d174d;font-size:0.85rem;">Không tìm thấy bài hát phù hợp</div>';

  $$('.song-chip', $('#songPicks')).forEach((btn) => {
    btn.addEventListener('click', () => {
      stopSongAutoPlay();
      state.songId = btn.dataset.song;
      state.songStep = 0;
      updatePianoUI();
    });
  });
}

function renderPiano() {
  renderSongList();
  const searchEl = $('#songSearchInput');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => renderSongList(e.target.value));
  }

  const SHARP_AFTER = new Set(['c1', 'd1', 'f1', 'g1', 'a1', 'c2', 'd2', 'f2']);
  const xyloEl = $('#xylophone');
  xyloEl.dataset.inst = state.timbre;
  xyloEl.innerHTML = NOTES.map((n) => `
    <button class="xylo-key" data-note="${n.id}" style="--key-color:${n.color}${n.ink ? `;--key-ink:${n.ink}` : ''}" type="button">
      ${SHARP_AFTER.has(n.key) ? '<span class="piano-sharp" aria-hidden="true"></span>' : ''}
      <span>${n.label}</span>
    </button>
  `).join('');

  $$('.xylo-key', $('#xylophone')).forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.autoPlaying) stopSongAutoPlay();
      const note = NOTES.find((n) => n.id === btn.dataset.note);
      if (!note) return;
      playNote(note, state.timbre);
      btn.classList.add('hit');
      setTimeout(() => btn.classList.remove('hit'), 130);
      const activeSong = GUIDED_SONGS.find((s) => s.id === state.songId);
      const expectedKey = activeSong?.seq?.[state.songStep]?.n || null;
      if (expectedKey && note.key === expectedKey) {
        state.songStep += 1;
        if (state.songStep >= activeSong.seq.length) {
          state.songStep = 0;
          showToast(`🎉 Hoan hô! Bé đánh xong bài ${activeSong.name}!`);
        }
      }
      updatePianoUI();
    });
  });

  updatePianoUI();
}

function renderRhymes() {
  $('#rhymeGrid').innerHTML = FOLK_RHYMES.map((r) => `
    <article class="rhyme-card ${state.doneIds.includes(r.id) ? 'done' : ''}">
      <div class="rhyme-head">
        <span class="rhyme-title">${r.emoji} ${r.title}</span>
        <span>${state.doneIds.includes(r.id) ? '⭐' : ''}</span>
      </div>
      <div class="rhyme-lines">${r.lines}</div>
      <p class="rhyme-tip">💡 ${r.tip}</p>
      <div class="rhyme-actions">
        <button class="btn-main" data-speak-rhyme="${r.id}" type="button">🔊 Nghe đọc đồng dao</button>
      </div>
    </article>
  `).join('');

  $$('[data-speak-rhyme]', $('#rhymeGrid')).forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = FOLK_RHYMES.find((x) => x.id === btn.dataset.speakRhyme);
      if (!r) return;
      speakAudio(`rhyme-${r.id}`, `${r.title}. ${r.lines.replace(/\n/g, ', ')}`, () => {
        markDone(r.id);
        renderRhymes();
        showToast(`⭐ Bé vừa nghe xong bài ${r.title}!`);
      }, state.rhymeRate);
    });
  });
}

function renderActivityGrid(selector, items) {
  const grid = $(selector);
  if (!grid) return;
  grid.innerHTML = items.map((a) => {
    const done = state.doneIds.includes(a.id);
    const stepCount = a.steps?.length || 1;
    const baseTag = a.tag || (a.kind === 'selfcare' ? '🧸 Tự lập' : '🤸 Thể dục');
    const tag = baseTag + (stepCount > 1 ? ` · ${stepCount} bước` : '');
    return `
    <article class="yoga-card activity-card ${done ? 'done' : ''}" data-activity="${a.id}" role="button" tabindex="0" aria-label="${a.title}">
      <div class="activity-art">
        <img src="${comicArt(a.id)}" alt="${a.title}" loading="lazy" onerror="this.onerror=null;this.src='${cardArt(a.id)}'" />
        <span class="activity-tag">${tag}</span>
        ${done ? '<span class="activity-star" aria-label="Đã hoàn thành">⭐</span>' : ''}
      </div>
      <div class="activity-body">
        <h3>${a.title}</h3>
        <p>${a.short}</p>
        <div class="activity-cta">${done ? '⭐ Đã hoàn thành' : '📖 Đọc truyện tranh →'}</div>
      </div>
    </article>`;
  }).join('');

  $$('.yoga-card', grid).forEach((card) => {
    card.addEventListener('click', () => openComic(card.dataset.activity));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openComic(card.dataset.activity);
      }
    });
  });
}

function renderActivityGrids() {
  renderActivityGrid('#yogaGrid', [...EXERCISE_ACTIVITIES, ...MOVEMENT_HEALTH]);
  renderActivityGrid('#selfCareGrid', [...SELF_CARE, ...SELF_CARE_HEALTH]);
}

function stopBreathingAnim() {
  if (state.breathInterval) {
    clearInterval(state.breathInterval);
    state.breathInterval = null;
  }
}

function getSteps(pose) {
  if (pose?.steps?.length) return pose.steps;
  return [{ title: pose.title, text: pose.guide }];
}

function stepSeconds(pose, idx) {
  if (pose.breathing) return idx >= 2 ? 8 : 6;
  return pose.kind === 'selfcare' ? 10 : 6;
}

function stepAudioKey(pose, idx) {
  return `${pose.kind === 'selfcare' ? 'selfcare' : 'yoga'}-${pose.id}-s${idx + 1}`;
}

function updateYogaTimerButton() {
  const btn = $('#btnStartYogaTimer');
  if (!btn || !state.activeYoga) return;
  if (state.yogaRunning) {
    btn.textContent = '⏹️ Dừng bước này';
  } else {
    const steps = getSteps(state.activeYoga);
    const idx = Math.min(state.stepIndex, steps.length - 1);
    btn.textContent = `⏱️ Bắt đầu bước ${idx + 1} (${stepSeconds(state.activeYoga, idx)}s)`;
  }
}

function stopYogaTimer() {
  if (state.yogaInterval) {
    clearInterval(state.yogaInterval);
    state.yogaInterval = null;
  }
  state.yogaRunning = false;
  if (state.activeYoga) {
    const steps = getSteps(state.activeYoga);
    const idx = Math.min(state.stepIndex, steps.length - 1);
    state.yogaSec = stepSeconds(state.activeYoga, idx);
    const timer = $('#yogaTimer');
    if (timer) timer.textContent = `${state.yogaSec}s`;
  }
  updateYogaTimerButton();
}

function startYogaStepTimer() {
  if (!state.activeYoga) return;
  if (state.yogaInterval) {
    clearInterval(state.yogaInterval);
    state.yogaInterval = null;
  }
  const pose = state.activeYoga;
  const steps = getSteps(pose);
  const idx = state.stepIndex;
  state.yogaSec = stepSeconds(pose, idx);
  $('#yogaTimer').textContent = `${state.yogaSec}s`;
  state.yogaRunning = true;
  updateYogaTimerButton();
  if (pose.breathing && !state.breathInterval) startBreathAnimation();
  const step = steps[idx];
  speakAudio(stepAudioKey(pose, idx), `${step.title}. ${step.text}`);
  state.yogaInterval = setInterval(() => {
    state.yogaSec -= 1;
    $('#yogaTimer').textContent = `${Math.max(0, state.yogaSec)}s`;
    if (state.yogaSec <= 0) {
      clearInterval(state.yogaInterval);
      state.yogaInterval = null;
      state.yogaRunning = false;
      playDrum('bell');
      if (idx < steps.length - 1) {
        stopVoice();
        showToast(`✅ Xong bước ${idx + 1}! Sang bước ${idx + 2} nhé!`);
        state.stepIndex = idx + 1;
        renderActiveStep();
        startYogaStepTimer();
      } else {
        markDone(pose.id);
        renderActivityGrids();
        showToast(`🎉 Hoan hô! Bé đã làm xong ${pose.title}!`);
        updateYogaTimerButton();
      }
    }
  }, 1000);
}

function startBreathAnimation() {
  let inhale = true;
  const circle = $('#breathCircle');
  const toggle = () => {
    if (!circle) return;
    circle.classList.toggle('inhale', inhale);
    circle.classList.toggle('exhale', !inhale);
    circle.textContent = inhale ? '🌬️ Hít vào...' : '😌 Thở ra chậm...';
    inhale = !inhale;
  };
  setTimeout(toggle, 120);
  state.breathInterval = setInterval(toggle, 4000);
}

function renderActiveStep() {
  const pose = state.activeYoga;
  if (!pose) return;
  const steps = getSteps(pose);
  const idx = Math.max(0, Math.min(state.stepIndex, steps.length - 1));
  state.stepIndex = idx;
  const step = steps[idx];

  stopBreathingAnim();
  $('#yogaStage').dataset.kind = pose.kind;
  $('#yogaTitle').textContent = `${pose.emoji} ${pose.title}`;
  $('#yogaStepLabel').textContent = `Bước ${idx + 1}/${steps.length}: ${step.title}`;

  const art = `<img class="stage-art" src="${comicArt(pose.id, `-s${idx + 1}`)}" alt="${pose.title} - bước ${idx + 1}" onerror="this.onerror=null;this.src='${cardArt(pose.id, `-s${idx + 1}`)}'" />`;
  if (pose.breathing) {
    $('#yogaVisual').innerHTML = `${art}
      <div class="breath-wrap">
        <div class="breath-circle" id="breathCircle">Hít vào...</div>
      </div>`;
    startBreathAnimation();
  } else {
    $('#yogaVisual').innerHTML = art;
  }

  $('#yogaGuide').textContent = step.text;
  $('#stepStrip').innerHTML = steps.map((s, i) => `
    <button class="step-chip ${i === idx ? 'active' : ''}" data-step="${i}" type="button" aria-pressed="${i === idx}" aria-label="Bước ${i + 1}: ${s.title}">
      <img src="${comicArt(pose.id, `-s${i + 1}`)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${cardArt(pose.id, `-s${i + 1}`)}'" />
      <span class="step-no">${i + 1}</span>
      <strong>${s.title}</strong>
    </button>`).join('');
  $$('[data-step]', $('#stepStrip')).forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = Number(btn.dataset.step);
      if (next === state.stepIndex) return;
      stopYogaTimer();
      stopBreathingAnim();
      stopVoice();
      state.stepIndex = next;
      renderActiveStep();
    });
  });

  state.yogaSec = stepSeconds(pose, idx);
  $('#yogaTimer').textContent = `${state.yogaSec}s`;
  state.yogaRunning = false;
  updateYogaTimerButton();
  $('#btnSpeakYoga').textContent = '🔊 Nghe bước này';
  $('#btnNextStep').hidden = idx === steps.length - 1;
}

function getComicPages(pose) {
  const steps = getSteps(pose);
  const prefix = pose.kind === 'selfcare' ? 'selfcare' : 'yoga';
  const groupLabel = pose.kind === 'exercise' ? 'Thể dục' : 'Tự chăm sóc';
  const pages = [
    {
      image: `./assets/comic-pages/${pose.id}-p0.webp`,
      kind: 'cover',
      kicker: 'Truyện tranh Cơ thể khỏe',
      title: pose.title,
      subtitle: `${groupLabel} · 2–8 tuổi`,
      audioKey: `${prefix}-${pose.id}`,
      speech: `${pose.title}. ${pose.guide}`,
      alt: pose.title,
      textBox: { type: 'cover', x: 4, y: 3, w: 92, align: 'center' },
      wash: true,
    },
  ];
  steps.forEach((step, index) => {
    const number = index + 1;
    const base = number * 2 - 1;
    pages.push({
      image: `./assets/comic-pages/${pose.id}-p${base}.webp`,
      kind: 'step',
      kicker: `Bước ${number}/${steps.length}`,
      text: `${step.title}. ${step.text}`,
      audioKey: stepAudioKey(pose, index),
      speech: `${step.title}. ${step.text}`,
      alt: `${pose.title} - bước ${number}`,
      textBox: { x: 5, y: 3, w: 68, dropcap: true },
      wash: true,
    });
    pages.push({
      image: `./assets/comic-pages/${pose.id}-p${base + 1}.webp`,
      kind: 'detail',
      kicker: `Bước ${number}/${steps.length} · Nhìn kỹ`,
      text: 'Bé nhìn kỹ hình này nhé!',
      audioKey: 'comic-detail',
      speech: 'Bé nhìn kỹ hình này và làm chậm lại nhé!',
      alt: `${pose.title} - nhìn kỹ bước ${number}`,
      textBox: { x: 8, y: 3, w: 84, align: 'center' },
      wash: true,
    });
  });
  pages.push({
    image: `./assets/comic-pages/${pose.id}-p7.webp`,
    kind: 'back',
    kicker: 'Bé làm thử nhé',
    title: 'Bé đã đọc hết truyện',
    subtitle: 'Hãy thử làm theo ba bước hôm nay nhé!',
    audioKey: 'comic-ending',
    speech: 'Bé đã đọc hết truyện. Hãy thử làm theo ba bước hôm nay nhé!',
    alt: pose.title,
    textBox: { type: 'backcover', x: 8, y: 5, w: 84, align: 'center' },
    wash: false,
  });
  return pages;
}

function createComicPageText(page) {
  const box = page && page.textBox;
  if (!box) return null;
  const el = document.createElement('div');
  el.className = `page-text${box.type ? ` is-${box.type}` : ''}${box.type === 'backcover' ? ' is-cover' : ''}`;
  el.style.left = `${box.x ?? 5}%`;
  el.style.top = `${box.y ?? 4}%`;
  el.style.width = `${box.w ?? 90}%`;
  if (box.align) el.style.textAlign = box.align;
  if (box.dropcap) el.classList.add('dropcap');

  if (box.type === 'cover' || box.type === 'backcover') {
    const kicker = document.createElement('span');
    kicker.className = 'cover-kicker';
    kicker.textContent = page.kicker || 'Truyện tranh Cơ thể khỏe';
    const title = document.createElement('span');
    title.className = 'cover-title';
    title.textContent = page.title || '';
    const sub = document.createElement('span');
    sub.className = 'cover-sub';
    sub.textContent = page.subtitle || '';
    const age = document.createElement('span');
    age.className = 'cover-age';
    age.textContent = '2–8 tuổi';
    el.append(kicker, title, sub, age);
  } else {
    el.textContent = page.text || '';
  }
  return el;
}

function syncComicPageUnits() {
  document.querySelectorAll('#comicBook .book-page').forEach((el) => {
    const width = el.getBoundingClientRect().width;
    if (width > 0) el.style.setProperty('--u', `${width / 100}px`);
  });
}

function getVisibleComicIndexes(idx) {
  const pose = state.activeYoga;
  if (!pose) return [idx];
  const pages = getComicPages(pose);
  const orientation = state.comicFlip && state.comicFlip.getOrientation
    ? state.comicFlip.getOrientation()
    : 'portrait';
  if (orientation !== 'landscape') return [idx];
  if (state.comicShowCover && idx === 0) return [idx];
  if (idx + 1 < pages.length) return [idx, idx + 1];
  return [idx];
}

function setComicReadingPage(idx) {
  document.querySelectorAll('#comicBook .book-page').forEach((el) => {
    el.classList.toggle('is-reading', idx !== null && idx !== undefined && Number(el.dataset.page) === idx);
  });
}

function updateComicReaderUI() {
  const pose = state.activeYoga;
  if (!pose) return;
  const pages = getComicPages(pose);
  const visible = getVisibleComicIndexes(state.comicPage);
  const first = visible[0] + 1;
  const last = visible[visible.length - 1] + 1;
  $('#comicReaderTitle').textContent = `${pose.emoji} ${pose.title}`;
  $('#comicReaderCounter').textContent = visible.length > 1
    ? `Trang ${first}-${last} / ${pages.length}`
    : `Trang ${first} / ${pages.length}`;
  $('#comicReaderProgressFill').style.width = `${(last / pages.length) * 100}%`;
  $('#btnComicReaderPrev').disabled = state.comicPage === 0;
  $('#btnComicReaderNext').disabled = visible[visible.length - 1] >= pages.length - 1;
  $('#btnComicReaderAuto').textContent = state.comicAuto ? '⏹️ Dừng tự động' : '▶️ Tự động';
  $('#btnComicReaderAuto').setAttribute('aria-pressed', String(state.comicAuto));
  $('#btnComicReaderRead').textContent = state.comicSpeaking ? '⏹️ Dừng đọc' : '🔊 Đọc trang';
}

function stopComicSpeech() {
  stopVoice();
  state.comicSpeaking = false;
  setComicReadingPage(null);
  updateComicReaderUI();
}

function speakComicVisible() {
  const pose = state.activeYoga;
  if (!pose || !state.comicFlip) return;
  if (state.comicSpeaking) return;
  const pages = getComicPages(pose);
  const visible = getVisibleComicIndexes(state.comicPage).filter((index) => index >= state.comicPage);
  if (!visible.length) return;
  state.comicSpeaking = true;
  updateComicReaderUI();

  const finish = () => {
    state.comicSpeaking = false;
    setComicReadingPage(null);
    updateComicReaderUI();
    if (!state.comicAuto || !state.comicFlip) return;
    if (visible[visible.length - 1] >= pages.length - 1) {
      state.comicAuto = false;
      updateComicReaderUI();
      return;
    }
    setTimeout(() => {
      if (state.comicAuto && state.comicFlip) state.comicFlip.flipNext('top');
    }, 450);
  };

  const speakAt = (position) => {
    if (position >= visible.length) {
      finish();
      return;
    }
    const page = pages[visible[position]];
    if (!page) {
      speakAt(position + 1);
      return;
    }
    setComicReadingPage(visible[position]);
    speakAudio(page.audioKey, page.speech, () => {
      setComicReadingPage(null);
      speakAt(position + 1);
    });
  };
  speakAt(0);
}

function buildComicBook(pose) {
  const stage = $('#comicReaderStage');
  const wrap = $('.comic-reader-book-wrap');
  if (state.comicFlip) {
    try { state.comicFlip.destroy(); } catch (_) {}
    state.comicFlip = null;
  }
  wrap.innerHTML = '<div id="comicBook"></div>';
  const bookEl = $('#comicBook');
  const pages = getComicPages(pose);
  const pageEls = pages.map((page, index) => {
    const el = document.createElement('div');
    el.className = 'book-page';
    el.dataset.page = String(index);
    if (page.wash) el.classList.add('has-text-wash');
    const img = document.createElement('img');
    img.src = page.image;
    img.alt = page.text || page.title || pose.title;
    img.decoding = 'async';
    img.draggable = false;
    img.loading = index > 3 ? 'lazy' : 'eager';
    el.appendChild(img);
    const paper = document.createElement('div');
    paper.className = 'page-paper';
    el.appendChild(paper);
    const gutter = document.createElement('div');
    gutter.className = 'page-gutter';
    el.appendChild(gutter);
    const textEl = createComicPageText(page);
    if (textEl) el.appendChild(textEl);
    return el;
  });

  const landscape = window.innerWidth > window.innerHeight;
  const showCover = !landscape;
  state.comicShowCover = showCover;
  const ratio = 460 / 640;
  let maxHeight = Math.max(360, Math.min(940, stage.clientHeight - 24));
  let maxWidth = maxHeight * ratio;
  if (landscape) {
    const half = Math.max(220, (stage.clientWidth - 50) / 2);
    maxWidth = Math.min(maxWidth, half);
    maxHeight = maxWidth / ratio;
  } else {
    maxWidth = Math.min(maxWidth, Math.max(240, stage.clientWidth - 24));
    maxHeight = maxWidth / ratio;
  }

  const settings = {
    width: 460,
    height: 640,
    size: 'stretch',
    minWidth: 260,
    minHeight: 360,
    maxWidth,
    maxHeight,
    drawShadow: true,
    maxShadowOpacity: 0.6,
    flippingTime: 780,
    showCover,
    usePortrait: true,
    mobileScrollSupport: true,
    swipeDistance: 30,
    clickEventForward: true,
    useMouseEvents: true,
    startZIndex: 1,
    autoSize: true,
    startPage: state.comicPage,
  };
  const PageFlip = window.St && window.St.PageFlip;
  if (!PageFlip) {
    showToast('Thiếu engine lật trang');
    return;
  }
  const flip = new PageFlip(bookEl, settings);
  flip.loadFromHTML(pageEls);
  flip.on('flip', (event) => {
    const idx = event.data !== undefined ? event.data : flip.getCurrentPageIndex();
    state.comicPage = Math.max(0, Math.min(pages.length - 1, idx));
    updateComicReaderUI();
    syncComicPageUnits();
    speakComicVisible();
  });
  flip.on('changeState', (event) => {
    const value = event.data;
    if (value === 'flipping' || value === 'user_fold') {
      stopVoice();
      state.comicSpeaking = false;
      setComicReadingPage(null);
      updateComicReaderUI();
    }
  });
  state.comicFlip = flip;
  setTimeout(() => {
    try { flip.update(); } catch (_) {}
    syncComicPageUnits();
  }, 120);
}

function openComic(id) {
  const pose = ACTIVITIES.find((y) => y.id === id);
  if (!pose) return;
  stopYogaTimer();
  stopBreathingAnim();
  stopVoice();
  state.activeYoga = pose;
  state.comicPage = 0;
  state.stepIndex = 0;
  state.comicAuto = false;
  state.comicSpeaking = false;
  $('#yogaStage').hidden = true;
  document.body.classList.add('comic-open');
  const reader = $('#comicReader');
  reader.hidden = false;
  requestAnimationFrame(() => {
    if (reader.hidden) return;
    buildComicBook(pose);
    updateComicReaderUI();
    if (!state.comicSpeaking) speakComicVisible();
  });
}

function closeComicReader() {
  stopVoice();
  state.comicAuto = false;
  state.comicSpeaking = false;
  if (state.comicFlip) {
    try { state.comicFlip.destroy(); } catch (_) {}
    state.comicFlip = null;
  }
  $('#comicReader').hidden = true;
  document.body.classList.remove('comic-open');
  state.comicPage = 0;
}

function openPracticeFromComic() {
  if (!state.activeYoga) return;
  const pose = state.activeYoga;
  closeComicReader();
  state.activeYoga = pose;
  state.stepIndex = 0;
  $('#yogaStage').hidden = false;
  renderActiveStep();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openYoga(id) {
  const pose = ACTIVITIES.find((y) => y.id === id);
  if (!pose) return;
  stopYogaTimer();
  stopBreathingAnim();
  stopVoice();
  state.activeYoga = pose;
  state.stepIndex = 0;
  if (!$('#comicReader').hidden) closeComicReader();
  $('#yogaStage').hidden = false;
  renderActiveStep();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindEvents() {
  $$('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopVoice();
      stopSongAutoPlay();
      updatePianoUI();
      stopYogaTimer();
      stopBreathingAnim();
      state.tab = btn.dataset.tab;
      $$('.tab-btn').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      $('#panelPiano').hidden = state.tab !== 'piano';
      $('#panelRhymes').hidden = state.tab !== 'rhymes';
      $('#panelYoga').hidden = state.tab !== 'yoga';
    });
  });

  $('#btnAutoPlaySong').addEventListener('click', () => {
    if (state.autoPlaying) {
      stopSongAutoPlay();
      updatePianoUI();
    } else {
      startSongAutoPlay();
    }
  });

  $('#instrumentSelect').addEventListener('change', (e) => {
    state.timbre = e.target.value;
    const xyloEl = $('#xylophone');
    if (xyloEl) xyloEl.dataset.inst = state.timbre;
    showToast(`🎶 Đã đổi sang: ${e.target.options[e.target.selectedIndex].text}`);
  });

  $$('[data-rhyme-rate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.rhymeRate = Number(btn.dataset.rhymeRate) || 0.75;
      $$('[data-rhyme-rate]').forEach((b) => b.classList.toggle('active', b === btn));
      if (voiceEl) voiceEl.playbackRate = state.rhymeRate;
      showToast(`🐢 Tốc độ đồng dao: ${state.rhymeRate}x`);
    });
  });

  $$('.drum-btn').forEach((btn) => {
    btn.addEventListener('click', () => playDrum(btn.dataset.drum));
  });

  $('#btnCloseYoga').addEventListener('click', () => {
    stopYogaTimer();
    stopBreathingAnim();
    stopVoice();
    $('#yogaStage').hidden = true;
  });

  $('#btnComicReaderBack').addEventListener('click', closeComicReader);
  $('#btnComicReaderPractice').addEventListener('click', openPracticeFromComic);

  $('#btnComicReaderPrev').addEventListener('click', () => {
    if (!state.comicFlip || state.comicPage <= 0) return;
    stopComicSpeech();
    state.comicFlip.flipPrev('top');
  });

  $('#btnComicReaderNext').addEventListener('click', () => {
    if (!state.comicFlip) return;
    const pages = getComicPages(state.activeYoga);
    if (state.comicPage >= pages.length - 1) return;
    stopComicSpeech();
    state.comicFlip.flipNext('top');
  });

  $('#btnComicReaderRead').addEventListener('click', () => {
    if (!state.activeYoga) return;
    if (state.comicSpeaking) {
      stopComicSpeech();
    } else {
      stopComicSpeech();
      speakComicVisible();
    }
  });

  $('#btnComicReaderAuto').addEventListener('click', () => {
    if (!state.activeYoga) return;
    state.comicAuto = !state.comicAuto;
    if (state.comicAuto) {
      stopComicSpeech();
      speakComicVisible();
    } else {
      stopComicSpeech();
    }
  });

  $('#btnYogaComic').addEventListener('click', () => {
    if (state.activeYoga) openComic(state.activeYoga.id);
  });

  window.addEventListener('resize', () => {
    if (state.comicFlip && !$('#comicReader').hidden) {
      try { state.comicFlip.update(); } catch (_) {}
      syncComicPageUnits();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('#comicReader').hidden) closeComicReader();
  });

  $('#btnSpeakYoga').addEventListener('click', () => {
    if (!state.activeYoga) return;
    const steps = getSteps(state.activeYoga);
    const idx = state.stepIndex;
    const step = steps[idx];
    speakAudio(stepAudioKey(state.activeYoga, idx), `${step.title}. ${step.text}`);
  });

  $('#btnStartYogaTimer').addEventListener('click', () => {
    if (!state.activeYoga) return;
    if (state.yogaRunning) {
      stopYogaTimer();
      stopVoice();
      stopBreathingAnim();
      return;
    }
    startYogaStepTimer();
  });

  $('#btnNextStep').addEventListener('click', () => {
    if (!state.activeYoga) return;
    const steps = getSteps(state.activeYoga);
    if (state.stepIndex >= steps.length - 1) return;
    stopYogaTimer();
    stopVoice();
    state.stepIndex += 1;
    renderActiveStep();
  });
}

updateTopProgress();
renderPiano();
renderRhymes();
renderActivityGrids();
bindEvents();
