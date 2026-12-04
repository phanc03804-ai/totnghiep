import * as W from './world.js?v=20261203a'; // đổi số v mỗi lần cập nhật để điện thoại không dùng bản cũ
import PHOTOS from './photos.js?v=20261203a';

/* ================= CẤU HÌNH (sửa nội dung ở đây) ================= */
const CFG = {
  API: 'https://script.google.com/macros/s/AKfycbyYKIRBcJRA3APnx04jQ56R9HeU1h6EeappjTL5wnRkGikVjYyIOqNAu5V19xpGM8xi/exec',
  quiz: [
    { q: '{Khach} có nhớ ngày sinh của {cuong} không?', opts: ['20/01/2004', '02/10/2004', '20/10/2003', '21/01/2004'], a: 0 },
    { q: 'Cân nặng hiện tại của Cường là bao nhiêu?', opts: ['80 kg', '68 kg', '74 kg', '90 kg'], a: 0 },
    { q: 'Nhà Cường ở đâu?', opts: ['TP. Hồ Chí Minh', 'Bà Rịa – Vũng Tàu', 'Đồng Nai', 'Bình Dương'], a: 0 },
    { q: '{Khach} có thích {cuong} không?', yn: true },
    { q: '5 năm nữa tình yêu vẫn đồng hành cùng {cuong} chứ?', yn: true },
  ],
  qTime: 10,
  flight: 'Thanh Xuân 2026',
  time: '15:00 – 17:00',
  phone: '0938 544 325', // số điện thoại in trên thiệp mời (chỉ máy khách mời), để trống thì ẩn dòng Liên hệ, để trống thì ẩn dòng Liên hệ
  passportPhoto: 'img/passport.jpg?v=2', // ảnh trong con dấu hộ chiếu (ảnh cầm cây chày) – chưa có thì dùng face.jpg
  faces: { checkin: 'img/cuong-face.jpg', gate: 'img/gate-face.jpg?v=2', captain: 'img/captain-face.jpg?v=2' }, // ảnh đại diện mỗi nhân vật trong khung thoại
  // biệt danh của Cường ở từng vai trong hội thoại
  nick: { checkin: 'C con cá', gate: 'Cường cọc cằn', captain: 'Cường cơ trưởng' },
  // Chặng 1: thẻ tiêu đề + giọng Cường thu sẵn (voice). Các câu trong lines hiện lần lượt theo giọng nói:
  // at = giây bắt đầu câu trong file ghi âm. Câu không ghi at thì tự chia đều từ voiceFrom đến voiceTo theo độ dài
  intro: {
    kick: 'CHẶNG 1', title: 'Khởi hành',
    voice: 'media/intro-voice.m4a', voiceFrom: 1.1, voiceTo: 13.7,
    lines: [
      { at: 1.1, text: 'Ngày đầu tiên đặt chân tới ngưỡng cửa này, mọi thứ với mình đều quá rộng lớn.' },
      { at: 5.3, text: 'Một chút bỡ ngỡ, một chút chông chênh… nhưng đó lại là bước chạy đà đẹp nhất của tuổi trẻ.' },
      { at: 10.3, text: 'Và chuyến bay thanh xuân của Cường, đã chính thức cất cánh từ khoảnh khắc đó.' },
    ],
  },
  // Chặng 2: lần lượt từng vật phẩm bay tới; ăn được thì game dừng, hiện poster posterTime giây.
  // photos: nhóm ảnh trong js/photos.js – poster tự chạy hết ảnh của nhóm (ảnh ngang 2 tấm một khung, ảnh dọc 1 tấm)
  // icon: ảnh vật phẩm bay tới (PNG nền trong), chưa có file thì dùng emoji
  // slideTime (tuỳ chọn): số giây mỗi khung ảnh riêng cho vật phẩm đó, mặc định dùng slideTime chung
  items: [
    { emoji: '🏠', name: 'Ngôi nhà', kind: 'GIA ĐÌNH THỨ HAI', title: 'Đại gia đình Đoàn khoa Ngoại Ngữ', text: 'Bước vào Đoàn khoa Ngoại Ngữ, nơi Cường tìm thấy một đại gia đình thứ hai – cùng chạy chương trình, cùng trưởng thành và lưu giữ những năm tháng rực rỡ nhất.', photos: 'doan', slideTime: 1.5 },
    { emoji: '📚', name: 'Cuốn giáo trình', kind: 'ĐỒNG HÀNH', title: 'Những người bạn đầu tiên', text: 'Từ những ngày đầu bỡ ngỡ đến khi trở thành "cạ cứng", luôn kề vai sát cánh, hỗ trợ nhau từ bài vở trên lớp đến từng dự án khó nhằn.', photos: 'ban-dau' },
    { emoji: '🏆', name: 'Chiếc cúp', kind: 'DẤU ẤN ĐẦU TIÊN', title: 'Quả ngọt nỗ lực', text: 'Những thành tích đầu tiên đạt được tại trường – minh chứng cho những đêm thức trắng cố gắng và là động lực để Cường tin vào chính mình hơn.', photos: 'thanh-tich' },
    { emoji: '💼', name: 'Cặp tài liệu', kind: 'ĐAM MÊ', title: 'Công việc yêu thích dưới mái trường', text: 'Được làm công việc mình thực sự yêu thích ngay tại trường – nơi mỗi ngày đi học, đi làm đều tràn đầy năng lượng và niềm vui.', photos: 'cong-viec' },
  ],
  posterTime: 10,   // thời gian tối thiểu mỗi poster; nhiều ảnh thì kéo dài cho đủ slideTime giây mỗi khung
  slideTime: 2.2,
  coinGap: 5,   // sau mỗi poster: số giây chỉ có xu, rồi mới bay tới vật phẩm tiếp theo
  // Chặng 3: giông bão, nhấn giữ điểm sáng phía xa → máy bay bay vào ánh sáng → máy bay lướt trong nắng làm nền cho 3 poster.
  // Câu kết (end) hiện cùng 3 poster thu nhỏ
  storm: {
    words: ['Deadline', 'Thi lại', 'Áp lực điểm số', 'Mất phương hướng', 'Những đêm thức trắng', 'Khoá luận', 'Đi làm thêm', 'Lo lắng tương lai'],
    lead: 'Không có bầu trời nào chỉ toàn nắng đẹp. Đã có những lúc {cuong} chênh vênh, tưởng chừng muốn bỏ cuộc giữa vùng nhiễu động này…',
    posterTime: 7,
    slideTime: 1.5,   // chặng 3 chạy ảnh nhanh hơn chặng 2
    // photos: nhóm ảnh trong js/photos.js
    frames: [
      { label: 'Gia đình', photos: 'gia-dinh', text: 'Những cuộc gọi đường dài hỏi han "dạo này ăn uống sao rồi, có mệt lắm không", những chuyến xe gửi vội chút quà quê lên thành phố, và cả nỗi lo của ba mẹ nơi quê nhà chưa bao giờ nói hết thành lời. Dù ở cách xa, gia đình vẫn luôn là điểm tựa bình yên nhất để {cuong} vững vàng bước tiếp.' },
      { label: 'Thầy cô', photos: 'thay-co', text: 'Không chỉ là những bài giảng trên lớp, mà còn là những lần thầy cô kiên nhẫn góp ý từng chút một, động viên mỗi khi {cuong} thấy chùn bước. Chính sự tin tưởng của thầy cô đã giúp {cuong} nhận ra mình làm được nhiều hơn mình từng nghĩ.' },
      { label: 'Bạn bè', photos: 'ban-be', text: 'Những tối cùng nhau thức trắng chạy deadline, những lúc rủ nhau đi ăn vội sau giờ học hay chỉ đơn giản là ngồi nghe nhau than thở chuyện đời. Có tụi bạn đi cùng, quãng đường sinh viên bớt chông chênh đi rất nhiều.' },
    ],
    end: 'Hóa ra {cuong} chưa bao giờ đi một mình. Cảm ơn gia đình từ phương xa, cảm ơn thầy cô và những người bạn đã luôn ở đó, tiếp thêm sức mạnh để {cuong} đi trọn vẹn qua những ngày giông bão nhất.',
  },
  // Chặng 4: ảnh lễ phục cử nhân (chưa có thì dùng ảnh Cường tách nền)
  gradPhoto: 'img/grad.jpg?v=3',
  invitePhotos: { school: 'img/iv-school.jpg', cuong: 'img/iv-cuong.webp', paper: 'img/iv-paper.jpg', star: 'img/iv-star.webp', arrow: 'img/iv-arrow.webp', flower: 'img/iv-flower.webp', rstar: 'img/iv-rstar.webp' },   // 2 ảnh gốc Cường gửi
  // Thư cảm ơn: nhạc tách từ video montage của Cường + trình chiếu mờ toàn bộ ảnh (ảnh ngang 3 tấm một khung, ảnh dọc 1 tấm)
  montage: { groups: ['doan', 'ban-dau', 'thanh-tich', 'cong-viec', 'gia-dinh', 'chang3', 'thay-co', 'ban-be'], every: 3.2 },
  // thư cảm ơn cuối: mỗi nhóm một lá (lá "friend" dùng chung cho bạn bè, crush và "khác")
  letters: {
    family: 'Gửi gia đình thương yêu của con,\n\nHành trình những năm tháng cao đẳng của con cuối cùng cũng đã hạ cánh an toàn. Sau mỗi chặng bay mệt mỏi luôn là những bữa cơm chờ cửa, những lời hỏi han, và cả những hy sinh thầm lặng mà ba mẹ/gia đình chẳng bao giờ kể ra.\n\nCảm ơn gia đình đã luôn là đường băng vững chắc nhất để con dám ước mơ và cất cánh. Tấm bằng tốt nghiệp này mang tên con, nhưng niềm tự hào này là của cả nhà mình!',
    teacher: 'Kính gửi quý thầy cô,\n\nEm xin gửi lời cảm ơn chân thành nhất đến thầy cô vì đã kiên nhẫn dẫn lối cho em qua từng chặng bay – từ những ngày năm nhất còn nhiều bỡ ngỡ đến những trang cuối của khóa luận.\n\nNhững bài giảng tâm huyết, những lời góp ý thẳng thắn và cả niềm tin thầy cô dành cho em sẽ mãi là hành trang quý giá nhất trên mọi bầu trời mới phía trước.',
    work: 'Gửi {ten},\n\nCảm ơn anh/chị/bạn đã dành thời gian đi hết chuyến bay ký ức thời sinh viên cùng em/Cường. Chặng đường đi học đã khép lại để mở ra một hành trình mới nơi công sở, và em/Cường rất vui khi được gặp gỡ, làm việc cùng anh/chị/bạn ở cột mốc này.\n\nMong rằng em/Cường sẽ còn được đồng hành, học hỏi và cùng anh/chị/bạn tạo nên thật nhiều dấu ấn đáng nhớ trong khoảng thời gian tương lai sắp tới nhé!',
    friend: 'Gửi {ten},\n\nHành trình cao đẳng cuối cùng cũng đã chạm tới trạm dừng chân đẹp nhất.\n\nCảm ơn {khach} vì đã xuất hiện và trở thành một mảnh ghép không thể thiếu trong thanh xuân của {cuong} – từ những buổi tám chuyện, những chuyến đi ngẫu hứng, cho đến những lúc chẳng cần nói gì, chỉ cần ngồi cạnh nhau thôi cũng thấy bình yên.\n\nMọi kỷ niệm dù rực rỡ hay chông chênh, {cuong} đều sẽ gói ghém thật kỹ cho những chặng bay tiếp theo. Hẹn gặp {khach} tại lễ tốt nghiệp để tụi mình chụp chung thật nhiều tấm hình kỷ niệm nhé!',
  },
  venueNote: '',   // ghi chú nhỏ dưới địa điểm trên thiệp, để trống thì ẩn
  invite: 'Chuyến bay ký ức đã khép lại, nhưng buổi lễ mừng hạ cánh thì tuyệt đối không thể thiếu {khach}! Hẹn gặp {khach} tại lễ tốt nghiệp của {cuong} nha.',
  announce: 'Chuyến bay thanh xuân đã khép lại, {cuong} chính thức hạ cánh cùng tấm bằng tốt nghiệp. Cảm ơn {khach} đã cùng bay chuyến này!',
  map: 'https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+h%C3%A1t+H%C3%B2a+B%C3%ACnh+240+%C4%90%C6%B0%E1%BB%9Dng+3+Th%C3%A1ng+2+TP.HCM',
};
// mối quan hệ khách chọn trên vé: xưng hô trong toàn bộ thiệp đổi theo đây.
const REL = {
  family: { label: 'Gia đình', khach: 'gia đình', cuong: 'con', letter: 'family' },
  teacher: { label: 'Thầy cô', khach: 'thầy cô', cuong: 'em', letter: 'teacher' },
  friend: { label: 'Bạn bè', khach: 'anh/chị/em/bạn', cuong: 'em/Cường', letter: 'friend' },
  crush: { label: 'Crush', khach: 'anh/chị/em/bạn', cuong: 'em/Cường', letter: 'friend' },
  work: { label: 'Đồng nghiệp', khach: 'anh/chị/em/bạn', cuong: 'em/Cường', letter: 'work' },
  other: { label: 'Khác', khach: 'anh/chị/em/bạn', cuong: 'em/Cường', letter: 'friend' },
};
const relNow = () => REL[G.rel] || REL.friend;

