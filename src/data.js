// Dữ liệu Đàn cầu vồng, 12 bài Đồng dao & Thơ mầm non Việt Nam, và 8 bài Thể dục buổi sáng cho trẻ nhỏ

import { VN_PIANO_SONGS, EXTRA_FOLK_RHYMES } from './kidplus-music-pack.js?v=8';

export const NOTES = [
  { id: 'C4', key: 'c1', label: 'Đô', freq: 261.63, color: '#ef4444', h: 208 },
  { id: 'D4', key: 'd1', label: 'Rê', freq: 293.66, color: '#f97316', ink: '#1e1b2e', h: 198 },
  { id: 'E4', key: 'e1', label: 'Mi', freq: 329.63, color: '#eab308', ink: '#1e1b2e', h: 188 },
  { id: 'F4', key: 'f1', label: 'Fa', freq: 349.23, color: '#22c55e', ink: '#1e1b2e', h: 178 },
  { id: 'G4', key: 'g1', label: 'Sol', freq: 392.0, color: '#06b6d4', ink: '#1e1b2e', h: 168 },
  { id: 'A4', key: 'a1', label: 'La', freq: 440.0, color: '#3b82f6', h: 158 },
  { id: 'B4', key: 'b1', label: 'Si', freq: 493.88, color: '#8b5cf6', h: 148 },
  { id: 'C5', key: 'c2', label: 'Đố', freq: 523.25, color: '#ec4899', h: 138 },
  { id: 'D5', key: 'd2', label: 'Rế', freq: 587.33, color: '#f43f5e', h: 130 },
  { id: 'E5', key: 'e2', label: 'Mí', freq: 659.25, color: '#fb923c', ink: '#1e1b2e', h: 122 },
  { id: 'F5', key: 'f2', label: 'Fá', freq: 698.46, color: '#4ade80', ink: '#1e1b2e', h: 114 },
  { id: 'G5', key: 'g2', label: 'Sól', freq: 783.99, color: '#38bdf8', ink: '#1e1b2e', h: 106 },
];

export const GUIDED_SONGS = [
  { id: 'free', name: '🎼 Tự do sáng tác', tempo: 380, seq: [], lyric: '' },
  ...VN_PIANO_SONGS,
];

