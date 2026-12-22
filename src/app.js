import { NOTES, GUIDED_SONGS, FOLK_RHYMES, YOGA_POSES } from './data.js';

const STORAGE_KEY = 'am-nhac-van-dong-v1';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

let audioCtx = null;
let voiceEl = null;

function ensureCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playNote(freq) {
  const ctx = ensureCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.35, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.68);
}

function playDrum(kind) {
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
  if (voiceEl) {
    try { voiceEl.pause(); voiceEl.currentTime = 0; } catch { /* ignore */ }
    voiceEl = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}

function speakAudio(key, fallbackText, onEnd) {
  stopVoice();
  const fallback = () => {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(fallbackText);
    u.lang = 'vi-VN';
    u.rate = 0.92;
    if (onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  };
  const el = new Audio(`./assets/audio/${key}.mp3`);
  voiceEl = el;
  el.onended = () => { voiceEl = null; if (onEnd) onEnd(); };
  el.onerror = () => { voiceEl = null; fallback(); };
  el.play().catch(() => { voiceEl = null; fallback(); });
}

const state = {
  tab: 'piano',
  songId: 'free',
  songStep: 0,
  activeYoga: null,
  yogaSec: 15,
  yogaInterval: null,
  doneIds: loadDone(),
};

function loadDone() {
  try {
    const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return Array.isArray(p?.completedIds) ? p.completedIds : [];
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
  const total = FOLK_RHYMES.length + YOGA_POSES.length;
  $('#topProgress').textContent = `${state.doneIds.length}/${total}`;
}

function renderPiano() {
  $('#songPicks').innerHTML = GUIDED_SONGS.map((s) =>
    `<button class="song-chip ${s.id === state.songId ? 'active' : ''}" data-song="${s.id}" type="button">${s.name}</button>`
  ).join('');

  $$('.song-chip', $('#songPicks')).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.songId = btn.dataset.song;
      state.songStep = 0;
      renderPiano();
    });
  });

  const activeSong = GUIDED_SONGS.find((s) => s.id === state.songId);
  const expectedNote = activeSong?.notes?.[state.songStep] || null;
  $('#pianoGuide').textContent = expectedNote
    ? `✨ Bấm phím đang phát sáng (${NOTES.find((n) => n.id === expectedNote)?.label}) — Bước ${state.songStep + 1}/${activeSong.notes.length}`
    : '✨ Chạm phím bất kỳ để tạo giai điệu vui tai!';

  $('#xylophone').innerHTML = NOTES.map((n) => `
    <button class="xylo-key ${expectedNote === n.id ? 'hint' : ''}" data-note="${n.id}" style="background:${n.color};height:${n.h}px" type="button">
      <span>${n.label}</span>
    </button>
  `).join('');

  $$('.xylo-key', $('#xylophone')).forEach((btn) => {
    btn.addEventListener('click', () => {
      const note = NOTES.find((n) => n.id === btn.dataset.note);
      if (!note) return;
      playNote(note.freq);
      btn.classList.add('hit');
      setTimeout(() => btn.classList.remove('hit'), 130);
      if (expectedNote && note.id === expectedNote) {
        state.songStep += 1;
        if (state.songStep >= activeSong.notes.length) {
          state.songStep = 0;
          showToast(`🎉 Hoan hô! Bé đánh xong bài ${activeSong.name}!`);
        }
        renderPiano();
      }
    });
  });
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
        <button class="btn-green" data-clap="${r.id}" type="button">👏 Gõ nhịp</button>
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
      });
    });
  });

  $$('[data-clap]', $('#rhymeGrid')).forEach((btn) => {
    btn.addEventListener('click', () => playDrum('clap'));
  });
}

function renderYogaGrid() {
  $('#yogaGrid').innerHTML = YOGA_POSES.map((y) => `
    <article class="yoga-card ${state.doneIds.includes(y.id) ? 'done' : ''}" data-yoga="${y.id}" role="button" tabindex="0">
      <div class="yoga-emoji">${y.emoji}</div>
      <h3>${y.title}</h3>
      <p style="color:var(--muted);font-size:0.9rem;">${y.short}</p>
      <div style="font-weight:800;color:#16a34a;">${state.doneIds.includes(y.id) ? '⭐ Đã tập xong' : 'Bấm để tập cùng bé →'}</div>
    </article>
  `).join('');

  $$('.yoga-card', $('#yogaGrid')).forEach((card) => {
    card.addEventListener('click', () => openYoga(card.dataset.yoga));
  });
}

function openYoga(id) {
  const pose = YOGA_POSES.find((y) => y.id === id);
  if (!pose) return;
  clearInterval(state.yogaInterval);
  stopVoice();
  state.activeYoga = pose;
  state.yogaSec = 15;
  $('#yogaStage').hidden = false;
  $('#yogaTitle').textContent = `${pose.emoji} ${pose.title}`;
  $('#yogaVisual').textContent = pose.emoji;
  $('#yogaGuide').textContent = pose.guide;
  $('#yogaTimer').textContent = '15s';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindEvents() {
  $$('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopVoice();
      clearInterval(state.yogaInterval);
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

  $$('.drum-btn').forEach((btn) => {
    btn.addEventListener('click', () => playDrum(btn.dataset.drum));
  });

  $('#btnCloseYoga').addEventListener('click', () => {
    clearInterval(state.yogaInterval);
    stopVoice();
    $('#yogaStage').hidden = true;
  });

  $('#btnSpeakYoga').addEventListener('click', () => {
    if (!state.activeYoga) return;
    speakAudio(`yoga-${state.activeYoga.id}`, `${state.activeYoga.title}. ${state.activeYoga.guide}`);
  });

  $('#btnStartYogaTimer').addEventListener('click', () => {
    if (!state.activeYoga) return;
    clearInterval(state.yogaInterval);
    state.yogaSec = 15;
    $('#yogaTimer').textContent = '15s';
    speakAudio(`yoga-${state.activeYoga.id}`, `${state.activeYoga.title}. ${state.activeYoga.guide}`);
    state.yogaInterval = setInterval(() => {
      state.yogaSec -= 1;
      $('#yogaTimer').textContent = `${state.yogaSec}s`;
      if (state.yogaSec <= 0) {
        clearInterval(state.yogaInterval);
        playDrum('bell');
        markDone(state.activeYoga.id);
        renderYogaGrid();
        showToast(`🎉 Hoan hô! Bé tập xong bài ${state.activeYoga.title}!`);
      }
    }, 1000);
  });
}

updateTopProgress();
renderPiano();
renderRhymes();
renderYogaGrid();
bindEvents();