/* ================= TIỆN ÍCH ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const store = {
  get(k, d) { try { const v = localStorage.getItem('tx26_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('tx26_' + k, JSON.stringify(v)); } catch {} },
};
// xoá một lần mọi kết quả thử còn lưu trên máy (đổi 'r2' nếu cần xoá lại)
try { if (localStorage.getItem('tx26_reset') !== 'r2') { Object.keys(localStorage).filter(k => k.startsWith('tx26_') && k !== 'tx26_muted').forEach(k => localStorage.removeItem(k)); localStorage.setItem('tx26_reset', 'r2'); } } catch {}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(n);
const icon = id => `<svg class="ic"><use href="#i-${id}"/></svg>`;
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
// link ?thiep (tuỳ chọn &ten=...): vào thẳng thiệp mời, chưa có tên thì nhập vé xong là tới thiệp luôn
const QS = new URLSearchParams(location.search); let TO_CARD = QS.has('thiep');
// máy đã mở thiệp trước bản thông báo (đã có mã khách) hoặc mở bằng link riêng ?k= là khách mời: thấy thiệp mời đầy đủ.
// máy mới (quét mã từ bài đăng) chỉ thấy thiệp thông tin tốt nghiệp, không có lời mời / giờ / địa điểm.
const INVITED = QS.has('k') || store.get('invited', store.get('id', null) !== null); store.set('invited', INVITED);
const G = { code: store.get('id', null) || ('g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)), name: store.get('name', ''), rel: store.get('rel', 'friend'), relText: store.get('relText', '') };
// tên ghi vào Sheet kèm mối quan hệ, ví dụ "Lan (crush)"
const guestName = () => G.name + (G.rel === 'friend' || !REL[G.rel] ? '' : ` (${G.rel === 'other' ? (G.relText || 'khác') : REL[G.rel].label.toLowerCase()})`);
store.set('id', G.code);
const T = s => { const r = relNow(); return s.replace(/\{Khach\}/g, cap(r.khach)).replace(/\{khach\}/g, r.khach).replace(/\{Cuong\}/g, cap(r.cuong)).replace(/\{cuong\}/g, r.cuong).replace(/\{ten\}/g, G.name || 'bạn'); };
function seatOf(code) { let h = 0; for (const c of code) h = (h * 31 + c.charCodeAt(0)) >>> 0; return (1 + h % 30) + 'ABCDEF'[h % 6]; }
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); }
function confetti(n = 60) {
  const box = $('#confetti'), cols = ['#C9A35B', '#E9CF96', '#EF7A1A', '#1E6BE0', '#FFFFFF'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length];
    c.style.animationDuration = 1.8 + Math.random() * 1.6 + 's'; c.style.animationDelay = Math.random() * .5 + 's';
    box.appendChild(c); setTimeout(() => c.remove(), 4200);
  }
}

/* ================= API (Google Sheet) ================= */
async function apiGet(params) { const r = await fetch(CFG.API + '?' + new URLSearchParams(params)); return r.json(); }
function apiPost(data) {
  return fetch(CFG.API, { method: 'POST', body: JSON.stringify({ ...data, k: G.code, name: data.name ?? guestName() }) }).then(r => r.json()).catch(() => ({ ok: false }));
}
// ghi / cập nhật khách vào tab "Khách mời" (kể cả người bỏ qua thẳng tới thiệp)
const STAGE_VI = { ticket: 'Nhập vé', end: 'Tới thiệp' };
function apiVisit(stage) {
  const rel = G.rel === 'other' ? (G.relText || 'Khác') : (REL[G.rel] || REL.friend).label;
  return apiPost({ a: 'visit', name: G.name || '(chưa nhập tên)', rel, stage: STAGE_VI[stage] || stage, rsvp: S.rsvp ? (S.rsvp.go ? 'Đi' : 'Không đi') : 'Chưa trả lời' });
}

/* ================= ÂM THANH ================= */
const AU = { ctx: null, muted: store.get('muted', false), master: null };
function audio() {
  if (!AU.ctx) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    AU.ctx = new C();
    const comp = AU.ctx.createDynamicsCompressor(); comp.connect(AU.ctx.destination);
    AU.master = AU.ctx.createGain(); AU.master.gain.value = AU.muted ? 0 : .55; AU.master.connect(comp);
    AU.noise = AU.ctx.createBuffer(1, AU.ctx.sampleRate * 2, AU.ctx.sampleRate);
    const d = AU.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (AU.ctx.state === 'suspended') AU.ctx.resume();
  return AU.ctx;
}
function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
function tone(freq, t, dur, type = 'sine', vol = .3, dest) {
  const c = AU.ctx, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); env(g, t, .005, vol, dur);
  o.connect(g); g.connect(dest || AU.master); o.start(t); o.stop(t + dur + .05); return o;
}
function noise(t, dur, vol, ftype, f, q = 1) {
  const c = AU.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
  s.buffer = AU.noise; fl.type = ftype; fl.frequency.value = f; fl.Q.value = q; env(g, t, .002, vol, dur);
  s.connect(fl); fl.connect(g); g.connect(AU.master); s.start(t); s.stop(t + dur + .05);
}
const SFX = {
  stamp() { const c = audio(); if (!c) return; const t = c.currentTime; const o = tone(120, t, .25, 'sine', .9); o.frequency.exponentialRampToValueAtTime(40, t + .2); noise(t, .12, .6, 'lowpass', 900); },
  beep() { const c = audio(); if (!c) return; const t = c.currentTime; tone(1760, t, .07, 'square', .1); tone(2093, t + .1, .12, 'square', .1); },
  blip(i = 0) { const c = audio(); if (!c) return; tone([660, 784, 880, 988, 1175, 1319, 1480, 1760][i % 8], c.currentTime, .08, 'triangle', .22); },
  coin() { const c = audio(); if (!c) return; const t = c.currentTime; tone(1319, t, .06, 'square', .07); tone(1976, t + .05, .12, 'square', .07); },
  star() { const c = audio(); if (!c) return; const t = c.currentTime; [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * .06, .3, 'triangle', .16)); },
  hit() { const c = audio(); if (!c) return; const t = c.currentTime; noise(t, .3, .5, 'lowpass', 600); tone(90, t, .3, 'sawtooth', .25); },
  thunder() { const c = audio(); if (!c) return; const t = c.currentTime; noise(t, 1.8, .7, 'lowpass', 260, .6); noise(t, .25, .4, 'lowpass', 1200); },
  err() { const c = audio(); if (!c) return; tone(110, c.currentTime, .2, 'sawtooth', .18); },
  tick() { const c = audio(); if (!c) return; tone(1200, c.currentTime, .03, 'square', .05); },
  win() { const c = audio(); if (!c) return; const t = c.currentTime; [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * .08, .25, 'triangle', .22)); },
  ding() { const c = audio(); if (!c) return; const t = c.currentTime; tone(1175, t, .6, 'sine', .2); tone(880, t + .35, .9, 'sine', .2); },
  type() { const c = audio(); if (!c) return; tone(2200 + Math.random() * 400, c.currentTime, .015, 'square', .015); },
  pop() { const c = audio(); if (!c) return; const t = c.currentTime; noise(t, .5, .35, 'lowpass', 700); tone(200, t, .15, 'sine', .2); },
  step() { const c = audio(); if (!c) return; noise(c.currentTime, .06, .08, 'lowpass', 500); },
  whoosh() { const c = audio(); if (!c) return; const t = c.currentTime; noise(t, .5, .22, 'bandpass', 900); noise(t + .12, .4, .16, 'bandpass', 2200); },
};
const ENGINE = { nodes: null, level: 0 };
function engineStart(level = .5) {
  const c = audio(); if (!c) return;
  if (!ENGINE.nodes) {
    const src = c.createBufferSource(); src.buffer = AU.noise; src.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = .7;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 2.2;
    const g = c.createGain(), gw = c.createGain(); g.gain.value = 0; gw.gain.value = .12;
    const hum = c.createOscillator(); hum.type = 'sawtooth'; hum.frequency.value = 62;
    const hf = c.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 180; const hg = c.createGain(); hg.gain.value = .25;
    src.connect(lp); lp.connect(g); src.connect(bp); bp.connect(gw); gw.connect(g); hum.connect(hf); hf.connect(hg); hg.connect(g); g.connect(AU.master);
    src.start(); hum.start();
    ENGINE.nodes = { src, g, hum };
  }
  ENGINE.level = level;
  if (PAUSE.on) return;
  ENGINE.nodes.g.gain.cancelScheduledValues(c.currentTime);
  ENGINE.nodes.g.gain.setTargetAtTime(level, c.currentTime, .6);
}
function engineStop(fade = 1) {
  if (!ENGINE.nodes || !AU.ctx) return;
  const { src, g, hum } = ENGINE.nodes, t = AU.ctx.currentTime;
  g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, fade / 3);
  setTimeout(() => { try { src.stop(); hum.stop(); } catch {} }, fade * 1500);
  ENGINE.nodes = null;
}

