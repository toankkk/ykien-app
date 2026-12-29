/* Trái đất 3D (MH-106). Người dùng muốn 28/12/2026: ở mục Thế giới có quả địa cầu đang quay, có đường chia châu lục nhưng KHÔNG có ranh giới các nước (sợ tranh chấp chủ quyền);
   cây của mỗi người (cay-toi.js) mọc lên ở vùng đất người đó tự chọn, cây lớn và tỏa sáng thì trái đất cũng đổi theo; xoay được để xem nơi nào nhiều cây.
   Vùng đất là ô 1 độ (khoảng 100 km), không phải chỗ ở chính xác. Màn này chỉ có tên châu lục, không ghi tên nước, tên biển, tên đảo.
   Máy chủ: /globe (ai cũng xem được, chỉ có số cây theo ô) và /globe/me. Hình 3D nằm ở trai-dat-ve.js, chỉ tải khi mở tới.
   Trang chủ: ô bên phải của Cây của tôi (cay-toi.js) cũng là quả cầu này, bản nhẹ; chờ trang chủ hiện xong và ô đó vào màn mới tải. */
(function () {
  var Y = window.YK, X = window.MXH, A = window.MXHAPI; if (!Y || !X || !A) return;
  var esc = Y.esc, FRESH = 12e4, SLOW = 9e5, home = false;
  var CHAU = ['Châu Á', 'Châu Âu', 'Châu Phi', 'Bắc Mỹ', 'Nam Mỹ', 'Châu Đại Dương', 'Châu Nam Cực'];
  var BAC = ['Hạt giống', 'Mầm', 'Cây non', 'Cây lớn', 'Ra hoa', 'Cổ thụ'], SANG = ['Đang ngủ', 'Ấm áp', 'Tỏa sáng', 'Rực rỡ'];
  var EN = {
    'Châu Á': 'Asia', 'Châu Âu': 'Europe', 'Châu Phi': 'Africa', 'Bắc Mỹ': 'North America', 'Nam Mỹ': 'South America', 'Châu Đại Dương': 'Oceania', 'Châu Nam Cực': 'Antarctica',
    'Hạt giống': 'Seed', 'Mầm': 'Sprout', 'Cây non': 'Sapling', 'Cây lớn': 'Big tree', 'Ra hoa': 'In bloom', 'Cổ thụ': 'Ancient tree', 'Đang ngủ': 'Asleep', 'Ấm áp': 'Warm', 'Tỏa sáng': 'Shining', 'Rực rỡ': 'Radiant',
    'Trái đất của chúng ta': 'Our living Earth', 'Mỗi người làm việc tốt là trái đất có thêm một cái cây.': 'Everyone who does good adds a tree to the Earth.', 'Xem cây của mọi người khắp nơi, xoay được bằng tay': 'See everyone’s trees and spin the globe',
    '{n} cây đang lớn': '{n} trees growing', '1 cây đang lớn': '1 tree growing', 'Chưa có cây nào. Hãy trồng cây đầu tiên!': 'No trees yet. Plant the first one!', 'Đang tải trái đất…': 'Loading the Earth…', 'Chưa tải được cây của mọi người.': 'Could not load everyone’s trees.', 'Thử lại': 'Retry',
    'Máy này chưa vẽ được trái đất 3D.': 'This device cannot draw the 3D Earth.', 'Mở rộng': 'Full view', 'Phóng to': 'Zoom in', 'Thu nhỏ': 'Zoom out', 'Đóng': 'Close', 'Quả địa cầu với cây của mọi người. Kéo để xoay.': 'A globe with everyone’s trees. Drag to spin it.',
    'Trồng cây của tôi': 'Plant my tree', 'Trồng lên đây': 'Plant it here', 'Cây của tôi': 'My tree', 'Cây của bạn': 'Your tree', 'Đổi vùng đất': 'Move it', 'Trồng ở đây': 'Plant here', 'Ở đây nhé?': 'Right here?', 'Thôi': 'Cancel', 'Gỡ cây khỏi trái đất': 'Take my tree off the Earth',
    'Xoay trái đất, rồi chạm vào vùng đất bạn muốn trồng cây.': 'Spin the Earth, then tap the land where you want your tree.', 'Dùng nơi ở: {x}': 'Use my place: {x}', 'Chỗ đó là biển. Bạn chạm vào đất liền nhé.': 'That is the sea. Please tap on land.',
    'Người khác chỉ thấy có một cái cây trong vùng rộng khoảng 100 km, không thấy tên bạn.': 'Others only see a tree in an area about 100 km wide, never your name.',
    'Cây của bạn đã mọc trên trái đất 🌍': 'Your tree now grows on the Earth 🌍', 'Đã gỡ cây khỏi trái đất.': 'Your tree is off the Earth.', 'Chưa làm được: {x}': 'That did not work: {x}', 'Đăng nhập để trồng cây của bạn lên trái đất.': 'Log in to plant your tree on the Earth.',
    'Cây của bạn đã mọc ở đây!': 'Your tree grows here now!', 'Mời bạn bè trồng cây cạnh cây bạn nhé.': 'Invite friends to plant theirs next to it.', 'Gửi link mời': 'Send invite link', 'Mời bạn': 'Invite', 'Mời bạn trồng cạnh cây tôi': 'Invite a friend to plant next to mine', 'Để sau': 'Later', 'Người nhận link thấy vùng cây bạn mọc, rộng khoảng 100 km, không thấy chỗ ở của bạn.': 'People with the link see the area where your tree grows, about 100 km wide, not where you live.',
    'Bạn của bạn trồng cây ở đây.': 'Your friend’s tree grows here.', 'Trồng cây của bạn ngay bên cạnh nhé?': 'Plant yours right next to it?', 'Dời cây của bạn tới bên cạnh nhé?': 'Move your tree next to it?', 'Trồng cạnh cây bạn ấy': 'Plant next to it', 'Dời cây tới đây': 'Move my tree here', 'Trồng cây cạnh cây mình nhé': 'Plant a tree next to mine', 'Mình vừa trồng một cái cây trên trái đất của Zoyume. Bạn trồng cây cạnh cây mình nhé: ': 'I planted a tree on the Zoyume Earth. Come and plant yours next to it: ', 'Đã chép link. Bạn dán vào Zalo, Facebook gửi bạn bè nhé.': 'Link copied. Paste it into a chat with your friends.', 'Chép link này:': 'Copy this link:',
    'Vùng này có {n} cây.': '{n} trees around here.', 'Vùng này có 1 cây.': '1 tree around here.', '{n} cây đang tỏa sáng.': '{n} of them are shining.', 'Cây đang tỏa sáng.': 'It is shining.', '{a}, {b}.': '{a}, {b}.',
    'Cây trên trái đất': 'Your tree on the Earth', 'Chọn một vùng đất, cây của bạn sẽ mọc lên ở đó cho cả thế giới thấy.': 'Pick a piece of land and your tree will grow there for the world to see.', 'Cây của bạn đang mọc trên trái đất.': 'Your tree is growing on the Earth.', 'Chọn vùng đất': 'Pick a place', 'Xem trên trái đất': 'See it on the Earth'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function num(n) { return Number(n).toLocaleString(Y.S.lang === 'vi' ? 'vi-VN' : NGU.l('en')); }

  /* ------------------------------------------------------------ dữ liệu */
  var D = null, at = 0, err = false, none = false, busy = false, own = null, plot = null, asked = false, tree = { k: 0, s: 0 };
  function uid() { var u = A.token() && A.user(); return u ? u.id : null; }
  function key() { return 'yk-td:' + own; }
  function owner() {
    var u = uid(); if (u === own) return; own = u; plot = null; asked = false; tree = { k: 0, s: 0 }; pick = null;
    if (u) try { plot = JSON.parse(localStorage.getItem(key()) || 'null'); var t = JSON.parse(localStorage.getItem('yk-ct:' + u) || 'null'); if (t) tree = { k: t.k, s: t.s }; } catch (e) {}
  }
  function keep(p) { plot = p; localStorage.setItem(key(), JSON.stringify(p || null)); localStorage.setItem(key() + ':at', Date.now()); }
  /* Ở trang chủ thì tin bản đã lưu trên máy trong 12 giờ, khỏi hỏi máy chủ mỗi lần mở app */
  function known() { return home && Date.now() - (localStorage.getItem(key() + ':at') || 0) < 432e5; }
  async function load(force) {
    owner(); if (none || busy) return; busy = true;
    if (!force && D && Date.now() - at < (home ? SLOW : FRESH)) { var had = asked; await mine(); busy = false; if (asked !== had) { feed(); ui(); } return; }
    try { D = await A.req('GET', '/globe'); at = Date.now(); err = false; } catch (e) { if (e.status === 404) none = true; else err = true; }
    busy = false; await mine(); if (none) { document.querySelectorAll('[data-tdhost=nha]').forEach(function (h) { h.remove(); }); return home || Y.render(); } feed(); ui();
  }
  async function mine() {
    var u = own; if (!u || asked || none || known()) return; asked = true;
    try {
      var t = JSON.parse(localStorage.getItem('yk-ct:' + u) || 'null'); /* cay-toi.js đã tải cây rồi thì khỏi hỏi lần nữa */
      var r = await Promise.all([A.req('GET', '/globe/me'), t || A.req('GET', '/my-tree')]); if (u !== own) return;
      keep(r[0].plot); tree = { k: r[1].k, s: r[1].s };
    } catch (e) { asked = false; }
  }
  /* Cây của mình vẽ riêng nên bớt một cây trong ô đó ra */
  function rows() {
    var r = D ? D.rows : []; if (!plot) return r;
    var i = -1; r.forEach(function (x, j) { if (x[0] === plot.la && x[1] === plot.lo && (i < 0 || (x[2] === tree.k && x[3] === tree.s))) i = j; });
    return i < 0 ? r : r.map(function (x, j) { return j === i ? x.slice(0, 4).concat(x[4] - 1) : x; }).filter(function (x) { return x[4] > 0; });
  }

  /* ------------------------------------------------------------ một quả cầu duy nhất, dời giữa các màn */
  var node = null, stage = null, bar = null, E = null, wait = null, dead = false, full = false, pick = null, say = null, lang = '', khoe = false /* vừa trồng xong: mời bạn bè */, ban = null /* mở từ link: ô đất có cây của người gửi */;
  function script() { return wait || (wait = new Promise(function (ok, no) { if (window.TRAIDATVE) return ok(); var s = document.createElement('script'); s.src = 'trai-dat-ve.js'; s.onload = ok; s.onerror = function () { wait = null; s.remove(); no(new Error('trai-dat-ve')); }; document.head.append(s); })); }
  function names() { return CHAU.map(function (x) { return L(x); }); }
  async function start() {
    if (E || dead) return;
    try { await script(); if (home) await rest(); if (E || dead) return; E = window.TRAIDATVE(stage, { names: names(), sprite: window.CAYTOIVE.mini, onTap: tap, eco: home, lift: function (w, h) { return home ? (plot ? 0 : h * .07) : !full ? 0 : pick || khoe && plot || ban ? h * .15 : h * .03; } }); if (!E) dead = true; else { E.eco(home); E.free(full); if (home) await rest(); feed(); if (plot) { E.S.lo = plot.lo + .5; E.S.la = Math.max(-40, Math.min(40, plot.la)); } } } catch (e) { console.warn('trai-dat', e); if (window.TRAIDATVE) dead = true; else err = true; }
    ui();
  }
  function feed() { if (!E) return; E.mine(plot && !pick ? { la: plot.la, lo: plot.lo, k: tree.k, s: tree.s, n: L('Cây của bạn') } : null); if (D) E.data(rows()); }
  function make() {
    node = document.createElement('div'); node.className = 'td'; node.innerHTML = '<div class="td-st" role="img"></div><div class="td-ui"></div>'; stage = node.firstChild; bar = node.lastChild;
  }
  function put() {
    var h = document.querySelector('[data-tdhost]'); if (!h) return; if (none) return h.dataset.tdhost === 'nha' ? h.remove() : undefined;
    if (!node) make(); if (h.firstChild === node && lang === Y.S.lang) return;
    var f = h.dataset.tdhost === 'full'; home = h.dataset.tdhost === 'nha'; node.classList.toggle('nha', home); if (h.firstChild !== node) h.replaceChildren(node);
    if (f !== full) { full = f; say = null; if (!f) { khoe = false; stopPick(true); } } node.classList.toggle('full', f);
    if (f) h.style.height = Math.max(400, innerHeight - h.getBoundingClientRect().top - scrollY - 84) + 'px'; /* vừa khít từ đây tới thanh dưới */
    if (E) { E.eco(home); E.free(f); if (!f && E.S.z > 1.3) E.S.z = 1; if (lang !== Y.S.lang) E.names(names()); feedPin(); E.wake(); }
    lang = Y.S.lang; stage.setAttribute('aria-label', L('Quả địa cầu với cây của mọi người. Kéo để xoay.'));
    ui(); if (home) return lazy(h); start(); load();
  }
  /* Trang chủ: chờ mọi thứ khác hiện xong, ô trái đất vào màn và máy rảnh rồi mới tải, để trang chủ mở nhanh như cũ */
  var eye = null, idle = window.requestIdleCallback || function (f) { setTimeout(f, 300); };
  /* Chia việc nặng thành từng khúc để tay vuốt không bị khựng */
  function rest() { return new Promise(function (ok) { idle(ok, { timeout: 500 }); }); }
  function lazy(h) {
    if (E || dead) return load(); if (eye) eye.disconnect(); if (document.readyState !== 'complete') return void window.addEventListener('load', function () { if (h.isConnected) lazy(h); }, { once: true });
    eye = new IntersectionObserver(function (e) { if (!e[e.length - 1].isIntersecting) return; eye.disconnect(); setTimeout(function () { idle(function () { if (h.isConnected && home) { start(); load(); } }, { timeout: 3000 }); }, 900); }); eye.observe(h);
  }
  function feedPin() { if (E && plot && !pick) E.mine({ la: plot.la, lo: plot.lo, k: tree.k, s: tree.s, n: L('Cây của bạn') }); }
  new MutationObserver(put).observe(document.body, { childList: true, subtree: true });

  /* ------------------------------------------------------------ chữ và nút trên quả cầu */
  function btn(k, t, c) { return '<button class="td-b ' + (c || '') + '" data-td="' + k + '">' + t + '</button>'; }
  function place() { var n = localStorage.getItem('ag-loc'), l = window.MONAN && MONAN.places; return n && l ? l.filter(function (p) { return p.n === n && typeof p.la === 'number'; })[0] || null : null; }
  function ui() {
    if (!node) return; if (home) return uiHome(); var n = D ? D.n : 0, h = '<div class="td-top"><p class="td-n" aria-live="polite">' + (dead ? L('Máy này chưa vẽ được trái đất 3D.') : D ? (n > 1 ? '🌳 ' + L('{n} cây đang lớn', { n: '<b>' + num(n) + '</b>' }) : n ? '🌳 ' + L('1 cây đang lớn') : L('Chưa có cây nào. Hãy trồng cây đầu tiên!')) : L(err ? 'Chưa tải được cây của mọi người.' : 'Đang tải trái đất…')) + (err && !D ? ' ' + btn('re', L('Thử lại'), 's') : '') + '</p>' + (full ? '' : btn('open', '⤢ ' + L('Mở rộng'), 's')) + '</div>';
    if (full && !dead) h += '<div class="td-z"><button data-td="in" aria-label="' + L('Phóng to') + '">+</button><button data-td="out" aria-label="' + L('Thu nhỏ') + '">−</button></div>';
    if (D && !none && !(dead && !full)) {
      if (pick) {
        var p = place();
        h += '<div class="td-card"><p>' + (pick.la === undefined ? L('Xoay trái đất, rồi chạm vào vùng đất bạn muốn trồng cây.') : '<b>' + L('Ở đây nhé?') + '</b>') + '</p><div class="td-r">' + (pick.la === undefined ? '' : btn('plant', '🌱 ' + L('Trồng ở đây'), 'y')) + (p && pick.la === undefined ? btn('home', '📍 ' + L('Dùng nơi ở: {x}', { x: '<span translate="no">' + esc(p.s || p.n) + '</span>' }), 'y') : '') + btn('stop', L('Thôi')) + '</div><small>🔒 ' + L('Người khác chỉ thấy có một cái cây trong vùng rộng khoảng 100 km, không thấy tên bạn.') + '</small>' + (plot ? '<button class="td-l" data-td="off">' + L('Gỡ cây khỏi trái đất') + '</button>' : '') + '</div>';
      } else if (full && khoe && plot) {
        h += '<div class="td-card" role="status"><p><b>' + L('Cây của bạn đã mọc ở đây!') + '</b> ' + L('Mời bạn bè trồng cây cạnh cây bạn nhé.') + '</p><div class="td-r">' + btn('moi', '💌 ' + L('Gửi link mời'), 'y') + btn('sau', L('Để sau')) + '</div><small>🔒 ' + L('Người nhận link thấy vùng cây bạn mọc, rộng khoảng 100 km, không thấy chỗ ở của bạn.') + '</small></div>';
      } else if (full && ban) {
        h += '<div class="td-card" role="status"><p><b>' + L('Bạn của bạn trồng cây ở đây.') + '</b> ' + L(plot ? 'Dời cây của bạn tới bên cạnh nhé?' : 'Trồng cây của bạn ngay bên cạnh nhé?') + '</p><div class="td-r">' + btn('canh', '🌱 ' + L(plot ? 'Dời cây tới đây' : 'Trồng cạnh cây bạn ấy'), 'y') + btn('sau', L('Để sau')) + '</div></div>';
      } else {
        if (say) h += '<div class="td-say" role="status">' + say + '<button data-td="hush" aria-label="' + L('Đóng') + '">✕</button></div>';
        h += '<div class="td-r td-f">' + (plot ? btn('me', '🌳 ' + L('Cây của tôi'), 'y') + (full ? btn('moi', '💌 ' + L('Mời bạn')) + btn('pick', L('Đổi vùng đất')) : '') : btn('pick', '🌱 ' + L('Trồng cây của tôi'), 'y')) + '</div>';
      }
    }
    if (bar._h !== h) { bar._h = h; bar.innerHTML = h; }
  }
  /* Ô nhỏ ở trang chủ: chạm vào đâu cũng mở trái đất lớn */
  function uiHome() {
    owner(); var h = '<button class="td-big" data-td="' + (plot ? 'see' : 'open') + '" aria-label="' + L('Xem trên trái đất') + '">⤢</button>' + (plot ? '' : btn('pick', '🌱 ' + L('Trồng lên đây'), 'y s'));
    if (bar._h !== h) { bar._h = h; bar.innerHTML = h; }
  }
  function tap(t) {
    if (home) { var b = bar.querySelector('.td-big'); return b && b.click(); }
    if (pick) { if (!t.p) return; var c = window.TRAIDATVE.near(t.p.la, t.p.lo, E.S.z > 3 ? .8 : 2); if (!c) return Y.toast(L('Chỗ đó là biển. Bạn chạm vào đất liền nhé.')); return aim(c[0], c[1]); }
    if (t.mine) say = '<b>' + L('Cây của bạn') + '</b> ' + L('{a}, {b}.', { a: L(BAC[tree.k]), b: L(SANG[tree.s]).toLowerCase() });
    else if (t.hit) say = (t.hit.n > 1 ? L('Vùng này có {n} cây.', { n: num(t.hit.n) }) : L('Vùng này có 1 cây.')) + (t.hit.s ? ' ' + (t.hit.n > 1 ? L('{n} cây đang tỏa sáng.', { n: num(t.hit.s) }) : L('Cây đang tỏa sáng.')) : '');
    else say = null; ui();
  }
  /* Kéo trang để cả quả cầu và bảng chữ ở dưới đều nằm trên thanh dưới */
  function show() { var h = node && node.parentNode; if (h && full) window.scrollBy({ top: h.getBoundingClientRect().bottom + 84 - innerHeight }); }
  /* cy, cx: ô đất đang ngắm */
  function aim(la, lo) { pick = { la: la, lo: lo }; E.ghost({ la: la, lo: lo, k: tree.k, s: tree.s, n: L('Ở đây nhé?') }); E.go(la + .5, lo + .5, Math.max(3.2, E.S.z)); ui(); }
  function stopPick(q) { if (!pick) return; pick = null; if (E) { E.ghost(null); feed(); } if (!q) ui(); }
  async function begin() {
    if (!uid()) return X.needLogin(L('Đăng nhập để trồng cây của bạn lên trái đất.'));
    say = null; khoe = false; pick = {}; if (Y.view !== 'traidat') Y.go('traidat'); await start(); if (!E || !pick) return; feed(); E.go(E.S.la, E.S.lo, 1.25, 600); ui(); show();
  }
  async function send(fn, ok, moi) {
    if (send.on) return; send.on = true;
    try { var r = await fn(); keep(r.plot); pick = null; E.ghost(null); if (moi) { khoe = true; forget(); } await reload(); if (!moi) Y.toast(L(ok)); /* trồng xong thì bảng mời đã nói rồi */ if (plot) E.home(3); } catch (e) { Y.toast(L('Chưa làm được: {x}', { x: (e && e.message) || '?' })); }
    send.on = false; ui();
  }
  async function reload() { try { D = await A.req('GET', '/globe?t=' + Date.now()); at = Date.now(); } catch (e) { at = 0; } feed(); }

  /* ------------------------------------------------------------ mời bạn bè trồng cây cạnh cây tôi (người dùng muốn 29/12/2026)
     Link moi/trong-cay.html?o=<vĩ độ>_<kinh độ> chuyển vào app với ?trongcay=, chỉ có ô đất 1 độ, không có tên. gt= là mã mời nhận Hạt (mxh-api.js). */
  async function share(b) {
    if (!plot || share.on) return; share.on = true;
    var u = X.publicUrl(); u.pathname = u.pathname.replace(/(ykien\/)?(moi\/en\/)?[^/]*$/, '') + (Y.S.lang === 'vi' ? 'moi/' : 'moi/en/') + 'trong-cay.html'; u.searchParams.set('o', plot.la + '_' + plot.lo);
    var url = A.gt(u.href, 'cay'), text = L('Mình vừa trồng một cái cây trên trái đất của Zoyume. Bạn trồng cây cạnh cây mình nhé: ');
    try {
      if (navigator.share) try { await navigator.share({ title: L('Trồng cây cạnh cây mình nhé'), text: text, url: url }); khoe = false; return; } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(text + url); khoe = false; Y.toast(L('Đã chép link. Bạn dán vào Zalo, Facebook gửi bạn bè nhé.')); } catch (e) { prompt(L('Chép link này:'), url); }
    } finally { share.on = false; ui(); }
  }
  /* Người nhận mở link: xoay tới cây của bạn mình rồi mời trồng cạnh. want: đã bấm trồng mà phải đăng nhập trước (có thể tải lại trang), đăng nhập xong thì làm tiếp */
  var BAN = 'yk-tcay';
  function forget() { ban = null; localStorage.removeItem(BAN); }
  function readLink() {
    var fe = null, w = X.topWin(), c = null, v = null; try { fe = window.frameElement; } catch (e) { /* khung khác tên miền */ }
    if (fe && !fe.closest('#yk-full')) return; /* khung nhỏ nằm khuất trong màn game */
    try { var u = new URL(w.location.href); c = u.searchParams.get('trongcay'); if (c !== null) { u.searchParams.delete('trongcay'); w.history.replaceState(w.history.state, '', u.href); } } catch (e) { /* như trên */ }
    var m = /^(-?\d{1,2})_(-?\d{1,3})$/.exec(c || '');
    if (m && +m[1] >= -90 && +m[1] < 90 && +m[2] >= -180 && +m[2] < 180) { ban = { la: +m[1], lo: +m[2], at: Date.now() }; localStorage.setItem(BAN, JSON.stringify(ban)); return visit(); }
    try { v = JSON.parse(localStorage.getItem(BAN) || 'null'); } catch (e) { /* hỏng thì bỏ */ }
    if (!v || !v.want || Date.now() - v.at > 864e5) return localStorage.removeItem(BAN);
    ban = v; later();
  }
  async function visit() {
    Y.go('traidat'); await start(); await load(); if (!ban) return;
    if (plot && plot.la === ban.la && plot.lo === ban.lo) { forget(); return ui(); } /* mở link của chính mình, hoặc đã trồng cùng ô */
    if (E) { E.S.lo = ban.lo + .5; E.go(ban.la + .5, ban.lo + .5, 3.4); } ui(); show(); setTimeout(function () { if (ban && Y.view === 'traidat') show(); }, 700); /* phần trên trang hiện xong muộn hơn thì kéo lại cho đúng */
  }
  /* Chờ đăng nhập xong và các bảng khác (mã khôi phục...) đóng lại */
  function later() { clearInterval(later.t); later.t = setInterval(function () { if (!ban) return clearInterval(later.t); if (uid() && X.sheetId() === '') { clearInterval(later.t); beside(); } }, 700); }
  async function beside() {
    if (!ban) return; if (!uid()) { ban.want = 1; localStorage.setItem(BAN, JSON.stringify(ban)); X.needLogin(L('Đăng nhập để trồng cây của bạn lên trái đất.')); return later(); }
    var p = ban; delete ban.want; localStorage.setItem(BAN, JSON.stringify(ban)); await begin(); if (!E || !pick) return;
    /* Ô đất liền kề còn trống, không có thì ô liền kề bất kỳ, đảo nhỏ quá thì cùng ô */
    var near = window.TRAIDATVE.near, all = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, -1], [1, -1], [-1, 1]].map(function (d) { return near(p.la + d[0] + .5, (p.lo + d[1] + 540.5) % 360 - 180, .3); }).filter(function (c) { return c && (c[0] !== p.la || c[1] !== p.lo); });
    var c = all.filter(function (c) { return !(D ? D.rows : []).some(function (r) { return r[0] === c[0] && r[1] === c[1]; }); })[0] || all[0] || [p.la, p.lo]; aim(c[0], c[1]);
  }

  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-td]'); if (!b) return; var k = b.dataset.td;
    if (k === 'open') return Y.go('traidat');
    if (k === 're') { err = false; ui(); start(); return load(true); }
    if (k === 'pick') return begin();
    if (k === 'moi') return share(b);
    if (k === 'sau') { khoe = false; forget(); return ui(); }
    if (k === 'canh') return beside();
    if (k === 'me') { say = null; if (Y.view !== 'traidat' && !(node && node.isConnected)) Y.go('traidat'); await start(); if (E && plot) { E.home(full ? 3.4 : 1.8); ui(); } return; }
    if (k === 'see') { Y.go('traidat'); await start(); if (E && plot) { feedPin(); E.home(3.4); } return; }
    if (!E) return;
    if (k === 'in') return E.zoom(1.7);
    if (k === 'out') return E.zoom(1 / 1.7);
    if (k === 'hush') { say = null; return ui(); }
    if (k === 'stop') return stopPick();
    if (k === 'home') { var p = place(), c = p && window.TRAIDATVE.near(p.la, p.lo, 2); if (c) aim(c[0], c[1]); return; }
    if (k === 'plant' && pick && pick.la !== undefined) { var q = pick; return send(function () { return A.req('POST', '/globe/me', { la: q.la, lo: q.lo }); }, 'Cây của bạn đã mọc trên trái đất 🌍', true); }
    if (k === 'off') return send(function () { return A.del('/globe/me'); }, 'Đã gỡ cây khỏi trái đất.');
  });
  window.addEventListener('cay-toi', function (e) { owner(); if (!own) return; tree = { k: e.detail.k, s: e.detail.s }; feed(); });
  A.on(function () { if (uid() === own) return; owner(); if (node && node.isConnected) { stopPick(); mine().then(function () { feed(); ui(); }); } });

  /* ------------------------------------------------------------ các màn */
  function host(f) { return none ? '' : '<div class="td-h ' + (f ? 'full' : '') + '" data-tdhost="' + (f ? 'full' : 'nho') + '"></div>'; }
  Y.V.traidat = function () { return host(true) || '<h1>' + L('Trái đất của chúng ta') + '</h1><p class="mut">' + L('Chưa tải được cây của mọi người.') + '</p>'; };
  /* Trang chính của vòng Thế giới: quả cầu đứng đầu trang */
  var _d = Y.V.dream; Y.V.dream = function () { var h = _d(), t = '<h1>🌏 ' + Y.t('cn_dream') + '</h1>', i = h.indexOf(t); return i < 0 || none ? h : '<h1>' + L('Trái đất của chúng ta') + '</h1><p class="mut">' + L('Mỗi người làm việc tốt là trái đất có thêm một cái cây.') + '</p>' + host() + h.replace(t, '<h2 class="tgh2">🌏 ' + Y.t('cn_dream') + '</h2>'); };
  var _t = Y.V.thegioi; Y.V.thegioi = function () { return _t().replace('<!--td-->', none ? '' : '<button class="tgcard td-in" data-go="traidat"><span>🌍</span><div><b>' + L('Trái đất của chúng ta') + '</b><small>' + L('Xem cây của mọi người khắp nơi, xoay được bằng tay') + '</small></div></button>'); };
  /* Hàng ở màn Cây của tôi (cay-toi.js gọi) */
  function row() {
    owner(); if (none) return ''; if (own && !asked) mine().then(function () { if (Y.view === 'caytoi' && row.was !== !!plot) Y.render(); }); row.was = !!plot;
    return '<div class="td-row"><span aria-hidden="true">🌍</span><p><b>' + L('Cây trên trái đất') + '</b>' + L(plot ? 'Cây của bạn đang mọc trên trái đất.' : 'Chọn một vùng đất, cây của bạn sẽ mọc lên ở đó cho cả thế giới thấy.') + '</p>' + btn(plot ? 'see' : 'pick', L(plot ? 'Xem trên trái đất' : 'Chọn vùng đất'), 'y') + (plot ? btn('moi', '💌 ' + L('Mời bạn trồng cạnh cây tôi')) : '') + '</div>';
  }
  window.TRAIDAT = { row: row, open: function () { Y.go('traidat'); } };
  document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="trai-dat.css">');
  if (['traidat', 'dream', 'thegioi', 'caytoi'].indexOf(Y.view) >= 0) Y.render(); else put();
  readLink();
})();
