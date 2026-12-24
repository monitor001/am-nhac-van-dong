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
  return [
    {
      image: comicArt(pose.id),
      fallback: cardArt(pose.id),
      kicker: 'Trang bìa',
      text: pose.guide,
      audioKey: `${prefix}-${pose.id}`,
      speech: `${pose.title}. ${pose.guide}`,
      alt: pose.title,
    },
    ...steps.map((step, index) => ({
      image: comicArt(pose.id, `-s${index + 1}`),
      fallback: cardArt(pose.id, `-s${index + 1}`),
      kicker: `Bước ${index + 1}/${steps.length}`,
      text: `${step.title}. ${step.text}`,
      audioKey: stepAudioKey(pose, index),
      speech: `${step.title}. ${step.text}`,
      alt: `${pose.title} - bước ${index + 1}`,
    })),
  ];
}

function renderComicPage() {
  const pose = state.activeYoga;
  if (!pose) return;
  const pages = getComicPages(pose);
  const index = Math.max(0, Math.min(state.comicPage, pages.length - 1));
  state.comicPage = index;
  const page = pages[index];
  $('#comicTitle').textContent = `${pose.emoji} ${pose.title}`;
  $('#comicPage').textContent = `Trang ${index + 1}/${pages.length}`;
  const image = $('#comicImage');
  image.src = page.image;
  image.alt = page.alt;
  image.onerror = () => {
    image.onerror = null;
    image.src = page.fallback;
  };
  $('#comicKicker').textContent = page.kicker;
  $('#comicText').textContent = page.text;
  $('#btnComicPrev').disabled = index === 0;
  $('#btnComicNext').disabled = index === pages.length - 1;
  $('#comicDots').innerHTML = pages
    .map((_, i) => `<span class="comic-dot ${i === index ? 'active' : ''}"></span>`)
    .join('');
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
  $('#yogaStage').hidden = true;
  $('#comicStage').hidden = false;
  renderComicPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openPracticeFromComic() {
  if (!state.activeYoga) return;
  stopVoice();
  state.stepIndex = 0;
  $('#comicStage').hidden = true;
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
  $('#comicStage').hidden = true;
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

  $('#btnCloseComic').addEventListener('click', () => {
    stopVoice();
    $('#comicStage').hidden = true;
  });

  $('#btnComicPrev').addEventListener('click', () => {
    if (!state.activeYoga || state.comicPage <= 0) return;
    stopVoice();
    state.comicPage -= 1;
    renderComicPage();
  });

  $('#btnComicNext').addEventListener('click', () => {
    if (!state.activeYoga) return;
    const pages = getComicPages(state.activeYoga);
    if (state.comicPage >= pages.length - 1) return;
    stopVoice();
    state.comicPage += 1;
    renderComicPage();
  });

  $('#btnComicRead').addEventListener('click', () => {
    if (!state.activeYoga) return;
    const pages = getComicPages(state.activeYoga);
    const page = pages[Math.max(0, Math.min(state.comicPage, pages.length - 1))];
    if (page) speakAudio(page.audioKey, page.speech);
  });

  $('#btnComicPractice').addEventListener('click', openPracticeFromComic);

  $('#btnYogaComic').addEventListener('click', () => {
    if (state.activeYoga) openComic(state.activeYoga.id);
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
