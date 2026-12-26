/* Tạo trang mời có ảnh xem trước cho Facebook, Zalo: choi-thu/moi/<tên>.html + <tên>.jpg (1200 x 630).
   Chạy lại khi thêm game nhóm hoặc đổi câu mời:
     npm i playwright-core && node cong-cu/tao-trang-moi.js <thư mục chứa BeVietnamPro-Bold.ttf, BeVietnamPro-ExtraBold.ttf>
   Tên game và hình lấy thẳng từ choi-thu/nhom.js. Câu đố, khảo sát của người dùng thì máy chủ tự vẽ ảnh riêng từng câu;
   cau-do.jpg và khao-sat.jpg ở đây là ảnh dự phòng cho máy chủ. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright-core');
const SITE = 'https://toankkk.github.io/ykien-app/choi-thu/', APP = path.join(__dirname, '../choi-thu'), OUT = path.join(APP, 'moi'), FONT = process.argv[2];
const esc = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const src = fs.readFileSync(path.join(APP, 'nhom.js'), 'utf8');
const G = new Function(src.slice(src.indexOf('  var G = {'), src.indexOf('  function icon(k)')) + ';return G')();
const uri = (f, t) => `data:${t};base64,` + fs.readFileSync(f).toString('base64');
const img = n => uri(path.join(APP, 'img', n), 'image/webp');

/* Câu mời riêng từng game */
const CALL = { nha: 'Nhà bạn có dám đấu với nhà mình không?', ve: 'Mình vẽ, bạn đoán nhé?', tamsao: 'Câu này qua tay bạn sẽ thành gì?', matma: 'Vào đội mình, giải mật mã nhé?', giamao: 'Bạn tìm ra kẻ giả mạo không?', caro: 'Làm một ván caro với mình nhé?', tuong: 'Làm một ván cờ tướng với mình nhé?', vua: 'Làm một ván cờ vua với mình nhé?' };
const BG = { nha: '#e0483e,#7a1a3a', ve: '#1f7ae0,#0b2f7a', tamsao: '#0fa588,#07483f', matma: '#3558c9,#12215c', giamao: '#8a3fd1,#35105f', caro: '#e0663a,#7a1f2b', tuong: '#b5452c,#54160f', vua: '#3c7d5a,#133425' };

