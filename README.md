# Âm Nhạc, Đồng Dao, Vận Động & Cơ Thể Khỏe (2–8 tuổi)

Ứng dụng offline bổ sung mảng **Thẩm mỹ Âm nhạc** và **Phát triển Thể chất** cho trẻ mầm non:
- **🎹 Đàn Cầu Vồng 8 nốt + 4 nhạc cụ gõ nhịp** + 12 bài hát hướng dẫn đánh theo phím sáng.
- **🏮 12 bài Đồng dao & Thơ mầm non Việt Nam** có giọng đọc **VieNeu-TTS offline**.
- **🤸 9 bài Tập thể dục buổi sáng cho trẻ nhỏ** (hô hấp, tay vai, bụng lườn, giậm chân, bật nhảy, thả lỏng) có giọng hướng dẫn VieNeu-TTS và đồng hồ đếm 15 giây.
- **🖼️ Thẻ minh họa Bé Gấu theo từng bước** cho mỗi bài thể dục và hoạt động tự lập: bìa là bảng 3 bước, mỗi bước có tranh lớn + hướng dẫn riêng. Cả 9 bài thể dục và 9 hoạt động tự lập dùng ảnh AI FLUX (jpg) trong `assets/cards/`; file SVG gốc được giữ làm dự phòng.
- **🧸 9 hoạt động Bé Tự Lập mỗi ngày**: rửa tay, đánh răng, rửa mặt, xúc cơm, uống nước, mặc áo, xỏ dép, cất đồ chơi, đi vệ sinh — mỗi hoạt động gồm **3 bước nhỏ**, có thẻ minh họa, giọng đọc VieNeu-TTS offline theo từng bước và đồng hồ đếm.
- **🌱 12 hoạt động Cơ thể khỏe – Con tự chăm mình (2–8 tuổi)** được gộp vào đúng **2 chủ đề** của tab Vận Động & Tự Chăm Sóc: **Thể dục** (9 bài thể dục + 3 hoạt động vận động) và **Bé tự lập mỗi ngày** (9 hoạt động tự lập + 9 hoạt động dinh dưỡng, giấc ngủ, vệ sinh). Mỗi hoạt động có 3 bước, ảnh minh họa Bé Gấu và giọng đọc VieNeu-TTS.
- **30 bài tập & hoạt động trong tab Vận Động & Tự Chăm Sóc được kể dưới dạng truyện tranh nhiều trang**: bìa + 3 trang bước + 3 trang cận cảnh + trang kết (8 trang, 7 ảnh hướng dẫn mỗi hoạt động), tranh màu nước theo phong cách app Truyện Tranh Cổ Tích. Bấm vào thẻ sẽ mở **trình đọc toàn màn hình, 2 trang khi màn hình ngang, lật trang bằng StPageFlip**, có giọng đọc tự động theo trang và nút **“Tập theo bước”** để mở lại đồng hồ tập như trước. App Truyện Tranh Cổ Tích vẫn giữ riêng 100 truyện của nó.

![Chủ đề Thể dục](docs/the-duc.png)

![Chủ đề Bé tự lập mỗi ngày](docs/be-tu-lap.png)

![Đọc bài tập dưới dạng truyện tranh](docs/truyen-tranh.png)

## Tạo lại tài nguyên

```bash
node scripts/gen-activity-cards.mjs      # tạo 18 bìa 3 bước + 54 tranh bước trong assets/cards/
node scripts/generate-exercise-images.mjs # tạo ảnh AI cho 9 bài thể dục (bìa + 3 bước)
node scripts/generate-selfcare-images.mjs --set health # tạo ảnh AI cho 12 hoạt động Cơ thể khỏe
node scripts/generate-comic-art.mjs      # tạo 120 ảnh truyện tranh màu nước cho 30 hoạt động
python scripts/build-comic-details.py    # cắt 90 ảnh cận cảnh từ 3 ảnh bước của mỗi hoạt động
python scripts/build-comic-pages.py      # dựng 240 trang sách dọc 1024×1440 cho StPageFlip
node scripts/generate-comic-generic-audio.mjs # tạo 2 MP3 dùng chung cho trang cận cảnh và trang kết
node scripts/export-tts-texts.mjs        # xuất văn bản đọc trong .tmp-audio/
node scripts/generate-selfcare-audio.mjs # tạo MP3 giọng đọc cho thể dục, Bé Tự Lập & Cơ thể khỏe
```

## Kiểm tra nội dung Cơ thể khỏe

```bash
node tests/health-care.test.mjs
# Kiểm tra đủ 30 hoạt động, 2 chủ đề, 3 bước, ảnh màu nước, ảnh cận cảnh và giọng đọc.
```