/* Nhạc: nhạc nền (media/bgm.mp3) và nhạc game (media/game.mp3). Chưa có file thì phát bản tự soạn. */
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const CH = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]];
const MEL = [[76, 79, 76, 74, 72, null, 74, 76], [74, null, 71, 74, 79, null, 77, 76], [72, 76, 81, 79, 76, null, 74, 72], [69, 72, 77, 76, 74, null, 72, null]];
const SYN = { bus: null, timer: 0, next: 0, step: 0, fn: null, spb: .5 };
function pluck(f, t, vol, dur = .28) {
  const c = AU.ctx, g = c.createGain(); env(g, t, .004, vol, dur); g.connect(SYN.bus);
  [[1, 1], [4, .18], [10, .05]].forEach(([m, v]) => { const o = c.createOscillator(), gg = c.createGain(); o.frequency.value = f * m; gg.gain.value = v; o.connect(gg); gg.connect(g); o.start(t); o.stop(t + dur + .05); });
}
function drum(t, kind, vol) {
  const c = AU.ctx, out = SYN.bus;
  if (kind === 'kick') { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .12); env(g, t, .003, vol, .24); o.connect(g); g.connect(out); o.start(t); o.stop(t + .3); return; }
  const sN = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); sN.buffer = AU.noise;
  if (kind === 'clap') { fl.type = 'bandpass'; fl.frequency.value = 1700; fl.Q.value = .9; env(g, t, .002, vol, .15); }
  else { fl.type = 'highpass'; fl.frequency.value = 8000; env(g, t, .002, vol, .04); }
  sN.connect(fl); fl.connect(g); g.connect(out); sN.start(t); sN.stop(t + .2);
}
function synthTone(type, f, t, dur, vol, cutoff) {
  const c = AU.ctx, o = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain();
  o.type = type; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = cutoff; env(g, t, .005, vol, dur);
  o.connect(fl); fl.connect(g); g.connect(SYN.bus); o.start(t); o.stop(t + dur + .05);
}
function songStep(s, t) {
  const i = s % 16, bar = Math.floor(s / 16), sec = bar % 16, ch = CH[bar % 4], full = sec >= 4 && sec < 12, brk = sec >= 12;
  if (!brk && (i === 0 || i === 8 || (full && i === 10))) drum(t, 'kick', .8);
  if (i === 4 || i === 12) drum(t, 'clap', brk ? .22 : .32);
  if (i % 2 === 1 || full) drum(t, 'hat', i % 4 === 2 ? .1 : .05);
  if (!brk && i % 2 === 0) synthTone('triangle', mtof(ch[0] - 24 + (i % 4 === 2 ? 12 : 0)), t, .18, .42, 700);
  if (i % 2 === 0) { const arp = [ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1], ch[0] + 12, ch[1] + 12]; pluck(mtof(arp[i / 2] + 12), t, brk ? .08 : .13); }
  if (full && i % 2 === 0) { const n = MEL[bar % 4][i / 2]; if (n) { synthTone('triangle', mtof(n), t, .3, .12, 4000); pluck(mtof(n), t, .05, .2); } }
}
// nốt đệm vào/ra từ từ (không gõ như piano)
function padTone(f, t, dur, vol) {
  const c = AU.ctx, o = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain();
  o.type = 'triangle'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = 900;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .35); g.gain.linearRampToValueAtTime(0, t + dur * 1.1);
  o.connect(fl); fl.connect(g); g.connect(SYN.bus); o.start(t); o.stop(t + dur * 1.15);
}
// nhạc nền chặng 1: hợp âm đệm êm + vài nốt rải thưa, không trống – để giọng đọc nổi lên
function calmStep(s, t) {
  const i = s % 16, bar = Math.floor(s / 16), ch = CH[bar % 4], spb = 60 / 66;
  if (i === 0) ch.forEach(m => { padTone(mtof(m), t, spb * 4, .06); padTone(mtof(m - 12), t, spb * 4, .035); });
  if (i % 4 === 2) pluck(mtof([ch[0], ch[1], ch[2], ch[1]][(i - 2) / 4] + 12), t, .05, .9);
}
// nhạc chặng 3: hợp âm đệm dài + giai điệu chậm, nốt rải nhẹ, không trống – du dương khi đọc lời kể
const DREAM = [[72, null, 76, 79, 77, null, 76, null], [74, null, 71, null, 72, 74, 76, null], [76, null, 72, 74, 76, null, 79, 77], [76, null, 74, null, 72, null, null, null]];
function dreamStep(s, t) {
  const i = s % 16, bar = Math.floor(s / 16), ch = CH[bar % 4], spb = 60 / 76;
  if (i === 0) ch.forEach(m => { padTone(mtof(m), t, spb * 4, .055); padTone(mtof(m - 12), t, spb * 4, .03); });
  if (i % 2 === 0) pluck(mtof([ch[0], ch[1], ch[2], ch[1] + 12, ch[2] + 12, ch[1] + 12, ch[2], ch[1]][i / 2] + 12), t, .025, .7);
  if (i % 2 === 0) { const n = DREAM[bar % 4][i / 2]; if (n) padTone(mtof(n), t, spb * 1.6, .07); }
}
function houseStep(s, t) {
  const i = s % 16, bar = Math.floor(s / 16), ch = CH[(bar + 2) % 4], up = bar % 8 >= 4;
  if (i % 4 === 0) drum(t, 'kick', 1);
  if (i === 4 || i === 12) drum(t, 'clap', .4);
  drum(t, 'hat', i % 4 === 2 ? .2 : up ? .07 : .03);
  if (i % 2 === 0) synthTone('sawtooth', mtof(ch[0] - 24), t, .16, .32, i % 4 === 2 ? 900 : 400);
  if (i % 4 === 2) ch.forEach(m => { synthTone('sawtooth', mtof(m), t, .17, .05, 2400); synthTone('sawtooth', mtof(m) * 1.006, t, .17, .04, 2400); });
  if (up) { const arp = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2] + 12, ch[0] + 12]; synthTone('square', mtof(arp[i % 6] + 12), t, .09, .045, 5000); }
}
const TRACKS = { bgm: { el: $('#bgm'), fn: songStep, bpm: 116 }, game: { el: $('#gameMusic'), fn: houseStep, bpm: 128 }, memo: { el: $('#memoMusic'), fn: songStep, bpm: 116 }, calm: { el: null, fn: calmStep, bpm: 66 }, dream: { el: null, fn: dreamStep, bpm: 76 } };
const MUS = { cur: null, vol: .5, started: false, want: 'bgm' };
const hasFile = el => el && !el.error && el.networkState !== 3;
function fadeEl(el, to, ms, then) {
  const from = el.volume, t0 = performance.now();
  const step = () => { const k = Math.min(1, (performance.now() - t0) / ms); el.volume = Math.max(0, Math.min(1, from + (to - from) * k)); if (k < 1) requestAnimationFrame(step); else then && then(); };
  step();
}
function synthStop() { clearInterval(SYN.timer); SYN.fn = null; if (SYN.bus && AU.ctx) SYN.bus.gain.setTargetAtTime(0, AU.ctx.currentTime, .2); }
function synthStart(tr) {
  const c = audio(); if (!c) return;
  if (!SYN.bus) { SYN.bus = c.createGain(); SYN.bus.gain.value = 0; SYN.bus.connect(AU.master); }
  clearInterval(SYN.timer); SYN.fn = tr.fn; SYN.spb = 60 / tr.bpm; SYN.step = 0; SYN.next = c.currentTime + .1;
  SYN.timer = setInterval(() => { while (SYN.next < c.currentTime + .15) { SYN.fn(SYN.step, SYN.next); SYN.next += SYN.spb / 4; SYN.step++; } }, 25);
}
function musicPlay(name, vol = MUS.vol) {
  MUS.vol = vol;
  if (!MUS.started) { MUS.want = name; return; }
  if (MUS.cur === name) { musicLevel(vol); return; }
  const old = MUS.cur && TRACKS[MUS.cur];
  if (old && hasFile(old.el) && !old.el.paused) fadeEl(old.el, 0, 600, () => old.el.pause());
  synthStop();
  MUS.cur = name; if (!name) return;
  const tr = TRACKS[name];
  if (hasFile(tr.el)) { tr.el.volume = 0; tr.el.play().then(() => fadeEl(tr.el, AU.muted ? 0 : vol, 900)).catch(() => { synthStart(tr); musicLevel(vol); }); }
  else { synthStart(tr); setTimeout(() => musicLevel(vol), 50); }
}
function musicLevel(v, ms = 900) {
  MUS.vol = v; const tr = MUS.cur && TRACKS[MUS.cur]; if (!tr) return;
  if (SYN.fn === tr.fn && SYN.bus && AU.ctx) { SYN.bus.gain.cancelScheduledValues(AU.ctx.currentTime); SYN.bus.gain.setTargetAtTime(v, AU.ctx.currentTime, ms / 3000); }
  else if (hasFile(tr.el)) fadeEl(tr.el, AU.muted ? 0 : v, ms);
}
addEventListener('pointerdown', () => {
  if (MUS.started) return; MUS.started = true; audio();
  const w = MUS.want; MUS.want = null; if (w) musicPlay(w, MUS.vol);
}, { capture: true });
function paintMute() { $('#btnMute').innerHTML = icon(AU.muted ? 'mute' : 'sound'); }
paintMute();
$('#btnMute').onclick = () => {
  AU.muted = !AU.muted; store.set('muted', AU.muted); paintMute();
  if (AU.master) AU.master.gain.value = AU.muted ? 0 : .55;
  $('#vid').muted = AU.muted; $('#voice').muted = AU.muted; musicLevel(MUS.vol, 200);
};

/* ================= HỘI THOẠI KIỂU GTA ================= */
const dlg = $('#dlg');
let dlgSkip = null;
dlg.addEventListener('click', e => { if (e.target.closest('#dlgCh')) return; dlgSkip && dlgSkip(); });
function speaker(on) { const a = W.current() && W.current().agent; if (a) a.userData.talk(on); }
// hiện 1 câu thoại; xong thì chờ người xem chạm (hoặc tự qua sau vài giây)
function say(role, text, { auto = 5200 } = {}) {
  return new Promise(res => {
    const full = T(text); let i = 0, typing = true, timer = 0, autoT = 0;
    dlgRole(role); $('#dlgTx').textContent = ''; $('#dlgCh').innerHTML = ''; $('#dlgCh').className = 'ch';
    dlg.classList.add('on'); dlg.classList.remove('wait'); speaker(true);
    const finish = () => { typing = false; clearInterval(timer); $('#dlgTx').textContent = full; speaker(false); dlg.classList.add('wait'); autoT = setTimeout(done, auto); };
    const done = () => { if (PAUSE.on && autoT) { autoT = setTimeout(done, 400); return; } clearTimeout(autoT); dlgSkip = null; dlg.classList.remove('wait'); res(); };
    dlgSkip = () => typing ? finish() : done();
    timer = setInterval(() => { $('#dlgTx').textContent = full.slice(0, ++i); if (i % 3 === 0) SFX.type(); if (i >= full.length) finish(); }, 24);
  });
}
// tên + ảnh đại diện của người đang nói
function dlgRole(role) { $('#dlgWho').innerHTML = `${esc(role[0])} <i>· ${role[1]}</i>`; $('#dlgPf').style.backgroundImage = `url(${role[2]})`; }
function dlgHide() { dlg.classList.remove('on', 'wait'); speaker(false); dlgSkip = null; }
// câu hỏi có lựa chọn trong khung thoại
function ask(role, text, choices) {
  return new Promise(res => {
    const full = T(text); let i = 0;
    dlgRole(role); $('#dlgTx').textContent = ''; dlg.classList.add('on'); dlg.classList.remove('wait'); speaker(true);
    const ch = $('#dlgCh'); ch.innerHTML = ''; ch.className = 'ch';
    const t = setInterval(() => { $('#dlgTx').textContent = full.slice(0, ++i); if (i % 3 === 0) SFX.type(); if (i >= full.length) { clearInterval(t); speaker(false); choices(ch, v => { ch.innerHTML = ''; res(v); }); } }, 24);
    dlgSkip = null;
  });
}

