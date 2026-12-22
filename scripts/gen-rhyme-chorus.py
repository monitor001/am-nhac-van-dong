"""Sinh 12 bài đồng dao đúng chất ĐỒNG DAO VIỆT NAM:
- Đọc chậm rãi từng câu ngắn, ngắt nghỉ đúng phách (0.35s giữa các câu).
- Căn khớp độ dài từng câu của 3 giọng khác nhau (ngoc_huyen, ha_my, bao_trang) để đọc ĐỒNG THANH sát nhịp (không bị lệch/vang bè).
- Lồng tiếng phách tre gõ nhịp đồng dao nhẹ nhàng ở nền (88 BPM).
"""
import json
import math
import shutil
import struct
import subprocess
import tempfile
import urllib.request
import wave
from pathlib import Path

BASE = "http://127.0.0.1:8080"
FFMPEG = shutil.which("ffmpeg")
FFPROBE = shutil.which("ffprobe")
ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "src" / "data.js"
OUT = ROOT / "assets" / "audio"

VOICES = ["ngoc_huyen", "ha_my", "bao_trang"]
SR = 24000


def load_rhymes_from_js():
    """Đọc danh sách 12 bài đồng dao (giữ nguyên xuống dòng từng câu) qua node."""
    script = (
        f"import {{ FOLK_RHYMES }} from '{DATA_JS.as_uri()}';"
        "console.log(JSON.stringify(FOLK_RHYMES));"
    )
    out = subprocess.check_output(["node", "--input-type=module", "-e", script], text=True, encoding="utf-8")
    return json.loads(out)