const _LEGACY_SONGS_UNUSED = [
  { id: 'free', name: '🎼 Tự do sáng tác', tempo: 420, notes: [] },
  {
    id: 'star',
    name: '⭐ Ngôi sao lấp lánh',
    tempo: 420,
    notes: ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4'],
  },
  {
    id: 'buom',
    name: '🦋 Kìa con bướm vàng',
    tempo: 400,
    notes: ['C4', 'D4', 'E4', 'C4', 'C4', 'D4', 'E4', 'C4', 'E4', 'F4', 'G4', 'E4', 'F4', 'G4', 'G4', 'A4', 'G4', 'F4', 'E4', 'C4'],
  },
  {
    id: 'chau',
    name: '👶 Cháu lên ba',
    tempo: 430,
    notes: ['C4', 'E4', 'G4', 'G4', 'A4', 'G4', 'E4', 'D4', 'E4', 'C4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4'],
  },
  {
    id: 'vit',
    name: '🦆 Một con vịt',
    tempo: 390,
    notes: ['G4', 'G4', 'E4', 'G4', 'A4', 'G4', 'E4', 'C4', 'D4', 'E4', 'D4', 'C4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4'],
  },
  {
    id: 'coi',
    name: '🚂 Đoàn tàu nhỏ xíu',
    tempo: 370,
    notes: ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4', 'D4', 'F4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'],
  },
  {
    id: 'meo',
    name: '🐱 Rửa mặt như mèo',
    tempo: 410,
    notes: ['E4', 'G4', 'G4', 'A4', 'G4', 'E4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', 'C4'],
  },
  {
    id: 'happy',
    name: '🎂 Chúc mừng sinh nhật',
    tempo: 440,
    notes: ['C4', 'C4', 'D4', 'C4', 'F4', 'E4', 'C4', 'C4', 'D4', 'C4', 'G4', 'F4', 'C4', 'C4', 'C5', 'A4', 'F4', 'E4', 'D4'],
  },
  {
    id: 'cuu',
    name: '🐑 Chú cừu nhỏ',
    tempo: 400,
    notes: ['E4', 'D4', 'C4', 'D4', 'E4', 'E4', 'E4', 'D4', 'D4', 'D4', 'E4', 'G4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', 'E4', 'E4', 'D4', 'D4', 'E4', 'D4', 'C4'],
  },
  {
    id: 'thuyen',
    name: '⛵ Chèo thuyền nhẹ nhàng',
    tempo: 430,
    notes: ['C4', 'C4', 'C4', 'D4', 'E4', 'E4', 'D4', 'E4', 'F4', 'G4', 'C5', 'C5', 'G4', 'G4', 'E4', 'E4', 'C4', 'C4', 'G4', 'F4', 'E4', 'D4', 'C4'],
  },
  {
    id: 'mua',
    name: '🌧️ Mưa rơi tí tách',
    tempo: 420,
    notes: ['G4', 'E4', 'G4', 'G4', 'E4', 'G4', 'G4', 'E4', 'A4', 'G4', 'G4', 'E4', 'F4', 'F4', 'D4', 'D4', 'F4', 'F4', 'D4', 'G4', 'E4', 'C4'],
  },
  {
    id: 'chuong',
    name: '🔔 Chuông ngân vui vẻ',
    tempo: 360,
    notes: ['E4', 'E4', 'E4', 'E4', 'E4', 'E4', 'E4', 'G4', 'C4', 'D4', 'E4', 'F4', 'F4', 'F4', 'F4', 'F4', 'E4', 'E4', 'E4', 'D4', 'D4', 'E4', 'D4', 'G4'],
  },
  {
    id: 'ru-ngu',
    name: '🌙 Khúc nhạc ru ngủ',
    tempo: 500,
    notes: ['E4', 'E4', 'G4', 'E4', 'E4', 'G4', 'E4', 'G4', 'C5', 'B4', 'A4', 'A4', 'G4', 'D4', 'E4', 'F4', 'D4', 'D4', 'E4', 'F4', 'D4', 'F4', 'B4', 'A4', 'G4', 'C5'],
  },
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
  ...EXTRA_FOLK_RHYMES,
];

