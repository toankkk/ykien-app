/* Cửa hàng trong Góc game (nhom.js gọi):
   - Trợ giúp: nút 💡 trên thanh đầu, bấm là dùng ngay trong ván. Món nào hiện ra, giá bao nhiêu là do máy chủ gửi (st.help).
   - Đồ dùng mãi, chỉ để đẹp: đồ trang trí ngôi nhà, bút vẽ, bàn cờ. Giá lấy từ máy chủ (/v1/party/shop), đồ đã mua ở /v1/party/gear.
   Đổi giá: sửa src/modules/wallet/wallet.data.ts của máy chủ, không phải sửa app. */
(function () {
  if (window.CHG) return;
  var A = window.MXHAPI, H = null; /* H: đồ nghề của nhom.js, xem bind() */
  var SEED = '<img class="cg-seed" src="img/gold.webp" alt="Hạt">';

  // ------------------------------------------------------------------ hình vẽ đồ trang trí, khung 40 x 40, chân ở đáy
  function tree(c, d) {
    var b = [[12, 12], [20, 7], [28, 12], [9, 19], [17, 16], [25, 18], [32, 19], [14, 24], [27, 25]];
    return '<path d="M20 40c0-9-1-13-7-19M20 32c1-6 4-9 9-12M19 26c0-6 1-10 1-17" fill="none" stroke="#6b3f1d" stroke-width="3" stroke-linecap="round"/>' + b.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.600" fill="' + c + '"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.500" fill="' + d + '"/>'; }).join('');
  }
  function lamp() { return '<path d="M20 0v6" stroke="#ffd84a" stroke-width="2"/><rect x="13" y="6" width="14" height="4" rx="1" fill="#ffd84a"/><ellipse class="gl" cx="20" cy="19" rx="14" ry="10" fill="#e8283c"/><path d="M20 9v20M12 11q-5 8 0 16M28 11q5 8 0 16" fill="none" stroke="#a3121f" stroke-width="1.400"/><rect x="13" y="28" width="14" height="4" rx="1" fill="#ffd84a"/><path d="M16 32v7M20 32v8M24 32v7" stroke="#ffd84a" stroke-width="2"/>'; }
  function star() { return '<path d="M20 0v5" stroke="#8a5a2b" stroke-width="2"/><circle cx="20" cy="20" r="15" fill="none" stroke="#43c46a" stroke-width="2.500"/><path class="gl" d="M20 5l4.400 10 10.600 1-8 7.200 2.500 10.600L20 28.200l-9.500 5.600L13 23.200 5 16l10.600-1z" fill="#ff4d5e" stroke="#ffd84a" stroke-width="1.800" stroke-linejoin="round"/>'; }
  var ART = {
    'vuon-mai': tree('#ffd23f', '#e8842a'), 'vuon-dao': tree('#ff8fb8', '#d2205f'),
    'vuon-hoa': '<path d="M5 40V11M35 40V11M3 12h34M5 24h30" stroke="#c98a4b" stroke-width="3" stroke-linecap="round"/><path d="M5 12q7-9 15-3 8-6 15 3-7 6-15 2-8 4-15-2z" fill="#2f9d4c"/>' + [[7, 13], [14, 8], [22, 11], [30, 8], [34, 14], [6, 22], [34, 25], [6, 32]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.300" fill="' + ['#ff6fae', '#ffe46b', '#c38bff'][i % 3] + '"/>'; }).join(''),
    'vuon-rao': '<path d="M0 26h40M0 34h40" stroke="#e9ecff" stroke-width="3"/>' + [1, 11, 21, 31].map(function (x) { return '<path d="M' + x + ' 40V20l4-5 4 5v20z" fill="#fff" stroke="#b9c2e8" stroke-width="1"/>'; }).join('') + '<circle cx="11" cy="16" r="3" fill="#ff6fae"/><circle cx="31" cy="15" r="3" fill="#ffe46b"/>',
    'den-long': lamp(), 'den-sao': star(),
    'thu-cho': '<path d="M9 40V26q0-7 9-7h8q7 0 7 8v13h-5v-8H15v8z" fill="#d9924a"/><path d="M32 24q6-1 5-8" fill="none" stroke="#d9924a" stroke-width="3.500" stroke-linecap="round"/><circle cx="14" cy="15" r="9" fill="#e8a65c"/><path d="M6 9q-5 3-3 11l5-3zM21 8q6 2 5 10l-5-2z" fill="#9c5a22"/><circle cx="11" cy="14" r="1.500" fill="#2a1a10"/><circle cx="17" cy="14" r="1.500" fill="#2a1a10"/><ellipse cx="14" cy="18" rx="2.400" ry="1.700" fill="#2a1a10"/><path d="M12.500 21h3v3a1.500 1.500 0 0 1-3 0z" fill="#ff7a8a"/>',
    'thu-meo': '<path d="M10 40V27q0-7 8-7h6q8 0 8 9v11z" fill="#8b93ab"/><path d="M32 36q7-3 4-14" fill="none" stroke="#8b93ab" stroke-width="3.500" stroke-linecap="round"/><path d="M7 4l5 5h8l5-5 1 13q-2 8-10 8T6 17z" fill="#a7aec4"/><circle cx="12.500" cy="14" r="1.800" fill="#1d5a3a"/><circle cx="19.500" cy="14" r="1.800" fill="#1d5a3a"/><path d="M14.700 17h2.600L16 18.600z" fill="#ff8fa3"/><path d="M3 16l6 1M3 20l6-1M29 16l-6 1M29 20l-6-1" stroke="#fff" stroke-width="1"/>',
    'thu-trau': '<path d="M7 40V28q0-6 8-6h13q8 0 8 8v10h-5v-7H13v7z" fill="#5b6070"/><path d="M4 11Q-1 2 6 1q-2 5 4 7M24 11q5-9-2-10 2 5-4 7" fill="#e9dcc0"/><ellipse cx="14" cy="16" rx="8" ry="9.500" fill="#6d7285"/><ellipse cx="14" cy="22" rx="6" ry="4" fill="#a9adbd"/><circle cx="11" cy="14" r="1.500" fill="#111"/><circle cx="17" cy="14" r="1.500" fill="#111"/><circle cx="12" cy="22" r="1" fill="#444"/><circle cx="16" cy="22" r="1" fill="#444"/>',
    'phao-hoa': [0, 45, 90, 135, 180, 225, 270, 315].map(function (a, i) { return '<path transform="rotate(' + a + ' 20 20)" d="M20 14V4" stroke="' + ['#ffd23f', '#ff6fae', '#43e6ff', '#7dff9a'][i % 4] + '" stroke-width="3" stroke-linecap="round"/>'; }).join('') + '<circle cx="20" cy="20" r="3" fill="#fff"/>',
    'but-cau': '<defs><linearGradient id="cg-cv"><stop offset="0" stop-color="#ff4d4d"/><stop offset=".25" stop-color="#ffb800"/><stop offset=".5" stop-color="#2fc25b"/><stop offset=".75" stop-color="#2b9de9"/><stop offset="1" stop-color="#a04bff"/></linearGradient></defs><rect x="1" y="4" width="38" height="32" rx="5" fill="#fff"/><path d="M5 26c6-20 12-16 15-6s8 8 15-7" fill="none" stroke="url(#cg-cv)" stroke-width="6" stroke-linecap="round"/>',
    'but-neon': '<rect x="1" y="4" width="38" height="32" rx="5" fill="#fff"/><path d="M5 26c6-20 12-16 15-6s8 8 15-7" fill="none" stroke="#ff2fd0" stroke-opacity=".3" stroke-width="11" stroke-linecap="round"/><path d="M5 26c6-20 12-16 15-6s8 8 15-7" fill="none" stroke="#ff2fd0" stroke-width="6" stroke-linecap="round"/><path d="M5 26c6-20 12-16 15-6s8 8 15-7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
  };
  /* Bàn cờ: màu ô sáng, ô tối, nền bàn gỗ (cờ tướng), nền và kẻ (caro), màu ô vừa đi */
  var BAN = {
    'ban-go': { l: '#f0d9b0', d: '#a8703a', b: '#d9a566', k: '#5a3312', c: '#efd2a2', g: '#a8743a', h: '#ffe04a' },
    'ban-da': { l: '#e6efec', d: '#6f8f8a', b: '#c9d8d2', k: '#3d5a54', c: '#e8efed', g: '#93aba4', h: '#ffd23f' },
    'ban-tet': { l: '#fff3dc', d: '#e3ab3f', b: '#ffdc93', k: '#b3202c', c: '#fff3dc', g: '#dd9a45', h: '#7fd6ff' }
  };
  ['ban-go', 'ban-da', 'ban-tet'].forEach(function (k) {
    var s = BAN[k], o = '<rect x="1" y="1" width="38" height="38" rx="4" fill="' + s.k + '"/>', i; for (i = 0; i < 16; i++) o += '<rect x="' + (4 + (i % 4) * 8) + '" y="' + (4 + (i >> 2) * 8) + '" width="8" height="8" fill="' + ((i + (i >> 2)) % 2 ? s.d : s.l) + '"/>'; ART[k] = o;
  });
  function art(id) { return '<svg viewBox="0 0 40 40" aria-hidden="true">' + (ART[id] || '') + '</svg>'; }

  // ------------------------------------------------------------------ tên món
  var SLOT = { mai: 'Mái nhà', vuon: 'Vườn và cây', den: 'Đèn trước hiên', thu: 'Thú cưng', phao: 'Pháo hoa khi thắng', but: 'Bút vẽ', ban: 'Bàn cờ' };
  var SAY = { mai: 'Mái là phần to nhất của ngôi nhà, gia đình nào cũng nhìn thấy.', den: 'Đèn sáng lên khi cả hai người trong gia đình đã chốt đáp án.', thu: 'Nhảy lên mỗi khi gia đình mình trả lời đúng.', phao: 'Bắn trên màn của cả 6 gia đình khi gia đình mình thắng.', but: 'Dùng ở Vẽ và đoán, Tam sao thất bản. Mọi người đều thấy nét vẽ của bạn.', ban: 'Dùng cho cả ba loại cờ. Đối thủ chưa có bàn riêng cũng thấy bàn của bạn.' };
  var NAME = { 'mai-ngoi': 'Mái ngói đỏ', 'mai-rom': 'Mái rơm', 'mai-keo': 'Mái kẹo ngọt', 'mai-san': 'Mái nhà sàn', 'vuon-mai': 'Cây mai vàng', 'vuon-dao': 'Cây đào hồng', 'vuon-hoa': 'Giàn hoa', 'vuon-rao': 'Hàng rào trắng', 'den-long': 'Đèn lồng đỏ', 'den-sao': 'Đèn ông sao', 'thu-cho': 'Chú chó vàng', 'thu-meo': 'Mèo xám', 'thu-trau': 'Trâu con', 'phao-hoa': 'Pháo hoa', 'but-cau': 'Bút cầu vồng', 'but-neon': 'Bút neon', 'ban-go': 'Bàn gỗ', 'ban-da': 'Bàn đá', 'ban-tet': 'Bàn Tết' };
  var SHELF = { nha: ['mai', 'vuon', 'den', 'thu', 'phao'], ve: ['but'], tamsao: ['but'], co: ['ban'] };
  var HN = {
    'nha:nua': ['50/50', 'Bỏ 2 đáp án sai ở một nửa màn hình.'], 'nha:doi': ['Đổi câu cho con', 'Lấy câu khác cùng tuổi, trong 8 giây đầu.'], 'nha:lai': ['Con thử lại', 'Con trả lời sai thì được chọn lại một lần, đúng được 1 điểm. Con đúng ngay thì trả lại Hạt.'], 'nha:gio': ['Thêm 5 giây', 'Cả trận cùng có thêm 5 giây ở câu đó.'],
    've:chu': ['Mở một chữ cái', 'Chỉ mình bạn thấy, mỗi ván một lần.'], 've:tu': ['Đổi 3 từ khác', 'Khi tới lượt bạn chọn từ để vẽ.'],
    'tamsao:gio': ['Thêm 10 giây vẽ', 'Cho cả phòng, mỗi ván một lần.'], 'matma:bang': ['Đổi cả bảng từ', 'Trước gợi ý đầu tiên, mỗi ván một lần.'], 'matma:gio': ['Thêm 30 giây', 'Cho đội mình, mỗi đội một lần.'],
    'giamao:cap': ['Đổi cặp từ', 'Cả phòng nhận từ mới, mỗi ván một lần.'], 'giamao:gio': ['Thêm 15 giây', 'Khi tới lượt bạn tả.'], 'co:goi': ['Gợi ý nước đi', 'Chỉ khi đánh với máy, tối đa 3 lần một ván.']
  };
  function shelf(g) { return H.G[g].co ? 'co' : g; }

  // ------------------------------------------------------------------ giá và đồ đã mua
  var shop = null, mine = { own: [], look: {}, gift: false }, mineOf = '', busy = false;
  function today() { return new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10); }
  function logged() { return !!(A && A.token()); }
  async function call(m, p, b) {
    var h = { 'Content-Type': 'application/json' }, r, d = null; if (logged()) h.Authorization = 'Bearer ' + A.token();
    try { r = await fetch(H.base() + '/v1/party/' + p, { method: m, headers: h, body: b ? JSON.stringify(b) : undefined }); } catch (e) { throw new Error('Chưa kết nối được máy chủ, bạn thử lại nhé.'); }
    try { d = await r.json(); } catch (e) {}
    if (!r.ok) throw new Error((d && d.message) || 'Chưa làm được, bạn thử lại nhé.'); return d;
  }
  function who() { return logged() ? A.token().slice(-12) + ':' + H.fid() : ''; }
  async function loadMine(again) {
    var w = who(); if (!w) { mine = { own: [], look: {}, gift: H.ls('nh-gift') !== today() }; mineOf = ''; return; }
    if (mineOf === w && !again) return; var r = await call('GET', 'gear?fid=' + encodeURIComponent(H.fid())); mine = r; mineOf = w;
  }
  function gold() { return window.nvdPurse ? window.nvdPurse() : 0; }
  function num(n) { return Number(n).toLocaleString(NGU.loc); }

  // ------------------------------------------------------------------ vẽ đồ lên ngôi nhà (.nh-roof)
  function cls(k) { return k && k.mai ? ' rf rf-' + k.mai.slice(4) : ''; }
  function deco(k) {
    if (!k) return ''; var o = '';
    if (k.vuon) o += '<span class="cg-d v">' + art(k.vuon) + '</span>';
    if (k.thu) o += '<span class="cg-d t">' + art(k.thu) + '</span>';
    if (k.den) o += '<span class="cg-d l">' + art(k.den) + '</span><span class="cg-d l r">' + art(k.den) + '</span>';
    return o;
  }
  /* Pháo hoa ở màn kết quả, tự tắt sau vài giây */
  function fire(name) {
    var o = document.createElement('div'); o.className = 'cg-fire'; o.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 7; i++) o.innerHTML += '<i style="left:' + (8 + i * 13 + (i % 2) * 4) + '%;top:' + (12 + (i * 37) % 45) + '%;animation-delay:' + (i * 0.38).toFixed(2) + 's">' + art('phao-hoa') + '</i>';
    o.innerHTML += '<b>🎆 <bdi translate="no">' + H.esc(name) + '</bdi></b>'; H.el().appendChild(o); setTimeout(function () { o.remove(); }, 6500);
  }

  // ------------------------------------------------------------------ nút trợ giúp trong ván
  var open = false, sending = false, lastPaid = 0;
  function helpName(x, st) {
    var n = HN[(st.game === 'nha' ? 'nha' : shelf(st.game)) + ':' + x.k]; if (!n) return '';
    if (st.game !== 'nha' || x.k === 'gio') return NGU.tr(n[0]);
    var w = H.esc(H.who(x.h)); return x.k === 'nua' ? '50/50 · <bdi translate="no">' + w + '</bdi>' : NGU.tr(x.k === 'doi' ? 'Đổi câu' : 'Thử lại') + ' · <bdi translate="no">' + w + '</bdi>';
  }
  var gone = 0;
  function bar(st) {
    if (!H.el()) return;
    var b = H.$('#cg-b'), p = H.$('#cg-p'); if (!b) return;
    var l = (st && st.help) || []; b.hidden = !l.length; if (!l.length) open = false;
    H.el().classList.toggle('cg-on', open); b.setAttribute('aria-expanded', open); p.hidden = !open; if (!open) return;
    clearTimeout(gone); var till = 0;
    var html = l.map(function (x, i) {
      var late = x.till && Date.now() >= x.at0 + x.till; if (x.till && !late) till = Math.max(till, x.at0 + x.till - Date.now()); if (late) return '';
      var gift = mine.gift && st.game === 'nha';
      return '<button class="cg-h' + (x.why ? ' off' : '') + '" data-nh="cgh" data-v="' + i + '"><b>' + helpName(x, st) + '</b><small>' + (gift && !x.why ? '🎁<span> ' + NGU.tr('Tặng') + '</span>' : SEED + x.p) + '</small></button>';
    }).join('');
    if (p._h !== html) { p._h = html; p.innerHTML = html; }
    if (till) gone = setTimeout(function () { if (H.el()) bar(H.st()); }, till + 60);
  }
  function stamp(st) { (st.help || []).forEach(function (x) { x.at0 = Date.now(); }); }
  function use(i) {
    var st = H.st(), x = st && st.help && st.help[i]; if (!x || sending) return;
    if (x.why) { H.toast(NGU.tr(x.why)); return; }
    var gift = mine.gift && st.game === 'nha', free = !logged() && gift, name = helpName(x, st).replace(/<[^>]+>/g, '');
    if (!gift && gold() < x.p) { H.toast('Bạn chưa đủ Hạt'); return; }
    sending = true; setTimeout(function () { sending = false; }, 6000);
    H.emit('help', { k: x.k, h: x.h }, function (r) {
      sending = false; if (r.err) { H.toast(NGU.tr(r.err)); return; }
      lastPaid = 0;
      if (r.acc) { if (gift && r.p) mine.gift = false; if (r.p === 0) mine.gift = false; if (window.nvdWallet) window.nvdWallet(); }
      else if (free) { r.p = 0; mine.gift = false; H.ls('nh-gift', today()); }
      else { lastPaid = r.p; if (window.nvdPay) window.nvdPay(r.p); }
      open = false; bar(H.st()); H.toast(r.p ? NGU.tr('Đã dùng') + ' ' + name + ', −' + r.p + ' ' + NGU.tr('Hạt') : NGU.tr('Đã dùng') + ' ' + name + '. ' + NGU.tr('Lượt tặng hôm nay của bạn.'));
    });
  }
  /* Con đúng ngay từ lần đầu: máy chủ trả lại Hạt của món Con thử lại */
  function back() {
    if (!logged() && !lastPaid) { mine.gift = true; H.ls('nh-gift', ''); }
    if (logged()) { mineOf = ''; loadMine().catch(function () {}); if (window.nvdWallet) window.nvdWallet(); } else if (lastPaid && window.nvdPay) window.nvdPay(-lastPaid);
    lastPaid = 0; H.toast('Đúng ngay lần đầu! Lượt thử lại được trả lại cho bạn.');
  }

  // ------------------------------------------------------------------ màn cửa hàng
  var S = null; /* { g: game, try: món đang xem } */
  function openShop(g) {
    S = { g: g, pick: '' }; var o = H.$('#cg-shop'); if (!o) { o = document.createElement('div'); o.id = 'cg-shop'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Cửa hàng'); H.el().appendChild(o); }
    o.innerHTML = '<div class="nh-bar"><button class="nh-back" data-nh="cgx" aria-label="Quay lại">‹</button><b>' + (g === 'nha' ? 'Trang trí nhà' : 'Cửa hàng') + '<small>' + H.G[g].n + '</small></b><span class="cg-w" id="cg-w"></span></div><div class="nh-scroll" id="cg-c"><p class="nh-mut" style="text-align:center;padding:30px">Đang mở cửa hàng…</p></div>';
    load();
  }
  async function load() {
    try { if (!shop) shop = await call('GET', 'shop'); await H.homes(); await loadMine(true); draw(); }
    catch (e) { var c = H.$('#cg-c'); if (c) c.innerHTML = '<div class="nh-card" style="text-align:center;display:grid;gap:12px;justify-items:center"><p>' + H.esc(NGU.tr(e.message)) + '</p><button class="nh-btn g" data-nh="cgr">Thử lại</button></div>'; }
  }
  function closeShop() { var o = H.el() && H.$('#cg-shop'); if (!o) return false; o.remove(); S = null; return true; }
  function items(slot) { return Object.keys(shop.gear).filter(function (id) { return shop.gear[id][0] === slot && NAME[id]; }); }
  function house(k) { return '<div class="cg-yard"><div class="nh-ho nh-roof me' + cls(k) + '" style="--r:#ff6b5e;--w:#a5342c">' + deco(k) + '<span class="nm"><bdi translate="no">' + H.esc(H.house() || NGU.tr('Gia đình mình')) + '</bdi></span><span class="cg-win"><i></i><i></i></span></div>' + (k.phao ? '<span class="cg-boom">' + art('phao-hoa') + art('phao-hoa') + '</span>' : '') + '</div>'; }
  function draw() {
    var c = H.$('#cg-c'); if (!c || !S) return; var top = c.scrollTop, sh = shelf(S.g), slots = SHELF[sh] || [];
    H.$('#cg-w').innerHTML = SEED + num(gold());
    var look = Object.assign({}, mine.look), id = S.pick, slot = id && shop.gear[id][0]; if (id) look[slot] = id;
    var side = '';
    if (slots.length) {
      var own = id && mine.own.indexOf(id) >= 0, on = id && mine.look[slot] === id, price = id && shop.gear[id][1], lack = id ? price - gold() : 0;
      side = '<div class="cg-side"><div class="nh-card">' + (sh === 'nha' ? house(look) : '<div class="cg-big">' + art(id || mine.look[slots[0]] || items(slots[0])[0]) + '</div>') +
        '<h3>' + (id ? NAME[id] : sh === 'nha' ? 'Bấm một món để thử lên nhà' : 'Bấm một món để xem') + '</h3>' + (id && SAY[slot] ? '<p class="nh-mut">' + SAY[slot] + '</p>' : '') +
        (!id ? '' : on ? '<button class="nh-btn" data-nh="cgw" data-v="' + slot + ':">Cất đi</button>' : own ? '<button class="nh-btn g" data-nh="cgw" data-v="' + slot + ':' + id + '">Dùng món này</button>'
          : !logged() ? '<button class="nh-btn g" data-nh="cgl">Đăng nhập để mua</button><p class="nh-mut">Đồ đã mua đi theo tài khoản, đổi máy vẫn còn.</p>'
            : lack > 0 ? '<button class="nh-btn" disabled>Còn thiếu ' + num(lack) + ' Hạt</button><p class="nh-mut">Chơi game là có thêm Hạt.</p>' : '<button class="nh-btn g" data-nh="cgb">' + NGU.tr('Mua') + ' ' + SEED + num(price) + '</button>') + '</div></div>';
    }
    var list = slots.map(function (s) {
      return '<section><h3>' + SLOT[s] + '</h3><div class="cg-g">' + items(s).map(function (x) {
        var has = mine.own.indexOf(x) >= 0, worn = mine.look[s] === x;
        return '<button class="cg-i' + (S.pick === x ? ' on' : '') + (has ? ' has' : '') + '" data-nh="cgp" data-v="' + x + '">' + (s === 'mai' ? '<span class="cg-r nh-roof' + cls({ mai: x }) + '"></span>' : art(x)) + '<b>' + NAME[x] + '</b><small>' + (worn ? '✓ Đang dùng' : has ? 'Đã mua' : SEED + num(shop.gear[x][1])) + '</small></button>'; }).join('') + '</div></section>';
    }).join('');
    if (sh === 'nha') list += '<p class="nh-mut">' + (H.fid() ? 'Đồ mua ở đây là của cả gia đình: máy bố, máy mẹ trong cùng nhóm Gia đình đều dùng được.' : 'Lập nhóm trong mục Gia đình rồi mua thì máy bố, máy mẹ đều dùng được đồ này.') + ' Bố mẹ mua giúp con nhé.</p>';
    var hs = Object.keys(shop.help).filter(function (r) { return r.split(':')[0] === sh && HN[r]; });
    if (hs.length) list += '<section><h3>Trợ giúp trong ván</h3><p class="nh-mut" style="margin-bottom:8px!important">Không phải mua trước. Đang chơi thì bấm nút 💡 ở góc trên.' + (sh === 'nha' ? ' Mỗi gia đình dùng tối đa 2 lần một trận, lượt đầu mỗi ngày được tặng.' : '') + '</p><div class="cg-hs">' + hs.map(function (r) { return '<div><span><b>' + HN[r][0] + '</b><small>' + HN[r][1] + '</small></span><em>' + SEED + shop.help[r] + '</em></div>'; }).join('') + '</div></section>';
    c.innerHTML = '<div class="cg-w2' + (side ? '' : ' one') + '">' + side + '<div class="cg-l">' + list + '</div></div>'; c.scrollTop = top;
  }
  async function change(p, b) {
    if (busy) return; busy = true;
    try {
      mine = await call('POST', p, Object.assign({ fid: H.fid() }, b)); mineOf = who(); H.emit('do', { a: 'look' });
      if (p === 'gear/buy') { H.toast('Đã mua! Món này là của bạn mãi mãi.'); if (window.nvdWallet) { await window.nvdWallet(); } }
      if (S) draw();
    } catch (e) { H.toast(NGU.tr(e.message)); } finally { busy = false; }
  }
  function act(a, v) {
    if (a === 'help') { open = !open; bar(H.st()); if (open) loadMine().then(function () { bar(H.st()); }).catch(function () {}); }
    else if (a === 'cgh') use(+v);
    else if (a === 'shop') openShop(v);
    else if (a === 'cgx') closeShop();
    else if (a === 'cgr') load();
    else if (a === 'cgp') { S.pick = S.pick === v ? '' : v; draw(); if (S.pick && innerWidth < 700) H.$('#cg-c').scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (a === 'cgw') { var q = v.split(':'); change('gear/wear', { slot: q[0], item: q[1] }); }
    else if (a === 'cgb') change('gear/buy', { item: S.pick });
    else if (a === 'cgl') { H.close(); setTimeout(function () { if (window.mxOpen) window.mxOpen('login'); }, 80); }
    else return false;
    return true;
  }

  // ------------------------------------------------------------------ nét bút
  /* Vẽ thêm nét từ điểm `i`. Trả false nếu là bút thường */
  function stroke(x, a, i, k) {
    var p = a.p, n; if (!a.e) return false; x.lineCap = x.lineJoin = 'round';
    if (a.e === 'cau') {
      x.lineWidth = a.w * k; if (p.length === 2) { x.fillStyle = 'hsl(0 90% 55%)'; x.beginPath(); x.arc(p[0] * k, p[1] * k, a.w * k / 2, 0, 7); x.fill(); }
      for (n = Math.max(2, i); n < p.length; n += 2) { x.strokeStyle = 'hsl(' + (n * 5) % 360 + ' 90% 52%)'; x.beginPath(); x.moveTo(p[n - 2] * k, p[n - 1] * k); x.lineTo(p[n] * k, p[n + 1] * k); x.stroke(); }
      return true;
    }
    /* Neon: quầng sáng, màu, lõi trắng; vẽ lại cả nét để các lớp không đè lệch nhau */
    [[1, 0.0], [0.42, 1]].forEach(function (l) {
      x.save(); x.strokeStyle = l[1] ? '#fff' : a.c; x.lineWidth = a.w * l[0] * k; if (!l[1]) { x.shadowColor = a.c; x.shadowBlur = i > 2 ? 0 : a.w * k; }
      x.beginPath(); x.moveTo(p[0] * k, p[1] * k); if (p.length === 2) x.lineTo(p[0] * k + 0.1, p[1] * k); for (n = 2; n < p.length; n += 2) x.lineTo(p[n] * k, p[n + 1] * k); x.stroke(); x.restore();
    }); return true;
  }
  function svg(a) {
    var p = a.p.map(Number), w = Number(a.w), o = '', n, line = function (q, c, s, op) { return '<polyline points="' + q.join(' ') + '" fill="none" stroke="' + c + '" stroke-width="' + s + '" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' stroke-opacity="' + op + '"' : '') + '/>'; };
    if (p.length === 2) p.push(p[0] + 0.1, p[1]);
    if (a.e === 'cau') { for (n = 2; n < p.length; n += 2) o += line(p.slice(n - 2, n + 2), 'hsl(' + (n * 5) % 360 + ' 90% 52%)', w); return o; }
    if (a.e === 'neon') return line(p, H.esc(a.c), w * 1.9, 0.3) + line(p, H.esc(a.c), w) + line(p, '#fff', w * 0.42);
    return '';
  }
  function tools(own) { return [['but-cau', 'cau', '🌈', 'Bút cầu vồng'], ['but-neon', 'neon', '✨', 'Bút neon']].filter(function (x) { return (own || []).indexOf(x[0]) >= 0; }).map(function (x) { return '<button data-nh="fx" data-v="' + x[1] + '" aria-label="' + x[3] + '">' + x[2] + '</button>'; }).join(''); }

  window.CHG = {
    /* o: { G, $, el(), st(), esc, toast, emit(sự kiện, dữ liệu, trả lời), ls, base(), fid(), house(), who(nửa), close() } */
    bind: function (o) { H = o; }, bar: bar, stamp: stamp, act: act, back: back, shop: openShop, closeShop: closeShop, reset: function () { open = false; S = null; clearTimeout(gone); },
    cls: cls, deco: deco, fire: fire, stroke: stroke, svg: svg, tools: tools, ban: function (k) { return BAN[k]; },
    barHtml: '<div id="cg-p" class="cg-p" hidden></div><button id="cg-b" class="cg-b" data-nh="help" aria-expanded="false" hidden>💡<span> Trợ giúp</span></button>'
  };
})();