/* ================= ĐIỀU HƯỚNG ================= */
const S = { stage: '', rsvp: store.get('rsvp', null), cls: null, game: 0, best: store.get('best', 0) };
const ENTER = {}, LEAVE = {};
async function go(id, arg) {
  if (PAUSE.on) pause(false, true);
  dlgHide();
  (LEAVE[S.stage] || (() => {}))();
  S.stage = id;
  try { sessionStorage.setItem('tx26_stage', id); } catch {}
  $('#btnCard').style.display = G.name && !['ticket', 'end', 'review'].includes(id) ? '' : 'none';   // đã có vé thì luôn có lối tắt tới thiệp mời
  if (id !== 'board') $('#gateCur').classList.remove('on');
  if (id !== 'takeoff') $('#blackout').classList.remove('on');
  const app = $('#app'); app.classList.remove('paper', 'film', 'blur');
  if (id === 'end' || id === 'review') app.classList.add('paper');
  if (id === 'video' || id === 'letter') app.classList.add('film');
  if (id === 'ticket') app.classList.add('blur');
  $('#btnPause').style.visibility = ['checkin', 'quiz', 'board', 'takeoff', 'video', 'fly', 'storm', 'light', 'landing', 'letter'].includes(id) ? 'visible' : 'hidden';
  const stageEl = { ticket: 's-ticket', checkin: 's-ground', quiz: 's-quiz', board: 's-ground', takeoff: 's-takeoff', video: 's-video', fly: 's-flight', storm: 's-storm', light: 's-light', landing: 's-landing', letter: 's-letter', review: 's-review', end: 's-end' }[id];
  $$('.stage').forEach(s => s.classList.toggle('on', s.id === stageEl));
  const sc = $('#' + stageEl + ' .scroll'); if (sc) sc.scrollTop = 0;
  await (ENTER[id] || (() => {}))(arg);
}

/* Tạm dừng: dừng cảnh 3D, video, nhạc, đồng hồ; menu chơi tiếp / bỏ qua chặng 2 / bỏ qua tới thiệp */
const PAUSE = { on: false, since: 0, vol: 0, vid: null };
function pause(on, quiet = false) {
  if (on === PAUSE.on) return;
  PAUSE.on = on; W.setPaused(on); $('#app').classList.toggle('paused', on);
  $('#pauseOv').classList.toggle('on', on && !quiet);
  const vids = [$('#vid'), $('#voice')];
  if (on) {
    PAUSE.since = performance.now(); PAUSE.vol = MUS.vol; musicLevel(.06, 300);
    PAUSE.vid = vids.filter(v => !v.paused); PAUSE.vid.forEach(v => v.pause());
    if (ENGINE.nodes && AU.ctx) ENGINE.nodes.g.gain.setTargetAtTime(0, AU.ctx.currentTime, .15);
    $('#pSkip2').hidden = !['video', 'fly'].includes(S.stage);
  } else {
    qT0 += performance.now() - PAUSE.since;
    if (quiet) return;
    musicLevel(PAUSE.vol, 400); (PAUSE.vid || []).forEach(v => v.play().catch(() => {}));
    if (ENGINE.nodes) engineStart(ENGINE.level);
  }
}
$('#btnPause').onclick = () => { SFX.blip(1); pause(true); };
$('#pResume').onclick = () => pause(false);
$('#pSkip2').onclick = () => go('storm');
$('#pSkipEnd').onclick = () => go('end');
// nút Thiệp mời: hiện link riêng của khách (có sẵn tên) để sao chép / mở lại sau
$('#btnCard').onclick = () => {
  SFX.blip(2); if (['fly', 'storm'].includes(S.stage) && !PAUSE.on) pause(true);
  $('#linkTx').value = location.origin + location.pathname + '?thiep&ten=' + encodeURIComponent(G.name);
  $('#linkOv').classList.add('on');
};
$('#linkCopy').onclick = async () => {
  const v = $('#linkTx').value;
  try { await navigator.clipboard.writeText(v); } catch { $('#linkTx').select(); try { document.execCommand('copy'); } catch {} }
  toast('Đã sao chép link thiệp');
};
$('#linkOpen').onclick = () => { $('#linkOv').classList.remove('on'); go('end'); };
$('#linkClose').onclick = () => $('#linkOv').classList.remove('on');

/* ================= CẢNH 0: VÉ TRÊN ĐIỆN THOẠI ================= */
ENTER.ticket = async () => {
  musicPlay('bgm', .45);
  await W.show('airport', { cam: 'wide' });
  $('#hold').classList.remove('down');
  if (TO_CARD) {   // mở bằng link ?thiep: chỉ cần nhập tên là nhận lại thiệp
    $('.ticket-intro h1').textContent = 'Nhận lại thiệp tốt nghiệp';
    $('.ticket-intro p').textContent = 'Điền tên và chọn bạn là gì của Cường, bấm xong là thiệp tốt nghiệp hiện ra để lưu lại ngay nhé!';
    $('#tkDone').firstChild.textContent = 'Xem thiệp ';
  }
  $('#inName').value = G.name; paintRel(); checkTicket();
  $('#tkName').textContent = G.name || '_ _ _ _ _'; $('#tkSeat').textContent = G.name ? seatOf(G.code) : '—';
};
function paintRel() {
  const picked = store.get('relPicked', false);
  $$('#relBtns button').forEach(b => b.classList.toggle('on', b.dataset.rel === G.rel && picked));
  $('#inRel').hidden = !(picked && G.rel === 'other'); $('#inRel').value = G.relText;
}
function checkTicket() {
  const r = REL[G.rel];
  $('#tkDone').disabled = !($('#inName').value.trim().length >= 1 && store.get('relPicked', false) && r && (G.rel !== 'other' || $('#inRel').value.trim()));
}
$('#inName').addEventListener('input', () => { const v = $('#inName').value.trim(); $('#tkName').textContent = v || '_ _ _ _ _'; checkTicket(); });
$$('#relBtns button').forEach(b => b.onclick = () => { G.rel = b.dataset.rel; store.set('rel', G.rel); store.set('relPicked', true); paintRel(); checkTicket(); SFX.blip(2); if (G.rel === 'other') $('#inRel').focus(); });
$('#inRel').addEventListener('input', () => { G.relText = $('#inRel').value.trim().slice(0, 24); store.set('relText', G.relText); checkTicket(); });
$('#tkDone').onclick = async () => {
  G.name = $('#inName').value.trim().slice(0, 30); store.set('name', G.name);
  apiVisit('ticket');
  $('#tkName').textContent = G.name; $('#tkSeat').textContent = seatOf(G.code); SFX.win(); $('#inName').blur();
  await wait(900);
  $('#hold').classList.add('down');
  await wait(800);
  go(TO_CARD ? 'end' : 'checkin');
};

/* ================= CẢNH 1: QUẦY CHECK-IN ================= */
const DODGE_SAY = ['Ơ kìa…', 'Bấm hụt rồi!', 'Không bắt được đâu', 'Đi đi mà', 'Thôi mà…'];
function makeDodger(btn, area, sayEl, fallbackText, onGiveUp) {
  let n = 0, tired = 0;
  const yes = area.querySelector('.btn');
  const move = e => {
    if (tired) return;
    e.preventDefault(); e.stopPropagation(); n++;
    if (n > DODGE_SAY.length) { tired = Date.now(); Object.assign(btn.style, { left: '0', right: 'auto', top: '64px', width: '100%', fontSize: '13px' }); btn.textContent = fallbackText; sayEl.textContent = ''; return; }
    const a = area.getBoundingClientRect(), b = btn.getBoundingClientRect(), y0 = yes.getBoundingClientRect();
    let x, y;
    for (let i = 0; i < 14; i++) { x = Math.random() * (a.width - b.width); y = Math.random() * (a.height - b.height - 22); if (x > y0.right - a.left || x + b.width < y0.left - a.left || y > y0.bottom - a.top) break; }
    Object.assign(btn.style, { right: 'auto', left: x + 'px', top: y + 'px' });
    sayEl.textContent = DODGE_SAY[n - 1]; SFX.blip(n);
  };
  btn.addEventListener('pointerdown', move);
  btn.addEventListener('click', () => { if (tired && Date.now() - tired > 400) onGiveUp(n); });
}
const ROLE = { checkin: [CFG.nick.checkin, 'NHÂN VIÊN CHECK-IN', CFG.faces.checkin], gate: [CFG.nick.gate, 'NHÂN VIÊN THỦ TỤC', CFG.faces.gate], captain: [CFG.nick.captain, 'CHUYẾN BAY ' + CFG.flight.toUpperCase(), CFG.faces.captain] };
ENTER.checkin = async () => {
  musicPlay('bgm', .3);
  let arrive; const arrived = new Promise(r => arrive = r);
  const stepT = setInterval(SFX.step, 260);
  await W.show('airport', { variant: 'checkin', onArrive: () => arrive() });
  await arrived; clearInterval(stepT);
  if (S.stage !== 'checkin') return;
  SFX.beep(); $('#scanok').classList.add('on'); setTimeout(() => $('#scanok').classList.remove('on'), 1600);
  await say(ROLE.checkin, `Xin chào {ten}! Vé chuyến bay ${CFG.flight} của quý khách đây rồi. Chuyến bay này đặc biệt lắm nha – nó sẽ đưa quý khách đi qua cả thanh xuân cao đẳng của {cuong} đó!`);
  if (S.stage !== 'checkin') return;
  const go2 = await ask(ROLE.checkin, `Điểm đến là lễ tốt nghiệp, ${CFG.time} thứ Ba 08/12 ở Nhà hát Hòa Bình. {Khach} lên chuyến bay này cùng {cuong} nhé?`, (box, pick) => {
    box.className = 'ch dodge';
    box.innerHTML = `<button class="btn">${icon('check')}Có, đi chứ!</button><button class="dodger">Không đi</button><div class="dodge-say"></div>`;
    box.querySelector('.btn').onclick = () => pick(true);
    makeDodger(box.querySelector('.dodger'), box, box.querySelector('.dodge-say'), T('Bận thật hả? Để lại lời chúc cho {cuong} nha'), n => { S.dodges = n; pick(false); });
  });
  S.rsvp = { go: go2 }; store.set('rsvp', S.rsvp);
  apiPost({ a: 'rsvp', go: go2, n: go2 ? 1 : 0, dodges: S.dodges || 0 });
  if (go2) { SFX.win(); confetti(40); await say(ROLE.checkin, 'Tuyệt quá! Mời {khach} qua khu kiểm tra thủ tục. Nhớ trả lời thật lòng nha, không là… vẫn được bay, nhưng {cuong} dỗi đó!'); }
  else await say(ROLE.checkin, 'Tiếc ghê… Không sao, {khach} vẫn xem hết chuyến bay và gửi {cuong} một lời chúc nhé.');
  if (S.stage === 'checkin') go('quiz');
};