export const YOGA_POSES = [
  {
    id: 'td-vuon-tho',
    title: 'Hô Hấp: Thổi Nơ Bay',
    emoji: '🌬️',
    short: 'Khởi động hít thở sâu buổi sáng',
    guide: 'Bé đứng thẳng, hít một hơi thật sâu bằng mũi rồi thổi nhẹ ra bằng miệng như đang thổi chiếc nơ bay phấp phới nhé!',
  },
  {
    id: 'td-tay-cao',
    title: 'Tập Tay: Vươn Vai Lên Cao',
    emoji: '🙌',
    short: 'Đưa hai tay lên cao đón nắng mai',
    guide: 'Bé đưa hai tay lên cao qua đầu, vươn vai thật thẳng rồi hạ tay xuống theo nhịp một, hai, ba, bốn thật đều!',
  },
  {
    id: 'td-xoay-vai',
    title: 'Xoay Vai & Cổ Tay Dẻo Dai',
    emoji: '🔄',
    short: 'Làm ấm khớp vai và cổ tay cho bé',
    guide: 'Bé đặt nhẹ hai bàn tay lên vai, xoay vòng tròn về phía trước rồi xoay ngược lại, sau đó xoay tròn hai cổ tay thật mềm!',
  },
  {
    id: 'td-nghieng-luon',
    title: 'Tập Bụng: Nghiêng Lườn Trái – Phải',
    emoji: '🤸',
    short: 'Giúp eo và lưng bé thêm linh hoạt',
    guide: 'Bé đứng hai chân rộng bằng vai, chống tay vào hông rồi nghiêng người sang trái, nghiêng sang phải thật nhịp nhàng!',
  },
  {
    id: 'td-cui-gap',
    title: 'Cúi Gập Người Chạm Đầu Gối',
    emoji: '🙆',
    short: 'Rèn luyện độ dẻo dai cho lưng và chân',
    guide: 'Bé đứng thẳng hai chân, từ từ cúi người về phía trước đưa hai tay chạm nhẹ vào đầu gối rồi đứng thẳng dậy thật đều!',
  },
  {
    id: 'td-giam-chan',
    title: 'Giậm Chân Tại Chỗ 1–2',
    emoji: '🚶',
    short: 'Nâng cao đùi đi đều bước thật khỏe',
    guide: 'Bé đánh tay nhịp nhàng và nâng cao đầu gối giậm chân tại chỗ theo nhịp một hai, một hai như chú bộ đội tí hon!',
  },
  {
    id: 'td-bat-nhay',
    title: 'Bật Nhảy Tại Chỗ Vui Khỏe',
    emoji: '⭐',
    short: 'Tăng sức bật và sự khỏe mạnh cho đôi chân',
    guide: 'Bé chống hai tay ngang hông, nhún nhẹ đầu gối rồi bật nhảy lên tại chỗ thật nhẹ nhàng theo tiếng đếm một, hai, ba, bốn, năm!',
  },
  {
    id: 'td-tha-long',
    title: 'Thả Lỏng & Rũ Nhẹ Tay Chân',
    emoji: '🌿',
    short: 'Điều hòa nhịp thở kết thúc bài thể dục',
    guide: 'Bé đi chậm tại chỗ, rũ nhẹ hai cánh tay, lắc nhẹ hai chân và hít thở thật êm để kết thúc buổi tập thể dục thật vui!',
  },
  {
    id: 'td-tap-tho-bong',
    title: 'Tập Thở Thư Giãn — Bóng Tròn',
    emoji: '🫧',
    short: 'Hít vào – thở ra chậm theo bóng tròn phồng xẹp',
    breathing: true,
    guide: 'Bé ngồi thật ngay ngắn, khi bóng tròn phồng to lên bé hít vào thật sâu bằng mũi, giữ một nhịp, rồi khi bóng xẹp xuống bé thở ra thật chậm và êm nhé!',
  },
];

