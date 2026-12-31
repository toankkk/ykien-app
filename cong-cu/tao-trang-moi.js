/* Tạo trang mời có ảnh xem trước cho Facebook, Zalo: choi-thu/moi/<tên>.html + <tên>.jpg (1200 x 630), bản tiếng Anh ở moi/en/.
   Bản tiếng Anh dùng từ điển ngon-ngu-en.js; câu nào chỉ có ở đây thì dịch trong bảng EN dưới đây.
   Chạy lại khi thêm game nhóm hoặc đổi câu mời:
     npm i playwright-core && node cong-cu/tao-trang-moi.js <thư mục chứa BeVietnamPro-Bold.ttf, BeVietnamPro-ExtraBold.ttf>
   Tên game và hình lấy thẳng từ choi-thu/nhom.js. Câu đố, khảo sát của người dùng thì máy chủ tự vẽ ảnh riêng từng câu;
   cau-do.jpg và khao-sat.jpg ở đây là ảnh dự phòng cho máy chủ. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright-core');
const SITE = 'https://toankkk.github.io/ykien-app/choi-thu/', APP = path.join(__dirname, '../choi-thu'), FONT = process.argv[2];
const esc = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const src = fs.readFileSync(path.join(APP, 'nhom.js'), 'utf8');
const G = new Function(src.slice(src.indexOf('  var G = {'), src.indexOf('  function icon(k)')) + ';return G')();
/* Game mới có câu hỏi tiếng Việt (vi: 1) thì chưa làm trang tiếng Anh */
const keys = lang => Object.keys(G).filter(k => lang === 'vi' || !G[k].vi);
const uri = (f, t) => `data:${t};base64,` + fs.readFileSync(f).toString('base64');
const img = n => uri(path.join(APP, 'img', n), 'image/webp');

/* Từ điển của app */
const NGU = (() => {
  const doc = { currentScript: { getAttribute: () => 'ngon-ngu.js', hasAttribute: () => false }, documentElement: {}, write() {}, addEventListener() {} };
  const w = {}, run = f => new Function('window', 'document', 'localStorage', 'location', 'navigator', 'NGU', fs.readFileSync(path.join(APP, f), 'utf8'))(w, doc, { getItem: () => null, setItem() {} }, { search: '?lang=en' }, {}, w.NGU);
  run('ngon-ngu.js'); run('ngon-ngu-en.js');
  return w.NGU;
})();
const EN = {
  'Gia đình bạn có dám đấu với gia đình mình không?': 'Can your family beat mine?',
  'Mình vẽ, bạn đoán nhé?': 'I draw, you guess?', 'Câu này qua tay bạn sẽ thành gì?': 'What will you turn this into?', 'Vào đội mình, giải mật mã nhé?': 'Join my team and crack the code?', 'Bạn tìm ra kẻ giả mạo không?': 'Can you spot the impostor?',
  'Làm một ván caro với mình nhé?': 'Five in a row, one round with me?', 'Làm một ván cờ tướng với mình nhé?': 'A game of Chinese chess with me?', 'Làm một ván cờ vua với mình nhé?': 'A game of chess with me?',
  'Bạn trả lời đúng được mấy câu?': 'How many can you get right?', 'Chơi ngay, miễn phí': 'Play now, free', 'Cho đi là còn&nbsp;mãi': 'What you give lives&nbsp;on',
  'Cho món đồ bạn không dùng, nhận thứ bạn đang cần, vui chơi cùng người thân.': 'Give what you no longer use, find what you need, have fun with the people you love.', 'Vào xem': 'Take a look',
  'CÂU ĐỐ': 'QUIZ', 'Bạn trả lời được câu này không?': 'Do you know the answer?', 'Trả lời đúng có thưởng vàng.': 'Win gold for the right answer.', 'Trả lời ngay': 'Answer now',
  'TRÁI ĐẤT CỦA CHÚNG TA': 'OUR LIVING EARTH', 'Trồng cây cạnh cây mình nhé': 'Plant a tree next to mine', 'Mỗi việc tốt nuôi lớn một cái cây trên trái đất.': 'Every good deed grows a tree on the Earth.', 'Trồng cây': 'Plant a tree',
  'KHẢO SÁT': 'SURVEY', 'Còn bạn, bạn nghĩ sao?': 'What do you think?', 'Chọn ý của bạn rồi xem mọi người nghĩ gì.': 'Pick your answer and see what others think.', 'Nói ý của bạn': 'Have your say',
  'CỜ HAI NGƯỜI': 'TWO-PLAYER GAME', 'GAME NHÓM': 'GROUP GAME', 'Vào phòng chơi': 'Join the room', 'vào chơi cùng mình nhé!': 'come and play with me!', 'Vào chơi': 'Play',
  'Nhanh và Đúng: bạn trả lời đúng được mấy câu?': 'Fast and Correct: how many can you get right?', 'Đố vui kiến thức, chơi ngay trên điện thoại, không cần cài đặt.': 'A quick knowledge quiz on your phone, nothing to install.',
  'GIA ĐÌNH': 'FAMILY', 'Có một ước mơ gửi cho người thân': 'A dream for someone I love', 'Nội dung chỉ người trong nhóm gia đình đọc được.': 'Only people in the family group can read it.', 'Mở xem': 'Open',
  'Bấm vào là vào phòng, không cần đăng nhập.': 'Tap to join, no login needed.', 'Zoyume: Cho đi là còn mãi': 'Zoyume: What you give lives on',
};
const VN = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;

