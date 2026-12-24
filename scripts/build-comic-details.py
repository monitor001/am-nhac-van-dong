#!/usr/bin/env python3
"""Tạo ảnh cận cảnh cho từng bước bằng cách cắt sâu vào ảnh màu nước gốc.

Mỗi hoạt động có 3 ảnh cận cảnh (s1b, s2b, s3b), tổng 90 ảnh. Cách này giữ
đúng nhân vật và bối cảnh của ảnh gốc, tránh AI vẽ thêm nhân vật phụ.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
COMIC_DIR = ROOT / "assets" / "comic"
ZOOM = 0.8


def main() -> None:
    files = sorted(COMIC_DIR.glob("*-s[123].jpg"))
    # Chỉ lấy ảnh gốc s1/s2/s3, bỏ các ảnh cận cảnh cũ (s1b...).
    files = [p for p in files if not p.stem.endswith("b")]
    made = 0
    for source in files:
        image = Image.open(source).convert("RGB")
        width, height = image.size
        crop_w = int(width * ZOOM)
        crop_h = int(height * ZOOM)
        left = (width - crop_w) // 2
        top = (height - crop_h) // 2
        detail = image.crop((left, top, left + crop_w, top + crop_h))
        detail = detail.resize((width, height), Image.Resampling.LANCZOS)
        target = COMIC_DIR / f"{source.stem}b.jpg"
        detail.save(target, "JPEG", quality=88, optimize=True)
        made += 1
    print(f"[OK] Đã tạo {made} ảnh cận cảnh từ ảnh gốc.")


if __name__ == "__main__":
    main()