// 9 hoạt động Bé Tự Lập mỗi ngày (thẻ minh họa Bé Gấu, dùng chung khung giờ tập với thể dục)
export const SELF_CARE_ACTIVITIES = [
  {
    id: 'tl-rua-tay',
    title: 'Tự Rửa Tay Bằng Xà Phòng',
    emoji: '🧼',
    kind: 'selfcare',
    seconds: 20,
    short: 'Xoa bọt hai bàn tay thật sạch',
    guide: 'Bé xắn tay áo, làm ướt hai bàn tay, xoa xà phòng tạo bọt rồi chà lòng bàn tay, mu bàn tay và kẽ ngón thật kỹ. Sau đó rửa sạch, lau khô bằng khăn riêng nhé!',
  },
  {
    id: 'tl-danh-rang',
    title: 'Tự Đánh Răng',
    emoji: '🪥',
    kind: 'selfcare',
    seconds: 30,
    short: 'Chải đều hàm trên, hàm dưới',
    guide: 'Bé lấy một lượng kem đánh răng vừa đủ, chải nhẹ mặt ngoài, mặt trong và mặt nhai theo vòng tròn. Súc miệng sạch, lau miệng rồi cất bàn chải đúng chỗ nhé!',
  },
  {
    id: 'tl-rua-mat',
    title: 'Tự Rửa Mặt',
    emoji: '🧻',
    kind: 'selfcare',
    seconds: 15,
    short: 'Lau mặt bằng khăn ướt sạch',
    guide: 'Bé làm ướt khăn nhỏ, lau nhẹ hai mắt, mũi, miệng rồi lau hai bên má và trán. Vắt khăn gọn gàng treo lên giá, ba mẹ cùng kiểm tra giúp bé nhé!',
  },
  {
    id: 'tl-xuc-com',
    title: 'Tự Xúc Cơm',
    emoji: '🍚',
    kind: 'selfcare',
    seconds: 30,
    short: 'Một tay giữ bát, một tay cầm thìa',
    guide: 'Bé ngồi thẳng, một tay giữ bát, một tay cầm thìa xúc từng thìa cơm nhỏ, đưa lên miệng cẩn thận và nhai thật kỹ. Xong bữa, bé cất thìa vào bát giúp mẹ nhé!',
  },
  {
    id: 'tl-uong-nuoc',
    title: 'Tự Lấy Nước Uống',
    emoji: '🥛',
    kind: 'selfcare',
    seconds: 15,
    short: 'Cầm cốc hai tay, uống từng ngụm',
    guide: 'Bé cầm cốc bằng hai tay, uống từng ngụm nhỏ. Khi khát, bé tự lấy bình nước nhỏ rót vừa đủ vào cốc của mình rồi đặt bình lại chỗ cũ nhé!',
  },
  {
    id: 'tl-mac-ao',
    title: 'Tự Mặc Áo',
    emoji: '👕',
    kind: 'selfcare',
    seconds: 30,
    short: 'Luồn tay vào ống, kéo áo xuống',
    guide: 'Bé tìm ống tay, luồn một cánh tay vào trước rồi luồn tay còn lại. Kéo áo xuống thật gọn, vuốt phẳng và cài cúc nếu có. Chưa được thì nhờ ba mẹ giúp một chút nhé!',
  },
  {
    id: 'tl-xo-dep',
    title: 'Tự Xỏ Dép',
    emoji: '🩴',
    kind: 'selfcare',
    seconds: 15,
    short: 'Chọn đúng chân, kéo quai cho chắc',
    guide: 'Bé đặt hai chiếc dép sát nhau, chọn đúng dép chân trái và chân phải. Xỏ chân vào rồi kéo quai hoặc dán quai cho chắc trước khi bước đi nhé!',
  },
  {
    id: 'tl-cat-do',
    title: 'Tự Cất Đồ Chơi',
    emoji: '🧺',
    kind: 'selfcare',
    seconds: 30,
    short: 'Phân loại đồ chơi vào đúng chỗ',
    guide: 'Khi chơi xong, bé cất từng món đồ vào giỏ đúng chỗ: sách để lên kệ, đồ chơi nhỏ bỏ vào hộp, bóng cất vào rổ. Cất xong, bé khoe ba mẹ góc chơi thật gọn nhé!',
  },
  {
    id: 'tl-ve-sinh',
    title: 'Tự Đi Vệ Sinh',
    emoji: '🚽',
    kind: 'selfcare',
    seconds: 30,
    short: 'Xả nước rồi rửa tay thật sạch',
    guide: 'Khi cần đi vệ sinh, bé nói với ba mẹ rồi tự vào đúng chỗ. Bé kéo quần cẩn thận, đi xong thì xả nước, rửa tay thật sạch và lau khô nhé!',
  },
];