/* Câu mời riêng từng game */
const CALL = { nha: 'Gia đình bạn có dám đấu với gia đình mình không?', ve: 'Mình vẽ, bạn đoán nhé?', tamsao: 'Câu này qua tay bạn sẽ thành gì?', matma: 'Vào đội mình, giải mật mã nhé?', giamao: 'Bạn tìm ra kẻ giả mạo không?', caro: 'Làm một ván caro với mình nhé?', tuong: 'Làm một ván cờ tướng với mình nhé?', vua: 'Làm một ván cờ vua với mình nhé?' };
const BG = { nha: '#e0483e,#7a1a3a', ve: '#1f7ae0,#0b2f7a', tamsao: '#0fa588,#07483f', matma: '#3558c9,#12215c', giamao: '#8a3fd1,#35105f', caro: '#e0663a,#7a1f2b', tuong: '#b5452c,#54160f', vua: '#3c7d5a,#133425' };

const icon = k => `<svg viewBox="0 0 100 100">${G[k].i}</svg>`;
const card = (bg, tag, h, p, btn, art, cls = '') => `<div class="c ${cls}" style="background:linear-gradient(135deg,${bg})"><div class="l"><span class="tag">${tag}</span><h1>${h}</h1><p>${p}</p><span class="btn">${btn}</span></div><div class="r">${art}</div><b class="yk">Zoyume</b></div>`;
const HEART = '<svg viewBox="0 0 100 100"><path d="M50 88 14 52a23 23 0 0 1 36-28 23 23 0 0 1 36 28Z" fill="#ffd6e3"/><path d="m50 34 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffd23f"/></svg>';
/* Trái đất có hai cây mọc cạnh nhau, không vẽ hình châu lục hay ranh giới nào */
const TREE = (x, h, r, c) => `<path d="M${x} 40V${40 - h}" stroke="#7a4a25" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${36 - h}" r="${r}" fill="${c}"/><circle cx="${x - r * .35}" cy="${33 - h}" r="${r * .3}" fill="#fff" opacity=".35"/>`;
const EARTH = `<svg viewBox="0 0 100 100"><circle cx="50" cy="64" r="34" fill="#2b86cf"/><path d="M22 45a34 34 0 0 1 56 0c-6 9-15 6-22 10s-6 12-14 11-13-9-20-21Z" fill="#43a35c"/><path d="M60 78c6-5 14-4 19 0a34 34 0 0 1-17 18c-4-5-6-13-2-18Z" fill="#43a35c"/>${TREE(39, 13, 10, '#7bd66a')}${TREE(61, 10, 8, '#ffd23f')}</svg>`;
const makeCards = (lang, t) => {
  const cards = {
  'nhanh-va-dung': `<div class="c game" style="background:#140c40 url(${img('bg-home.webp')}) center/cover"><img class="logo" src="${img(lang === 'en' ? 'logo-en.webp' : 'logo.webp')}"><h2>${t('Bạn trả lời đúng được mấy câu?')}</h2><span class="btn">${t('Chơi ngay, miễn phí')}</span></div>`,
  ykien: card('#2f8f5b,#12452c', `<img src="${uri(path.join(APP, 'app-icon/logo.svg'), 'image/svg+xml')}">Zoyume`, t('Cho đi là còn&nbsp;mãi'), t('Cho món đồ bạn không dùng, nhận thứ bạn đang cần, vui chơi cùng người thân.'), t('Vào xem'), '<svg viewBox="0 0 100 100"><path d="M14 44h72v42a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#fff"/><rect x="8" y="30" width="84" height="18" rx="5" fill="#ffd23f"/><path d="M43 30h14v62H43z" fill="#ff7a59"/><path d="M50 30C38 30 24 24 28 13s20-4 22 17c2-21 18-28 22-17s-10 17-22 17z" fill="none" stroke="#ff7a59" stroke-width="7" stroke-linejoin="round"/></svg>', 'no'),
  'cau-do': card('#2b1a86,#140c40', t('CÂU ĐỐ'), t('Bạn trả lời được câu này không?'), t('Trả lời đúng có thưởng vàng.'), t('Trả lời ngay'), '<b class="q">?</b>'),
  'uoc-mo': card('#d6336c,#5c1238', t('GIA ĐÌNH'), t('Có một ước mơ gửi cho người thân'), t('Nội dung chỉ người trong nhóm gia đình đọc được.'), t('Mở xem'), HEART, 'dai w'),
  'trong-cay': card('#1f4f8a,#0c2f2a', t('TRÁI ĐẤT CỦA CHÚNG TA'), t('Trồng cây cạnh cây mình nhé'), t('Mỗi việc tốt nuôi lớn một cái cây trên trái đất.'), t('Trồng cây'), EARTH, 'dai'),
  'khao-sat': card('#ff7a59,#d6336c', t('KHẢO SÁT'), t('Còn bạn, bạn nghĩ sao?'), t('Chọn ý của bạn rồi xem mọi người nghĩ gì.'), t('Nói ý của bạn'), '<b class="q">?</b>', 'w'),
};
  for (const k of keys(lang)) cards[k] = card(BG[k] || '#2b1a86,#140c40', G[k].co ? t('CỜ HAI NGƯỜI') : t('GAME NHÓM'), t(G[k].n).replace('gia đình', 'gia&nbsp;đình'), t(CALL[k] || G[k].d), t('Vào phòng chơi'), icon(k), G[k].n.length > 20 ? 'dai' : '');
  return cards;
};
const CSS = `@font-face{font-family:V;font-weight:700;src:url(${uri(path.join(FONT, 'BeVietnamPro-Bold.ttf'), 'font/ttf')})}@font-face{font-family:V;font-weight:800;src:url(${uri(path.join(FONT, 'BeVietnamPro-ExtraBold.ttf'), 'font/ttf')})}
*{box-sizing:border-box;margin:0}.c{width:1200px;height:630px;position:relative;overflow:hidden;display:flex;align-items:center;gap:50px;padding:60px 80px;color:#fff;font:700 38px/1.35 V}
.l{flex:1}.r{width:380px;filter:drop-shadow(0 16px 24px rgba(0,0,0,.35))}.r svg{width:380px;height:380px;display:block}p{text-wrap:balance}h1{font:800 86px/1.12 V;margin:26px 0 18px;text-wrap:balance}.dai h1{font-size:74px}.tag{display:inline-block;background:rgba(255,255,255,.18);border-radius:40px;padding:8px 26px;font:800 28px/1.4 V}.tag img{height:44px;border-radius:10px;vertical-align:-12px;margin:0 12px 0 -10px}
.btn{display:inline-block;margin-top:34px;background:#ffd23f;color:#3a2500;border-radius:50px;padding:16px 40px;font:800 36px/1.3 V}.w .btn{background:#fff;color:#b3264f}.yk{position:absolute;right:80px;top:40px;font:800 36px V}.no .yk{display:none}.q{display:block;font:800 420px/1 V;text-align:center;opacity:.9}
.game{flex-direction:column;gap:0;justify-content:center;padding:20px}.logo{height:400px;margin:-10px 0}.game h2{font:800 56px/1.2 V;text-shadow:0 4px 14px #000}.game .btn{margin-top:22px}`;

