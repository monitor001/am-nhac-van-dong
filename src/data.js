// Dữ liệu Đàn cầu vồng, 12 bài Đồng dao & Thơ mầm non Việt Nam, và 8 bài Vận động Yoga Động vật

export const NOTES = [
  { id: 'C4', label: 'Đô', freq: 261.63, color: '#ef4444', h: 205 },
  { id: 'D4', label: 'Rê', freq: 293.66, color: '#f97316', h: 192 },
  { id: 'E4', label: 'Mi', freq: 329.63, color: '#eab308', h: 179 },
  { id: 'F4', label: 'Fa', freq: 349.23, color: '#22c55e', h: 166 },
  { id: 'G4', label: 'Sol', freq: 392.0, color: '#06b6d4', h: 153 },
  { id: 'A4', label: 'La', freq: 440.0, color: '#3b82f6', h: 140 },
  { id: 'B4', label: 'Si', freq: 493.88, color: '#8b5cf6', h: 128 },
  { id: 'C5', label: 'Đố', freq: 523.25, color: '#ec4899', h: 116 },
];

export const GUIDED_SONGS = [
  { id: 'free', name: 'Tự do sáng tác', notes: [] },
  { id: 'star', name: '⭐ Ngôi sao lấp lánh', notes: ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4'] },
  { id: 'buom', name: '🦋 Kìa con bướm vàng', notes: ['C4', 'D4', 'E4', 'C4', 'C4', 'D4', 'E4', 'C4', 'E4', 'F4', 'G4', 'E4', 'F4', 'G4'] },
  { id: 'chau', name: '👶 Cháu lên ba', notes: ['C4', 'E4', 'G4', 'G4', 'A4', 'G4', 'E4', 'D4', 'E4', 'C4'] },
];

export const FOLK_RHYMES = [
  {
    id: 'dung-dang-dung-de',
    title: 'Dung Dăng Dung Dẻ',
    emoji: '🤝',
    lines: 'Dung dăng dung dẻ\nDắt trẻ đi chơi\nĐến cổng nhà trời\nLạy cậu lạy mợ\nCho cháu về quê\nCho dê đi học.',
    tip: 'Ba mẹ nắm tay bé đung đưa nhẹ theo nhịp đọc nhé!',
  },
  {
    id: 'chi-chi-chanh-chanh',
    title: 'Chi Chi Chành Chành',
    emoji: '🖐️',
    lines: 'Chi chi chành chành\nCái đanh thổi lửa\nCon ngựa đứt cương\nBa vương ngũ đế\nChấp chế đi tìm\nÙ à ù ập!',
    tip: 'Xòe bàn tay cho bé chấm ngón trỏ, đến câu "Ù à ù ập" thì khép tay nhẹ vui lắm!',
  },
  {
    id: 'keo-cua-lua-xe',
    title: 'Kéo Cưa Lừa Xẻ',
    emoji: '🪵',
    lines: 'Kéo cưa lừa xẻ\nÔng thợ nào khỏe\nVề ăn cơm vua\nÔng thợ nào thua\nVề bú tí mẹ.',
    tip: 'Ngồi đối diện nắm hai tay bé kéo đẩy nhịp nhàng qua lại.',
  },
  {
    id: 'tap-tam-vong',
    title: 'Tập Tầm Vông',
    emoji: '✊',
    lines: 'Tập tầm vông\nTay không tay có\nTập tầm vó\nTay có tay không\nMời các bạn đoán sao cho trúng!',
    tip: 'Giấu một món đồ nhỏ trong một bàn tay để bé đoán xem tay nào có nhé!',
  },
  {
    id: 'nu-na-nu-nong',
    title: 'Nu Na Nu Nống',
    emoji: '🦶',
    lines: 'Nu na nu nống\nCái cống nằm trong\nCon ong nằm ngoài\nCủ khoai chấm mật\nPhật ngồi phật khóc\nCon cóc nhảy ra!',
    tip: 'Bé duỗi hai chân ra, ba mẹ gõ nhẹ lần lượt từng bàn chân theo nhịp.',
  },
  {
    id: 'con-co-be-be',
    title: 'Con Cò Bé Bé',
    emoji: '🕊️',
    lines: 'Con cò bé bé\nNó đậu cành tre\nĐi không hỏi mẹ\nBiết đi đường nào\nKhi đi em hỏi\nKhi về em chào.',
    tip: 'Nhắc bé thói quen lễ phép: đi thưa, về chào ba mẹ và ông bà.',
  },
  {
    id: 'muoi-qua-trung-tron',
    title: 'Mười Quả Trứng Tròn',
    emoji: '🐣',
    lines: 'Mười quả trứng tròn\nMẹ gà ấp ủ\nHôm nay ra đủ\nMười chú gà con\nLông vàng mát dịu\nMắt đen sáng ngời.',
    tip: 'Cùng bé xòe hai bàn tay đếm đủ 10 ngón tay tương ứng 10 chú gà con!',
  },
  {
    id: 'rong-ran-len-may',
    title: 'Rồng Rắn Lên Mây',
    emoji: '🐉',
    lines: 'Rồng rắn lên mây\nCó cây lúc lắc\nCó nhà hiển vinh\nHỏi thăm thầy thuốc\nCó nhà hay không?',
    tip: 'Cả nhà nối đuôi nhau đi vòng quanh phòng khách thật vui nhộn.',
  },
  {
    id: 'canh-cam-di-lac',
    title: 'Cánh Cam Đi Lạc',
    emoji: '🐞',
    lines: 'Cánh cam đi lạc\nVào vườn hoa tươi\nGặp bác mặt trời\nTỏa tia nắng ấm\nCánh cam vui lắm\nBay về bên mẹ.',
    tip: 'Luyện phát âm rõ vần âm cuối cho trẻ 2–5 tuổi.',
  },
  {
    id: 'doi-ban-tay-nho',
    title: 'Đôi Bàn Tay Nhỏ',
    emoji: '👐',
    lines: 'Hai bàn tay em\nNhư hoa đầu cành\nHoa hồng hồng nụ\nCánh tròn ngón xinh\nGiữ cho tay sạch\nCả nhà cùng khen.',
    tip: 'Bé giơ hai bàn tay lên xoay cổ tay mềm mại theo nhịp thơ.',
  },
  {
    id: 'yeu-me',
    title: 'Yêu Mẹ',
    emoji: '💐',
    lines: 'Mẹ đi làm\nTừ sáng sớm\nDậy thổi cơm\nMua thịt cá\nEm kề má\nĐược mẹ thơm\nƠi mẹ ơi\nYêu mẹ lắm!',
    tip: 'Đọc xong bé chạy lại ôm và thơm má mẹ một cái thật ấm nhé!',
  },
  {
    id: 'ong-trang-tron',
    title: 'Ông Trăng Tròn',
    emoji: '🌕',
    lines: 'Ông trăng tròn sáng tỏ\nSoi rõ sân nhà em\nTrăng khuya sáng hơn đèn\nƠi ông trăng sáng tỏ\nSoi rõ sân nhà em.',
    tip: 'Rất hợp đọc nhẹ nhàng vào buổi tối trước giờ đi ngủ.',
  },
];

export const YOGA_POSES = [
  {
    id: 'ech-nhay',
    title: 'Ếch Con Nhảy Bật',
    emoji: '🐸',
    short: 'Ngồi xổm bật nhảy vui khỏe đôi chân',
    guide: 'Bé ngồi xổm như bạn ếch xanh, hai tay chạm nhẹ xuống sàn. Đếm một, hai, ba rồi bật nhảy lên thật vui nhé!',
  },
  {
    id: 'cai-cay',
    title: 'Cái Cây Đứng Một Chân',
    emoji: '🌳',
    short: 'Giữ thăng bằng và vươn cao cánh tay',
    guide: 'Bé đứng thẳng, nhẹ nhàng co một chân áp vào cổ chân kia, hai tay vươn cao lên trời như tán cây xanh đón nắng!',
  },
  {
    id: 'meo-duoi-lung',
    title: 'Mèo Con Duỗi Lưng',
    emoji: '🐱',
    short: 'Kéo giãn lưng mềm dẻo như chú mèo',
    guide: 'Bé chống hai tay và hai đầu gối xuống thảm, cong lưng lên cao rồi thả lỏng nhẹ nhàng, kêu meo meo thật dễ thương!',
  },
  {
    id: 'canh-buom',
    title: 'Cánh Bướm Vỗ Nhẹ',
    emoji: '🦋',
    short: 'Ngồi xếp cánh bướm giúp khớp hông dẻo dai',
    guide: 'Bé ngồi xuống thảm, áp hai lòng bàn chân vào nhau, hai tay giữ cổ chân và nhịp nhẹ hai đầu gối lên xuống như cánh bướm bay!',
  },
  {
    id: 'voi-vay-voi',
    title: 'Voi Con Vẫy Vòi',
    emoji: '🐘',
    short: 'Vận động vai và xoay eo nhịp nhàng',
    guide: 'Bé đứng dang rộng hai chân, đan hai bàn tay đưa ra trước làm chiếc vòi voi rồi đung đưa qua trái, qua phải thật đều!',
  },
  {
    id: 'chim-en',
    title: 'Chim Én Dang Cánh',
    emoji: '🕊️',
    short: 'Mở rộng lồng ngực và hít thở sâu',
    guide: 'Bé dang rộng hai cánh tay sang hai bên, nhón nhẹ mũi chân và vẫy cánh lên xuống nhịp nhàng như chim én bay trên bầu trời!',
  },
  {
    id: 'rua-cuon-tron',
    title: 'Rùa Con Cuộn Tròn',
    emoji: '🐢',
    short: 'Thư giãn toàn thân sau khi vận động',
    guide: 'Bé quỳ gối ngồi lên gót chân, cúi nhẹ người về phía trước đặt trán chạm thảm, thả lỏng hai cánh tay như rùa con nghỉ ngơi!',
  },
  {
    id: 'tho-bong-bong',
    title: 'Thở Bong Bóng Mềm',
    emoji: '🫧',
    short: 'Điều hòa hơi thở giúp bé bình tĩnh',
    guide: 'Bé đặt hai tay lên bụng tròn, hít vào một hơi thật sâu cho bụng phồng lên như quả bóng, rồi thổi ra thật chậm và êm!',
  },
];