// Mỗi hoạt động gồm 3 hành động nhỏ (bước) để trẻ làm theo từng bước.
const STEP_PLANS = {
  'td-vuon-tho': [
    { title: 'Đứng thẳng, thả lỏng vai', text: 'Bé đứng hai chân rộng bằng vai, hai tay buông tự nhiên và thả lỏng vai.' },
    { title: 'Hít vào thật sâu bằng mũi', text: 'Bé khép môi, hít một hơi thật sâu bằng mũi, bụng phồng nhẹ lên.' },
    { title: 'Chúm môi thổi nơ bay', text: 'Bé chúm môi thổi nhẹ ra như đang thổi chiếc nơ bay, lặp lại 4–6 lần.' },
  ],
  'td-tay-cao': [
    { title: 'Đứng chân rộng bằng vai', text: 'Bé đứng thẳng, hai chân rộng bằng vai, hai tay buông tự nhiên.' },
    { title: 'Đưa hai tay lên cao', text: 'Bé đưa hai tay lên cao qua đầu, vươn người thật thẳng.' },
    { title: 'Hạ tay chậm, thở ra', text: 'Bé hạ tay thật chậm, thở ra nhẹ nhàng rồi lặp lại 4–6 lần.' },
  ],
  'td-xoay-vai': [
    { title: 'Đặt tay lên vai', text: 'Bé đặt nhẹ hai bàn tay lên vai, hai khuỷu tay mở ra.' },
    { title: 'Xoay vai ra trước', text: 'Bé xoay tròn hai vai ra phía trước 4 nhịp.' },
    { title: 'Xoay vai ra sau', text: 'Bé xoay ngược ra sau 4 nhịp rồi thả lỏng hai tay.' },
  ],
  'td-nghieng-luon': [
    { title: 'Chống hông, đứng rộng bằng vai', text: 'Bé đứng hai chân rộng bằng vai, chống hai tay vào hông.' },
    { title: 'Nghiêng trái rồi sang phải', text: 'Bé nghiêng người sang trái rồi sang phải thật nhịp nhàng.' },
    { title: 'Trở về giữa, thả lỏng', text: 'Bé trở về giữa, thả lỏng vai và hít thở đều.' },
  ],
  'td-cui-gap': [
    { title: 'Đứng thẳng, hít vào', text: 'Bé đứng thẳng, hai chân sát nhau và hít vào nhẹ nhàng.' },
    { title: 'Cúi chạm đầu gối', text: 'Bé cúi người về phía trước, đưa hai tay chạm nhẹ đầu gối.' },
    { title: 'Thở ra, đứng lên chậm', text: 'Bé thở ra và đứng lên thật chậm, lặp lại 4–5 lần.' },
  ],
  'td-giam-chan': [
    { title: 'Đứng thẳng, thả lỏng tay', text: 'Bé đứng thẳng, hai tay thả lỏng và chuẩn bị bước.' },
    { title: 'Nâng gối trái, đánh tay phải', text: 'Bé nâng đầu gối chân trái lên, đánh tay phải ra trước.' },
    { title: 'Đổi chân phải, đánh tay trái', text: 'Bé đổi chân phải, đánh tay trái rồi đi đều 10–15 nhịp.' },
  ],
  'td-bat-nhay': [
    { title: 'Khuỵu nhẹ đầu gối', text: 'Bé đứng chân rộng bằng vai, nhún nhẹ đầu gối, hai tay đưa ra sau.' },
    { title: 'Bật nhảy lên, tay đưa cao', text: 'Bé bật nhảy lên tại chỗ, hai tay đưa cao qua đầu.' },
    { title: 'Tiếp đất nhẹ, khuỵu gối', text: 'Bé tiếp đất nhẹ bằng mũi chân, khuỵu gối rồi lặp 5–8 lần.' },
  ],
  'td-tha-long': [
    { title: 'Đứng thoải mái, nhắm mắt', text: 'Bé đứng thoải mái, nhắm mắt và hít thở đều.' },
    { title: 'Rũ tay, lắc chân', text: 'Bé rũ nhẹ hai cánh tay và lắc nhẹ hai chân.' },
    { title: 'Hít thở chậm, kết thúc', text: 'Bé hít thở chậm và kết thúc buổi tập thật nhẹ nhàng.' },
  ],
  'td-tap-tho-bong': [
    { title: 'Ngồi thẳng, tay đặt lên bụng', text: 'Bé ngồi thẳng, hai chân khoanh nhẹ, hai tay đặt lên bụng.' },
    { title: 'Hít vào, bụng phồng lên', text: 'Bé hít vào thật sâu, bụng phồng lên như quả bóng.' },
    { title: 'Thở ra, bụng xẹp xuống', text: 'Bé thở ra thật chậm, bụng xẹp xuống, lặp 4–5 lần.' },
  ],
  'tl-rua-tay': [
    { title: 'Xắn tay áo, làm ướt tay', text: 'Bé xắn tay áo, làm ướt hai bàn tay dưới vòi nước.' },
    { title: 'Xoa xà phòng tạo bọt', text: 'Bé xoa xà phòng tạo bọt và chà lòng bàn tay, mu bàn tay, kẽ ngón.' },
    { title: 'Rửa sạch, lau khô', text: 'Bé rửa sạch dưới nước rồi lau khô bằng khăn riêng.' },
  ],
  'tl-danh-rang': [
    { title: 'Lấy kem vừa đủ', text: 'Bé lấy một lượng kem đánh răng vừa đủ lên bàn chải.' },
    { title: 'Chải mặt ngoài, mặt trong', text: 'Bé chải mặt ngoài, mặt trong theo vòng tròn nhẹ nhàng.' },
    { title: 'Chải mặt nhai, súc miệng', text: 'Bé chải mặt nhai, súc miệng sạch và cất bàn chải đúng chỗ.' },
  ],
  'tl-rua-mat': [
    { title: 'Làm ướt khăn nhỏ', text: 'Bé làm ướt khăn nhỏ bằng nước sạch.' },
    { title: 'Lau mắt, mũi, miệng', text: 'Bé lau nhẹ hai mắt, mũi và miệng.' },
    { title: 'Lau má, trán rồi treo khăn', text: 'Bé lau hai bên má, trán rồi vắt khăn và treo lên giá.' },
  ],
  'tl-xuc-com': [
    { title: 'Ngồi thẳng, giữ bát', text: 'Bé ngồi thẳng, một tay giữ bát, một tay cầm thìa.' },
    { title: 'Xúc từng thìa cơm nhỏ', text: 'Bé xúc từng thìa cơm nhỏ vừa miệng.' },
    { title: 'Đưa lên miệng, nhai kỹ', text: 'Bé đưa thìa lên miệng, nhai thật kỹ rồi cất thìa vào bát.' },
  ],
  'tl-uong-nuoc': [
    { title: 'Rót nước vừa đủ', text: 'Bé rót nước vừa đủ từ bình nhỏ vào cốc của mình.' },
    { title: 'Cầm cốc bằng hai tay', text: 'Bé cầm cốc bằng hai tay và đưa lên miệng.' },
    { title: 'Uống từng ngụm, đặt cốc lại', text: 'Bé uống từng ngụm nhỏ rồi đặt cốc lại chỗ cũ.' },
  ],
  'tl-mac-ao': [
    { title: 'Đặt áo trước bụng', text: 'Bé đặt áo trước bụng và tìm hai ống tay.' },
    { title: 'Luồn từng tay vào ống', text: 'Bé luồn từng cánh tay vào ống tay.' },
    { title: 'Kéo áo xuống, cài cúc', text: 'Bé kéo áo xuống, vuốt phẳng và cài cúc nếu có.' },
  ],
  'tl-xo-dep': [
    { title: 'Đặt dép đúng chiều', text: 'Bé đặt dép đúng chiều, chọn chân trái, chân phải.' },
    { title: 'Xỏ chân, kéo quai', text: 'Bé xỏ chân vào dép, kéo quai cho chắc.' },
    { title: 'Bước thử vài bước', text: 'Bé bước thử vài bước cho chắc chắn.' },
  ],
  'tl-cat-do': [
    { title: 'Chọn đúng giỏ, hộp', text: 'Bé chọn đúng giỏ, hộp để cất đồ chơi.' },
    { title: 'Phân loại đồ chơi', text: 'Bé phân loại sách, bóng và đồ chơi nhỏ.' },
    { title: 'Cất từng món, kiểm tra lại', text: 'Bé cất từng món vào đúng chỗ và kiểm tra lại góc chơi.' },
  ],
  'tl-ve-sinh': [
    { title: 'Nói với ba mẹ', text: 'Bé nói với ba mẹ khi cần đi vệ sinh.' },
    { title: 'Vào đúng chỗ, kéo quần', text: 'Bé vào đúng chỗ và kéo quần cẩn thận.' },
    { title: 'Xả nước, rửa tay thật sạch', text: 'Bé xả nước, rửa tay thật sạch và lau khô.' },
  ],
};

for (const item of [...YOGA_POSES, ...SELF_CARE_ACTIVITIES]) {
  item.steps = STEP_PLANS[item.id] || [];
}