const icon = k => `<svg viewBox="0 0 100 100">${G[k].i}</svg>`;
const card = (bg, tag, h, p, btn, art, cls = '') => `<div class="c ${cls}" style="background:linear-gradient(135deg,${bg})"><div class="l"><span class="tag">${tag}</span><h1>${h}</h1><p>${p}</p><span class="btn">${btn}</span></div><div class="r">${art}</div><b class="yk">Zoyume</b></div>`;
const cards = {
  'nhanh-va-dung': `<div class="c game" style="background:#140c40 url(${img('bg-home.webp')}) center/cover"><img class="logo" src="${img('logo.webp')}"><h2>Bạn trả lời đúng được mấy câu?</h2><span class="btn">Chơi ngay, miễn phí</span></div>`,
  ykien: card('#2f8f5b,#12452c', `<img src="${uri(path.join(APP, 'app-icon/logo.svg'), 'image/svg+xml')}">Zoyume`, 'Cho đi là còn&nbsp;mãi', 'Cho món đồ bạn không dùng, nhận thứ bạn đang cần, vui chơi cùng người thân.', 'Vào xem', '<svg viewBox="0 0 100 100"><path d="M14 44h72v42a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#fff"/><rect x="8" y="30" width="84" height="18" rx="5" fill="#ffd23f"/><path d="M43 30h14v62H43z" fill="#ff7a59"/><path d="M50 30C38 30 24 24 28 13s20-4 22 17c2-21 18-28 22-17s-10 17-22 17z" fill="none" stroke="#ff7a59" stroke-width="7" stroke-linejoin="round"/></svg>', 'no'),
  'cau-do': card('#2b1a86,#140c40', 'CÂU ĐỐ', 'Bạn trả lời được câu này không?', 'Trả lời đúng có thưởng vàng.', 'Trả lời ngay', '<b class="q">?</b>'),
  'khao-sat': card('#ff7a59,#d6336c', 'KHẢO SÁT', 'Còn bạn, bạn nghĩ sao?', 'Chọn ý của bạn rồi xem mọi người nghĩ gì.', 'Nói ý của bạn', '<b class="q">?</b>', 'w'),
};
for (const k in G) cards[k] = card(BG[k] || '#2b1a86,#140c40', G[k].co ? 'CỜ HAI NGƯỜI' : 'GAME NHÓM', G[k].n, CALL[k] || G[k].d, 'Vào phòng chơi', icon(k));
const CSS = `@font-face{font-family:V;font-weight:700;src:url(${uri(path.join(FONT, 'BeVietnamPro-Bold.ttf'), 'font/ttf')})}@font-face{font-family:V;font-weight:800;src:url(${uri(path.join(FONT, 'BeVietnamPro-ExtraBold.ttf'), 'font/ttf')})}
*{box-sizing:border-box;margin:0}.c{width:1200px;height:630px;position:relative;overflow:hidden;display:flex;align-items:center;gap:50px;padding:60px 80px;color:#fff;font:700 38px/1.35 V}
.l{flex:1}.r{width:380px;filter:drop-shadow(0 16px 24px rgba(0,0,0,.35))}.r svg{width:380px;height:380px;display:block}p{text-wrap:balance}h1{font:800 86px/1.12 V;margin:26px 0 18px;text-wrap:balance}.tag{display:inline-block;background:rgba(255,255,255,.18);border-radius:40px;padding:8px 26px;font:800 28px/1.4 V}.tag img{height:44px;border-radius:10px;vertical-align:-12px;margin:0 12px 0 -10px}
.btn{display:inline-block;margin-top:34px;background:#ffd23f;color:#3a2500;border-radius:50px;padding:16px 40px;font:800 36px/1.3 V}.w .btn{background:#fff;color:#b3264f}.yk{position:absolute;right:80px;top:40px;font:800 36px V}.no .yk{display:none}.q{display:block;font:800 420px/1 V;text-align:center;opacity:.9}
.game{flex-direction:column;gap:0;justify-content:center;padding:20px}.logo{height:400px;margin:-10px 0}.game h2{font:800 56px/1.2 V;text-shadow:0 4px 14px #000}.game .btn{margin-top:22px}`;

const page = (k, title, desc, to) => `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="Zoyume"><meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}moi/${k}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script>/* Người bấm vào thì chuyển ngay sang game */
var q = new URLSearchParams(location.search), to = ${to};
location.replace(to);</script>
<style>body{font:18px/1.5 system-ui,sans-serif;max-width:520px;margin:40px auto;padding:0 16px;text-align:center}img{max-width:100%;border-radius:16px}a{display:inline-block;margin-top:16px;padding:12px 24px;border-radius:99px;background:#5b3df0;color:#fff;text-decoration:none;font-weight:700}</style></head>
<body><img src="${k}.jpg" alt=""><h1>${esc(title)}</h1><p>${esc(desc)}</p><a id="go" href="../?choi=1">Vào chơi</a><script>document.getElementById('go').href = to;</script></body></html>
`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'nhanh-va-dung.html'), page('nhanh-va-dung', '🎮 Nhanh và Đúng: bạn trả lời đúng được mấy câu?', 'Đố vui kiến thức, chơi ngay trên điện thoại, không cần cài đặt.', "'../?choi=1'"));
  for (const k in G) fs.writeFileSync(path.join(OUT, k + '.html'), page(k, `🎮 ${G[k].n}: ${CALL[k] || 'vào chơi cùng mình nhé!'}`, `${G[k].d} Bấm vào là vào phòng, không cần đăng nhập.`, `${k === 'nha' ? "q.get('dau') ? '../?choi=1&tro=nha&dau=' + encodeURIComponent(q.get('dau')) + '&ten=' + encodeURIComponent(q.get('ten') || '') : " : ''}q.get('nhom') ? '../?choi=1&nhom=' + encodeURIComponent(q.get('nhom')) + '&tro=${k}' : '../?choi=1'`));
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const k in cards) {
    await p.setContent(`<style>${CSS}</style>${cards[k]}`); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, k + '.jpg'), type: 'jpeg', quality: 86 });
  }
  await b.close();
})();
