/* Sáng tạo (câu đố có thưởng, kind 'do') và Khảo sát (hỏi ý kiến, kind 'hoi').
   Câu hỏi, câu trả lời và sổ Hạt nằm ở máy chủ (/v1/ask); app chỉ hiển thị và cộng Hạt về ví. Mượn khung của nhom.js. */
(function () {
  if (window.HOIDAP || !window.NHOM) return;
  var A = window.MXHAPI, SITE = 'https://toankkk.github.io/ykien-app/choi-thu/';
  var NAME = { do: 'Sáng tạo', hoi: 'Khảo sát' }, LV = ['', 'Dễ', 'Vừa', 'Khó'], SECS = [0, 30, 45, 60], AB = 'ABCDEF';
  var TABS = [['new', 'Mới'], ['hot', 'Nhiều người trả lời'], ['done', 'Đã trả lời'], ['mine', 'Của tôi']];
  var IDEAS = {
    do: ['Quê mình nổi tiếng nhất với món gì?', 'Từ này ở miền Trung nghĩa là gì: "mô, tê, răng, rứa"?', 'Số tiếp theo của dãy 2, 6, 12, 20 là số mấy?'],
    hoi: ['Có nên cho con dùng điện thoại trước 10 tuổi?', 'Tết nên về quê hay đi du lịch?', 'Đi làm xa hay ở gần bố mẹ?']
  };
  var u = null, kind = 'do', view = '', tab = 'new', lv = 0, page = 0, items = [], more = false, cur = null, opened = null, tm = null, form = null, sel = 0, gen = 0, after = null, up = false;
  var esc = function (s) { return u.esc(s); }, own = function (s) { return '<bdi translate="no">' + u.esc(s) + '</bdi>'; }, num = function (n) { return Number(n || 0).toLocaleString(NGU.loc); };
  function api(m, p, b) {
    /* A.req gắn sẵn /v1/social ở đầu, đường này nằm ngoài nên lùi một cấp */
    return A.req(m, '/../ask' + p, b);
  }
  function native() { var C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform(); }
  function link(id) { return (native() ? SITE : location.origin + location.pathname.replace(/index\.html$/, '')) + '?choi=1&cau=' + id; }
  /* Link gửi ra ngoài: trang của máy chủ có ảnh vẽ sẵn câu hỏi để Zalo, Facebook hiện, bấm vào thì về link(id). Trong nhóm chat Zoyume vẫn dùng link(id). */
  function linkOut(id) { return A.gt(A.share.replace(/social$/, 'ask/share/') + id + (NGU.get() === 'en' ? '?l=en' : ''), 'cau'); }
  function stop() { clearInterval(tm); tm = null; }

  // ---------------------------------------------------------------- khung
  function start(k) {
    kind = k || kind;
    if (u) return;
    u = window.NHOM.screen({
      act: act, submit: submit,
      back: function () {
        if (view === 'list' || view === 'login' && (!after || after === 'tao')) return false;
        if (view === 'item' && opened && !leaving) { u.ask('Đồng hồ đang chạy, thoát ra là mất lượt trả lời câu này. Bạn vẫn muốn thoát?', 'Thoát ra', function () { leaving = true; list(); leaving = false; }); return true; }
        list(); return true;
      },
      closed: function () {
        var back = ret; ret = false; stop(); u = null; view = ''; opened = null; cur = null; form = null; gen++;
        try { var q = new URLSearchParams(location.search); q.delete('cau'); history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '')); } catch (e) {}
        if (back) setTimeout(function () { window.mxOpen('hoi'); }, 60);
      }
    });
    u.el.setAttribute('aria-label', 'Sáng tạo và Khảo sát');
  }
  var leaving = false, ret = false;
  /* Mở từ màn Khảo sát (MH-97) trong Zoyume: khép khung Zoyume, xem xong thì trở lại đó. to: '' danh sách, 'tao' đặt câu hỏi, hoặc id của một câu */
  function fromYk(to) { var x = document.querySelector('#yk-full [data-ykclose]'); if (x) x.click(); setTimeout(function () { go2(to); ret = !!x; }, 350); }
  function go2(to) {
    if (!to || to === 'ds') return open('hoi');
    start('hoi'); tab = 'new'; after = null; peeked = '';
    if (to !== 'tao') return A.token() ? item(to) : peek(to);
    if (A.token()) { gen++; create(); } else { after = 'tao'; login(); }
  }
  function screen(v, html, sub) { stop(); view = v; u.el.classList.toggle('hd-sang', kind === 'hoi'); /* Khảo sát: nền sáng như Zoyume. Sáng tạo: nền tím của game */ u.title(NAME[kind], sub); u.body.dataset.k = ''; u.mount('hd-' + v, '<div class="nh-scroll"><div class="nh-wrap hd">' + html + '</div></div>'); }
  function busy(t) { screen('wait', '<p class="hd-mid">' + (t || 'Đang tải…') + '</p>'); }
  function oops(e, again) { screen('list', '<div class="nh-card hd-mid"><p>' + esc(e.message) + '</p><div class="nh-row" style="justify-content:center;margin-top:12px"><button class="nh-btn g" data-nh="' + (again || 'tab') + '" data-v="' + (again ? '' : tab) + '">Thử lại</button></div></div>'); }

  /* Hạt do máy chủ cộng thẳng vào ví; ở đây chỉ báo các khoản mới và cập nhật số hiển thị */
  async function gold(quiet) {
    if (!A.token() || !window.nvdWallet) return 0;
    try { var r = await api('POST', '/gold'); await window.nvdWallet(); purse(); if (r.gold) { if (u && !quiet) u.toast('+' + num(r.gold) + ' Hạt' + (r.list.length === 1 ? ': ' + r.list[0].text : '')); purse(); } return r.gold; } catch (e) { return 0; }
  }
  function purse() { if (u && u.$('#hd-gold')) u.$('#hd-gold').textContent = num(window.nvdPurse ? window.nvdPurse() : 0); }

  // ---------------------------------------------------------------- danh sách
  function open(k) { start(k); tab = 'new'; lv = 0; if (!A.token()) return login(); list(); }
  async function list(append) {
    opened = null; cur = null; var my = ++gen;
    if (!A.token()) return login();
    if (!append) { page = 0; items = []; paint(true); }
    try {
      var r = await api('GET', '?kind=' + kind + '&tab=' + tab + '&level=' + (kind === 'do' ? lv : 0) + '&page=' + page);
      if (my !== gen || !u) return;
      items = items.concat(r.items); more = r.more; paint(); if (!append) gold();
    } catch (e) { if (my === gen && u) { if (!A.token()) login(); else oops(e); } }
  }
  function paint(loading) {
    var d = kind === 'do', y = u.$('.nh-scroll') && view === 'list' ? u.$('.nh-scroll').scrollTop : 0;
    screen('list', '<div class="nh-card hd-top"><div><h2>' + (d ? 'Ra câu đố, thử tài mọi người' : 'Hỏi mọi người nghĩ gì') + '</h2><p class="nh-mut">' +
      (d ? 'Bạn chọn độ khó và đặt quỹ thưởng. Ai trả lời đúng nhận Hạt ngay.' : 'Đặt câu hỏi: +10 Hạt. Trả lời: +3 Hạt, rồi xem bao nhiêu người nghĩ giống bạn.') + '</p></div>' +
      '<div class="nh-row"><span class="hd-purse"><img src="img/gold.webp" alt="" style="height:1.2em;vertical-align:-.25em"> <b id="hd-gold"></b></span><button class="nh-btn g" data-nh="new">' + (d ? '+ Ra câu đố' : '+ Đặt câu hỏi') + '</button></div></div>' +
      '<div class="nh-row">' + TABS.map(function (t) { return chip('tab', t[0], t[1], tab === t[0]); }).join('') + '</div>' +
      (d && (tab === 'new' || tab === 'hot') ? '<div class="nh-row">' + ['Mọi độ khó', 'Dễ', 'Vừa', 'Khó'].map(function (n, i) { return chip('lv', i, n, lv === i); }).join('') + '</div>' : '') +
      (items.length ? '<div class="hd-list">' + items.map(card).join('') + '</div>' + (more ? '<div class="nh-row" style="justify-content:center"><button class="nh-btn" data-nh="more">Xem thêm</button></div>' : '')
        : '<p class="hd-mid">' + (loading ? 'Đang tải…' : tab === 'mine' ? (d ? 'Bạn chưa ra câu đố nào. Thử một câu về quê hương hay gia đình bạn nhé.' : 'Bạn chưa hỏi câu nào. Hỏi điều bạn thật sự tò mò nhé.') : tab === 'done' ? 'Bạn chưa trả lời câu nào.' : 'Bạn đã trả lời hết các câu ở đây. Giờ đến lượt bạn hỏi mọi người!') + '</p>') +
      (d ? '<div class="nh-card"><h3>Cách chơi khác</h3><div class="nh-row">' + chip('old', 'ev', 'Sự kiện hẹn giờ', 0) + chip('old', 'sang', 'Đội sáng tạo', 0) + chip('old', 'quiz', 'HolaQuiz: làm cả bộ câu', 0) + '</div></div>' : ''));
    purse(); u.$('.nh-scroll').scrollTop = y;
  }
  function chip(a, v, t, on) { return '<button class="nh-chip' + (on ? ' on' : '') + '" data-nh="' + a + '" data-v="' + v + '"' + (a === 'old' ? '' : ' aria-pressed="' + !!on + '"') + '>' + t + '</button>'; }
  function left(t) { var h = (new Date(t) - Date.now()) / 36e5; return h <= 0 ? 'đã hết hạn' : h < 1 ? 'còn dưới 1 giờ' : h < 48 ? 'còn ' + Math.floor(h) + ' giờ' : 'còn ' + Math.round(h / 24) + ' ngày'; }
  function level(it) { return '<span class="hd-lv l' + it.level + '">' + LV[it.level] + '</span>'; }
  function card(it) {
    var d = it.kind === 'do', m = it.me, s = it.hide ? 'Bị ẩn' : !it.open ? 'Đã kết thúc' : m && m.pick ? (d ? (m.ok ? '✓ Đúng' + (m.gold ? ' · +' + m.gold : '') : '✗ Chưa đúng') : 'Đã trả lời') : it.own ? left(it.endAt) : d ? (it.left ? '+' + it.pay + ' Hạt' : 'Hết quỹ thưởng') : 'Trả lời';
    return '<button class="hd-card" data-nh="item" data-v="' + it.id + '"><span class="q">' + own(it.q) + '</span><span class="m">' + (d ? level(it) : '') + '<span>' + own(it.by) + '</span><span>' + (it.tries ? num(it.tries) + ' người trả lời' : 'Chưa ai trả lời') + '</span>' + (d && it.left && it.open && !(m && m.pick) ? '<span>còn ' + it.left + '/' + it.slots + ' suất</span>' : '') + (it.likes ? '<span>👍 ' + it.likes + '</span>' : '') + '</span><b class="s' + (d && it.left && it.open && !(m && m.pick) && !it.own ? ' y' : '') + '">' + s + '</b></button>';
  }

  // ---------------------------------------------------------------- một câu
  async function item(id) {
    var my = ++gen; busy(); sel = 0; opened = null;
    try {
      cur = await api('GET', '/' + id); if (my !== gen || !u) return; kind = cur.kind;
      if (kind === 'do' && cur.open && !cur.own && cur.me && !cur.me.pick) { await go(); return; }
      show();
    } catch (e) { if (my === gen && u) { if (!A.token()) { after = id; peek(id); } else oops(e); } }
  }
  function head(it) { return '<div class="nh-row hd-by">' + (it.kind === 'do' ? level(it) : '') + '<span>' + own(it.by) + '</span><span class="nh-mut">' + (it.open ? left(it.endAt) : 'Đã kết thúc') + '</span></div><h2 class="hd-q">' + own(it.q) + '</h2>'; }
  function show() {
    var it = cur, d = it.kind === 'do', m = it.me;
    if (it.counts) return result();
    if (d) screen('item', '<div class="nh-card">' + head(it) + '<p class="hd-pay">' + (it.left ? 'Đúng nhận <b>' + it.pay + ' Hạt</b>, còn ' + it.left + '/' + it.slots + ' suất' : 'Quỹ thưởng đã trao hết, bạn vẫn chơi thử được') + '</p><p class="nh-mut">Có ' + it.n + ' phương án. Từ lúc bấm bắt đầu, bạn có ' + it.secs + ' giây và chỉ trả lời một lần.</p><div class="nh-row" style="margin-top:14px"><button class="nh-btn g big" data-nh="go">Bắt đầu</button><button class="nh-btn" data-nh="share">Rủ người khác cùng chơi</button></div></div>');
    else screen('item', '<div class="nh-card">' + head(it) + '<div class="hd-opts">' + it.opts.map(function (o, i) { return '<button class="hd-o" data-nh="sel" data-v="' + (i + 1) + '" aria-pressed="false">' + own(o) + '</button>'; }).join('') + '</div><form data-f="hoi" style="margin-top:12px"><label class="hd-l" for="hd-why">Vì sao bạn chọn vậy? (không bắt buộc, không hiện tên bạn)</label><input id="hd-why" maxlength="140" autocomplete="off" placeholder="Một câu ngắn thôi cũng được"><div class="nh-row" style="margin-top:12px"><button class="nh-btn g big" id="hd-send" disabled>Gửi và xem kết quả</button></div></form></div>');
  }
  async function go() {
    var my = gen;
    try { var r = await api('POST', '/' + cur.id + '/open'); } catch (e) { if (u) u.toast(e.message); return; }
    if (my !== gen || !u) return;
    var end = Date.now() + r.left; opened = r;
    screen('item', '<div class="nh-card">' + head(cur) + '<div class="hd-bar" role="timer"><i></i><b></b></div><div class="hd-opts">' + r.opts.map(function (o, i) { return '<button class="hd-o" data-nh="ans" data-v="' + (i + 1) + '"><b>' + AB[i] + '</b>' + own(o) + '</button>'; }).join('') + '</div></div>', 'Đang tính giờ');
    var t = function () { var l = Math.max(0, end - Date.now()), b = u && u.$('.hd-bar'); if (!b) return stop(); b.lastChild.textContent = Math.ceil(l / 1000); b.firstChild.style.width = l / (SECS[cur.level] * 10) + '%'; b.classList.toggle('low', l < 10000); if (!l) { stop(); answer(-1); } };
    tm = setInterval(t, 200); t();
  }
  async function answer(p, why) {
    if (!cur || cur.lock) return; cur.lock = true; stop(); var my = gen, b = u.el.querySelectorAll('.hd-o,#hd-send'); b.forEach(function (x) { x.disabled = true; });
    try { var r = await api('POST', '/' + cur.id + '/answer', { pick: p, why: why }); if (my !== gen || !u) return; cur = r; opened = null; result(true); if (r.me && r.me.gold) gold(true); }
    catch (e) { if (my !== gen || !u) return; cur.lock = false; opened = null; u.toast(e.message); b.forEach(function (x) { x.disabled = false; }); }
  }
  function result(fresh) {
    var it = cur, d = it.kind === 'do', m = it.me && it.me.pick ? it.me : null, tot = it.counts.reduce(function (a, b) { return a + b; }, 0), pc = function (n) { return tot ? Math.round(n / tot * 100) : 0; }, h = '';
    if (m && d) h = '<div class="hd-res ' + (m.ok ? 'ok' : 'no') + '"><b>' + (m.ok ? 'Đúng rồi!' : m.pick < 0 ? 'Hết giờ' : 'Chưa đúng') + '</b>' + (m.gold ? '<span>+' + m.gold + ' Hạt</span>' : m.ok ? '<span>Quỹ thưởng của câu này đã trao hết</span>' : '') + '</div>';
    else if (m) h = '<div class="hd-res ok"><b>' + (tot < 2 ? 'Bạn là người trả lời đầu tiên' : it.counts[m.pick - 1] > 1 ? num(it.counts[m.pick - 1] - 1) + ' trong ' + num(tot - 1) + ' người nghĩ giống bạn' : 'Chưa có ai khác chọn giống bạn') + '</b>' + (m.gold ? '<span>+' + m.gold + ' Hạt</span>' : fresh ? '<span>Hôm nay bạn đã nhận đủ Hạt khảo sát</span>' : '') + '</div>';
    var w = it.whys || [], mine = m && m.pick; w = w.slice().sort(function (a, b) { return (b.pick === mine) - (a.pick === mine); });
    screen('item', '<div class="nh-card">' + head(it) + h + '<div class="hd-bars">' + it.opts.map(function (o, i) { return '<div class="hd-b' + (d && it.right === i + 1 ? ' right' : '') + (m && m.pick === i + 1 ? ' me' : '') + '"><i style="width:' + pc(it.counts[i]) + '%"></i><span>' + (d && it.right === i + 1 ? '✓ ' : '') + own(o) + (m && m.pick === i + 1 ? ' (bạn chọn)' : '') + '</span><b>' + pc(it.counts[i]) + '%</b></div>'; }).join('') + '</div>' +
      (it.think && m ? '<p class="hd-note">Câu này đã vào Bản đồ suy nghĩ của bạn.</p>' : '') +
      (it.note ? '<p class="hd-note">' + own(it.note) + '</p>' : '') +
      '<p class="nh-mut">' + num(it.tries) + ' người trả lời' + (d && it.tries ? ' · ' + it.rate + '% đúng' + (it.real && it.real !== it.level ? ' · thực tế là câu ' + LV[it.real].toLowerCase() : '') : '') + (d && it.slots ? ' · đã trao ' + (it.slots - it.left) + '/' + it.slots + ' suất ' + it.pay + ' Hạt' : '') + (it.hide ? ' · câu này bị ẩn vì nhiều người báo chưa đúng' : '') + '</p>' +
      '<div class="nh-row" style="margin-top:12px">' + (it.own ? '' : '<button class="nh-btn g" data-nh="next">Câu tiếp theo</button>') + (it.think && m ? '<button class="nh-btn" data-nh="map">🧭 Bản đồ suy nghĩ của tôi</button>' : '') + (it.open ? '<button class="nh-btn" data-nh="share">Gửi link</button>' : '') + (m && !it.own ? '<button class="nh-btn" data-nh="like"' + (m.liked ? ' disabled' : '') + '>👍 ' + (m.liked ? 'Đã thích' : 'Câu hay') + '</button><button class="nh-btn" data-nh="report"' + (m.reported ? ' disabled' : '') + '>' + (m.reported ? 'Đã báo' : d ? 'Báo câu sai' : 'Báo không phù hợp') + '</button>' : '') + (it.own && it.open ? '<button class="nh-btn r" data-nh="close">Kết thúc sớm</button>' : '') + '</div>' +
      (it.open && it.own ? '<h3 style="margin-top:16px!important">Gửi thẳng vào nhóm chat Zoyume</h3><div class="nh-row">' + A.CIRCLES.filter(function (c) { return c.k !== 'self' && c.k !== 'world'; }).map(function (c) { return chip('ring', c.k, c.ic + ' ' + c.n, 0); }).join('') + '</div>' : '') + '</div>' +
      (!d ? '<div class="nh-card"><h3>Vì sao mọi người chọn vậy</h3>' + (w.length ? w.map(function (x) { return '<div class="hd-w' + (x.pick === mine ? ' me' : '') + '"><small>' + own(it.opts[x.pick - 1]) + (x.me ? ' · bạn' : x.pick === mine ? ' · nghĩ giống bạn' : '') + '</small>' + own(x.t) + '</div>'; }).join('') : '<p class="nh-mut">Chưa có ai viết lý do.</p>') + '</div>' : ''));
  }
  async function next() {
    var id = cur && cur.id, my = ++gen; busy();
    try { var r = await api('GET', '?kind=' + kind + '&tab=new&level=' + (kind === 'do' ? lv : 0)); if (my !== gen || !u) return; var n = r.items.find(function (x) { return x.id !== id; }); if (n) item(n.id); else { tab = 'new'; list(); } } catch (e) { if (my === gen && u) oops(e); }
  }
  async function share() {
    var d = cur.kind === 'do', x = linkOut(cur.id), t = d ? NGU.tr('Đố bạn:') + ' ' + cur.q + (cur.left ? ' ' + NGU.tr('Trả lời đúng nhận ' + cur.pay + ' Hạt.') : '') : NGU.tr('Bạn nghĩ sao:') + ' ' + cur.q;
    if (navigator.share) { try { await navigator.share({ title: NGU.tr(NAME[cur.kind]), text: t, url: x }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(t + ' ' + x); u.toast('Đã chép link. Dán vào Zalo hay Messenger để gửi nhé.'); } catch (e) { u.ask(x, 'Đóng', function () {}); }
  }
  async function ring(b) {
    var c = A.CIRCLES.find(function (x) { return x.k === b.dataset.v; }); b.disabled = true;
    try {
      var g = await A.post('/groups/ring', { circle: c.k, name: c.n }), info = await A.get('/groups/' + g.id), n = (info.members || info.group.members || []).length - 1;
      if (n < 1) { u.toast('Vòng ' + c.n + ' của bạn chưa có ai. Bạn dùng nút Gửi link nhé.'); b.disabled = false; return; }
      await A.post('/groups/' + g.id + '/messages', { text: (cur.kind === 'do' ? '🧩 Đố mọi người: ' : '💬 Mọi người nghĩ sao: ') + cur.q + ' ' + link(cur.id) });
      b.classList.add('on'); u.toast('Đã gửi cho ' + n + ' người trong nhóm ' + c.n + '.');
    } catch (e) { u.toast(e.message); b.disabled = false; }
  }

  // ---------------------------------------------------------------- tạo câu
  function create() {
    var d = kind === 'do'; form = { level: 1, pay: 10, slots: 5, days: 3, answer: 0 };
    var o = ''; for (var i = 0; i < (d ? 4 : 6); i++) o += '<div class="hd-in"' + (i > 3 ? ' hidden' : '') + '>' + (d ? '<button type="button" class="hd-ok" data-nh="ok" data-v="' + (i + 1) + '" aria-pressed="false" aria-label="Phương án ' + AB[i] + ' là đáp án đúng">✓</button>' : '') + '<input data-o maxlength="80" autocomplete="off" aria-label="Phương án ' + AB[i] + '" placeholder="Phương án ' + AB[i] + (i > 1 ? ' (có thể bỏ trống)' : '') + '"></div>';
    var row = function (l, a, vs) { return '<div class="hd-l">' + l + '</div><div class="nh-row">' + vs.map(function (v) { return chip('set', a + ':' + v[0], v[1], form[a] === v[0]); }).join('') + '</div>'; };
    screen('new', '<form data-f="new" class="nh-card"><label class="hd-l" for="hd-q">' + (d ? 'Câu đố của bạn' : 'Bạn muốn hỏi mọi người điều gì?') + '</label><textarea id="hd-q" maxlength="300" rows="3"></textarea><div class="nh-row" style="margin-top:8px"><span class="nh-mut">Gợi ý:</span>' + IDEAS[kind].map(function (t) { return '<button type="button" class="hd-idea" data-nh="idea">' + esc(t) + '</button>'; }).join('') + '</div>' +
      '<div class="hd-l">' + (d ? 'Các phương án, bấm ✓ ở phương án đúng' : 'Các phương án trả lời') + '</div><div class="hd-ins">' + o + '</div>' +
      (d ? '<label class="hd-l" for="hd-note">Giải thích đáp án (không bắt buộc)</label><input id="hd-note" maxlength="300" autocomplete="off">' + row('Độ khó', 'level', [[1, 'Dễ · 30 giây'], [2, 'Vừa · 45 giây'], [3, 'Khó · 60 giây']]) + row('Thưởng cho mỗi người đúng', 'pay', [5, 10, 20, 50, 100].map(function (v) { return [v, v + ' Hạt']; })) + row('Số người được thưởng', 'slots', [3, 5, 10, 20].map(function (v) { return [v, v + ' người']; })) + row('Mở trong', 'days', [[1, '1 ngày'], [3, '3 ngày'], [7, '7 ngày']]) + '<p class="hd-sum" id="hd-sum"></p>'
        : '<div class="nh-row" style="margin-top:10px"><button type="button" class="nh-chip" data-nh="addo">+ Thêm phương án</button><button type="button" class="nh-chip" data-nh="anon" aria-pressed="false">Giấu tên tôi</button></div><p class="hd-sum">Câu hỏi mở 7 ngày. Bạn nhận 10 Hạt khi đăng (2 câu đầu mỗi ngày), thêm 5 Hạt cho mỗi 10 người trả lời.</p>') +
      '<div class="nh-row" style="margin-top:12px"><button class="nh-btn g big" id="hd-post">' + (d ? 'Đăng câu đố' : 'Đăng câu hỏi') + '</button></div></form>', d ? 'Ra câu đố mới' : 'Đặt câu hỏi mới');
    sum();
  }
  function sum() {
    var x = u.$('#hd-sum'); if (!x) return; var t = form.pay * form.slots, g = window.nvdOwn ? window.nvdOwn() : 0;
    x.innerHTML = 'Quỹ thưởng: <b>' + num(t) + ' Hạt</b>, bạn có ' + num(g) + ' Hạt thưởng. ' + (g < t ? '<span class="bad">Chưa đủ Hạt, bạn giảm mức thưởng hoặc số người nhé.</span>' : 'Suất nào chưa trao, khi câu đố kết thúc sẽ hoàn lại cho bạn.'); u.$('#hd-post').disabled = g < t;
  }
  async function post() {
    var d = kind === 'do', q = u.$('#hd-q').value.trim(), all = Array.from(u.el.querySelectorAll('[data-o]')).map(function (x) { return x.value.trim(); }), opts = all.filter(Boolean);
    if (!q) { u.toast('Bạn chưa viết câu hỏi.'); u.$('#hd-q').focus(); return; }
    if (opts.length < 2) { u.toast('Cần ít nhất 2 phương án trả lời.'); return; }
    if (d && !(form.answer && all[form.answer - 1])) { u.toast('Bạn bấm ✓ ở phương án đúng nhé.'); return; }
    var t = d ? form.pay * form.slots : 0, b = u.$('#hd-post'); if (b.disabled) return; b.disabled = true;
    var send = { kind: kind, q: q, opts: opts, anon: !!form.anon };
    if (d) Object.assign(send, { note: u.$('#hd-note').value, answer: all.slice(0, form.answer).filter(Boolean).length, level: form.level, pay: form.pay, slots: form.slots, days: form.days });
    var my = gen;
    try { var r = await api('POST', '', send); if (!u || my !== gen) return; cur = r; tab = 'mine'; result(); u.toast(d ? 'Đã đăng. Gửi link rủ mọi người vào giải nhé!' : 'Đã đăng câu hỏi.'); gold(); }
    catch (e) { if (!u || my !== gen) return; u.toast(e.message); b.disabled = false; }
  }

  // ---------------------------------------------------------------- đăng nhập
  function login(extra) {
    stop(); view = 'login';
    screen('login', (extra || '') + '<div class="nh-card"><h3>' + (up ? 'Tạo tài khoản Zoyume' : 'Đăng nhập Zoyume') + '</h3><p class="nh-mut">Cần tài khoản để mỗi người trả lời một lần và Hạt thưởng đến đúng bạn.</p>' + A.oauthBtns(A.oauthList(), 'in', after ? '?cau=' + after : '') + '<form data-f="login">' +
      (up ? '<label class="hd-l" for="hd-n">Tên của bạn</label><input id="hd-n" maxlength="40" autocomplete="name" required>' : '') + '<label class="hd-l" for="hd-u">Số điện thoại hoặc tên đăng nhập</label><input id="hd-u" maxlength="30" autocomplete="username" autocapitalize="none" required><label class="hd-l" for="hd-p">Mật khẩu</label><input id="hd-p" type="password" minlength="6" autocomplete="' + (up ? 'new' : 'current') + '-password" required><div class="nh-row" style="margin-top:14px"><button class="nh-btn g big" id="hd-in">' + (up ? 'Tạo tài khoản' : 'Đăng nhập') + '</button><button type="button" class="nh-btn" data-nh="swap">' + (up ? 'Tôi đã có tài khoản' : 'Tôi chưa có tài khoản') + '</button></div></form></div>');
  }
  var peeked = '';
  async function peek(id) {
    var my = ++gen; after = id; busy();
    try { var p = await api('GET', '/peek/' + id); if (my !== gen || !u) return; kind = p.kind; peeked = '<div class="nh-card"><div class="nh-row hd-by">' + (p.kind === 'do' ? level(p) : '') + '<span>' + own(p.by) + (p.kind === 'do' ? ' đố bạn' : ' hỏi bạn') + '</span></div><h2 class="hd-q">' + own(p.q) + '</h2><p class="hd-pay">' + (!p.open ? 'Câu này đã kết thúc' : p.pay && p.left ? 'Đúng nhận <b>' + p.pay + ' Hạt</b>, còn ' + p.left + ' suất' : num(p.tries) + ' người đã trả lời') + '</p></div>'; login(peeked); }
    catch (e) { if (my === gen && u) { after = null; peeked = ''; login('<div class="nh-card"><p>' + esc(e.message) + '</p></div>'); } }
  }
  async function auth() {
    var b = u.$('#hd-in'), body = { username: u.$('#hd-u').value.trim(), password: u.$('#hd-p').value }; if (b.disabled) return; if (up) body.name = u.$('#hd-n').value.trim(); b.disabled = true;
    try {
      var r = await A.post(up ? '/register' : '/login', body); A.setAuth(r); localStorage.setItem('mxh-had', '1'); if (!u) return;
      if (r.recoveryCode) { view = 'login'; screen('code', '<div class="nh-card hd-mid"><h3>Mã khôi phục của bạn</h3><p>Chụp màn hình hoặc chép mã này cất đi. Khi quên mật khẩu, mã này giúp bạn vào lại tài khoản.</p><p class="nh-code" style="font-size:26px;letter-spacing:2px;margin:14px 0">' + esc(r.recoveryCode) + '</p><button class="nh-btn g big" data-nh="saved">Tôi đã lưu mã</button></div>'); }
      else enter();
    } catch (e) { if (u) { u.toast(e.message); b.disabled = false; } }
  }
  function enter() { var id = after; after = null; peeked = ''; if (id === 'tao') { gen++; create(); } else if (id) item(id); else list(); }

  // ---------------------------------------------------------------- bấm nút
  function submit(f) { if (f === 'login') auth(); else if (f === 'new') post(); else if (f === 'hoi' && sel) answer(sel, u.$('#hd-why').value.trim()); }
  function act(a, v, b) {
    if (a === 'tab') { tab = v || tab; list(); }
    else if (a === 'lv') { lv = +v; list(); }
    else if (a === 'more') { b.disabled = true; page++; list(true); }
    else if (a === 'item') item(v);
    else if (a === 'new') { gen++; create(); }
    else if (a === 'go') { b.disabled = true; go().then(function () { b.disabled = false; }); }
    else if (a === 'ans') { b.classList.add('on'); answer(+v); }
    else if (a === 'sel') { sel = +v; u.el.querySelectorAll('[data-nh=sel]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); u.$('#hd-send').disabled = false; }
    else if (a === 'next') next();
    else if (a === 'map') { ret = false; u.close(); setTimeout(function () { window.mxOpen('suynghi'); }, 350); }
    else if (a === 'share') share();
    else if (a === 'ring') ring(b);
    else if (a === 'like') { b.disabled = true; b.textContent = '👍 Đã thích'; api('POST', '/' + cur.id + '/like').catch(function (e) { if (u) u.toast(e.message); }); }
    else if (a === 'report') u.ask(kind === 'do' ? 'Báo câu này có đáp án sai? Khi nhiều người cùng báo, câu sẽ bị ẩn.' : 'Báo câu hỏi này không phù hợp?', 'Báo', function () { b.disabled = true; b.textContent = 'Đã báo'; api('POST', '/' + cur.id + '/report').then(function () { if (u) u.toast('Cảm ơn bạn đã báo.'); }, function (e) { if (u) u.toast(e.message); }); });
    else if (a === 'close') u.ask(kind === 'do' ? 'Kết thúc câu đố? Quỹ thưởng còn dư sẽ hoàn lại cho bạn.' : 'Kết thúc câu hỏi này?', 'Kết thúc', async function () { var my = gen; try { var r = await api('POST', '/' + cur.id + '/close'); if (my !== gen || !u) return; cur = r; result(); gold(); } catch (e) { if (u) u.toast(e.message); } });
    else if (a === 'idea') { u.$('#hd-q').value = b.textContent; u.$('#hd-q').focus(); }
    else if (a === 'ok') { form.answer = +v; u.el.querySelectorAll('.hd-ok').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); }
    else if (a === 'set') { var s = v.split(':'); form[s[0]] = +s[1]; b.parentNode.querySelectorAll('.nh-chip').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); sum(); }
    else if (a === 'addo') { var h = u.$('.hd-in[hidden]'); if (h) { h.hidden = false; u.$('input', h).focus(); } if (!u.$('.hd-in[hidden]')) b.disabled = true; }
    else if (a === 'anon') { form.anon = !form.anon; b.classList.toggle('on', form.anon); b.setAttribute('aria-pressed', form.anon); }
    else if (a === 'swap') { up = !up; login(peeked); }
    else if (a === 'saved') enter();
    else if (a === 'old') { u.close(); window.NVDCU[v](); }
  }

  window.HOIDAP = { open: open, fromYk: fromYk };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-hoidap]'); if (b) open(b.dataset.hoidap); });
  /* Mở bằng link chia sẻ */
  var id = ''; try { id = new URLSearchParams(location.search).get('cau') || ''; } catch (e) {}
  if ((id === 'ds' || id === 'tao') && !window.NHOM.active) go2(id);
  if (/^[0-9a-f-]{36}$/i.test(id) && !window.NHOM.active) { start(); if (A.token()) item(id); else peek(id); }
})();
