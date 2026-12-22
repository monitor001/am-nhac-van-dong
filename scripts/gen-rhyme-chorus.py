"""Sinh 12 bài đồng dao đọc CHẬM và ĐỒNG THANH (hòa nhiều giọng VieNeu-TTS bằng ffmpeg)."""
import json
import shutil
import subprocess
import tempfile
import urllib.request
from pathlib import Path

BASE = "http://127.0.0.1:8080"
FFMPEG = shutil.which("ffmpeg")
ROOT = Path(__file__).resolve().parent.parent
TEXTS = ROOT / ".tmp-audio" / "tts-texts.json"
OUT = ROOT / "assets" / "audio"


def list_voices():
    with urllib.request.urlopen(f"{BASE}/v1/voices", timeout=30) as r:
        data = json.loads(r.read().decode("utf-8"))
    if isinstance(data, dict) and "voices" in data:
        return [v["id"] if isinstance(v, dict) else v for v in data["voices"]]
    if isinstance(data, list):
        return [v["id"] if isinstance(v, dict) else v for v in data]
    return []


def synth_wav(text: str, voice: str) -> bytes:
    body = json.dumps({"voice": voice, "input": text, "response_format": "wav"}).encode("utf-8")
    req = urllib.request.Request(f"{BASE}/v1/audio/speech", data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as resp:
        return resp.read()


def make_slow_chorus(wavs: list[bytes], dest: Path) -> None:
    """Chậm lại (0.78x) + hòa 3 giọng đồng thanh (offset nhẹ 0ms / 38ms / 75ms) -> MP3 mono 24kHz."""
    with tempfile.TemporaryDirectory() as td:
        paths = []
        for idx, data in enumerate(wavs):
            p = Path(td) / f"v{idx}.wav"
            p.write_bytes(data)
            paths.append(str(p))

        # Lọc khoảng lặng đầu, làm chậm 0.78x, tạo hiệu ứng đồng thanh tự nhiên nhiều người cùng đọc
        fc = (
            "[0:a]silenceremove=start_periods=1:start_threshold=-45dB,atempo=0.78,volume=0.52[a0];"
            "[1:a]silenceremove=start_periods=1:start_threshold=-45dB,atempo=0.78,adelay=38|38,volume=0.45[a1];"
            "[2:a]silenceremove=start_periods=1:start_threshold=-45dB,atempo=0.78,adelay=72|72,volume=0.42[a2];"
            "[a0][a1][a2]amix=inputs=3:duration=longest:dropout_transition=0:normalize=0,"
            "acompressor=threshold=-16dB:ratio=3:attack=10:release=120,alimiter=limit=0.95[out]"
        )
        tmp = dest.with_suffix(".tmp.mp3")
        cmd = [
            FFMPEG, "-y", "-loglevel", "error",
            "-i", paths[0], "-i", paths[1], "-i", paths[2],
            "-filter_complex", fc,
            "-map", "[out]",
            "-codec:a", "libmp3lame", "-b:a", "48k", "-ar", "24000", "-ac", "1",
            str(tmp),
        ]
        subprocess.run(cmd, check=True)
        tmp.replace(dest)


def main():
    voices = list_voices()
    print("Available voices:", voices[:12], flush=True)
    # Chọn 3 giọng tiếng Việt êm, vui để tạo đồng thanh
    preferred = ["ngoc_huyen", "ngoc_linh", "binh", "tuyen", "ly", "doan", "vinh"]
    picked = [v for v in preferred if v in voices][:3]
    while len(picked) < 3:
        picked.append(voices[len(picked) % len(voices)] if voices else "ngoc_huyen")
    print("Chorus voices:", picked, flush=True)

    items = json.loads(TEXTS.read_text(encoding="utf-8"))
    rhymes = [i for i in items if i["key"].startswith("rhyme-")]
    print(f"Generating {len(rhymes)} slow unison-chorus folk rhymes...", flush=True)

    OUT.mkdir(parents=True, exist_ok=True)
    for idx, item in enumerate(rhymes, 1):
        # Thêm dấu chấm ngắt câu giữa các dòng để đọc rõ nhịp đồng dao
        text = item["text"].replace(", ", ". ")
        wavs = [synth_wav(text, v) for v in picked]
        make_slow_chorus(wavs, OUT / f"{item['key']}.mp3")
        print(f"{idx}/{len(rhymes)} {item['key']} OK", flush=True)
    print("ALL_CHORUS_DONE", flush=True)


if __name__ == "__main__":
    main()