def synth_wav(text: str, voice: str) -> bytes:
    body = json.dumps({"voice": voice, "input": text, "response_format": "wav"}).encode("utf-8")
    req = urllib.request.Request(f"{BASE}/v1/audio/speech", data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as resp:
        return resp.read()


def trim_wav(raw: bytes, dst: Path) -> float:
    """Cắt khoảng lặng đầu/cuối, chuẩn hóa 24kHz mono và trả về độ dài (giây)."""
    tmp_in = dst.with_suffix(".in.wav")
    tmp_in.write_bytes(raw)
    subprocess.run(
        [
            FFMPEG, "-y", "-loglevel", "error", "-i", str(tmp_in),
            "-af", "silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse",
            "-ar", str(SR), "-ac", "1", str(dst),
        ],
        check=True,
    )
    tmp_in.unlink(missing_ok=True)
    with wave.open(str(dst), "rb") as w:
        return w.getnframes() / float(w.getframerate())


def make_phach_track(duration_sec: float, dst: Path, bpm: float = 92.0) -> None:
    """Tạo tiếng phách tre + trống con gõ nhịp đồng dao rõ ràng, vui tai (phách mạnh - phách nhẹ)."""
    total = int(duration_sec * SR)
    beat_samples = int((60.0 / bpm) * SR)
    buf = [0.0] * total
    click_len = int(0.065 * SR)

    pos = int(0.05 * SR)
    beat_idx = 0
    while pos + click_len < total:
        strong = (beat_idx % 2 == 0)
        freq = 780.0 if strong else 1180.0
        amp = 0.42 if strong else 0.28
        for i in range(click_len):
            t = i / SR
            env = math.exp(-t * 48.0)
            # Tiếng gỗ phách tre vang ấm + nhịp trống con nhẹ ở phách mạnh
            wood = (
                math.sin(2 * math.pi * freq * t)
                + 0.45 * math.sin(2 * math.pi * freq * 1.95 * t)
                + 0.2 * math.sin(2 * math.pi * freq * 3.1 * t)
            )
            drum = (0.35 * math.exp(-t * 32.0) * math.sin(2 * math.pi * 165.0 * t)) if strong else 0.0
            buf[pos + i] += amp * env * wood + drum
        pos += beat_samples
        beat_idx += 1

    with wave.open(str(dst), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        frames = b"".join(struct.pack("<h", max(-32767, min(32767, int(x * 32767)))) for x in buf)
        w.writeframes(frames)


def synth_unison_line(text: str, td: Path, line_idx: int) -> Path:
    """Sinh 1 câu đồng dao bằng 3 giọng khác nhau, căn khớp đúng độ dài & đọc chậm 0.84x."""
    trimmed = []
    durs = []
    for vi, v in enumerate(VOICES):
        p = td / f"l{line_idx}_v{vi}.wav"
        d = trim_wav(synth_wav(text, v), p)
        trimmed.append(p)
        durs.append(max(0.25, d))

    # Độ dài mục tiêu = độ dài giọng 0 chậm lại 0.84x
    target_dur = durs[0] / 0.84

    filters = []
    for vi in range(3):
        ratio = durs[vi] / target_dur
        ratio = max(0.65, min(1.35, ratio))
        delay_ms = [0, 8, 15][vi]
        vol = [0.46, 0.36, 0.34][vi]
        filters.append(f"[{vi}:a]atempo={ratio:.4f},adelay={delay_ms}|{delay_ms},volume={vol}[a{vi}]")

    fc = (
        ";".join(filters)
        + ";[a0][a1][a2]amix=inputs=3:duration=longest:dropout_transition=0:normalize=0,"
        + "apad=pad_dur=0.34[out]"
    )
    out_wav = td / f"line_{line_idx:02d}.wav"
    subprocess.run(
        [
            FFMPEG, "-y", "-loglevel", "error",
            "-i", str(trimmed[0]), "-i", str(trimmed[1]), "-i", str(trimmed[2]),
            "-filter_complex", fc, "-map", "[out]",
            "-ar", str(SR), "-ac", "1", str(out_wav),
        ],
        check=True,
    )
    return out_wav


def build_rhyme(rhyme: dict) -> None:
    lines = [rhyme["title"]] + [ln.strip() for ln in rhyme["lines"].split("\n") if ln.strip()]
    dest = OUT / f"rhyme-{rhyme['id']}.mp3"

    with tempfile.TemporaryDirectory() as td_str:
        td = Path(td_str)
        line_wavs = [synth_unison_line(ln, td, i) for i, ln in enumerate(lines)]

        # Ghép tất cả các câu theo thứ tự
        list_file = td / "concat.txt"
        list_file.write_text("\n".join(f"file '{p.as_posix()}'" for p in line_wavs), encoding="utf-8")
        voice_full = td / "voice_full.wav"
        subprocess.run(
            [FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(list_file), "-c", "copy", str(voice_full)],
            check=True,
        )

        with wave.open(str(voice_full), "rb") as w:
            total_dur = w.getnframes() / float(w.getframerate())

        # Tạo tiếng phách tre gõ nhịp đều chạy nền
        phach_wav = td / "phach.wav"
        make_phach_track(total_dur, phach_wav, bpm=88.0)

        tmp_mp3 = dest.with_suffix(".tmp.mp3")
        subprocess.run(
            [
                FFMPEG, "-y", "-loglevel", "error",
                "-i", str(voice_full), "-i", str(phach_wav),
                "-filter_complex", "[0:a][1:a]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,acompressor=threshold=-16dB:ratio=2.5:attack=10:release=100,alimiter=limit=0.95[out]",
                "-map", "[out]",
                "-codec:a", "libmp3lame", "-b:a", "48k", "-ar", str(SR), "-ac", "1",
                str(tmp_mp3),
            ],
            check=True,
        )
        tmp_mp3.replace(dest)


def main():
    rhymes = load_rhymes_from_js()
    print(f"Generating {len(rhymes)} rhythmic unison đồng dao with {VOICES} + bamboo phách...", flush=True)
    OUT.mkdir(parents=True, exist_ok=True)
    for i, r in enumerate(rhymes, 1):
        build_rhyme(r)
        print(f"{i}/{len(rhymes)} rhyme-{r['id']}.mp3 OK", flush=True)
    print("ALL_DONG_DAO_DONE", flush=True)


if __name__ == "__main__":
    main()
