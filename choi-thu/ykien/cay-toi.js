/* Cây của tôi (MH-105). Người dùng muốn 28/12/2026: mỗi người một cây, nằm ở trang chủ ngay dưới hai nút "Tôi muốn cho", "Tôi cần"; sau này gắn lên trái đất 3D ở mục Thế giới.
   Cây lớn bằng việc tốt ("giọt sáng"), KHÔNG mua được bằng Hạt, bỏ lâu thì ngủ chứ không nhỏ lại. Mọi con số nằm ở máy chủ (my-tree.data.ts), app chỉ đọc /my-tree rồi vẽ.
   Khác Cây Gia Đình (cay.js): cây này của riêng một người, tán hình trái tim. Nét vẽ: cay-toi-ve.js. dong-tin.js gọi CAYTOI.card(). */
(function () {
  var Y = window.YK, X = window.MXH, A = window.MXHAPI, V = window.CAYTOIVE; if (!Y || !X || !A || !V) return;
  var esc = Y.esc;
  var NAME = ['Hạt giống', 'Mầm', 'Cây non', 'Cây lớn', 'Ra hoa', 'Cổ thụ'], GLOW = ['Đang ngủ', 'Ấm áp', 'Tỏa sáng', 'Rực rỡ'];
  /* t: tên việc, a: nút mở đúng chỗ làm việc đó */
  var DO = {
    day: { i: '🌼', t: 'Ghi một việc ý nghĩa hôm nay', a: 'data-ct="day"' },
    thank: { i: '🙏', t: 'Cảm ơn một người cho', a: 'data-ct="thank"' },
    ok: { i: '☀️', t: 'Báo người thân: tôi bình an', a: 'data-ct="ok"' },
    think: { i: '💭', t: 'Trả lời một câu để hiểu mình', a: 'data-sn="q"' },
    home: { i: '💌', t: 'Kể chuyện hoặc viết ước mơ cho nhà', a: 'data-go="jr" data-arg="f"' },
    post: { i: '📷', t: 'Đăng một món có ảnh để cho', a: 'data-cn-new="give:item"' },
    give: { i: '🎁', t: 'Trao xong một món đồ', a: 'data-cn="give"' },
    help: { i: '🤝', t: 'Giúp được người đang cần', a: 'data-ct="help"' },
    invite: { i: '🌱', t: 'Bạn mới vào nhờ bạn mời và quay lại', a: 'data-ct="invite"' },
    loved: { i: '💜', t: 'Được người khác cảm ơn', a: '' }
  };
  var EN = {
    'Hạt giống': 'Seed', 'Mầm': 'Sprout', 'Cây non': 'Sapling', 'Cây lớn': 'Big tree', 'Ra hoa': 'In bloom', 'Cổ thụ': 'Ancient tree', 'Đang ngủ': 'Asleep', 'Ấm áp': 'Warm', 'Tỏa sáng': 'Shining', 'Rực rỡ': 'Radiant',
    'Ghi một việc ý nghĩa hôm nay': 'Note one good thing you did today', 'Cảm ơn một người cho': 'Thank someone who gives', 'Báo người thân: tôi bình an': 'Tell your people you are well', 'Trả lời một câu để hiểu mình': 'Answer one question about yourself', 'Kể chuyện hoặc viết ước mơ cho nhà': 'Share a story or dream with family', 'Đăng một món có ảnh để cho': 'Offer a thing, with a photo', 'Trao xong một món đồ': 'Hand over a thing you gave', 'Giúp được người đang cần': 'Help someone in need', 'Bạn mới vào nhờ bạn mời và quay lại': 'A friend you invited joins and returns', 'Được người khác cảm ơn': 'Someone thanks you',
    'Cây của tôi': 'My tree', 'Xem cây': 'See my tree', 'Mỗi việc tốt là một giọt sáng nuôi cây.': 'Every good deed is a drop of light for your tree.', 'Làm một việc tốt, cây của bạn sẽ nảy mầm.': 'Do one good thing and your tree will sprout.', 'Đăng nhập để trồng cây': 'Log in to plant your tree', 'Đăng nhập để trồng cây của bạn. Chỉ mất một phút.': 'Log in to plant your tree. It takes a minute.',
    'Còn {n} giọt sáng nữa là thành {x}': 'Drops still needed for “{x}”: {n}', 'Cây đã thành cổ thụ. Làm thêm việc tốt, quanh gốc sẽ mọc cây con.': 'Your tree is ancient now. More good deeds grow young trees around it.', 'Hôm nay cây đã nhận đủ ánh sáng. Cảm ơn bạn!': 'Your tree has all its light for today. Thank you!', 'Thêm {n} loại việc nữa, được thưởng {p} giọt': 'Kinds of deeds still needed for {p} bonus drops: {n}', '+{n} giọt': '+{n} drops', '+{n}': '+{n}',
    '{n} hoa': '{n} flowers', '{n} đèn': '{n} lanterns', '{n} cây con': '{n} young trees', 'Hoa nở khi bạn được cảm ơn. Đèn thắp lên khi bạn trao xong một món hoặc giúp được một người.': 'A flower opens when someone thanks you. A lantern lights up when you hand over a gift or help someone.',
    'Độ tỏa sáng': 'Glow', '{n} giọt sáng trong {d} ngày qua': '{n} drops of light in the last {d} days', 'Làm một việc tốt để cây thức dậy.': 'One good deed wakes your tree.', 'Thêm {n} giọt trong tuần để cây: {x}': 'Drops still needed this week for “{x}”: {n}', 'Cây đang sáng nhất. Giữ nhịp này nhé!': 'Your tree shines its brightest. Keep going!',
    'Hôm nay': 'Today', '{a} trên {b} giọt': '{a} of {b} drops', 'Làm {k} loại việc khác nhau trong ngày: thưởng thêm {p} giọt': 'Do {k} different kinds of deeds in a day: {p} bonus drops', 'Đã làm': 'Done', '{a}/{b} lần': '{a}/{b} times', 'Việc tự đến khi bạn cho đi': 'Comes by itself when you give',
    'Cây lớn lên thế nào?': 'How does the tree grow?', 'Muốn cây lớn nhanh: mỗi ngày làm vài việc tốt khác loại, thay vì lặp lại một việc.': 'To grow faster, do a few different kinds of good deeds each day instead of repeating one.', 'Mỗi ngày cây nhận nhiều nhất {n} giọt, nên cây lớn từ từ và ai cũng theo kịp.': 'A tree takes at most {n} drops a day, so it grows steadily and anyone can keep up.', 'Không mua được giọt sáng bằng Hạt. Bạn bận lâu thì cây ngủ, không nhỏ lại, và một việc tốt là cây thức dậy.': 'Drops of light cannot be bought with Seeds. If you are away the tree sleeps but never shrinks, and one good deed wakes it.', '{n} giọt': '{n} drops',
    'Việc làm cây lớn': 'What makes your tree grow', 'Bấm vào một việc để làm. Xong việc, app đưa bạn về lại cây.': 'Tap one to do it. When you are done, you come back to your tree.', 'Xem {n} việc làm cây lớn': 'See {n} ways to help it grow', 'Cảm ơn bạn! Bạn vừa làm:': 'Thank you! You just did:', '+{n} giọt sáng': '+{n} drops of light', 'Hôm nay cây đã đủ giọt, việc này vẫn được ghi nhận.': 'Your tree is full for today, but this still counts as a good deed.', 'Các bậc của cây': 'Stages of the tree',
    'Đã báo người thân: bạn bình an. Cây có thêm ánh sáng ☀️': 'Your people know you are well. The tree got more light ☀️', 'Chưa làm được: {x}': 'That did not work: {x}', 'Chưa tải được cây của bạn.': 'Could not load your tree.', 'Thử lại': 'Retry', 'Đang tải…': 'Loading…', 'Chỉ mình bạn thấy bạn đã làm những việc gì.': 'Only you can see which deeds you did.'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s) { return document.querySelector(s); }

  /* ------------------------------------------------------------ dữ liệu */
  var T = null, R = null, own = null, at = 0, st = '', none = false, busy = false, again = false, timer = 0, gain = 0, wasG = null;
  /* Việc người dùng bấm từ cây: làm xong thì quay về cây (người dùng góp ý 29/12/2026). done: việc vừa xong, để báo trên màn cây */
  var todo = null, done = null, ALSO = { give: 'post' };
  function begin(k) { todo = T ? { k: k, at: Date.now(), on: T.today.day, was: T.today.did, g: T.g } : null; done = null; }
  function finish(d) {
    if (!todo || Date.now() - todo.at > 9e5) { todo = null; return; }
    var was = todo.on === d.today.day ? todo.was : {}, k = [todo.k, ALSO[todo.k]].filter(function (x) { return x && (d.today.did[x] || 0) > (was[x] || 0); })[0]; if (!k) return;
    var t = todo, quiet = 0; t.k = k; done = { k: k, n: d.g - t.g };
    /* Đang mở bảng (xem kết quả câu hỏi, chia sẻ món vừa đăng): chờ người dùng đóng bảng rồi mới về cây */
    (function wait() { if (todo !== t) return; quiet = X.sheetId() ? 0 : quiet + 1; if (quiet < 2) return void setTimeout(wait, 200); todo = null; if (Y.view === 'caytoi') Y.render(); else Y.go('caytoi'); scrollTo(0, 0); })();
  }
  function uid() { var u = A.token() && A.user(); return u ? u.id : null; }
  function key() { return 'yk-ct:' + own; }
  /* Bản lần trước lưu trên máy: mở app là thấy cây ngay, không chờ máy chủ thức dậy */
  function owner() {
    var u = uid(); if (u === own) return;
    own = u; T = null; todo = done = null; at = 0; st = ''; gain = 0; wasG = null;
    if (u) try { T = JSON.parse(localStorage.getItem(key()) || 'null'); if (T) { R = T.rule; wasG = T.g; T.today = T.today.day === today() ? T.today : { day: today(), n: 0, did: {} }; } } catch (e) { T = null; }
  }
  function today() { return new Date(Date.now() + 252e5).toISOString().slice(0, 10); } /* ngày theo giờ VN như máy chủ */
  async function load(force) {
    owner(); if (none || (!force && Date.now() - at < 60000)) return;
    if (busy) { again = true; return; }
    busy = true; at = Date.now(); var u = own;
    try {
      var d = await A.get(u ? '/my-tree' : '/my-tree/open');
      if (u !== uid()) again = true;
      else if (!u) { R = d; st = 'ok'; }
      else {
        if (wasG !== null && d.g > wasG) gain = d.g - wasG;
        var was = T && [T.k, T.s].join(); wasG = d.g; T = d; R = d.rule; st = 'ok'; finish(d);
        try { localStorage.setItem(key(), JSON.stringify(d)); } catch (e) { /* máy đầy */ }
        if (was !== [d.k, d.s].join()) window.dispatchEvent(new CustomEvent('cay-toi', { detail: { k: d.k, s: d.s } })); /* trái đất 3D nghe */
      }
    } catch (e) { if (e.status === 404) none = true; else { st = 'err'; at = 0; } } /* máy chủ bản cũ chưa có cây: ẩn hẳn */
    busy = false; paint(); if (again) { again = false; load(true); }
  }
  function soon() { clearTimeout(timer); timer = setTimeout(function () { load(true); }, 250); }
  /* Vừa làm một việc tốt ở bất cứ màn nào thì hỏi lại cây. Sổ hôm nay tự gửi mỗi lần mở app nên chỉ tính khi có việc được ghi */
  var _post = A.post;
  A.post = async function (p, b) {
    var r = await _post.apply(A, arguments);
    if (uid() && (/^\/(peace|think\/answer|fam\/add|give(\/|$))/.test(p) || (p === '/diary/sync' && (b.days || []).some(function (x) { return x.d; })))) soon();
    return r;
  };
  A.on(function () { if (uid() !== own) { owner(); load(true); if (Y.view === 'caytoi') Y.render(); } });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && ($('#ctCard') || Y.view === 'caytoi')) load(); });

  /* ------------------------------------------------------------ vẽ */
  function pic(o) {
    var t = T || { g: 0, k: 0, s: 1, q: 0, h: 0, kids: 0 }, a = t.k ? R.steps[t.k - 1] : 0, b = R && R.steps[t.k];
    return V.scene(Object.assign({ k: t.k, s: t.g ? t.s : 1, nf: t.h, nq: t.q, kids: t.kids, grow: b ? (t.g - a) / (b - a) : 1, pop: gain > 0, deco: window.VUON && VUON.of('') }, o));
  }
  /* Vườn rộng có đồ trang trí, ao, con vật (vuon.js) */
  function wide(d) { var w = VUONVE.wide(d), z = T && T.k > 4 ? .84 : 1; return pic({ w: w ? 1400 : 900, h: 540, g: 380, z: z, dz: .84 / z, r: w ? 5000 : 1700, wide: w, deco: d }); }
  function big(b) { var d = window.VUON && VUON.of(''); return d ? '<div class="ct-big vg-on">' + VUON.stage('u', wide(d), d) + plus() + '</div>' + b : '<div class="ct-big">' + pic({ w: 900, h: 460, g: 372, z: .84 }) + b + plus() + '</div>'; }
  function bar() {
    var a = T.k ? R.steps[T.k - 1] : 0, b = R.steps[T.k]; if (!b) return '';
    return '<i class="ct-bar"><u style="width:' + Math.max(4, Math.round((T.g - a) / (b - a) * 100)) + '%"></u></i>';
  }
  function next() { var b = R.steps[T.k]; return b ? L('Còn {n} giọt sáng nữa là thành {x}', { n: b - T.g, x: L(NAME[T.k + 1]).toLowerCase() }) : L('Cây đã thành cổ thụ. Làm thêm việc tốt, quanh gốc sẽ mọc cây con.'); }
  function did(k) { return Math.min(T.today.did[k] || 0, R.deeds[k].day); }
  function kinds() { return Object.keys(T.today.did).filter(function (k) { return k !== 'loved'; }).length; }
  function full() { return T.today.n >= R.max; }
  /* Gợi ý một việc chưa làm hôm nay, mỗi ngày bắt đầu từ một việc khác */
  function tip() {
    if (full()) return null;
    var l = ['day', 'thank', 'ok', 'think', 'home', 'post'], d = Math.floor((Date.now() + 252e5) / 864e5) % l.length;
    return l.slice(d).concat(l.slice(0, d)).filter(function (k) { return !did(k) && (k !== 'thank' || Y.view === 'home'); })[0] || (did('give') ? 'help' : 'give');
  }
  function pts(k) { return '<em>' + L('+{n}', { n: R.deeds[k].pts }) + '</em>'; }
  function plus() { return gain > 0 ? '<span class="ct-plus" role="status">' + L('+{n} giọt', { n: gain }) + '</span>' : ''; }
  /* Hai hình cạnh nhau: cây bên trái, trái đất đang quay bên phải (trai-dat.js đặt vào ô data-tdhost), chữ nằm dưới (người dùng muốn 29/12/2026) */
  function inner() {
    var side = function (b) { return '<button class="ct-pic" data-go="caytoi" aria-label="' + esc(L('Xem cây')) + '">' + pic({ w: 330, h: 360, g: 290, z: T && T.k > 4 ? .6 : .72 }) + (window.VUON ? VUON.frame('', 14) : '') + '</button><div class="ct-globe" data-tdhost="nha"></div><div class="ct-t">' + b + '</div>'; }, h = '<h2><button data-go="caytoi">' + L('Cây của tôi') + '</button></h2>';
    if (!own) return side(h + '<p>' + L('Mỗi việc tốt là một giọt sáng nuôi cây.') + '</p><button class="ct-tip" data-ct="login"><span>' + L('Đăng nhập để trồng cây') + '</span></button>');
    if (!T) return side(h + '<p>' + L(st === 'err' ? 'Chưa tải được cây của bạn.' : 'Đang tải…') + '</p>' + (st === 'err' ? '<button class="ct-tip" data-ct="re"><span>' + L('Thử lại') + '</span></button>' : ''));
    var k = tip();
    return side((T.g ? '<div class="ct-hd">' + h + '<p class="ct-st"><b>' + L(NAME[T.k]) + '</b> · ' + L(GLOW[T.s]) + '</p></div>' + bar() + '<p>' + next() + '</p>' : h + '<p>' + L('Làm một việc tốt, cây của bạn sẽ nảy mầm.') + '</p>') +
      (k ? '<button class="ct-tip" ' + DO[k].a + ' data-ctdo="' + k + '"><span>' + L(DO[k].t) + '</span>' + pts(k) + '</button>' : '<p class="ct-ok">' + L('Hôm nay cây đã nhận đủ ánh sáng. Cảm ơn bạn!') + '</p>') + '<button class="ct-all" data-go="caytoi">' + L('Xem {n} việc làm cây lớn', { n: Object.keys(R.deeds).length }) + ' ›</button>') + plus();
  }
  function card() { owner(); if (none) return ''; setTimeout(load, 0); if (own && window.VUON) setTimeout(function () { VUON.load(''); }, 0); return '<section class="ct" id="ctCard" aria-label="' + esc(L('Cây của tôi')) + '">' + inner() + '</section>'; }
  function paint() {
    var c = $('#ctCard');
    if (c) { if (none) c.remove(); else c.innerHTML = inner(); }
    if (Y.view === 'caytoi' && !X.sheetId()) { var y = scrollY; Y.render(); scrollTo(0, y); }
    if ((c || Y.view === 'caytoi') && gain) setTimeout(function () { gain = 0; }, 0); /* chỉ khoe phần vừa thêm một lần */
  }

  /* ------------------------------------------------------------ màn Cây của tôi */
  function glow() {
    var next = R.glow[T.s];
    return '<h2>' + L('Độ tỏa sáng') + '</h2><div class="ct-glow" role="img" aria-label="' + esc(L(GLOW[T.s])) + '">' + GLOW.map(function (x, i) { return '<span class="' + (i === T.s ? 'on' : '') + '"><i class="g' + i + '"></i>' + L(x) + '</span>'; }).join('') + '</div><p class="ct-m">' + L('{n} giọt sáng trong {d} ngày qua', { n: T.week, d: R.glowDays }) + '. ' + (!T.s ? L('Làm một việc tốt để cây thức dậy.') : next ? L('Thêm {n} giọt trong tuần để cây: {x}', { n: next - T.week, x: L(GLOW[T.s + 1]).toLowerCase() }) : L('Cây đang sáng nhất. Giữ nhịp này nhé!')) + '</p>';
  }
  function list() {
    return '<ul class="ct-do">' + Object.keys(DO).filter(function (k) { return R.deeds[k]; }).map(function (k) {
      var x = DO[k], m = R.deeds[k].day, n = own && T ? did(k) : 0, ok = n >= m, sub = ok ? L('Đã làm') : m > 1 && n ? L('{a}/{b} lần', { a: n, b: m }) : !x.a ? L('Việc tự đến khi bạn cho đi') : '';
      var b = '<i>' + x.i + '</i><span>' + L(x.t) + (sub ? '<small>' + sub + '</small>' : '') + '</span>' + (ok ? '<em class="ok">✓</em>' : pts(k));
      return '<li>' + (x.a && !ok ? '<button ' + (own ? x.a + ' data-ctdo="' + k + '"' : 'data-ct="login"') + '>' + b + '<b class="go" aria-hidden="true">›</b></button>' : '<div>' + b + '</div>') + '</li>';
    }).join('') + '</ul>';
  }
  function how() {
    return '<details class="ct-how"' + (own ? '' : ' open') + '><summary>' + L('Cây lớn lên thế nào?') + '</summary><p>' + L('Muốn cây lớn nhanh: mỗi ngày làm vài việc tốt khác loại, thay vì lặp lại một việc.') + '</p><p>' + L('Mỗi ngày cây nhận nhiều nhất {n} giọt, nên cây lớn từ từ và ai cũng theo kịp.', { n: R.max }) + '</p><p>' +
      L('Hoa nở khi bạn được cảm ơn. Đèn thắp lên khi bạn trao xong một món hoặc giúp được một người.') + '</p><p>' + L('Không mua được giọt sáng bằng Hạt. Bạn bận lâu thì cây ngủ, không nhỏ lại, và một việc tốt là cây thức dậy.') + '</p></details>';
  }
  function steps() {
    return '<ol class="ct-steps" aria-label="' + esc(L('Các bậc của cây')) + '">' + NAME.map(function (x, i) { var k = T ? T.k : 0; return '<li class="' + (k === i ? 'on' : k > i ? 'past' : '') + '"' + (k === i ? ' aria-current="step"' : '') + '><i>' + V.mini(i, 2) + '</i><b>' + L(x) + '</b><span>' + L('{n} giọt', { n: i ? R.steps[i - 1] : 0 }) + '</span></li>'; }).join('') + '</ol>';
  }
  function thanks() { return done ? '<div class="ct-done" role="status"><i>' + DO[done.k].i + '</i><p>' + L('Cảm ơn bạn! Bạn vừa làm:') + ' <b>' + L(DO[done.k].t) + '</b>' + (done.n > 0 ? '' : '<br>' + L('Hôm nay cây đã đủ giọt, việc này vẫn được ghi nhận.')) + '</p>' + (done.n > 0 ? '<em>' + L('+{n} giọt sáng', { n: done.n }) + '</em>' : '') + '</div>' : ''; }
  function ask() { return '<h2>' + L('Việc làm cây lớn') + '</h2><p class="ct-m ct-m0">' + L('Bấm vào một việc để làm. Xong việc, app đưa bạn về lại cây.') + '</p>'; }
  Y.V.caytoi = function () {
    owner(); setTimeout(load, 0);
    var h = '<h1 class="ct-h1">' + L('Cây của tôi') + '</h1>' + big(T && T.g ? '<div class="ct-num"><span>🌸 ' + L('{n} hoa', { n: T.h }) + '</span><span>🏮 ' + L('{n} đèn', { n: T.q }) + '</span>' + (T.kids ? '<span>🌱 ' + L('{n} cây con', { n: T.kids }) + '</span>' : '') + '</div>' : '') + (window.VUON ? VUON.bar('') : '');
    if (!own) return h + '<p class="ct-lead">' + L('Mỗi việc tốt là một giọt sáng nuôi cây.') + '</p><button class="btn" data-ct="login">' + L('Đăng nhập để trồng cây') + '</button>' + (R ? steps() + ask() + list() + how() : '');
    if (!T) return h + '<p class="ct-lead">' + L(st === 'err' ? 'Chưa tải được cây của bạn.' : 'Đang tải…') + '</p>' + (st === 'err' ? '<button class="btn" data-ct="re">' + L('Thử lại') + '</button>' : '');
    var left = R.mix.kinds - kinds();
    h += thanks() + '<div class="ct-prog"><b>' + L(NAME[T.k]) + '</b><p>' + (T.g ? next() : L('Làm một việc tốt, cây của bạn sẽ nảy mầm.')) + '</p>' + bar() + '</div>' + steps() + ask();
    h += '<div class="ct-day"><b>' + L('Hôm nay') + '</b><span>' + L('{a} trên {b} giọt', { a: T.today.n, b: R.max }) + '</span></div><p class="ct-mix">' + (full() ? '💛 ' + L('Hôm nay cây đã nhận đủ ánh sáng. Cảm ơn bạn!') : left > 0 && left < R.mix.kinds ? '✨ ' + L('Thêm {n} loại việc nữa, được thưởng {p} giọt', { n: left, p: R.mix.pts }) : (left > 0 ? '✨ ' : '✓ ') + L('Làm {k} loại việc khác nhau trong ngày: thưởng thêm {p} giọt', { k: R.mix.kinds, p: R.mix.pts })) + '</p>';
    return h + list() + '<p class="ct-m">🔒 ' + L('Chỉ mình bạn thấy bạn đã làm những việc gì.') + '</p>' + (window.TRAIDAT && TRAIDAT.row ? TRAIDAT.row() : '') + glow() + how();
  };

  /* ------------------------------------------------------------ mở đúng chỗ làm việc tốt */
  function homeTo(sel, tab) {
    if (Y.view !== 'home') Y.go('home');
    if (tab && window.DONGTIN) DONGTIN.tab(tab);
    setTimeout(function () { var e = $(sel); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ctdo],nav [data-go],.ct [data-go]'); if (!b) return;
    if (b.dataset.ctdo) begin(b.dataset.ctdo); else todo = done = null; /* tự chuyển sang mục khác thì thôi, không kéo về cây nữa */
  }, true);
  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-ct]'); if (!b) return; var k = b.dataset.ct;
    if (k === 'login') return X.needLogin(L('Đăng nhập để trồng cây của bạn. Chỉ mất một phút.'));
    if (k === 're') return load(true);
    if (k === 'day') return homeTo('#hnCard');
    if (k === 'thank') return homeTo('.dt-tabs', 'give');
    if (k === 'help') return homeTo('.dt-tabs', 'need');
    if (k === 'invite') return X.open('refer');
    if (b.disabled) return; b.disabled = true;
    try { await A.post('/peace'); Y.toast(L('Đã báo người thân: bạn bình an. Cây có thêm ánh sáng ☀️')); } catch (x) { Y.toast(L('Chưa làm được: {x}', { x: (x && x.message) || '?' })); b.disabled = false; }
  });
  window.CAYTOI = { card: card, paint: paint, view: wide, forget: function () { if (own) localStorage.removeItem(key()); } };
  document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="cay-toi.css">');
  if (Y.view === 'home' || Y.view === 'caytoi') Y.render();
})();
