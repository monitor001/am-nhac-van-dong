"""Sinh 12 bài đồng dao chuẩn mầm non (v5):
- 1 giọng duy nhất rõ nét (ngoc_huyen), KHÔNG trộn bè -> tuyệt đối không bị lệch chữ.
- Đọc chậm rãi (0.78x), ngắt nhịp đều giữa từng câu.
- Bổ sung tiếng VỖ TAY (👏) rõ ràng khớp đều theo từng từ trong mỗi câu thơ (kèm phách gỗ nhẹ ở nhịp mạnh).
"""
import json
import math
import random
import shutil
import struct
import subprocess
import tempfile
import urllib.request
import wave
from pathlib import Path

BASE = "http://127.0.0.1:8080"
FFMPEG = shutil.which("ffmpeg")
ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "src" / "data.js"
OUT = ROOT / "assets" / "audio"

VOICE = "ngoc_huyen"
SR = 24000
SLOW_RATE = 0.78
LINE_PAUSE = 0.38


def load_rhymes_from_js():
    script = (
        f"import {{ FOLK_RHYMES }} from '{DATA_JS.as_uri()}';"
        "console.log(JSON.stringify(FOLK_RHYMES));"
    )
    out = subprocess.check_output(["node", "--input-type=module", "-e", script], text=True, encoding="utf-8")
    return json.loads(out)


def synth_wav(text: str) -> bytes:
    body = json.dumps({"voice": VOICE, "input": text, "response_format": "wav"}).encode("utf-8")
    req = urllib.request.Request(f"{BASE}/v1/audio/speech", data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as resp:
        return resp.read()


def render_slow_line(raw: bytes, dst: Path) -> float:
    """Cắt khoảng lặng đầu/cuối, làm chậm 0.78x, chuẩn hóa 24kHz mono và trả về độ dài (giây)."""
    tmp_in = dst.with_suffix(".in.wav")
    tmp_in.write_bytes(raw)
    subprocess.run(
        [
            FFMPEG, "-y", "-loglevel", "error", "-i", str(tmp_in),
            "-af", f"silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse,atempo={SLOW_RATE}",
            "-ar", str(SR), "-ac", "1", str(dst),
        ],
        check=True,
    )
    tmp_in.unlink(missing_ok=True)
    with wave.open(str(dst), "rb") as w:
        return w.getnframes() / float(w.getframerate())


def add_clap(buf: list[float], start_idx: int, strong: bool = False) -> None:
    """Tổng hợp tiếng vỗ tay tự nhiên (nhiều xung nhỏ đặc trưng bàn tay + tiếng phách gỗ nhẹ ở nhịp mạnh)."""
    rng = random.Random(start_idx + 137)
    clap_len = int(0.085 * SR)
    if start_idx >= len(buf):
        return
    end_idx = min(len(buf), start_idx + clap_len)
    # Hai xung vỗ tay sát nhau (0ms & 11ms) giúp nghe giống tiếng vỗ tay thật hơn nhiễu đơn
    burst2 = int(0.011 * SR)
    amp = 0.42 if strong else 0.30
    prev = 0.0
    for j in range(end_idx - start_idx):
        t = j / SR
        # Lọc thông dải đơn giản quanh 1.2–2.2kHz bằng nhiễu mượt
        noise = rng.uniform(-1.0, 1.0)
        band = noise - 0.55 * prev
        prev = noise
        env1 = math.exp(-t * 58.0)
        env2 = math.exp(-max(0.0, (j - burst2) / SR) * 44.0) if j >= burst2 else 0.0
        clap_sample = amp * (0.65 * env1 + 0.75 * env2) * band * 0.65
        # Thêm tiếng phách tre nhẹ ở phách mạnh (từ 1, từ 3...)
        phach = (0.20 * math.exp(-t * 55.0) * math.sin(2 * math.pi * 860.0 * t)) if strong else 0.0
        buf[start_idx + j] += clap_sample + phach


def write_wav_samples(buf: list[float], dst: Path) -> None:
    with wave.open(str(dst), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        frames = b"".join(struct.pack("<h", max(-32767, min(32767, int(x * 32767)))) for x in buf)
        w.writeframes(frames)


def read_wav_samples(src: Path) -> list[float]:
    with wave.open(str(src), "rb") as w:
        raw = w.readframes(w.getnframes())
    n = len(raw) // 2
    return [v / 32767.0 for v in struct.unpack(f"<{n}h", raw)]


def build_rhyme(rhyme: dict) -> None:
    title = rhyme["title"]
    poem_lines = [ln.strip() for ln in rhyme["lines"].split("\n") if ln.strip()]
    dest = OUT / f"rhyme-{rhyme['id']}.mp3"

    with tempfile.TemporaryDirectory() as td_str:
        td = Path(td_str)

        # 1. Đọc tên bài (không vỗ tay) + nghỉ 0.45s + 2 tiếng vỗ tay bắt nhịp
        title_wav = td / "title.wav"
        render_slow_line(synth_wav(title), title_wav)
        title_samples = read_wav_samples(title_wav)

        # 2. Sinh từng câu thơ chậm 0.78x và đặt tiếng vỗ tay ĐÚNG TỪNG TỪ trong câu
        line_blocks = []
        for idx, line in enumerate(poem_lines):
            lw = td / f"line_{idx:02d}.wav"
            dur = render_slow_line(synth_wav(line), lw)
            samples = read_wav_samples(lw)
            words = [w for w in line.replace("!", "").replace(",", "").replace(".", "").split() if w]
            n_words = max(1, len(words))

            # Đặt tiếng vỗ tay đều theo đúng số từ trong câu (từ 1, từ 3... nhấn mạnh nhẹ hơn từ 2, 4)
            step = len(samples) / float(n_words)
            pad_samples = int(LINE_PAUSE * SR)
            block = samples + [0.0] * pad_samples
            for wi in range(n_words):
                pos = int(wi * step + 0.015 * SR)
                add_clap(block, pos, strong=(wi % 2 == 0))
            line_blocks.append(block)

        # Ghép: tên bài + nghỉ + 2 nhịp vỗ tay dạo đầu + toàn bộ các câu đồng dao
        intro_gap = [0.0] * int(1.05 * SR)
        add_clap(intro_gap, int(0.20 * SR), strong=True)
        add_clap(intro_gap, int(0.62 * SR), strong=False)

        full = title_samples + intro_gap
        for b in line_blocks:
            full.extend(b)

        full_wav = td / "full.wav"
        write_wav_samples(full, full_wav)

        tmp_mp3 = dest.with_suffix(".tmp.mp3")
        subprocess.run(
            [
                FFMPEG, "-y", "-loglevel", "error", "-i", str(full_wav),
                "-af", "acompressor=threshold=-16dB:ratio=2.2:attack=8:release=90,alimiter=limit=0.95",
                "-codec:a", "libmp3lame", "-b:a", "48k", "-ar", str(SR), "-ac", "1",
                str(tmp_mp3),
            ],
            check=True,
        )
        tmp_mp3.replace(dest)


def main():
    rhymes = load_rhymes_from_js()
    print(f"Generating {len(rhymes)} crisp single-voice slow đồng dao with per-word claps...", flush=True)
    OUT.mkdir(parents=True, exist_ok=True)
    for i, r in enumerate(rhymes, 1):
        build_rhyme(r)
        print(f"{i}/{len(rhymes)} rhyme-{r['id']}.mp3 OK", flush=True)
    print("ALL_V5_CLAP_DONE", flush=True)


if __name__ == "__main__":
    main()