const up = lang => (lang === 'en' ? '../../' : '../');
const tr = lang => s => { if (lang !== 'en') return s; const r = EN[s] || NGU.tr(s); if (VN.test(r)) throw new Error('Chưa dịch: ' + s); return r; };
const page = (lang, k, title, desc, to) => `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="Zoyume"><meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'vi_VN'}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}moi/${lang === 'en' ? 'en/' : ''}${k}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script>/* Người bấm vào thì chuyển ngay sang game */
var q = new URLSearchParams(location.search), to = ${to};
/* mã mời của người gửi link */ var gt = q.get('gt'); if (gt && to.indexOf('gt=') < 0) to += (to.indexOf('?') < 0 ? '?' : '&') + 'gt=' + encodeURIComponent(gt);
location.replace(to);</script>
<style>body{font:18px/1.5 system-ui,sans-serif;max-width:520px;margin:40px auto;padding:0 16px;text-align:center}img{max-width:100%;border-radius:16px}a{display:inline-block;margin-top:16px;padding:12px 24px;border-radius:99px;background:#5b3df0;color:#fff;text-decoration:none;font-weight:700}</style></head>
<body><img src="${k}.jpg" alt=""><h1>${esc(title)}</h1><p>${esc(desc)}</p><a id="go" href="${up(lang)}?choi=1">${tr(lang)('Vào chơi')}</a><script>document.getElementById('go').href = to;</script></body></html>
`;

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const lang of (process.argv[3] || 'vi,en').split(',')) {
    const t = tr(lang), u = up(lang), OUT = path.join(APP, 'moi', lang === 'en' ? 'en' : ''), cards = makeCards(lang, t);
    fs.mkdirSync(OUT, { recursive: true });
    fs.writeFileSync(path.join(OUT, 'nhanh-va-dung.html'), page(lang, 'nhanh-va-dung', '🎮 ' + t('Nhanh và Đúng: bạn trả lời đúng được mấy câu?'), t('Đố vui kiến thức, chơi ngay trên điện thoại, không cần cài đặt.'), `'${u}?choi=1'`));
    for (const k of keys(lang)) fs.writeFileSync(path.join(OUT, k + '.html'), page(lang, k, `🎮 ${t(G[k].n)}: ${t(CALL[k] || 'vào chơi cùng mình nhé!')}`, `${t(G[k].d)} ${t('Bấm vào là vào phòng, không cần đăng nhập.')}`, `${k === 'nha' ? `q.get('dau') ? '${u}?choi=1&tro=nha&dau=' + encodeURIComponent(q.get('dau')) + '&ten=' + encodeURIComponent(q.get('ten') || '') : ` : ''}q.get('nhom') ? '${u}?choi=1&nhom=' + encodeURIComponent(q.get('nhom')) + '&tro=${k}' : '${u}?choi=1'`));
    /* Link lời mời vào app: bản tiếng Việt là thẻ og trong choi-thu/index.html, bản tiếng Anh đi qua trang này */
    /* Link ước mơ của gia đình (ykien/uoc-mo.js): không ghi tên ai, không kèm nội dung */
    fs.writeFileSync(path.join(OUT, 'uoc-mo.html'), page(lang, 'uoc-mo', '✨ ' + t('Có một ước mơ gửi cho người thân'), t('Nội dung chỉ người trong nhóm gia đình đọc được.'), `'${u}?uocmo=' + encodeURIComponent(q.get('k') || '')`).replace(t('Vào chơi') + '</a>', t('Mở xem') + '</a>'));
    /* Link mời trồng cây cạnh cây của mình (ykien/trai-dat.js): o là ô đất 1 độ, không ghi tên ai */
    fs.writeFileSync(path.join(OUT, 'trong-cay.html'), page(lang, 'trong-cay', '🌱 ' + t('Trồng cây cạnh cây mình nhé'), t('Mỗi việc tốt nuôi lớn một cái cây trên trái đất.'), `'${u}?trongcay=' + encodeURIComponent(q.get('o') || '')`).replace(t('Vào chơi') + '</a>', t('Trồng cây') + '</a>'));
    if (lang === 'en') fs.writeFileSync(path.join(OUT, 'zoyume.html'), page(lang, 'ykien', t('Zoyume: Cho đi là còn mãi'), t('Cho món đồ bạn không dùng, nhận thứ bạn đang cần, vui chơi cùng người thân.'), `'${u}' + location.search + location.hash`).replace(t('Vào chơi') + '</a>', t('Vào xem') + '</a>'));
    for (const k in cards) {
      await p.setContent(`<style>${CSS}</style>${cards[k]}`); await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: path.join(OUT, k + '.jpg'), type: 'jpeg', quality: 86 });
    }
  }
  await b.close();
})();