/* ================= CẢNH 2: KIỂM TRA THỦ TỤC ================= */
let qi = 0, correct = 0, qTimer = 0, qLock = false, qT0 = 0;
ENTER.quiz = async () => {
  $('#ppOv').classList.remove('on'); $('#qSheet').style.display = 'none';
  let arrive; const arrived = new Promise(r => arrive = r);
  const stepT = setInterval(SFX.step, 260);
  await W.show('airport', { variant: 'customs', onArrive: () => arrive() });
  await arrived; clearInterval(stepT);
  if (S.stage !== 'quiz') return;
  await say(ROLE.gate, 'Hộ chiếu của {khach} đây. Trước khi lên máy bay, trả lời giúp {cuong} 5 câu nhé – xem {khach} hiểu {cuong} tới đâu. Mỗi câu 10 giây thôi!');
  if (S.stage !== 'quiz') return;
  dlgHide(); qi = 0; correct = 0; $('#qSheet').style.display = ''; showQ();
};
LEAVE.quiz = () => clearInterval(qTimer);
function showQ() {
  const q = CFG.quiz[qi]; qLock = false;
  $$('#qdots i').forEach((e, i) => e.classList.toggle('on', i <= qi));
  $('#qNo').textContent = `Thủ tục · Câu ${qi + 1}/${CFG.quiz.length}`;
  $('#qText').textContent = T(q.q); $('#qFeed').textContent = '';
  const body = $('#qBody'); body.innerHTML = '';
  if (q.yn) {
    body.innerHTML = `<div class="yn" id="yn"><button class="btn">${icon('heart')}Có</button><button class="dodger">Không</button><div class="dodge-say"></div></div>`;
    body.querySelector('.btn').onclick = () => answer(true);
    makeDodger(body.querySelector('.dodger'), $('#yn'), body.querySelector('.dodge-say'), 'Thôi được rồi, chọn Không', () => answer(false));
  } else {
    const box = document.createElement('div'); box.className = 'opts';
    shuffle(q.opts.map((o, i) => i)).forEach(i => { const b = document.createElement('button'); b.className = 'opt'; b.textContent = q.opts[i]; b.onclick = () => { b.classList.add(i === q.a ? 'right' : 'wrong'); answer(i === q.a); }; box.appendChild(b); });
    body.appendChild(box);
  }
  clearInterval(qTimer);
  const fg = $('#timerFg'), n = $('#timerN'), tm = $('#timer'); qT0 = performance.now(); let lastSec = CFG.qTime;
  qTimer = setInterval(() => {
    if (PAUSE.on) return;
    const left = Math.max(0, CFG.qTime - (performance.now() - qT0) / 1000);
    fg.style.strokeDashoffset = 138.2 * (1 - left / CFG.qTime);
    const sec = Math.ceil(left); n.textContent = sec; tm.classList.toggle('warn', left <= 3);
    if (sec !== lastSec) { lastSec = sec; if (sec <= 3 && sec > 0) SFX.tick(); }
    if (left <= 0) { clearInterval(qTimer); $('#qFeed').textContent = 'Hết giờ!'; SFX.err(); answer(false, true); }
  }, 50);
}
function answer(ok, timeout = false) {
  if (qLock) return; qLock = true; clearInterval(qTimer);
  if (ok) correct++;
  if (!timeout) { $('#qFeed').textContent = ok ? 'Chính xác!' : 'Chưa đúng rồi'; ok ? SFX.blip(4) : SFX.err(); }
  setTimeout(() => { qi++; qi < CFG.quiz.length ? showQ() : finishQuiz(); }, 750);
}
async function finishQuiz() {
  S.cls = correct >= 3 ? 'biz' : 'eco';
  apiPost({ a: 'quiz', score: correct, cls: S.cls });
  $('#qSheet').style.display = 'none';
  await say(ROLE.gate, S.cls === 'biz' ? 'Chuẩn luôn! Tình yêu hiểu {cuong} ghê.' : 'Hmm… hơi ít nha! Nhưng không sao, chuyến bay này sẽ giúp tình yêu hiểu {cuong} hơn đó.', { auto: 2500 });
  dlgHide();
  $('#ppName').textContent = G.name;
  const ph = $('#stampImg'); if (!ph.dataset.set) { ph.dataset.set = 1; ph.onerror = () => { ph.onerror = null; ph.src = 'face.jpg'; }; ph.src = CFG.passportPhoto; } $('#ppScore').textContent = `ĐÚNG ${correct}/${CFG.quiz.length} CÂU`;
  const st = $('#stamp'); st.classList.remove('hit');
  $('#ppBook').style.setProperty('--stampc', S.cls === 'biz' ? '#A0670C' : '#1E5BC4');
  $('#stampText').textContent = S.cls === 'biz' ? '★ BUSINESS CLASS · THANH XUÂN 2026 ★' : '★ ECONOMY CLASS · THANH XUÂN 2026 ★';
  $('#ppRes').classList.remove('on'); $('#ppNext').hidden = true; $('#ppOv').classList.add('on');
  setTimeout(() => {
    st.classList.add('hit');
    setTimeout(() => { SFX.stamp(); $('#ppBook').classList.add('shake'); setTimeout(() => $('#ppBook').classList.remove('shake'), 400); }, 260);
    $('#ppRes').innerHTML = S.cls === 'biz' ? '<h2>Hạng Thương gia</h2><p class="muted">Được cộng 20.000 điểm khởi đầu.</p>' : '<h2>Hạng Phổ thông</h2><p class="muted">Ai cũng được bay trọn hành trình như nhau.</p>';
    setTimeout(() => { $('#ppRes').classList.add('on'); $('#ppNext').hidden = false; }, 500);
  }, 700);
}
$('#ppNext').onclick = async () => {
  $('#ppNext').hidden = true; $('#ppBook').classList.add('away'); SFX.whoosh();
  await wait(450);
  $('#gcSub').textContent = T('Mời {khach} ra cửa lên máy bay nhé!'); $('#gateCur').classList.add('on'); SFX.ding();
  await wait(1700);
  if (S.stage !== 'quiz') return;
  $('#ppOv').classList.remove('on'); $('#ppBook').classList.remove('away');
  go('board');
};

/* ================= CẢNH 3: LÊN MÁY BAY ================= */
ENTER.board = async () => {
  let arrive; const arrived = new Promise(r => arrive = r);
  const stepT = setInterval(SFX.step, 530);
  await W.show('boarding', { onArrive: () => arrive() });
  setTimeout(() => $('#gateCur').classList.remove('on'), 250);   // cảnh mới dựng xong mới mở màn
  await arrived; clearInterval(stepT);
  if (S.stage !== 'board') return;
  SFX.ding();
  await say(ROLE.captain, `Kính chào quý hành khách, tôi là cơ trưởng Cường của chuyến bay ${CFG.flight}. Hôm nay, chúng ta sẽ cùng bay qua những năm tháng cao đẳng rực rỡ nhất. Quý khách vui lòng thắt dây an toàn, chuyến bay xin phép được cất cánh!`);
  if (S.stage !== 'board') return;
  $('#blackout').classList.add('on'); await wait(420);
  if (S.stage === 'board') go('takeoff');
};
ENTER.takeoff = async () => {
  musicPlay('bgm', .2); engineStart(.25);
  // mở khoá video ngay khi còn trong lượt chạm gần nhất, để lát nữa phát được có tiếng
  const v = $('#vid'); v.muted = AU.muted;
  const a = $('#voice'); if (!a.src) { a.src = CFG.intro.voice; a.load(); }
  a.muted = true; a.play().then(() => { a.pause(); a.currentTime = 0; a.muted = AU.muted; }).catch(() => {});
  const el = $('#s-takeoff'); el.classList.remove('win');
  $('#cabinCap').querySelector('h2').textContent = 'Thắt dây an toàn';
  const shown = W.show('takeoff', {
    duration: 11,
    // góc thứ 4 là nhìn qua cửa sổ khoang khách
    onShot: i => { el.classList.toggle('win', i === 3); if (i === 2) { engineStart(.85); vibrate(60); } if (i === 3) $('#cabinCap').querySelector('h2').textContent = 'Chúng ta đang cất cánh'; },
    onEnd: async () => { $('#whiteout').classList.add('on'); await wait(800); go('video'); setTimeout(() => $('#whiteout').classList.remove('on'), 300); },
  });
  await shown; setTimeout(() => $('#blackout').classList.remove('on'), 120);   // cảnh cất cánh dựng xong mới mở màn
  setTimeout(() => engineStart(.65), 600);
};

/* ================= CHẶNG 1: VIDEO KHỞI HÀNH ================= */
let vidDone = null;
ENTER.video = async () => {
  engineStop(1.5); W.clear();
  const st = CFG.intro, a = $('#voice'), cap = $('#vcCap');
  $('#vcKick').textContent = st.kick; $('#vcTitle').textContent = st.title;
  $('#tapPlay').classList.remove('on'); $('#vcard').classList.remove('on');
  // mỗi câu một mốc thời gian, chia theo độ dài câu
  const lines = st.lines.map(l => T(l.text || l)), tot = lines.reduce((n, l) => n + l.length, 0) || 1;
  let acc = st.voiceFrom; const marks = lines.map((l, i) => { const m = st.lines[i].at ?? acc; acc = m + (st.voiceTo - st.voiceFrom) * l.length / tot; return m; });
  cap.innerHTML = lines.map(l => `<p>${esc(l)}</p>`).join('');
  const ps = [...cap.children];
  const show = t => { let k = -1; marks.forEach((m, i) => { if (t >= m) k = i; }); ps.forEach((p, i) => { p.classList.toggle('on', i === k); p.classList.toggle('past', i < k); }); };
  show(-1);
  const next = () => { if (S.stage !== 'video') return; a.pause(); go('fly'); };
  vidDone = next;
  musicPlay('calm', .5); $('#vcard').classList.add('on'); SFX.ding();
  a.ontimeupdate = () => show(a.currentTime);
  a.onended = () => { show(99); setTimeout(next, 1400); };
  if (!a.src) { a.src = st.voice; a.load(); }
  const ok = await new Promise(res => {
    if (a.readyState >= 2) return res(true);
    a.oncanplay = () => res(true); a.onerror = () => res(false); setTimeout(() => res(a.readyState >= 2), 3500);
  });
  if (S.stage !== 'video') return;
  if (ok) {
    a.muted = AU.muted; a.currentTime = 0;
    await wait(500);
    a.play().catch(() => $('#tapPlay').classList.add('on'));
  } else {
    // chưa có file giọng: chạy chữ theo đồng hồ
    const t0 = performance.now(), iv = setInterval(() => {
      if (S.stage !== 'video') return clearInterval(iv);
      if (PAUSE.on) return;
      const t = (performance.now() - t0) / 1000; show(t);
      if (t > st.voiceTo + 1.4) { clearInterval(iv); next(); }
    }, 100);
  }
};
LEAVE.video = () => { $('#voice').pause(); musicPlay('bgm', .35); };
$('#tapPlay').onclick = () => $('#voice').play().then(() => $('#tapPlay').classList.remove('on')).catch(() => {});

