# Âm Nhạc, Đồng Dao & Vận Động Mầm Non (2–6 tuổi)

Ứng dụng offline bổ sung mảng **Thẩm mỹ Âm nhạc** và **Phát triển Thể chất** cho trẻ mầm non:
- **🎹 Đàn Cầu Vồng 8 nốt + 4 nhạc cụ gõ nhịp** + 12 bài hát hướng dẫn đánh theo phím sáng.
- **🏮 12 bài Đồng dao & Thơ mầm non Việt Nam** có giọng đọc **VieNeu-TTS offline**.
- **🤸 9 bài Tập thể dục buổi sáng cho trẻ nhỏ** (hô hấp, tay vai, bụng lườn, giậm chân, bật nhảy, thả lỏng) có giọng hướng dẫn VieNeu-TTS và đồng hồ đếm 15 giây.
- **🖼️ Thẻ minh họa Bé Gấu theo từng bước** cho mỗi bài thể dục và hoạt động tự lập: bìa là bảng 3 bước, mỗi bước có tranh lớn + hướng dẫn riêng. Cả 9 bài thể dục và 9 hoạt động tự lập dùng ảnh AI FLUX (jpg) trong `assets/cards/`; file SVG gốc được giữ làm dự phòng.
- **🧸 9 hoạt động Bé Tự Lập mỗi ngày**: rửa tay, đánh răng, rửa mặt, xúc cơm, uống nước, mặc áo, xỏ dép, cất đồ chơi, đi vệ sinh — mỗi hoạt động gồm **3 bước nhỏ**, có thẻ minh họa, giọng đọc VieNeu-TTS offline theo từng bước và đồng hồ đếm.

## Tạo lại tài nguyên

```bash
node scripts/gen-activity-cards.mjs      # tạo 18 bìa 3 bước + 54 tranh bước trong assets/cards/
node scripts/generate-exercise-images.mjs # tạo ảnh AI cho 9 bài thể dục (bìa + 3 bước)
node scripts/export-tts-texts.mjs        # xuất văn bản đọc trong .tmp-audio/
node scripts/generate-selfcare-audio.mjs # tạo MP3 giọng đọc cho thể dục & Bé Tự Lập
```
