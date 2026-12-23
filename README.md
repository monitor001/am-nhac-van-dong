# Âm Nhạc, Đồng Dao & Vận Động Mầm Non (2–6 tuổi)

Ứng dụng offline bổ sung mảng **Thẩm mỹ Âm nhạc** và **Phát triển Thể chất** cho trẻ mầm non:
- **🎹 Đàn Cầu Vồng 8 nốt + 4 nhạc cụ gõ nhịp** + 12 bài hát hướng dẫn đánh theo phím sáng.
- **🏮 12 bài Đồng dao & Thơ mầm non Việt Nam** có giọng đọc **VieNeu-TTS offline**.
- **🤸 9 bài Tập thể dục buổi sáng cho trẻ nhỏ** (hô hấp, tay vai, bụng lườn, giậm chân, bật nhảy, thả lỏng) có giọng hướng dẫn VieNeu-TTS và đồng hồ đếm 15 giây.
- **🖼️ Thẻ minh họa Bé Gấu** cho từng bài thể dục và hoạt động tự lập (SVG gốc trong `assets/cards/`), thay cho biểu tượng cảm xúc đơn giản.
- **🧸 9 hoạt động Bé Tự Lập mỗi ngày**: rửa tay, đánh răng, rửa mặt, xúc cơm, uống nước, mặc áo, xỏ dép, cất đồ chơi, đi vệ sinh — có thẻ minh họa, hướng dẫn VieNeu-TTS offline và đồng hồ đếm.

## Tạo lại tài nguyên

```bash
node scripts/gen-activity-cards.mjs      # tạo 18 thẻ SVG trong assets/cards/
node scripts/export-tts-texts.mjs        # xuất văn bản đọc trong .tmp-audio/
node scripts/generate-selfcare-audio.mjs # tạo 9 MP3 giọng đọc Bé Tự Lập
```