/* ================= CHẶNG 2: MỞ KHOÁ KỶ NIỆM ================= */
let flightApi = null, posterLast = false, hintT = 0;
const itemName = k => CFG.items[k] ? CFG.items[k].emoji + ' ' + CFG.items[k].name : '';
ENTER.fly = async () => {
  S.game = 0;
  $('#s-flight').classList.remove('playing'); $('#fIntro').classList.add('on'); $('#poster').classList.remove('on'); $('#dusk').classList.remove('on');
  $('#fTotal').textContent = CFG.items.length; $('#fProg').textContent = '0%'; $('#fBar').style.width = '0'; $('#fScore').textContent = '0';
  $('#fFindName').textContent = itemName(0);
  musicPlay('bgm', .3);
  flightApi = await W.show('flight', {
    mode: 'memories', items: CFG.items,
    sfx: { coin: SFX.coin, star: SFX.star },
    onHud: h => {
      const pct = Math.round(h.got / h.total * 100);
      $('#fProg').textContent = pct + '%'; $('#fBar').style.width = pct + '%'; $('#fScore').textContent = fmt(h.score);
      $('#fFindName').textContent = itemName(h.got); S.game = h.score;
    },
    onItem: (k, got) => showPoster(k, got === CFG.items.length),
  });
  engineStart(.18);
};
$('#fStart').onclick = () => {
  $('#fIntro').classList.remove('on'); $('#s-flight').classList.add('playing'); engineStart(.38); musicPlay('game', .45);
  $('#dragHint').classList.add('on'); clearTimeout(hintT); hintT = setTimeout(() => $('#dragHint').classList.remove('on'), 3500);
  flightApi && flightApi.start();
};
/* ================= TRÌNH CHIẾU ẢNH (poster + montage) ================= */
// ảnh của các nhóm thành từng khung: ảnh dọc đứng một mình, ảnh ngang xếp chồng perLand tấm một khung.
// Trong mỗi nhóm ảnh tập thể chiếu trước, ảnh cá nhân (cờ c) chiếu sau; montage bỏ ảnh trùng (cờ d)
const PHOTO_V = '?v=3';   // đổi khi xử lý lại ảnh
// ảnh của một nhóm theo thứ tự chiếu: tập thể → cá nhân → ảnh có thầy hói (z); bỏ ảnh trùng (d)
const photoList = g => {
  const all = (PHOTOS[g] || []).filter(([, , fl = '']) => !fl.includes('d')).map(([f, o, fl = '']) => ({ f, o, fl }));
  const rank = p => p.fl.includes('z') ? 2 : p.fl.includes('c') ? 1 : 0;
  return [0, 1, 2].flatMap(r => all.filter(p => rank(p) === r));
};
function photoSlides(groups, perLand, montage = false) {
  const out = [], last = [];
  for (const g of [].concat(groups)) {
    let buf = [], cur = 0;
    const flush = () => { if (buf.length) { (cur === 2 && montage ? last : out).push(buf); buf = []; } };
    photoList(g).forEach(p => {
      const r = p.fl.includes('z') ? 2 : p.fl.includes('c') ? 1 : 0, src = `media/photos/${g}/${p.f}${PHOTO_V}`;
      if (r !== cur) { flush(); cur = r; }
      if (p.o === 'p') (r === 2 && montage ? last : out).push([src]);
      else { buf.push(src); if (buf.length === perLand) flush(); }
    });
    flush();   // khung cuối thiếu ảnh ngang thì để ít ảnh hơn, không lặp ảnh
  }
  return out.concat(last);   // montage: ảnh có thầy hói dồn về cuối
}
// chạy các khung trong box, mỗi khung every giây rồi mờ dần sang khung sau. Trả về hàm dừng.
// Mỗi lúc chỉ giữ khung đang hiện và khung đang mờ đi (tải trước ảnh khung kế), để điện thoại không hết bộ nhớ rồi tự tải lại trang
function slideshow(box, slides, every, loop = true) {
  box.innerHTML = ''; if (!slides.length) return () => {};
  const make = s => { const d = document.createElement('div'); d.className = 'sl'; d.innerHTML = s.map(src => `<i style="background-image:url('${src}')"></i>`).join(''); box.appendChild(d); return d; };
  const pre = s => s && s.forEach(src => { new Image().src = src; });
  let i = 0, cur = make(slides[0]); void cur.offsetWidth; cur.classList.add('on'); pre(slides[1]);
  const t = setInterval(() => {
    if (PAUSE.on || (!loop && i === slides.length - 1)) return;
    i = (i + 1) % slides.length;
    const old = cur; cur = make(slides[i]); void cur.offsetWidth; cur.classList.add('on'); old.classList.remove('on');
    setTimeout(() => old.remove(), 1800); pre(slides[(i + 1) % slides.length]);
  }, every * 1000);
  return () => clearInterval(t);
}
const slideDur = (n, min, every = CFG.slideTime) => Math.max(min, n * every + 1);

// game dừng, bật poster kỷ niệm chạy hết ảnh của vật phẩm
let posterStop = () => {};
function showPoster(k, last) {
  const it = CFG.items[k], slides = photoSlides(it.photos || [], 2);
  const every = it.slideTime || CFG.slideTime;
  posterStop(); posterStop = slideshow($('#pImg'), slides, every, false);
  if (!slides.length) $('#pImg').innerHTML = `<div class="empty"><span>${it.emoji}</span>Ảnh sẽ được thêm sau</div>`;
  $('#pKind').textContent = it.kind; $('#pTitle').textContent = it.title; $('#pText').textContent = T(it.text);
  const bar = $('#pBar'), ov = $('#poster');
  const dur = slideDur(slides.length, CFG.posterTime, every);
  bar.style.animationDuration = dur + 's'; $('#pSkip').style.animationDelay = dur / 3 + 's';   // chặng 2: nút bỏ qua hiện sau 1/3 thời gian
  ov.classList.remove('on'); void ov.offsetWidth; ov.classList.add('on');
  posterLast = last; musicLevel(.2); engineStart(.12);
}
function closePoster() {
  const ov = $('#poster'); if (!ov.classList.contains('on')) return;
  ov.classList.remove('on'); posterStop();
  if (posterLast) return stage2Done();
  musicLevel(.45); engineStart(.38); flightApi && flightApi.resume(CFG.coinGap);
}
$('#pBar').addEventListener('animationend', closePoster);
$('#pSkip').onclick = () => { SFX.blip(3); closePoster(); };
// đủ vật phẩm: đoạn phim bay vào vùng mưa, xong thì camera trở về góc nhìn chơi và vào luôn chặng 3
function stage2Done() {
  const el = $('#s-flight'); el.classList.remove('playing'); el.classList.add('cine');
  musicLevel(.12, 1400); engineStart(.5);
  setTimeout(SFX.thunder, 2600); setTimeout(() => vibrate([40, 60, 40]), 2600);
  flightApi.toStorm({ duration: 7, onDone: () => { if (S.stage === 'fly') go('storm', { api: flightApi }); } });
}
LEAVE.fly = () => { $('#poster').classList.remove('on'); posterStop(); $('#s-flight').classList.remove('cine'); clearTimeout(hintT); };

