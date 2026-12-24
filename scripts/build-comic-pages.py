#!/usr/bin/env python3
"""Dựng 8 trang sách dọc 1024x1440 cho mỗi hoạt động từ 7 ảnh màu nước.

Mỗi trang có phần trên là nền giấy mờ để đặt chữ, phần dưới là tranh màu nước.
Dùng cho trình đọc lật trang StPageFlip (2 trang ở màn hình ngang).
"""
from pathlib import Path
import re

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "comic"
OUT = ROOT / "assets" / "comic-pages"
W, H = 1024, 1440
ART_W, ART_H = 1024, 768
ART_Y = 520

PAGE_SUFFIXES = ["", "-s1", "-s1b", "-s2", "-s2b", "-s3", "-s3b", ""]


def fit_cover(image: Image.Image, width: int, height: int) -> Image.Image:
    scale = max(width / image.width, height / image.height)
    resized = image.resize(
        (int(image.width * scale + 0.5), int(image.height * scale + 0.5)),
        Image.Resampling.LANCZOS,
    )
    left = (resized.width - width) // 2
    top = (resized.height - height) // 2
    return resized.crop((left, top, left + width, top + height))


def compose(source: Path, target: Path) -> None:
    image = Image.open(source).convert("RGB")
    background = fit_cover(image, W, H).filter(ImageFilter.GaussianBlur(30))
    page = Image.blend(background, Image.new("RGB", (W, H), (255, 250, 238)), 0.34)
    page.paste(image.resize((ART_W, ART_H), Image.Resampling.LANCZOS), (0, ART_Y))

    # Làm dịu vùng chữ phía trên.
    wash = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(wash)
    for y in range(0, 640):
        alpha = int(150 * (1 - y / 640))
        draw.line([(0, y), (W, y)], fill=(255, 250, 238, alpha))
    page = Image.alpha_composite(page.convert("RGBA"), wash).convert("RGB")

    target.parent.mkdir(parents=True, exist_ok=True)
    page.save(target, "WEBP", quality=82, method=6)


def main() -> None:
    # Lấy id gốc từ ảnh bìa (các file không có hậu tố -s...).
    covers = sorted(p for p in SRC.glob("*.jpg") if not re.search(r"-s[1-3]b?$", p.stem))
    made = 0
    for cover in covers:
        activity_id = cover.stem
        for index, suffix in enumerate(PAGE_SUFFIXES):
            source = SRC / f"{activity_id}{suffix}.jpg"
            if not source.exists():
                raise FileNotFoundError(source)
            compose(source, OUT / f"{activity_id}-p{index}.webp")
            made += 1
    print(f"[OK] Đã dựng {made} trang sách cho {len(covers)} hoạt động.")


if __name__ == "__main__":
    main()