/* ================= CHẶNG 3: GIÔNG BÃO → ĐIỂM SÁNG ================= */
let stormApi = null;
const ST = { loop: 0, timers: [], flying: false, holdT: 0 };
const vibrate = p => { try { navigator.vibrate && navigator.vibrate(p); } catch {} };
ENTER.storm = async (arg) => {
  const s = CFG.storm;
  ST.flying = false;
  ['stLead', 'stTap'].forEach(id => $('#' + id).classList.remove('on'));
  $('#stBeacon').classList.remove('on'); $('#stLight').style.opacity = 0; $('#stDark').style.opacity = .3;
  $('#stLead').textContent = T(s.lead);
  // chữ áp lực trôi mờ
  $('#stWords').style.opacity = 1;
  $('#stWords').innerHTML = s.words.map((w, i) => `<span style="top:${14 + (i * 67) % 72}%;font-size:${18 + (i % 3) * 7}px;animation-duration:${11 + (i % 4) * 3}s;animation-delay:${-i * 2.3}s">${esc(w)}</span>`).join('');
  // mưa ngoài cửa sổ + giọt nước trượt trên kính
  $('#stRain').style.opacity = 1;
  $('#stRain').innerHTML = Array.from({ length: 50 }, (_, i) => `<i style="left:${Math.random() * 100}%;height:${40 + Math.random() * 60}px;animation-duration:${.5 + Math.random() * .5}s;animation-delay:${-Math.random()}s"></i>`).join('')
    + Array.from({ length: 16 }, () => { const d = 6 + Math.random() * 12; return `<b style="left:${Math.random() * 100}%;top:${Math.random() * 60}%;width:${d}px;height:${d * 1.15}px;animation-duration:${3 + Math.random() * 4}s;animation-delay:${-Math.random() * 5}s"></b>`; }).join('');
  musicPlay('bgm', .12); engineStart(.35);
  const onFlash = () => { const f = $('#flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); vibrate(40); };
  // đi tiếp từ đoạn phim chặng 2 thì dùng luôn cảnh đó; bỏ qua chặng 2 thì dựng cảnh giông mới
  if (arg && arg.api) { stormApi = arg.api; stormApi.handlers({ onFlash, thunder: SFX.thunder }); }
  else stormApi = await W.show('flight', { mode: 'storm', sfx: { thunder: SFX.thunder }, onFlash });
  if (S.stage !== 'storm') return;
  vibrate([60, 50, 60]); SFX.thunder();
  ST.timers = [
    setTimeout(() => $('#stLead').classList.add('on'), 900),
    setTimeout(() => { $('#stLead').classList.remove('on'); stormApi.showBeacon(); }, 6500),
    setTimeout(() => { $('#stBeacon').classList.add('on'); $('#stTap').classList.add('on'); }, 7600),
  ];
  // nút chạm bám theo điểm sáng trên màn hình
  ST.loop = setInterval(() => {
    const b = stormApi && stormApi.beaconScreen(), el = $('#stBeacon');
    if (!b) return;
    el.style.left = (b.x + 1) * 50 + '%'; el.style.top = (1 - b.y) * 50 + '%';
  }, 33);
};
// nhấn giữ HOLD giây vào điểm sáng thì máy bay bay tới đó; thả tay sớm thì huỷ
const HOLD = 1.2;
const holdEnd = () => { clearTimeout(ST.holdT); $('#stBeacon').classList.remove('hold'); };
$('#stBeacon').addEventListener('pointerdown', e => {
  if (ST.flying || !stormApi) return;
  e.preventDefault(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
  $('#stBeacon').classList.add('hold'); vibrate(15); SFX.blip(1);
  clearTimeout(ST.holdT); ST.holdT = setTimeout(() => { if (PAUSE.on) return holdEnd(); holdEnd(); flyToBeacon(); }, HOLD * 1000);
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => $('#stBeacon').addEventListener(n, holdEnd));
$('#stBeacon').addEventListener('contextmenu', e => e.preventDefault());
function flyToBeacon() {
  if (ST.flying || !stormApi) return; ST.flying = true;
  SFX.star(); vibrate([30, 40, 80]);
  $('#stBeacon').classList.remove('on'); $('#stTap').classList.remove('on');
  $('#stWords').style.opacity = 0; $('#stRain').style.opacity = 0; $('#stDark').style.opacity = 0; $('#stLight').style.opacity = .9;
  musicPlay('bgm', .45); engineStart(.9);
  stormApi.flyToLight({
    duration: 4.2,
    onDone: async () => {
      if (S.stage !== 'storm') return;
      $('#whiteout').classList.add('on'); await wait(900);
      go('light', { api: stormApi }); setTimeout(() => $('#whiteout').classList.remove('on'), 400);
    },
  });
}
LEAVE.storm = () => { holdEnd(); clearInterval(ST.loop); ST.timers.forEach(clearTimeout); stormApi = null; };

/* ================= TRONG ÁNH SÁNG: MÁY BAY LƯỚT TRONG NẮNG + POSTER GIA ĐÌNH / THẦY CÔ / BẠN BÈ ================= */
const LT = { i: 0, typeT: 0, stop: () => {}, pins: null };
ENTER.light = async (arg) => {
  engineStart(.22); musicPlay('dream', .6);
  $('#ltEnd').classList.remove('on'); $('#ltCard').classList.remove('on');
  LT.i = 0;
  // đi tiếp từ chặng 3 thì dùng luôn cảnh bay đó; vào thẳng thì dựng cảnh bay mới
  const api = (arg && arg.api) || await W.show('flight', { mode: 'memories' });
  if (S.stage !== 'light') return;
  api && api.glide();
  setTimeout(() => S.stage === 'light' && showFrame(), 1400);
};
function showFrame() {
  const f = CFG.storm.frames[LT.i], card = $('#ltCard'), slides = photoSlides(f.photos || [], 2);
  LT.stop(); LT.stop = slideshow($('#ltImg'), slides, CFG.storm.slideTime, false);
  if (!slides.length) $('#ltImg').innerHTML = `<div class="empty">${icon('heart')}Ảnh ${esc(f.label)}<br>sẽ được thêm sau</div>`;
  $('#ltKick').textContent = `${LT.i + 1}/${CFG.storm.frames.length}`; $('#ltLabel').textContent = f.label;
  // đủ thời gian chạy hết ảnh và gõ xong lời kể
  const dur = Math.max(slideDur(slides.length, CFG.storm.posterTime, CFG.storm.slideTime), T(f.text).length * .028 + 3);
  $('#ltBar').style.animationDuration = dur + 's'; $('#ltSkip').style.animationDelay = dur * 2 / 3 + 's';
  if (LT.i === CFG.storm.frames.length - 1) buildPins();   // dựng sẵn poster tổng kết trong lúc khung cuối đang chạy
  card.classList.remove('on'); void card.offsetWidth; card.classList.add('on'); SFX.ding();
  // lời kể chạy từng chữ bên cạnh poster
  const full = T(f.text), el = $('#ltText'); let i = 0; el.textContent = ''; clearTimeout(LT.typeT);
  const tick = () => { if (S.stage !== 'light') return; if (PAUSE.on) { LT.typeT = setTimeout(tick, 300); return; } el.textContent = full.slice(0, ++i); if (i < full.length) LT.typeT = setTimeout(tick, 28); };
  LT.typeT = setTimeout(tick, 300);
}
function nextFrame() {
  if (S.stage !== 'light' || !$('#ltCard').classList.contains('on')) return;
  $('#ltCard').classList.remove('on'); clearTimeout(LT.typeT); setTimeout(LT.stop, 700);
  LT.i++;
  if (LT.i < CFG.storm.frames.length) setTimeout(() => S.stage === 'light' && showFrame(), 350);
  else setTimeout(() => {
    if (S.stage !== 'light') return;
    $('#ltEndTx').textContent = T(CFG.storm.end); $('#ltEnd').classList.add('on'); SFX.star();
    (LT.pins || buildPins()).then(() => {
      if (S.stage !== 'light') return;
      const box = $('#ltPin'), inn = box.firstElementChild, d = inn.scrollHeight - box.clientHeight + 12;
      if (d > 0) { inn.style.setProperty('--d', -d + 'px'); inn.style.animationDuration = Math.max(8, d / 45) + 's'; inn.classList.add('go'); }
    });
  }, 600);
}
// poster ghép toàn bộ ảnh chặng 3 kiểu Pinterest (ảnh giữ nguyên khung, ảnh có thầy hói ở cuối); trả về promise khi ảnh đã tải xong (tối đa 4 giây)
function buildPins() {
  const pins = CFG.storm.frames.flatMap(f => photoList(f.photos).map(p => [p.fl.includes('z'), `media/photos-sm/${f.photos}/${p.f}${PHOTO_V}`]));
  const srcs = [...pins.filter(p => !p[0]), ...pins.filter(p => p[0])].map(p => p[1]);
  const box = $('#ltPin');
  box.innerHTML = `<div class="pin-in">${srcs.map(src => `<img src="${src}" alt="">`).join('')}</div>`;
  const loaded = Promise.all([...box.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
  return LT.pins = Promise.race([loaded, new Promise(r => setTimeout(r, 4000))]);
}
$('#ltBar').addEventListener('animationend', nextFrame);
$('#ltSkip').onclick = () => { SFX.blip(3); nextFrame(); };
$('#ltNext').onclick = () => go('landing');
LEAVE.light = () => { clearTimeout(LT.typeT); LT.stop(); $('#ltPin').innerHTML = ''; LT.pins = null; };

/* ================= CHẶNG 4: ĐÁP CÁNH AN TOÀN ================= */
ENTER.landing = async () => {
  const el = $('#s-landing'); el.classList.remove('done');
  $('#ldMsg').textContent = `Chuyến bay ${CFG.flight} đã hạ cánh an toàn tại sân bay TỐT NGHIỆP!`;
  const img = $('#ldImg'); img.onerror = () => { img.onerror = null; img.src = 'img/cuong.webp'; }; img.src = CFG.gradPhoto;
  musicPlay('bgm', .3); engineStart(.55);
  await W.show('landing', {
    duration: 12,
    onTouch: () => { SFX.hit(); vibrate(80); engineStart(.8); setTimeout(() => engineStart(.25), 1500); },
    onEnd: () => {
      if (S.stage !== 'landing') return;
      el.classList.add('done'); engineStop(2); musicPlay('bgm', .5);
      SFX.win(); confetti(90); setTimeout(() => confetti(60), 900);
    },
  });
};

$('#ldNext').onclick = () => go('letter');

/* ================= THƯ CẢM ƠN TRÊN NỀN MONTAGE ẢNH ================= */
let letterT = 0, montageStop = () => {};
ENTER.letter = () => {
  musicPlay('memo', .8); W.clear();
  montageStop(); montageStop = slideshow($('#slides'), photoSlides(CFG.montage.groups, 3, true), CFG.montage.every);
  const el = $('#letterTxt'), full = T(CFG.letters[relNow().letter] || CFG.letters.friend); let i = 0;
  $('#letterBtn').classList.remove('on'); clearTimeout(letterT);
  el.style.fontSize = ''; el.innerHTML = esc(full);
  for (let fs = 20; fs > 12 && el.parentElement.scrollHeight > el.parentElement.clientHeight; fs -= .5) el.style.fontSize = fs + 'px';
  el.innerHTML = '<span class="cur"></span><span class="rest">' + esc(full) + '</span>';
  const tick = () => {
    if (S.stage !== 'letter') return;
    if (PAUSE.on) { letterT = setTimeout(tick, 300); return; }
    i++; const ch = full[i - 1];
    el.innerHTML = esc(full.slice(0, i)) + '<span class="cur"></span><span class="rest">' + esc(full.slice(i)) + '</span>';
    if (i >= full.length) { setTimeout(() => $('#letterBtn').classList.add('on'), 600); return; }
    letterT = setTimeout(tick, ch === '\n' ? 320 : (ch === '.' || ch === ',' || ch === '–') ? 260 : 55);
  };
  letterT = setTimeout(tick, 1200);
};
LEAVE.letter = () => { clearTimeout(letterT); montageStop(); };
$('#letterBtn').onclick = () => go('review');

/* ================= ĐÁNH GIÁ CHUYẾN BAY ================= */
let stars = 5;
(function () {
  const box = $('#stars');
  for (let i = 1; i <= 5; i++) { const b = document.createElement('button'); b.setAttribute('aria-label', i + ' sao'); b.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-star"/></svg>'; b.onclick = () => { stars = i; paint(); SFX.blip(i); }; box.appendChild(b); }
  const paint = () => [...box.children].forEach((b, i) => b.classList.toggle('on', i < stars)); paint();
})();
ENTER.review = () => { musicPlay('bgm', .35); W.clear(); };
$('#rvSend').onclick = async () => {
  const text = $('#rvText').value.trim();
  if (text.length < 2) return toast('Viết vài chữ gửi cơ trưởng nhé');
  $('#rvSend').disabled = true; $('#rvSend').textContent = 'Đang gửi…';
  const name = guestName();
  store.set('myReview', { name, stars, text }); store.set('reviewed', true);
  await apiPost({ a: 'review', name, stars, text });
  $('#rvSend').disabled = false; $('#rvSend').textContent = 'Gửi lời chúc'; $('#rvText').value = '';
  confetti(); go('end');
};
$('#rvLater').onclick = () => go('end');

/* ================= THIỆP MỜI CHÍNH THỨC ================= */
$('#lnkMap').href = CFG.map;
$('#lnkCal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Lễ tốt nghiệp của Cao Cường') +
  '&dates=20261208T080000Z/20261208T100000Z&location=' + encodeURIComponent('Nhà hát Hòa Bình, 240 Đường 3 Tháng 2, TP.HCM') + '&details=' + encodeURIComponent(`Chuyến bay ${CFG.flight} – hẹn gặp lúc ${CFG.time}!`);
ENTER.end = async () => {
  musicPlay('bgm', .4); W.clear();
  apiVisit('end');
  store.set('done', true); $('#wAgain').parentNode.style.display = 'none';   // mỗi máy chỉ chơi một lần: tới thiệp rồi thì không chơi lại
  const total = S.game + (S.cls === 'biz' ? 20000 : 0);
  if (total > 0) {
    if (total > S.best) { S.best = total; store.set('best', total); }
    apiPost({ a: 'score', views: total });
  }
  $('#btnWish').style.display = store.get('reviewed', false) ? 'none' : '';
  $('#ivPoster').removeAttribute('src');
  (async () => { try { await document.fonts.ready; } catch {} const url = await inviteImage(); $('#ivPoster').src = url; $('#saveImg').src = url; $('#saveDl').href = url;
    // gửi một bản lên thư mục Drive của Cường (mỗi tên một lần)
    if (G.name && store.get('cardSent', '') !== G.name) apiPost({ a: 'card', img: url }).then(r => r.ok && store.set('cardSent', G.name)); })();
  $('#ivNote').textContent = T(CFG.venueNote); $('#ivNote').hidden = !CFG.venueNote;
  $('#ivPhoneRow').style.display = INVITED && CFG.phone ? '' : 'none'; $('.iv-poster').style.aspectRatio = IV.W + '/' + IV.H;
  $$('.cfg-phone').forEach(a => { a.textContent = CFG.phone; a.href = 'tel:' + CFG.phone.replace(/\s/g, ''); });
  $('#scoreline').innerHTML = `<div>Kỷ niệm<b>${fmt(S.game)}</b></div><div>Hạng vé<b>${S.cls === 'biz' ? '+20K' : '—'}</b></div><div>Tổng<b>${fmt(total)}</b></div>`;
  loadWall();
};
async function loadWall() {
  let data = null; try { data = await apiGet({ a: 'wall' }); } catch {}
  const mine = store.get('myReview', null);
  let reviews = (data && data.reviews) || [];
  if (mine && !reviews.some(r => r.name === mine.name && r.text === mine.text)) reviews = [mine, ...reviews];
  if (!reviews.length) reviews = [{ name: 'Cường', stars: 5, text: 'Lời chúc đầu tiên sẽ là của bạn đó!' }];
  $('#wallRv').innerHTML = reviews.map(r => `<div class="rv"><div class="h"><span>${esc(r.name)}</span><span class="s">${'★'.repeat(Math.max(1, Math.min(5, +r.stars || 5)))}</span></div><p>${esc(r.text)}</p></div>`).join('');
  let lb = (data && data.board) || [];
  if (!data && S.best) lb = [{ name: G.name, views: S.best }];
  $('#wallLb').innerHTML = lb.length ? lb.map((r, i) => `<div class="lbr"><div class="r">${i + 1}</div><div class="n">${esc(r.name)}</div><div class="v">${fmt(+r.views)}</div></div>`).join('') : '<p style="text-align:center;color:var(--muted)">Chưa có ai chơi. Vào chiếm hạng nhất đi!</p>';
}
$$('.tabs button').forEach(b => b.onclick = () => { $$('.tabs button').forEach(x => x.classList.toggle('on', x === b)); $('#wallRv').hidden = b.dataset.t !== 'rv'; $('#wallLb').hidden = b.dataset.t !== 'lb'; });
$('#btnWish').onclick = () => go('review');
// cẩm nang: bấm nút mới mở ra
$('#btnGuide').onclick = () => { $('#gdOv').classList.add('on'); $('#gdOv .gd-box').scrollTop = 0; };
$('#gdClose').onclick = () => $('#gdOv').classList.remove('on');
$('#gdOv').onclick = e => { if (e.target.id === 'gdOv') $('#gdOv').classList.remove('on'); };
$('#wAgain').onclick = () => { TO_CARD = false; go('ticket'); };
$('#wFly').onclick = () => go('fly');

// vẽ thiệp mời thành ảnh PNG để khách lưu về máy
function wrapText(g, text, maxW) {
  const out = []; let line = '';
  for (const w of text.split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
  if (line) out.push(line); return out;
}
// thiệp mời dạng poster: nền giấy nhăn như thiệp gốc, ảnh trường xé mép, ảnh Cường viền sticker, băng dính + giấy note ghi thông tin
const IV = { W: 1080, H: INVITED ? 2240 : 1960, brown: '#7A4A1E', ink: '#2A2420', tape: 'rgba(214,200,172,.93)', note: '#F4F0E0', red: '#B23A2C' };
const loadImg = src => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
const rand = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;   // ngẫu nhiên cố định: mép xé giống nhau mỗi lần vẽ
function tornPath(g, x, y, w, h, amp, rnd) {   // khung chữ nhật mép xé
  const pts = [], step = 26;
  for (let t = 0; t < w; t += step) pts.push([x + t, y + (rnd() - .5) * amp]);
  for (let t = 0; t < h; t += step) pts.push([x + w + (rnd() - .5) * amp, y + t]);
  for (let t = w; t > 0; t -= step) pts.push([x + t, y + h + (rnd() - .5) * amp]);
  for (let t = h; t > 0; t -= step) pts.push([x + (rnd() - .5) * amp, y + t]);
  g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath();
}
function tape(g, cx, cy, w, h, rot, rnd) {   // miếng băng dính giấy, hai đầu răng cưa
  g.save(); g.translate(cx, cy); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.18)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
  g.fillStyle = IV.tape; g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2);
  for (let t = -h / 2; t < h / 2; t += 12) g.lineTo(w / 2 + (rnd() - .5) * 12, t + 6);
  g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2);
  for (let t = h / 2; t > -h / 2; t -= 12) g.lineTo(-w / 2 + (rnd() - .5) * 12, t - 6);
  g.closePath(); g.fill(); g.restore();
}
function note(g, x, y, w, h, rot) {   // giấy note gập góc
  g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.translate(-w / 2, -h / 2);
  g.shadowColor = 'rgba(60,40,20,.22)'; g.shadowBlur = 22; g.shadowOffsetY = 10; g.fillStyle = IV.note;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h - 46); g.lineTo(w - 46, h); g.lineTo(0, h); g.closePath(); g.fill();
  g.shadowColor = 'transparent'; g.fillStyle = '#E2DAC2'; g.beginPath(); g.moveTo(w, h - 46); g.lineTo(w - 40, h - 40); g.lineTo(w - 46, h); g.closePath(); g.fill();
  g.restore();
}
async function inviteImage() {
  const { W: W2, H: H2 } = IV, c = document.createElement('canvas'); c.width = W2; c.height = H2;
  const g = c.getContext('2d'), serif = "'Playfair Display', Georgia, serif", sans = "'Be Vietnam Pro', Arial, sans-serif", script = "'Dancing Script', cursive";
  try { await Promise.all(['700 80px "Dancing Script"', '700 80px "Playfair Display"', 'italic 500 40px "Playfair Display"', '800 30px "Be Vietnam Pro"', '500 30px "Be Vietnam Pro"'].map(f => document.fonts.load(f, 'Aă Thiệp Cường ữ ế'))); } catch {}
  const P = CFG.invitePhotos, rnd = rand(20261208);
  const [paper, school, me, star, arrow, flower, rstar] = await Promise.all([P.paper, P.school, P.cuong, P.star, P.arrow, P.flower, P.rstar].map(loadImg));
  const put = (im, x, y, w, rot = 0) => { if (!im) return; const h = w * im.height / im.width; g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.drawImage(im, -w / 2, -h / 2, w, h); g.restore(); };
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  // nền giấy nhăn
  if (paper) g.drawImage(paper, 0, 0, W2, H2); else { g.fillStyle = '#F2F2F0'; g.fillRect(0, 0, W2, H2); }
  // ảnh trường: tờ ảnh xé mép, viền giấy trắng, hơi nghiêng
  const pw = 940, ph = 529, px = 70, py = 196;
  g.save(); g.translate(W2 / 2, py + ph / 2); g.rotate(-.012); g.translate(-W2 / 2, -(py + ph / 2));
  g.save(); g.shadowColor = 'rgba(40,30,20,.28)'; g.shadowBlur = 26; g.shadowOffsetY = 12; g.fillStyle = '#FBFBF8'; tornPath(g, px - 16, py - 16, pw + 32, ph + 32, 22, rnd); g.fill(); g.restore();
  g.save(); tornPath(g, px, py, pw, ph, 12, rnd); g.clip(); if (school) g.drawImage(school, px, py, pw, ph); g.restore();
  g.restore();
  // băng dính tiêu đề vắt qua mép trên ảnh
  tape(g, W2 / 2, 176, 560, 150, -.025, rnd);
  g.save(); g.translate(W2 / 2, 176); g.rotate(-.025);
  g.fillStyle = IV.ink; g.font = `700 56px ${script}`; g.fillText('Thanh Xuân 2026', 0, -14);
  g.fillStyle = IV.brown; g.font = `800 62px ${sans}`; g.fillText('LỄ TỐT NGHIỆP', 0, 50); g.restore();
  // ảnh Cường viền sticker, đứng trước ảnh trường phía bên phải, chân ảnh tan vào nền giấy
  if (me) {
    const mh = 920, mw = me.width * mh / me.height, o = document.createElement('canvas'); o.width = mw; o.height = mh;
    const og = o.getContext('2d'); og.drawImage(me, 0, 0, mw, mh); og.globalCompositeOperation = 'destination-in';
    const fd = og.createLinearGradient(0, mh * .66, 0, mh); fd.addColorStop(0, '#000'); fd.addColorStop(1, 'rgba(0,0,0,0)'); og.fillStyle = fd; og.fillRect(0, 0, mw, mh);
    g.drawImage(o, W2 - mw - 30, py + 40);
  }
  // tên Cường trên băng dính bên trái, dưới ảnh
  tape(g, 270, 862, 440, 196, -.05, rnd);
  g.save(); g.translate(270, 862); g.rotate(-.05);
  g.fillStyle = IV.ink; g.font = `600 27px ${sans}`; g.fillText('Tân cử nhân', 0, -54);
  g.fillStyle = IV.brown; g.font = `700 60px ${script}`; g.fillText('Phan Ngọc', 0, 6); g.fillText('Cao Cường', 0, 66); g.restore();
  g.fillStyle = IV.ink; g.globalAlpha = .75; g.font = `500 23px ${sans}`;
  g.fillText('Tiếng Anh Thương Mại', 270, 1008); g.fillText('CĐ Kinh tế Đối ngoại', 270, 1040); g.globalAlpha = 1;
  put(star, 66, 1066, 110, -.15); put(arrow, 190, 1080, 200, .05);
  // lời nhắn
  let y = 1236; g.fillStyle = IV.ink; g.font = `italic 500 34px ${serif}`;
  wrapText(g, T(INVITED ? CFG.invite : CFG.announce), W2 - 180).forEach(l => { g.fillText(l, W2 / 2, y); y += 50; });
  let gy = y + 60; const gh = 250;
  if (INVITED) {   // hai tờ note: thời gian | địa điểm
    const ny = Math.max(y + 34, 1420), nh = 300;
    note(g, 60, ny, 400, nh, -.03); note(g, 488, ny + 8, 532, nh, .02);
    tape(g, 260, ny + 4, 150, 46, -.12, rnd); tape(g, 754, ny + 10, 150, 46, .1, rnd);
    const label = (t, x, yy) => { g.fillStyle = IV.brown; g.font = `800 30px ${sans}`; g.letterSpacing = '3px'; g.fillText(t, x, yy); g.letterSpacing = '0px'; };
    g.save(); g.translate(260, ny + nh / 2); g.rotate(-.03);
    label('THỜI GIAN', 0, -78); g.fillStyle = IV.ink; g.font = `800 46px ${sans}`; g.fillText('THỨ BA', 0, -18);
    g.font = `500 46px ${sans}`; g.fillText('08.12.2026', 0, 42); g.font = `500 40px ${sans}`; g.fillText(CFG.time.replace(/\s*–\s*/, ' – '), 0, 96); g.restore();
    g.save(); g.translate(754, ny + 8 + nh / 2); g.rotate(.02);
    label('ĐỊA ĐIỂM', 0, -78); g.fillStyle = IV.ink; g.font = `800 44px ${sans}`; g.fillText('NHÀ HÁT HÒA BÌNH', 0, -18);
    g.font = `500 32px ${sans}`; g.fillText('240 Đường 3 Tháng 2,', 0, 38); g.fillText('P. Hòa Hưng, TP. Hồ Chí Minh', 0, 82); g.restore();
    gy = ny + nh + 60;
  }
  // tờ note tên khách
  note(g, 170, gy, 740, gh, -.015); put(star, 128, gy - 42, 104, .2); put(flower, 900, gy + 150, 70, .1); put(rstar, 930, gy + 30, 86, -.1);
  g.save(); g.translate(540, gy + gh / 2); g.rotate(-.015);
  g.fillStyle = IV.ink; g.font = `800 38px ${sans}`; g.fillText(INVITED ? 'Thân mời' : 'Hành khách của chuyến bay', 0, -52);
  const guest = G.name || 'Bạn thân mến';
  let fs = 92; do { g.font = `700 ${fs}px ${script}`; fs -= 4; } while (g.measureText(guest).width > 640 && fs > 40);
  g.fillStyle = IV.brown; g.fillText(guest, 0, 58); g.restore();
  // liên hệ + lời kết
  y = gy + gh + 74;
  if (INVITED && CFG.phone) {
    g.font = `500 36px ${sans}`; const tw = g.measureText(CFG.phone).width, cx = W2 / 2 - tw / 2 - 10;
    g.fillStyle = IV.brown; g.beginPath(); g.arc(cx - 20, y - 12, 26, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = `800 26px ${sans}`; g.fillText('☎', cx - 20, y - 2);
    g.fillStyle = IV.ink; g.font = `500 36px ${sans}`; g.textAlign = 'left'; g.fillText(CFG.phone, cx + 18, y); g.textAlign = 'center';
  }
  y += 70; g.fillStyle = IV.ink; g.font = `700 31px ${sans}`;
  wrapText(g, T(INVITED ? 'Sự có mặt của {khach} là niềm vui lớn nhất của {cuong}!' : 'Cảm ơn {khach} đã đồng hành cùng {cuong} suốt thanh xuân này!'), W2 - 160).forEach(l => { g.fillText(l, W2 / 2, y); y += 44; });
  return c.toDataURL('image/jpeg', .9);
}
$('#btnSave').onclick = async () => {
  try { await document.fonts.ready; } catch {}
  const url = $('#ivPoster').getAttribute('src') || await inviteImage();
  $('#saveImg').src = url; $('#saveDl').href = url; $('#saveOv').classList.add('on');
};
$('#saveClose').onclick = () => $('#saveOv').classList.remove('on');

/* ================= KHỞI ĐỘNG ================= */
(async function init() {
  const hide = () => $('#loading').classList.add('off');
  setTimeout(hide, 9000);
  try { W.initGL($('#gl')); } catch (e) { window.__errs.push('gl: ' + e); }
  // link riêng ?k=... (nếu có) thì điền sẵn tên
  const k = QS.get('k');
  if (k) {
    G.code = k;
    try { const r = await Promise.race([apiGet({ a: 'guest', k }), wait(4000)]); if (r && r.ok && !G.name) G.name = r.guest.name; } catch {}
  }
  const ten = (QS.get('ten') || '').trim().slice(0, 30);
  if (ten) { G.name = ten; store.set('name', ten); }
  try { await Promise.race([document.fonts.ready, wait(1500)]); } catch {}
  // điện thoại hết bộ nhớ thì tự tải lại trang: mở lại đúng chặng đang chơi (sessionStorage chỉ còn trong cùng tab)
  let resume = null; try { resume = sessionStorage.getItem('tx26_stage'); } catch {}
  if (TO_CARD || store.get('done', false) || store.get('best', 0) > 0) resume = 'end';   // máy đã chơi xong (kể cả trước bản khoá) thì mở thẳng thiệp
  resume = G.name && { checkin: 'checkin', quiz: 'quiz', board: 'board', takeoff: 'board', video: 'video', fly: 'fly', storm: 'storm', light: 'storm', landing: 'landing', letter: 'letter', review: 'review', end: 'end' }[resume];
  try { await Promise.race([go(resume || 'ticket'), wait(6000)]); } catch (e) { window.__errs.push('start: ' + e); }
  hide();
  window.__app = { go, S, G, answer, W };
})();
