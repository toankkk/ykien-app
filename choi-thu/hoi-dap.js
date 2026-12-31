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
  var K = window.KSAT, L = K.L, rules = null;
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
        if (view === 'list' || view === 'facts' || view === 'login' && (!after || after === 'tao')) return false;
        if (view === 'item' && opened && !leaving) { u.ask('Đồng hồ đang chạy, thoát ra là mất lượt trả lời câu này. Bạn vẫn muốn thoát?', 'Thoát ra', function () { leaving = true; list(); leaving = false; }); return true; }
        if (view === 'run') { runBack(); return true; }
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
  /* Mở từ màn Khảo sát (MH-97) trong Zoyume: khép khung Zoyume, xem xong thì trở lại đó. to: '' danh sách, 'tao' tạo khảo sát, 'toi' thông tin đã xác nhận, hoặc id của một câu */
  function fromYk(to) { var x = document.querySelector('#yk-full [data-ykclose]'); if (x) x.click(); setTimeout(function () { go2(to); ret = !!x; }, 350); }
  function go2(to) {
    if (!to || to === 'ds') return open('hoi');
    start('hoi'); tab = 'new'; after = null; peeked = '';
    if (to === 'toi') { if (A.token()) facts(); else { after = 'toi'; login(); } return; }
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
      (d ? 'Bạn chọn độ khó và đặt quỹ thưởng. Ai trả lời đúng nhận Hạt ngay.' : esc(L('Trả lời khảo sát để nhận Hạt. Tạo khảo sát thì trả 3 Hạt cho mỗi người trả lời.', 'Answer surveys to get Seeds. Creating one costs 3 Seeds per answer.'))) + '</p></div>' +
      '<div class="nh-row"><span class="hd-purse"><img src="img/gold.webp" alt="" style="height:1.2em;vertical-align:-.25em"> <b id="hd-gold"></b></span><button class="nh-btn g" data-nh="new">' + (d ? '+ Ra câu đố' : esc(L('+ Tạo khảo sát', '+ Create a survey'))) + '</button></div></div>' +
      '<div class="nh-row">' + TABS.map(function (t) { return chip('tab', t[0], t[1], tab === t[0]); }).join('') + '</div>' +
      (d && (tab === 'new' || tab === 'hot') ? '<div class="nh-row">' + ['Mọi độ khó', 'Dễ', 'Vừa', 'Khó'].map(function (n, i) { return chip('lv', i, n, lv === i); }).join('') + '</div>' : '') +
      (items.length ? '<div class="hd-list">' + items.map(card).join('') + '</div>' + (more ? '<div class="nh-row" style="justify-content:center"><button class="nh-btn" data-nh="more">Xem thêm</button></div>' : '')
        : '<p class="hd-mid">' + (loading ? 'Đang tải…' : tab === 'mine' ? (d ? 'Bạn chưa ra câu đố nào. Thử một câu về quê hương hay gia đình bạn nhé.' : esc(L('Bạn chưa tạo khảo sát nào.', 'You have not created a survey yet.'))) : tab === 'done' ? 'Bạn chưa trả lời câu nào.' : d ? 'Bạn đã trả lời hết các câu ở đây. Giờ đến lượt bạn hỏi mọi người!' : esc(L('Bạn đã trả lời hết khảo sát đang mở. Bạn tạo một khảo sát nhé.', 'You have answered every open survey. Why not create one?'))) + '</p>') +
      (d ? '<div class="nh-card"><h3>Cách chơi khác</h3><div class="nh-row">' + chip('old', 'ev', 'Sự kiện hẹn giờ', 0) + chip('old', 'sang', 'Đội sáng tạo', 0) + chip('old', 'quiz', 'HolaQuiz: làm cả bộ câu', 0) + '</div></div>' : ''));
    purse(); u.$('.nh-scroll').scrollTop = y;
  }
  function chip(a, v, t, on) { return '<button class="nh-chip' + (on ? ' on' : '') + '" data-nh="' + a + '" data-v="' + v + '"' + (a === 'old' ? '' : ' aria-pressed="' + !!on + '"') + '>' + t + '</button>'; }
  function left(t) { var h = (new Date(t) - Date.now()) / 36e5; return h <= 0 ? 'đã hết hạn' : h < 1 ? 'còn dưới 1 giờ' : h < 48 ? 'còn ' + Math.floor(h) + ' giờ' : 'còn ' + Math.round(h / 24) + ' ngày'; }
  function level(it) { return '<span class="hd-lv l' + it.level + '">' + LV[it.level] + '</span>'; }
  function card(it) {
    var d = it.kind === 'do', m = it.me, s = it.hide ? 'Bị ẩn' : !it.open ? 'Đã kết thúc' : m && m.pick ? (d ? (m.ok ? '✓ Đúng' + (m.gold ? ' · +' + m.gold : '') : '✗ Chưa đúng') : 'Đã trả lời') : it.own ? left(it.endAt) : d ? (it.left ? '+' + it.pay + ' Hạt' : 'Hết quỹ thưởng') : 'Trả lời';
    return '<button class="hd-card" data-nh="item" data-v="' + it.id + '"><span class="q">' + own(it.q) + '</span><span class="m">' + (d ? level(it) : '') + '<span>' + own(it.by) + '</span><span>' + (it.tries ? num(it.tries) + ' người trả lời' : 'Chưa ai trả lời') + '</span>' + (d && it.left && it.open && !(m && m.pick) ? '<span>còn ' + it.left + '/' + it.slots + ' suất</span>' : '') + (it.likes ? '<span>👍 ' + it.likes + '</span>' : '') + (d ? '' : '<span>' + who(it) + '</span>') + '</span><b class="s' + (d && it.left && it.open && !(m && m.pick) && !it.own ? ' y' : '') + '">' + s + '</b></button>';
  }

  // ---------------------------------------------------------------- một câu
  async function item(id) {
    geoBad = ''; mine = null; var my = ++gen; busy(); sel = 0; opened = null;
    try {
      promised = ''; picks = null; by = ''; cur = await api('GET', '/' + id); if (my !== gen || !u) return; kind = cur.kind;
      if (kind === 'do' && cur.open && !cur.own && cur.me && !cur.me.pick) { await go(); return; }
      show();
    } catch (e) { if (my === gen && u) { if (!A.token()) { after = id; peek(id); } else oops(e); } }
  }
  /* Loại khảo sát và người được mời trả lời */
  function who(it) { var n = it.need || {}; return [it.cat && K.cat(it.cat), n.area && K.area(n.area), n.ages && L('{a} tuổi', 'Age {a}', { a: K.ages(n.ages) }), n.jobs && K.jobs(n.jobs)].filter(Boolean).map(esc).join(' · '); }
  function head(it) { return '<div class="nh-row hd-by">' + (it.kind === 'do' ? level(it) : '') + '<span>' + own(it.by) + '</span><span class="nh-mut">' + (it.open ? left(it.endAt) : 'Đã kết thúc') + '</span></div><h2 class="hd-q">' + own(it.q) + '</h2>' + (it.kind === 'hoi' && who(it) ? '<p class="nh-mut">' + who(it) + '</p>' : ''); }
  function show() {
    var it = cur, d = it.kind === 'do', m = it.me;
    if (it.kind === 'hoi' && (it.qs || it.secret) && (it.res || !it.open || m && m.pick)) return it.counts && !it.qs ? result() : fin();
    if (it.counts && !it.qs) return result();
    if (it.need && it.open && !it.own && Object.keys(it.fit || {}).some(function (k) { return it.fit[k] !== 'ok'; })) return gate();
    if (!d && !it.own && promised !== it.id) return hua();
    if (it.qs) return run();
    if (d) screen('item', '<div class="nh-card">' + head(it) + '<p class="hd-pay">' + (it.left ? 'Đúng nhận <b>' + it.pay + ' Hạt</b>, còn ' + it.left + '/' + it.slots + ' suất' : 'Quỹ thưởng đã trao hết, bạn vẫn chơi thử được') + '</p><p class="nh-mut">Có ' + it.n + ' phương án. Từ lúc bấm bắt đầu, bạn có ' + it.secs + ' giây và chỉ trả lời một lần.</p><div class="nh-row" style="margin-top:14px"><button class="nh-btn g big" data-nh="go">Bắt đầu</button><button class="nh-btn" data-nh="share">Rủ người khác cùng chơi</button></div></div>');
    else screen('item', '<div class="nh-card">' + head(it) + '<div class="hd-opts">' + it.opts.map(function (o, i) { return '<button class="hd-o" data-nh="sel" data-v="' + (i + 1) + '" aria-pressed="false">' + own(o) + '</button>'; }).join('') + '</div><form data-f="hoi" style="margin-top:12px"><label class="hd-l" for="hd-why">Vì sao bạn chọn vậy? (không bắt buộc, không hiện tên bạn)</label><input id="hd-why" maxlength="140" autocomplete="off" placeholder="Một câu ngắn thôi cũng được"><div class="nh-row" style="margin-top:12px"><button class="nh-btn g big" id="hd-send" disabled>' + (it.secret ? 'Gửi' : 'Gửi và xem kết quả') + '</button></div></form></div>');
  }
  // ---------------------------------------------------------------- xác nhận vị trí, tuổi, nghề
  /* Khảo sát chọn người (GM-126): chỉ hỏi đúng điều khảo sát này cần. Máy chủ quyết định, app chỉ hiện. Đã có một điều không hợp thì thôi, không hỏi tiếp. */
  var geoBad = '', mine = null, nho = null; /* nho: đang chọn người nhờ xác nhận nghề mới {job, l: danh sách, on: [id], max, days} */
  function jobSel() { return '<select id="hd-job" aria-label="' + esc(L('Nghề nghiệp', 'Job')) + '"><option value="">' + esc(L('Chọn nghề của bạn', 'Choose your job')) + '</option>' + K.JOBS.map(function (k) { return '<option value="' + k + '">' + esc(K.job(k)) + '</option>'; }).join('') + '</select>'; }
  function ask3(k) {
    var b = function (a, t) { return '<button class="nh-btn g" data-nh="' + a + '">' + esc(t) + '</button>'; };
    if (k === 'area') return (geoBad ? '<p class="hd-bad" role="alert">' + esc(geoBad) + '</p>' : '') + '<div class="nh-row">' + b('geo', mine && mine.area ? L('Xác nhận lại vị trí', 'Check my location again') : L('Xác nhận vị trí', 'Confirm my location')) + '</div><small>' + esc(L('App chỉ lưu tên khu vực, không lưu tọa độ. Vị trí có giá trị trong 30 phút.', 'The app keeps only the name of the area, never your coordinates. It is valid for 30 minutes.')) + '</small>';
    if (k === 'ages') return '<div class="nh-row"><input id="hd-born" type="number" inputmode="numeric" min="1920" max="' + new Date().getFullYear() + '" placeholder="' + esc(L('Năm sinh', 'Year of birth')) + '" aria-label="' + esc(L('Năm sinh', 'Year of birth')) + '">' + b('born', L('Xác nhận', 'Confirm')) + '</div><small>' + esc(L('Bạn điền năm sinh thật nhé. Sau này chỉ sửa được một lần.', 'Please enter your real year of birth. You can correct it only once.')) + '</small>';
    return '<div class="nh-row">' + jobSel() + b('job', L('Xác nhận', 'Confirm')) + '</div><small>' + esc(L('Bạn chọn đúng nghề đang làm nhé. Nghề chỉ tự chọn được một lần, sau này muốn đổi thì cần người quen xác nhận.', 'Please choose your real job. You can choose it yourself only once. To change it later, people you know must confirm it.')) + '</small>';
  }
  function row3(ic, t, s, c, x) { return '<div class="hd-dk ' + c + '"><b>' + ic + ' ' + esc(t) + '</b>' + (s ? '<p>' + esc(s) + '</p>' : '') + (x || '') + '</div>'; }
  async function gate() {
    var it = cur, n = it.need, f = it.fit, my = gen, no = Object.keys(f).some(function (k) { return f[k] === 'no'; });
    if (f.area === 'no') { try { mine = await api('GET', '/facts'); } catch (e) { mine = null; } if (my !== gen || !u || cur !== it) return; }
    var W = {
      area: ['📍', L('Đang ở {a}', 'In {a} right now', { a: n.area && K.area(n.area) }), { ok: L('Đã xác nhận: bạn đang ở đây.', 'Confirmed: you are here.'), no: mine && mine.area ? L('Bạn đang ở {x}, không ở {a}, nên chưa vào được khảo sát này.', 'You are in {x}, not in {a}, so you cannot take this survey.', { x: K.area(mine.area), a: n.area && K.area(n.area) }) : L('Bạn đang không ở {a}, nên chưa vào được khảo sát này.', 'You are not in {a}, so you cannot take this survey.', { a: n.area && K.area(n.area) }), need: L('Bạn cần mở vị trí để app biết bạn đang ở đúng khu vực.', 'Please turn on location so the app can check that you are in the right area.') }],
      ages: ['🎂', L('{a} tuổi', 'Age {a}', { a: n.ages && K.ages(n.ages) }), { ok: L('Đã xác nhận: tuổi của bạn hợp.', 'Confirmed: your age fits.'), no: L('Tuổi bạn đã xác nhận không nằm trong nhóm này.', 'The age you confirmed is not in this group.'), wait: L('Bạn vừa sửa năm sinh, sau 30 ngày mới vào được khảo sát cần tuổi.', 'You just changed your year of birth. Surveys that need an age open for you after 30 days.') }],
      jobs: ['💼', n.jobs && K.jobs(n.jobs), { ok: L('Đã xác nhận: nghề của bạn hợp.', 'Confirmed: your job fits.'), no: L('Nghề bạn đã xác nhận không nằm trong nhóm này.', 'The job you confirmed is not in this group.'), wait: L('Bạn vừa đổi nghề, sau 7 ngày mới vào được khảo sát cần nghề.', 'You just changed your job. Surveys that need a job open for you after 7 days.') }]
    };
    screen('need', '<div class="nh-card">' + head(it) + '</div><div class="nh-card"><h3>' + esc(no ? L('Khảo sát này cần người khác', 'This survey needs someone else') : L('Khảo sát này cần đúng người', 'This survey needs the right people')) + '</h3><p class="nh-mut">' + esc(no ? L('Người tạo khảo sát chỉ hỏi những người dưới đây. Còn nhiều khảo sát khác đang chờ bạn.', 'The person asking only wants the people below. Many other surveys are waiting for you.') : L('Bạn xác nhận một lần, chỉ những điều khảo sát này cần. Người tạo khảo sát không thấy tên bạn.', 'Confirm once, and only what this survey needs. The person asking never sees your name.')) + '</p>' +
      ['area', 'ages', 'jobs'].filter(function (k) { return f[k]; }).map(function (k) { var w = W[k]; return row3(w[0], w[1], w[2][f[k]], f[k], f[k] === 'need' && !no || k === 'area' && f[k] === 'no' ? ask3(k) : ''); }).join('') +
      '<div class="nh-row" style="margin-top:14px"><button class="nh-btn' + (no ? ' g' : '') + '" data-nh="next">' + esc(L('Xem khảo sát khác', 'See another survey')) + '</button></div></div>');
  }
  /* Nghề chỉ tự chọn một lần. Lần sau: chọn nghề mới, nhờ người quen, đủ người xác nhận thì đổi. */
  function doi() {
    var m = mine, b = function (a, t, c) { return '<button class="nh-btn ' + (c === undefined ? 'g' : c) + '" data-nh="' + a + '">' + esc(t) + '</button>'; };
    if (m.jobNew) return '<p><b>' + esc(L('Đang chờ đổi sang: {j}', 'Waiting to change to: {j}', { j: K.job(m.jobNew.job) })) + '</b></p><p>' + esc(L('Đã có {n} trong {k} người xác nhận. Lời nhờ có giá trị tới ngày {d}.', '{n} of {k} people have confirmed. The request is open until {d}.', { n: m.jobNew.yes, k: m.need, d: day(m.jobNew.to) })) + '</p><div class="nh-row">' + b('doithoi', L('Thôi đổi nghề', 'Cancel the change'), '') + '</div>';
    if (m.jobFrom) return '<small>' + esc(L('Đổi được từ ngày {d}.', 'You can change it from {d}.', { d: day(m.jobFrom) })) + '</small>';
    var why = '<small>' + esc(L('Bạn đã dùng lượt tự chọn. Lần này cần {k} người quen xác nhận, sau đó 7 ngày mới vào được khảo sát cần nghề.', 'You have used your one free choice. This time {k} people you know must confirm. Surveys that need a job open for you 7 days after that.', { k: m.need })) + '</small>';
    if (!nho) return '<details' + (m.job ? '' : ' open') + '><summary>' + esc(m.job ? L('Tôi đã đổi nghề', 'I have a new job') : L('Khai lại nghề nghiệp', 'Add my job again')) + '</summary>' + why + '<div class="nh-row">' + jobSel() + b('doi', L('Chọn người xác nhận', 'Choose who confirms')) + '</div></details>';
    if (nho.l.length < m.need) return '<p class="hd-bad" role="alert">' + esc(L('Bạn cần ít nhất {k} người trong mục Bạn bè hoặc Đồng nghiệp, đã kết nối từ {d} ngày trở lên. Hiện có {n} người.', 'You need at least {k} people in Friends or Colleagues, connected for {d} days or more. You have {n} now.', { k: m.need, d: nho.days, n: nho.l.length })) + '</p><div class="nh-row">' + b('doilui', L('Đóng', 'Close'), '') + '</div>';
    return '<p><b>' + esc(L('Nghề mới: {j}', 'New job: {j}', { j: K.job(nho.job) })) + '</b></p><p>' + esc(L('Chọn từ {k} tới {m} người biết rõ công việc của bạn. Họ sẽ thấy tên bạn và nghề mới.', 'Choose {k} to {m} people who know your work. They will see your name and your new job.', { k: m.need, m: nho.max })) + '</p><div class="nh-row hd-ai">' +
      nho.l.map(function (p) { var o = nho.on.indexOf(p.id) >= 0; return '<button class="nh-chip' + (o ? ' on' : '') + '" data-nh="ai" data-v="' + p.id + '" aria-pressed="' + o + '" translate="no">' + esc(p.name) + '</button>'; }).join('') +
      '</div><div class="nh-row"><button class="nh-btn g" data-nh="nhogui"' + (nho.on.length < m.need ? ' disabled' : '') + '>' + esc(L('Gửi lời nhờ', 'Send the request')) + '</button>' + b('doilui', L('Đóng', 'Close'), '') + '</div>';
  }
  async function doiAsk() {
    var k = u.$('#hd-job').value, my = gen; if (!k) { u.toast(L('Bạn chưa chọn nghề nghiệp', 'Please choose a job')); return; }
    if (k === mine.job) { u.toast(L('Bạn đang để đúng nghề này rồi.', 'This is already your job.')); return; }
    try { var r = await api('GET', '/facts/people'); if (my !== gen || !u) return; nho = { job: k, l: r.items, on: [], max: r.max, days: r.days }; factsDraw(true); } catch (e) { if (my === gen && u) u.toast(e.message); }
  }
  /* Người quen nhờ mình xác nhận nghề của họ */
  function giup() {
    return (mine.asks || []).map(function (a) {
      return '<div class="nh-card"><h3><span translate="no">' + esc(a.user.name) + '</span></h3><p>' + esc(L('Nhờ bạn xác nhận nghề nghiệp mới:', 'Asks you to confirm their new job:')) + ' <b>' + esc(K.job(a.job)) + '</b></p><p class="nh-mut">' + esc(L('Bạn biết chắc thì mới bấm đúng nhé. Nếu bạn chọn không, app không báo cho người nhờ.', 'Tap “yes” only if you are sure. If you say no, the app does not tell them.')) + '</p><div class="nh-row" style="margin-top:12px"><button class="nh-btn" data-nh="dung" data-v="' + a.id + '">' + esc(L('Đúng, người này làm nghề đó', 'Yes, that is their job')) + '</button><button class="nh-btn" data-nh="khong" data-v="' + a.id + '">' + esc(L('Không đúng hoặc tôi không rõ', 'No, or I am not sure')) + '</button></div></div>';
    }).join('');
  }
  /* Màn Thông tin của tôi (GM-127) */
  async function facts() {
    var my = ++gen; geoBad = ''; nho = null; busy();
    try { mine = await api('GET', '/facts'); if (my === gen && u) factsDraw(); } catch (e) { if (my === gen && u) { if (!A.token()) { after = 'toi'; login(); } else oops(e); } }
  }
  function day(t) { return new Date(t).toLocaleDateString(NGU.loc); }
  function factsDraw(keep) {
    var m = mine, lock = m.wipedTo ? L('Bạn đã xóa thông tin này. Từ ngày {d} bạn xác nhận lại được.', 'You deleted this. You can confirm it again from {d}.', { d: day(m.wipedTo) }) : '';
    var y = keep && u.$('.nh-scroll') ? u.$('.nh-scroll').scrollTop : 0;
    screen('facts', giup() + '<div class="nh-card"><h3>' + esc(L('Thông tin của tôi', 'My details')) + '</h3><p class="nh-mut">' + esc(L('Dùng để biết bạn hợp với khảo sát nào. Chỉ bạn thấy. Người tạo khảo sát chỉ thấy kết quả chung và theo nhóm từ 10 người, không thấy tên bạn.', 'Used to find the surveys that fit you. Only you can see this. People who ask see overall results and groups of 10 or more, never your name.')) + '</p>' +
      row3('📍', L('Khu vực đang ở', 'Where I am'), m.area ? K.area(m.area) : L('Chưa xác nhận', 'Not confirmed'), m.area ? 'ok' : '', ask3('area')) +
      row3('🎂', L('Năm sinh', 'Year of birth'), m.born ? String(m.born) : lock || L('Chưa xác nhận', 'Not confirmed'), m.born ? 'ok' : '', m.born ? m.bornLeft ? '<details><summary>' + esc(L('Tôi điền nhầm', 'I made a mistake')) + '</summary>' + ask3('ages') + '</details>' : '<small>' + esc(L('Đã sửa một lần nên không sửa được nữa.', 'Already corrected once, so it cannot be changed.')) + '</small>' : lock ? '' : ask3('ages')) +
      row3('💼', L('Nghề nghiệp', 'Job'), m.job ? K.job(m.job) : lock || L('Chưa xác nhận', 'Not confirmed'), m.job ? 'ok' : '', !m.job && lock ? '' : m.jobUsed ? doi() : ask3('jobs')) +
      (m.born || m.job || m.area ? '<div class="nh-row" style="margin-top:14px"><button class="nh-btn r" data-nh="wipe">' + esc(L('Xóa thông tin này', 'Delete these details')) + '</button></div>' : '') + '</div><p class="nh-mut hd-ng">' + esc(L('Ranh giới khu vực:', 'Area boundaries:')) + ' <span translate="no">© OpenStreetMap contributors (ODbL), VNSDI, FAO, UN OCHA (CC BY 3.0 IGO), Natural Earth</span></p>', L('Thông tin của tôi', 'My details'));
    if (y) u.$('.nh-scroll').scrollTop = y;
  }
  /* Gửi một điều đã xác nhận, xong thì vẽ lại màn đang mở */
  async function fact(p, body, say) {
    var my = gen, v = view, b = u.el.querySelectorAll('.hd-dk button,[data-nh=dung],[data-nh=khong]'); b.forEach(function (x) { x.disabled = true; });
    try {
      mine = await api('POST', '/facts/' + p, body || {}); if (my !== gen || !u) return; geoBad = ''; nho = null;
      if (v === 'facts') { factsDraw(true); if (p !== 'wipe') u.toast(say || L('Đã xác nhận.', 'Confirmed.')); return; }
      var r = await api('GET', '/' + cur.id); if (my !== gen || !u) return; cur = r; sel = 0; show();
    } catch (e) { if (my !== gen || !u) return; if (p === 'area') { geoBad = e.message; redraw(); } else { u.toast(e.message); b.forEach(function (x) { x.disabled = false; }); } }
  }
  function redraw() { if (view === 'facts') factsDraw(); else if (view === 'need') gate(); }
  function geo(b) {
    var my = gen, t = b.textContent; b.disabled = true; b.textContent = L('Đang tìm vị trí…', 'Finding your location…');
    var bad = function (e) {
      if (my !== gen || !u) return;
      geoBad = !navigator.geolocation ? L('Trình duyệt này không có định vị. Bạn mở app trên điện thoại nhé.', 'This browser has no location. Please open the app on your phone.') : e.code === 1 ? L('Máy đang chặn vị trí. Bạn mở cài đặt của trình duyệt hoặc điện thoại, mục Vị trí, cho phép Zoyume rồi bấm lại.', 'Location is blocked. Open your browser or phone settings, go to Location, allow Zoyume, then tap again.') : L('Chưa tìm thấy vị trí. Bạn bật định vị trên điện thoại, ra chỗ thoáng rồi bấm lại nhé.', 'Could not find your location. Turn on location on your phone, move to an open spot, then tap again.');
      b.textContent = t; redraw();
    };
    if (!navigator.geolocation) return bad({});
    navigator.geolocation.getCurrentPosition(function (g) { if (my === gen && u) fact('area', { la: g.coords.latitude, lo: g.coords.longitude, acc: g.coords.accuracy }); }, bad, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  }
  function bornAsk() {
    var y = +u.$('#hd-born').value, now = new Date().getFullYear(); if (!(y >= now - 110 && y <= now - 5)) { u.toast(L('Năm sinh chưa đúng', 'That year of birth is not right')); u.$('#hd-born').focus(); return; }
    u.ask(L('Bạn sinh năm {y}, năm nay {n} tuổi, đúng không? Sau này chỉ sửa được một lần.', 'You were born in {y} and turn {n} this year, right? You can correct this only once.', { y: y, n: now - y }), L('Đúng rồi', 'That is right'), function () { fact('born', { born: y }); }, L('Sửa lại', 'Change it'));
  }
  function jobAsk() {
    var k = u.$('#hd-job').value; if (!k) { u.toast(L('Bạn chưa chọn nghề nghiệp', 'Please choose a job')); return; }
    u.ask(L('Nghề của bạn là “{j}”, đúng không? Bạn chỉ được tự chọn một lần, sau này muốn đổi thì cần người quen xác nhận.', 'Your job is “{j}”, right? You can choose it yourself only once. To change it later, people you know must confirm it.', { j: K.job(k) }), L('Đúng rồi', 'That is right'), function () { fact('job', { job: k }); }, L('Sửa lại', 'Change it'));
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
  // ---------------------------------------------------------------- lời hứa và khảo sát nhiều câu
  var promised = '', picks = null, pos = 0, by = '', gr = {};
  /* GM-128, người dùng chọn 30/12/2026: đủ điều kiện rồi thì hứa trả lời chân thành, bấm bắt đầu mới thấy câu hỏi */
  function hua() {
    var it = cur, n = it.n || 1;
    screen('hua', '<div class="nh-card">' + head(it) + '<p class="hd-pay">' + esc(L(n > 1 ? '{n} câu, khoảng {m} phút' : 'Một câu, chưa tới một phút', n > 1 ? '{n} questions, about {m} min' : 'One question, under a minute', { n: n, m: Math.max(1, Math.round(n / 4)) })) + (it.sayGold ? ' · <b>+' + it.sayGold + ' Hạt</b>' : '') + '</p></div>' +
      '<div class="hd-hua"><h3>' + esc(L('Bạn hứa trả lời bằng sự chân thành chứ?', 'Do you promise to answer sincerely?')) + '</h3><p>' + esc(L('Mỗi câu trả lời thật giúp làm ra một món tốt hơn.', 'Every honest answer helps make something better.')) + '</p></div>' +
      '<button class="nh-btn g big hd-w100" data-nh="hua">' + esc(L('Mình hứa, bắt đầu', 'I promise, start')) + '</button><button class="nh-btn big hd-w100" data-nh="sau">' + esc(L('Để lúc khác', 'Maybe later')) + '</button>' +
      '<p class="nh-mut" style="text-align:center">' + esc((it.secret ? L('Chỉ người tạo khảo sát xem được kết quả.', 'Only the person asking can see the results.') : L('Trả lời xong bạn xem được kết quả chung.', 'You will see the overall results after answering.')) + ' ' + L('Người tạo không thấy tên bạn. Kết quả chia theo tuổi, nghề, khu vực chỉ hiện khi nhóm có từ 10 người.', 'The person asking never sees your name. Results by age, job or area appear only for groups of 10 or more.')) + '</p>');
  }
  /* Bấm gửi thì hiện lời nhắn này, bấm OK mới gửi thật */
  function honest(fn) { u.ask(L('Mình là người trung thực. Mình tin người trung thực sẽ thành công.', 'I am an honest person. I believe honest people succeed.'), 'OK', fn, L('Xem lại câu trả lời', 'Check my answers')); }
  function pic(x) { return x.img ? '<img class="hd-anh" src="' + esc(x.img.indexOf('/v1/') === 0 ? A.base + x.img : x.img) + '" alt="">' : ''; }
  function has(i) { var x = cur.qs[i], p = picks[i]; return x.t === 'text' || p.length > 0; }
  function run() {
    var it = cur, l = it.qs; if (!picks) { picks = l.map(function (x) { return x.t === 'text' ? '' : []; }); pos = 0; }
    var x = l[pos], last = pos === l.length - 1;
    screen('run', '<div class="nh-card"><div class="hd-tien" role="progressbar" aria-valuemin="1" aria-valuemax="' + l.length + '" aria-valuenow="' + (pos + 1) + '"><i style="width:' + (pos + 1) / l.length * 100 + '%"></i></div><p class="nh-mut">' + esc(L('Câu {a} trong {b}', 'Question {a} of {b}', { a: pos + 1, b: l.length })) + '</p><h2 class="hd-q">' + own(x.q) + '</h2>' + pic(x) +
      (x.t === 'text' ? '<textarea id="hd-viet" rows="4" maxlength="200" aria-label="' + esc(L('Câu trả lời của bạn', 'Your answer')) + '" placeholder="' + esc(L('Viết thật lòng, vài chữ cũng được. Có thể bỏ trống.', 'Be honest, a few words is fine. You can leave this empty.')) + '">' + esc(picks[pos]) + '</textarea>'
        : (x.t === 'many' ? '<p class="nh-mut">' + esc(L('Chọn một hoặc nhiều ý', 'Choose one or more')) + '</p>' : '') + '<div class="hd-opts">' + x.opts.map(function (o, i) { var on = picks[pos].indexOf(i + 1) >= 0; return '<button class="hd-o' + (on ? ' on' : '') + '" data-nh="chon" data-v="' + (i + 1) + '" aria-pressed="' + on + '">' + own(o) + '</button>'; }).join('') + '</div>') +
      '<div class="nh-row" style="margin-top:16px">' + (pos ? '<button class="nh-btn" data-nh="truoc">' + esc(L('Câu trước', 'Previous')) + '</button>' : '') + '<button class="nh-btn g big" id="hd-send" data-nh="tiep"' + (has(pos) ? '' : ' disabled') + '>' + esc(last ? L('Gửi', 'Send') : L('Câu tiếp', 'Next')) + '</button></div></div>');
  }
  function keep() { var t = u.$('#hd-viet'); if (t) picks[pos] = t.value.trim(); }
  function step(d) { keep(); if (d > 0 && !has(pos)) return; if (d > 0 && pos === cur.qs.length - 1) return honest(function () { answer(1); }); pos += d; run(); u.$('.nh-scroll').scrollTop = 0; }
  function chon(b, v) { var l = picks[pos], i = l.indexOf(v); if (cur.qs[pos].t === 'many') { if (i < 0) l.push(v); else l.splice(i, 1); } else picks[pos] = [v]; u.el.querySelectorAll('[data-nh=chon]').forEach(function (x) { press(x, picks[pos].indexOf(+x.dataset.v) >= 0); }); u.$('#hd-send').disabled = !has(pos); }
  function out() { if (ret) u.close(); else list(); }
  function runBack() { keep(); if (pos) return step(-1); if (!picks.some(function (p) { return p.length; })) return out(); u.ask(L('Thoát ra thì các câu bạn vừa trả lời sẽ mất.', 'If you leave, the answers you just gave will be lost.'), L('Thoát ra', 'Leave'), out); }
  /* Màn sau khi trả lời, hoặc kết quả của khảo sát nhiều câu */
  function fin(fresh) {
    var it = cur, m = it.me && it.me.pick ? it.me : null, h = '', see = it.res;
    if (m) h = '<div class="hd-res ok"><b>' + esc(L('Cảm ơn bạn đã trả lời chân thành!', 'Thank you for your sincere answers!')) + '</b>' + (m.gold ? '<span>+' + m.gold + ' Hạt</span>' : fresh ? '<span>Hôm nay bạn đã nhận đủ Hạt khảo sát</span>' : '') + '</div>';
    if (!see) h += '<p class="hd-note">' + esc(m || it.open ? L('Kết quả của khảo sát này chỉ người tạo xem được.', 'Only the person who asked can see the results.') : L('Khảo sát này đã kết thúc. Kết quả chỉ người tạo xem được.', 'This survey has ended. Only the person who asked can see the results.')) + '</p>';
    screen('item', '<div class="nh-card">' + head(it) + h + '<p class="nh-mut">' + dem(it) + '</p>' + tail(it, m) + '</div>' + (see ? chia(it) + '<div id="hd-kq">' + all(it) + '</div>' : ''));
    if (by) nhom(by);
  }
  function bars(opts, counts, n, p) { return '<div class="hd-bars">' + opts.map(function (o, i) { var c = n ? Math.round(counts[i] / n * 100) : 0, me = p && p.indexOf(i + 1) >= 0; return '<div class="hd-b' + (me ? ' me' : '') + '"><i style="width:' + c + '%"></i><span>' + own(o) + (me ? ' (bạn chọn)' : '') + '</span><b>' + c + '%</b></div>'; }).join('') + '</div>'; }
  function all(it) {
    var p = it.me && it.me.picks;
    return it.qs.map(function (x, i) { var r = it.res[i]; return '<div class="nh-card"><h3>' + (i + 1) + '. ' + own(x.q) + '</h3>' + pic(x) + (x.t === 'text' ? r.texts.length ? r.texts.map(function (t) { return '<div class="hd-w">' + own(t) + '</div>'; }).join('') : '<p class="nh-mut">' + esc(L('Chưa có ai viết câu này.', 'Nobody has written an answer here yet.')) + '</p>' : (x.t === 'many' ? '<p class="nh-mut">' + esc(L('Mỗi người chọn được nhiều ý nên cộng lại có thể hơn 100%.', 'People could choose several, so the total can be over 100%.')) + '</p>' : '') + bars(x.opts, r.counts, it.tries, p && p[i])) + '</div>'; }).join('');
  }
  /* Người tạo xem kết quả theo nhóm. Máy chủ giấu nhóm dưới 10 người. */
  function chia(it) { return !it.own ? '' : '<div class="nh-card"><h3>' + esc(L('Xem kết quả theo', 'See results by')) + '</h3><div class="nh-row">' + [['', L('Tất cả', 'All')], ['ages', L('Lứa tuổi', 'Age group')], ['jobs', L('Nghề nghiệp', 'Job')], ['area', L('Khu vực', 'Area')]].map(function (t) { return chip('chia', t[0], esc(t[1]), by === t[0]); }).join('') + '</div></div>'; }
  async function nhom(k) {
    var it = cur, my = gen, el = u.$('#hd-kq'); by = k; u.el.querySelectorAll('[data-nh=chia]').forEach(function (x) { press(x, x.dataset.v === k); }); if (!el) return;
    if (!k) { el.innerHTML = it.qs ? all(it) : ''; return; }
    el.innerHTML = '<p class="hd-mid">Đang tải…</p>'; var r;
    try { r = await api('GET', '/' + it.id + '/groups?by=' + k); } catch (e) { if (my === gen && u && by === k) el.innerHTML = '<p class="hd-mid">' + esc(e.message) + '</p>'; return; }
    if (my !== gen || !u || by !== k) return;
    var nm = function (g) { return k === 'ages' ? +g ? K.age(+g) : L('Dưới 18', 'Under 18') : k === 'jobs' ? K.job(g) : K.area(g); }, l = it.qs || [{ q: it.q, opts: it.opts, t: 'one' }];
    el.innerHTML = '<p class="nh-mut" style="padding:0 6px">' + esc(!r.groups.length ? L('Chưa có nhóm nào đủ 10 người. App giấu nhóm nhỏ để không ai bị đoán ra. Hiện có {n} người trả lời.', 'No group has 10 people yet. Small groups are hidden so nobody can be identified. {n} people have answered so far.', { n: num(r.total) }) : L('Tính trên {n} người trả lời đầu tiên, cập nhật sau mỗi 10 người.', 'Based on the first {n} people, updated after every 10 answers.', { n: num(r.used) }) + (r.hid ? ' ' + L('Không hiện {n} người vì nhóm quá nhỏ hoặc họ chưa xác nhận.', 'Not shown: {n} (group too small, or details not confirmed).', { n: num(r.hid) }) : '')) + '</p>' +
      (r.groups.length ? l.map(function (x, i) { return x.t === 'text' ? '' : '<div class="nh-card"><h3>' + (it.qs ? i + 1 + '. ' : '') + own(x.q) + '</h3><div class="hd-bang"><table><thead><tr><th></th>' + r.groups.map(function (g) { return '<th scope="col">' + esc(nm(g.k)) + '<small>' + esc(L('{n} người', '{n} people', { n: num(g.n) })) + '</small></th>'; }).join('') + '</tr></thead><tbody>' + x.opts.map(function (o, j) { return '<tr><th scope="row">' + own(o) + '</th>' + r.groups.map(function (g) { var c = Math.round(g.counts[i][j] / g.n * 100); return '<td style="--w:' + c + '%">' + c + '%</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></div>'; }).join('') : '');
  }
  async function answer(p, why) {
    if (!cur || cur.lock) return; cur.lock = true; stop(); var my = gen, b = u.el.querySelectorAll('.hd-o,#hd-send'); b.forEach(function (x) { x.disabled = true; });
    try { var r = await api('POST', '/' + cur.id + '/answer', cur.qs ? { picks: picks } : { pick: p, why: why }); if (my !== gen || !u) return; cur = r; opened = null; if (r.counts && !r.qs) result(true); else fin(true); if (r.me && r.me.gold) gold(true); }
    catch (e) { if (my !== gen || !u) return; cur.lock = false; opened = null; u.toast(e.message); b.forEach(function (x) { x.disabled = false; }); if (cur.need) recheck(); }
  }
  /* Vị trí chỉ có giá trị 30 phút: để lâu quá thì hiện lại phần xác nhận */
  async function recheck() { var my = gen; try { var r = await api('GET', '/' + cur.id); if (my !== gen || !u) return; if (Object.keys(r.fit || {}).some(function (k) { return r.fit[k] !== 'ok'; })) { cur = r; sel = 0; show(); } } catch (e) {} }
  function dem(it) { return it.kind === 'hoi' && it.slots ? esc(L('{n} trong {k} người đã trả lời', '{n} of {k} people have answered', { n: num(it.tries), k: num(it.slots) })) : num(it.tries) + ' người trả lời'; }
  /* Khảo sát của tôi trả bằng Hạt Vàng: đã dùng bao nhiêu, gia hạn, thêm người */
  function them(it) {
    if (!it.own || it.coin !== 'vang') return '';
    var m = it.more, b = function (a, n, t) { return '<button class="nh-chip" data-nh="' + a + '" data-v="' + n + '">' + esc(t) + '</button>'; };
    return '<p class="nh-mut" style="margin-top:14px!important">' + esc(L('Đã dùng {a} Hạt Vàng cho {n} người trả lời.', '{a} Gold Seeds used for {n} answers.', { a: num(it.used), n: num(it.slots - it.left) })) + '</p>' + (!m ? '' :
      (m.days.length ? '<div class="hd-l">' + esc(L('Gia hạn, không mất thêm Hạt Vàng', 'Extend the time, no extra Gold Seeds')) + '</div><div class="nh-row">' + m.days.map(function (n) { return b('giahan', n, L('Thêm {n} ngày', '{n} more days', { n: n })); }).join('') + '</div>' : '') +
      (m.add.length ? '<div class="hd-l">' + esc(L('Hỏi thêm người', 'Ask more people')) + '</div><div class="nh-row">' + m.add.map(function (n, i) { return b('themnguoi', n, L('Thêm {n} người, {t} Hạt Vàng', '{n} more people, {t} Gold Seeds', { n: num(n), t: num(m.cost[i]) })); }).join('') + '</div>' : ''));
  }
  async function giaHan(body) {
    var my = gen; u.el.querySelectorAll('[data-nh=giahan],[data-nh=themnguoi]').forEach(function (x) { x.disabled = true; });
    try { var r = await api('POST', '/' + cur.id + '/more', body); if (my !== gen || !u) return; cur = r; result(); u.toast(body.days ? L('Đã gia hạn khảo sát.', 'Survey extended.') : L('Đã thêm người trả lời.', 'More people added.')); } catch (e) { if (my !== gen || !u) return; u.toast(e.message); u.el.querySelectorAll('[data-nh=giahan],[data-nh=themnguoi]').forEach(function (x) { x.disabled = false; }); }
  }
  function tail(it, m) {
    var d = it.kind === 'do';
    return '<div class="nh-row" style="margin-top:12px">' + (it.own ? '' : '<button class="nh-btn g" data-nh="next">' + (d ? 'Câu tiếp theo' : esc(L('Xem khảo sát khác', 'See another survey'))) + '</button>') + (it.think && m ? '<button class="nh-btn" data-nh="map">🧭 Bản đồ suy nghĩ của tôi</button>' : '') + (it.open ? '<button class="nh-btn" data-nh="share">Gửi link</button>' : '') + (m && !it.own ? '<button class="nh-btn" data-nh="like"' + (m.liked ? ' disabled' : '') + '>👍 ' + (m.liked ? 'Đã thích' : 'Câu hay') + '</button><button class="nh-btn" data-nh="report"' + (m.reported ? ' disabled' : '') + '>' + (m.reported ? 'Đã báo' : d ? 'Báo câu sai' : 'Báo không phù hợp') + '</button>' : '') + (it.own && it.open ? '<button class="nh-btn r" data-nh="close">Kết thúc sớm</button>' : '') + '</div>' + them(it) +
      (it.open && it.own ? '<h3 style="margin-top:16px!important">Gửi thẳng vào nhóm chat Zoyume</h3><div class="nh-row">' + A.CIRCLES.filter(function (c) { return c.k !== 'self' && c.k !== 'world'; }).map(function (c) { return chip('ring', c.k, c.ic + ' ' + c.n, 0); }).join('') + '</div>' : '');
  }
  function result(fresh) {
    var it = cur, d = it.kind === 'do', m = it.me && it.me.pick ? it.me : null, tot = it.counts.reduce(function (a, b) { return a + b; }, 0), pc = function (n) { return tot ? Math.round(n / tot * 100) : 0; }, h = '';
    if (m && d) h = '<div class="hd-res ' + (m.ok ? 'ok' : 'no') + '"><b>' + (m.ok ? 'Đúng rồi!' : m.pick < 0 ? 'Hết giờ' : 'Chưa đúng') + '</b>' + (m.gold ? '<span>+' + m.gold + ' Hạt</span>' : m.ok ? '<span>Quỹ thưởng của câu này đã trao hết</span>' : '') + '</div>';
    else if (m) h = '<div class="hd-res ok"><b>' + (tot < 2 ? 'Bạn là người trả lời đầu tiên' : it.counts[m.pick - 1] > 1 ? num(it.counts[m.pick - 1] - 1) + ' trong ' + num(tot - 1) + ' người nghĩ giống bạn' : 'Chưa có ai khác chọn giống bạn') + '</b>' + (m.gold ? '<span>+' + m.gold + ' Hạt</span>' : fresh ? '<span>Hôm nay bạn đã nhận đủ Hạt khảo sát</span>' : '') + '</div>';
    var w = it.whys || [], mine = m && m.pick; w = w.slice().sort(function (a, b) { return (b.pick === mine) - (a.pick === mine); });
    screen('item', '<div class="nh-card">' + head(it) + h + '<div class="hd-bars">' + it.opts.map(function (o, i) { return '<div class="hd-b' + (d && it.right === i + 1 ? ' right' : '') + (m && m.pick === i + 1 ? ' me' : '') + '"><i style="width:' + pc(it.counts[i]) + '%"></i><span>' + (d && it.right === i + 1 ? '✓ ' : '') + own(o) + (m && m.pick === i + 1 ? ' (bạn chọn)' : '') + '</span><b>' + pc(it.counts[i]) + '%</b></div>'; }).join('') + '</div>' +
      (it.think && m ? '<p class="hd-note">Câu này đã vào Bản đồ suy nghĩ của bạn.</p>' : '') +
      (it.note ? '<p class="hd-note">' + own(it.note) + '</p>' : '') +
      '<p class="nh-mut">' + dem(it) + (d && it.tries ? ' · ' + it.rate + '% đúng' + (it.real && it.real !== it.level ? ' · thực tế là câu ' + LV[it.real].toLowerCase() : '') : '') + (d && it.slots ? ' · đã trao ' + (it.slots - it.left) + '/' + it.slots + ' suất ' + it.pay + ' Hạt' : '') + (it.hide ? ' · câu này bị ẩn vì nhiều người báo chưa đúng' : '') + '</p>' +
      tail(it, m) + '</div>' + (!d ? chia(it) + '<div id="hd-kq"></div>' : '') +
      (!d ? '<div class="nh-card"><h3>Vì sao mọi người chọn vậy</h3>' + (w.length ? w.map(function (x) { return '<div class="hd-w' + (x.pick === mine ? ' me' : '') + '"><small>' + own(it.opts[x.pick - 1]) + (x.me ? ' · bạn' : x.pick === mine ? ' · nghĩ giống bạn' : '') + '</small>' + own(x.t) + '</div>'; }).join('') : '<p class="nh-mut">Chưa có ai viết lý do.</p>') + '</div>' : ''));
  }
  async function next() {
    var id = cur && cur.id, my = ++gen; busy();
    try { var r = await api('GET', '?kind=' + kind + '&tab=new&level=' + (kind === 'do' ? lv : 0)); if (my !== gen || !u) return; var n = r.items.find(function (x) { return x.id !== id && !Object.keys(x.fit || {}).some(function (k) { return x.fit[k] === 'no'; }); }); if (n) item(n.id); else { tab = 'new'; list(); } } catch (e) { if (my === gen && u) oops(e); }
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
    var d = kind === 'do'; form = { level: 1, pay: 10, slots: 5, days: 3, answer: 0, cat: '', area: '', ages: [], jobs: [], secret: false, title: '', qs: [blank()] };
    if (!d) { moTao(); return; }
    var o = ''; for (var i = 0; i < (d ? 4 : 6); i++) o += '<div class="hd-in"' + (i > 3 ? ' hidden' : '') + '>' + (d ? '<button type="button" class="hd-ok" data-nh="ok" data-v="' + (i + 1) + '" aria-pressed="false" aria-label="Phương án ' + AB[i] + ' là đáp án đúng">✓</button>' : '') + '<input data-o maxlength="80" autocomplete="off" aria-label="Phương án ' + AB[i] + '" placeholder="Phương án ' + AB[i] + (i > 1 ? ' (có thể bỏ trống)' : '') + '"></div>';
    var row = function (l, a, vs) { return '<div class="hd-l">' + l + '</div><div class="nh-row">' + vs.map(function (v) { return chip('set', a + ':' + v[0], v[1], form[a] === v[0]); }).join('') + '</div>'; };
    screen('new', '<form data-f="new" class="nh-card"><label class="hd-l" for="hd-q">' + (d ? 'Câu đố của bạn' : 'Bạn muốn hỏi mọi người điều gì?') + '</label><textarea id="hd-q" maxlength="300" rows="3"></textarea><div class="nh-row" style="margin-top:8px"><span class="nh-mut">Gợi ý:</span>' + IDEAS[kind].map(function (t) { return '<button type="button" class="hd-idea" data-nh="idea">' + esc(t) + '</button>'; }).join('') + '</div>' +
      '<div class="hd-l">' + (d ? 'Các phương án, bấm ✓ ở phương án đúng' : 'Các phương án trả lời') + '</div><div class="hd-ins">' + o + '</div>' +
      (d ? '<label class="hd-l" for="hd-note">Giải thích đáp án (không bắt buộc)</label><input id="hd-note" maxlength="300" autocomplete="off">' + row('Độ khó', 'level', [[1, 'Dễ · 30 giây'], [2, 'Vừa · 45 giây'], [3, 'Khó · 60 giây']]) + row('Thưởng cho mỗi người đúng', 'pay', [5, 10, 20, 50, 100].map(function (v) { return [v, v + ' Hạt']; })) + row('Số người được thưởng', 'slots', [3, 5, 10, 20].map(function (v) { return [v, v + ' người']; })) + row('Mở trong', 'days', [[1, '1 ngày'], [3, '3 ngày'], [7, '7 ngày']]) + '<p class="hd-sum" id="hd-sum"></p>'
        : '') +
      '<div class="nh-row" style="margin-top:12px"><button class="nh-btn g big" id="hd-post">' + 'Đăng câu đố' + '</button></div></form>', 'Ra câu đố mới');
    sum();
  }
  // ---- tạo khảo sát: tới 20 câu, chọn một, chọn nhiều hoặc viết tay, mỗi câu một ảnh
  var QT = [['one', 'Chọn một', 'Choose one'], ['many', 'Chọn nhiều', 'Choose several'], ['text', 'Viết câu trả lời', 'Write an answer']];
  function blank() { return { q: '', t: 'one', opts: ['', ''], img: '' }; }
  function createHoi() {
    screen('new', '<form data-f="new"><div class="nh-card" id="hd-ten"></div><div id="hd-qs"></div><div class="nh-row" style="margin:14px 0"><button type="button" class="nh-btn" data-nh="qadd">+ ' + esc(L('Thêm câu hỏi', 'Add a question')) + '</button></div>' +
      '<div class="nh-card"><div class="hd-l">' + esc(L('Ai xem được kết quả?', 'Who can see the results?')) + '</div><div class="nh-row">' + chip('kin', '0', esc(L('Ai trả lời cũng xem được', 'Everyone who answers')), true) + chip('kin', '1', esc(L('Chỉ mình tôi', 'Only me')), false) + '</div><div class="nh-row" style="margin-top:12px"><button type="button" class="nh-chip" data-nh="anon" aria-pressed="false">Giấu tên tôi</button></div></div>' +
      '<div class="nh-card" style="margin-top:14px">' + pickHtml() + '</div><div class="nh-card" style="margin-top:14px"><div id="hd-tt"></div><p class="hd-sum" id="hd-tra" role="status"></p><div id="hd-thu"></div><div class="nh-row" style="margin-top:12px"><button class="nh-btn g big" id="hd-post">' + esc(L('Đăng khảo sát', 'Post survey')) + '</button></div></div></form>', L('Tạo khảo sát mới', 'New survey'));
    payDraw(); qdraw(); needDraw();
  }
  /* Trả bằng Hạt Bạc (Hạt thường đang có trong ví) hay Hạt Vàng. Máy chủ bản cũ chưa có luat.vang thì chỉ có Hạt Bạc. */
  function bacOk() { return !luat.full && !luat.left; }
  function vang() { return form.coin === 'vang'; }
  function setCoin(c) { var l = c === 'vang' ? luat.vang.slots : luat.slots; form.coin = c; form.slots = l[1] || l[0]; form.days = c === 'vang' ? luat.vang.days[1] : 1; }
  function payDraw() {
    var v = luat.vang, g = vang(), hd = function (t) { return '<div class="hd-l">' + esc(t) + '</div>'; }, top = function (l) { return num(l[l.length - 1]); };
    u.$('#hd-tt').innerHTML = (v ? '<h3>' + esc(L('Bạn trả bằng gì?', 'How do you want to pay?')) + '</h3><div class="nh-row">' + (bacOk() ? chip('coin', 'bac', esc(L('Hạt Bạc', 'Silver Seeds')), !g) : '') + (v.full ? '' : chip('coin', 'vang', esc(L('Hạt Vàng', 'Gold Seeds')), g)) + '</div><p class="nh-mut" style="margin-top:8px">' +
      esc(g ? L('Hỏi được tới {n} người, mở tới {d} ngày, gia hạn được tới {m} ngày. Không cần trả lời khảo sát khác trước.', 'Ask up to {n} people, open for up to {d} days, and extend up to {m} days. No need to answer other surveys first.', { n: top(v.slots), d: top(v.days), m: v.max }) : L('Hạt Bạc là Hạt bạn đang có trong ví. Tối đa {n} người, mở {h} giờ, mỗi ngày một khảo sát, không gia hạn.', 'Silver Seeds are the Seeds already in your wallet. Up to {n} people, open for {h} hours, one survey a day, no extension.', { n: top(luat.slots), h: luat.hours })) + '</p>' : '') +
      hd(L('Bạn cần bao nhiêu người trả lời?', 'How many answers do you need?')) + '<div class="nh-row">' + (g ? v.slots : luat.slots).map(function (n) { return chip('songuoi', n, esc(L('{n} người', '{n} people', { n: num(n) })), form.slots === n); }).join('') + '</div>' + '<div id="hd-bac"></div>' +
      (g ? hd(L('Mở trong bao lâu?', 'How long should it stay open?')) + '<div class="nh-row">' + v.days.map(function (n) { return chip('songay', n, esc(L('{n} ngày', '{n} days', { n: n })), form.days === n); }).join('') + '</div>' : '');
    gia();
  }
  function perOne() { return rules ? K.price(rules.price, need(), K.len(form.qs.length), form.qs.filter(function (x) { return x.t === 'text'; }).length) : 0; }
  /* Hỏi càng nhiều càng rẻ, mỗi khoảng người tính riêng rồi cộng lại. Cùng cách tính với volCost() ở máy chủ. */
  function volRows(p, n) { var from = 0; return (luat.vang.vol || [[1e9, 6]]).map(function (v) { var r = { a: from + 1, b: v[0], p: Math.round(p * Math.round(v[1] * 10) / 6), n: Math.max(0, Math.min(n, v[0]) - from) }; from = v[0]; return r; }); }
  function volCost(p, n) { return Math.ceil(volRows(p, n).reduce(function (s, r) { return s + r.p * r.n; }, 0) / 10); }
  function volTable(p, n) {
    var x = u.$('#hd-bac'); if (!x) return; if (!vang() || !p || !luat.vang.vol) { x.innerHTML = ''; return; }
    var d = function (t) { return (t / 10).toLocaleString(NGU.loc, { maximumFractionDigits: 1 }); };
    x.innerHTML = '<div class="hd-l">' + esc(L('Hỏi càng nhiều, giá mỗi người càng rẻ', 'The more people, the cheaper each one')) + '</div><table class="hd-gb"><thead><tr><th scope="col">' + esc(L('Người thứ', 'Person')) + '</th><th scope="col">' + esc(L('Giá mỗi người', 'Price each')) + '</th><th scope="col">' + esc(L('Thành tiền', 'Subtotal')) + '</th></tr></thead><tbody>' +
      volRows(p, n).map(function (r) { return '<tr' + (r.n ? ' class="on"' : '') + '><td>' + esc(L('{a} đến {b}', '{a} to {b}', { a: num(r.a), b: num(r.b) })) + '</td><td>' + d(r.p) + '</td><td>' + (r.n ? d(r.p * r.n) : '') + '</td></tr>'; }).join('') +
      '</tbody><tfoot><tr><td colspan="2">' + esc(L('Tổng cho {n} người', 'Total for {n} people', { n: num(n) })) + '</td><td>' + num(volCost(p, n)) + '</td></tr></tfoot></table><p class="nh-mut">' + esc(L('Mỗi dòng tính riêng rồi cộng lại. Đơn vị là Hạt Vàng.', 'Each row is counted on its own, then added up. All prices are in Gold Seeds.')) + '</p>';
  }
  /* Số Hạt giữ lại lúc đăng, đủ cho số người đã chọn */
  function tra() {
    var x = u.$('#hd-tra'); if (!x) return; var g = vang(), a = g ? perOne() : luat.pay, t = g ? volCost(a, form.slots) : a * form.slots, off = a ? Math.round((1 - t / (a * form.slots)) * 100) : 0, have = g ? luat.vang.have : luat.gold, it = have < t, p = { a: a, n: num(form.slots), t: num(t), g: num(have) }, bad = function (s) { return '<span class="hd-bad">' + esc(s) + '</span>'; }, w = u.$('#hd-thu');
    volTable(a, form.slots);
    w.innerHTML = g && luat.vang.free ? '<div class="nh-row" style="margin-top:12px"><button type="button" class="nh-btn" data-nh="thuvang">' + esc(L('Nhận {n} Hạt Vàng dùng thử', 'Get {n} trial Gold Seeds', { n: num(luat.vang.free) })) + '</button></div>' : '';
    if (g && !a) { x.innerHTML = bad(L('Chưa tải được bảng giá. Bạn thoát ra rồi mở lại nhé.', 'The price list did not load. Please go back and open this again.')); u.$('#hd-post').disabled = true; return; }
    if (off) p.a = (t / form.slots).toLocaleString(NGU.loc, { maximumFractionDigits: 1 });
    p.p = off;
    x.innerHTML = g ? (off ? esc(L('{n} người hết {t} Hạt Vàng, trung bình {a} mỗi người, rẻ hơn {p}%. Bạn đang có {g} Hạt Vàng.', '{n} people cost {t} Gold Seeds, about {a} each, {p}% cheaper. You have {g} Gold Seeds.', p)) : esc(L('{a} Hạt Vàng x {n} người = {t} Hạt Vàng. Bạn đang có {g} Hạt Vàng.', '{a} Gold Seeds x {n} people = {t} Gold Seeds. You have {g} Gold Seeds.', p))) + ' ' + (it ? bad(luat.vang.free ? L('Còn thiếu {k} Hạt Vàng. Bạn nhận Hạt Vàng dùng thử ở dưới nhé.', 'You need {k} more Gold Seeds. Get your trial Gold Seeds below.', { k: num(t - have) }) : L('Còn thiếu {k} Hạt Vàng. Hạt Vàng chưa mở bán, bạn chọn ít người hơn hoặc bớt yêu cầu nhé.', 'You need {k} more Gold Seeds. They are not on sale yet, so choose fewer people or fewer requirements.', { k: num(t - have) })) : esc(L('Bạn chỉ mất Hạt Vàng cho người đã trả lời, phần còn lại được trả về cho bạn.', 'You only pay for people who answer. The rest comes back to you.'))) + (form.slots >= 1000 ? ' ' + esc(L('Khảo sát đông người có thể chưa đủ người trả lời trong thời gian mở.', 'A very large survey may not reach everyone in the time it is open.')) : '')
      : esc(L('{a} Hạt x {n} người = {t} Hạt. Bạn đang có {g} Hạt thưởng.', '{a} Seeds x {n} people = {t} Seeds. You have {g} earned Seeds.', p)) + ' ' + (it ? bad(L('Còn thiếu {k} Hạt. Bạn chọn ít người hơn, hoặc chơi game, chăm cây, trả lời khảo sát để có thêm Hạt nhé.', 'You need {k} more Seeds. Choose fewer people, or play games, care for your tree and answer surveys to earn more.', { k: num(t - have) })) : esc(L('Khảo sát hiện trong {h} giờ, hoặc tới khi đủ người. Hạt chưa dùng tới sẽ được trả lại bạn.', 'The survey stays open for {h} hours, or until enough people answer. Unused Seeds come back to you.', { h: luat.hours })));
    u.$('#hd-post').disabled = it;
  }
  async function thuVang(b) {
    var my = gen; b.disabled = true;
    try { var r = await api('POST', '/try-gold'); if (my !== gen || !u) return; luat = r; tra(); u.toast(L('Bạn đã nhận Hạt Vàng dùng thử.', 'You got your trial Gold Seeds.')); } catch (e) { if (my !== gen || !u) return; u.toast(e.message); b.disabled = false; }
  }
  /* Trước khi tạo: mỗi lần tạo khảo sát thì trả lời 5 khảo sát của người khác. Máy chủ mới là nơi quyết định. */
  var luat = null;
  async function moTao() {
    var my = gen; busy();
    try { luat = await api('GET', '/start'); } catch (e) { if (my === gen && u) { if (!A.token()) { after = 'tao'; login(); } else oops(e); } return; }
    if (my !== gen || !u) return;
    if (luat.vang && form.coin === 'vang') { setCoin('vang'); return createHoi(); }
    var gv = luat.vang && !luat.vang.full ? '<button class="nh-btn big" data-nh="taovang">' + esc(L('Tạo bằng Hạt Vàng', 'Create with Gold Seeds')) + '</button>' : '';
    if (luat.full) { screen('truoc', '<div class="nh-card"><h2 class="hd-q">' + esc(L('Hôm nay bạn đã tạo khảo sát rồi', 'You already created a survey today')) + '</h2><p>' + esc(L('Mỗi ngày bạn tạo được một khảo sát bằng Hạt Bạc, để khảo sát nào cũng được mọi người trả lời kỹ. Ngày mai bạn tạo tiếp nhé.', 'You can create one survey a day with Silver Seeds, so every survey gets careful answers. Come back tomorrow.')) + '</p><div class="nh-row" style="margin-top:14px"><button class="nh-btn g big" data-nh="cuatoi">' + esc(L('Xem khảo sát của tôi', 'See my surveys')) + '</button>' + gv + '</div></div>', L('Tạo khảo sát mới', 'New survey')); return; }
    if (!luat.left) { setCoin('bac'); return createHoi(); }
    var c = luat.first - luat.left;
    screen('truoc', '<div class="nh-card"><h2 class="hd-q">' + esc(L('Trả lời thêm {n} khảo sát rồi tạo nhé', 'Answer {n} more surveys first', { n: luat.left })) + '</h2><div class="hd-tien" role="progressbar" aria-valuemin="0" aria-valuemax="' + luat.first + '" aria-valuenow="' + c + '"><i style="width:' + c / luat.first * 100 + '%"></i></div><p>' + esc(L('Bạn đã trả lời {c} trong {f}. Mỗi lần tạo khảo sát, bạn trả lời {f} khảo sát của người khác để ai cũng có người trả lời.', 'You have answered {c} of {f}. Each time you create a survey, you answer {f} from other people, so everyone gets answers.', { c: c, f: luat.first })) + '</p><div class="nh-row" style="margin-top:14px"><button class="nh-btn g big" data-nh="next">' + esc(L('Trả lời khảo sát', 'Answer surveys')) + '</button>' + gv + '</div></div>', L('Tạo khảo sát mới', 'New survey'));
  }
  function qread() { if (u.$('#hd-t')) form.title = u.$('#hd-t').value.trim(); form.qs.forEach(function (x, i) { var c = u.$('[data-qi="' + i + '"]'); if (!c) return; x.q = c.querySelector('[data-q]').value.trim(); var o = c.querySelectorAll('[data-o]'); if (o.length) x.opts = Array.from(o).map(function (y) { return y.value.trim(); }); }); }
  function qdraw() {
    var l = form.qs, n = l.length, bt = function (a, i, t, c) { return '<button type="button" class="nh-chip' + (c || '') + '" data-nh="' + a + '" data-v="' + i + '">' + t + '</button>'; };
    u.$('#hd-ten').innerHTML = n > 1 ? '<label class="hd-l" for="hd-t" style="margin-top:0">' + esc(L('Tên khảo sát', 'Survey title')) + '</label><input id="hd-t" maxlength="300" autocomplete="off" placeholder="' + esc(L('Ví dụ: Bạn nghĩ gì về trà của quán?', 'For example: What do you think of our tea?')) + '" value="' + esc(form.title) + '">'
      : '<span class="nh-mut">Gợi ý:</span>' + IDEAS.hoi.map(function (t) { return '<button type="button" class="hd-idea" data-nh="idea">' + esc(t) + '</button>'; }).join(' ');
    u.$('#hd-qs').innerHTML = l.map(function (x, i) {
      return '<fieldset class="nh-card hd-cau" data-qi="' + i + '"><div class="hd-cau-t"><b>' + esc(n > 1 ? L('Câu {n}', 'Question {n}', { n: i + 1 }) : L('Câu hỏi', 'Question')) + '</b>' + (n > 1 ? bt('qdel', i, esc(L('Xóa câu', 'Remove'))) : '') + '</div><textarea data-q rows="2" maxlength="300" aria-label="' + esc(L('Câu hỏi', 'Question')) + '" placeholder="' + esc(L('Bạn muốn hỏi điều gì?', 'What do you want to ask?')) + '">' + esc(x.q) + '</textarea>' +
        '<div class="nh-row" style="margin:10px 0">' + QT.map(function (t) { return '<button type="button" class="nh-chip' + (x.t === t[0] ? ' on' : '') + '" data-nh="qtype" data-v="' + i + ':' + t[0] + '" aria-pressed="' + (x.t === t[0]) + '">' + esc(L(t[1], t[2])) + '</button>'; }).join('') + '</div>' +
        (x.t === 'text' ? '<p class="nh-mut">' + esc(L('Người trả lời viết tối đa 200 chữ cái, được bỏ trống.', 'People can write up to 200 characters, or leave it empty.')) + '</p>' : '<div class="hd-ins">' + x.opts.map(function (o, j) { return '<div class="hd-in"><input data-o maxlength="80" autocomplete="off" aria-label="Phương án ' + AB[j] + '" placeholder="Phương án ' + AB[j] + '" value="' + esc(o) + '"></div>'; }).join('') + '</div>') +
        (x.img ? '<img class="hd-anh" src="' + x.img + '" alt="">' : '') + '<div class="nh-row" style="margin-top:10px">' + (x.t !== 'text' && x.opts.length < 6 ? bt('qopt', i, '+ Thêm phương án') : '') + (x.img ? bt('qnop', i, esc(L('Bỏ ảnh', 'Remove photo'))) : '<label class="nh-chip hd-file">📷 ' + esc(L('Thêm ảnh', 'Add photo')) + '<input type="file" accept="image/*" data-pic="' + i + '"></label>') + '</div></fieldset>';
    }).join('');
    u.$('[data-nh=qadd]').disabled = n >= 20;
    u.el.querySelectorAll('[data-pic]').forEach(function (f) { f.onchange = function () { var file = f.files[0]; f.value = ''; if (file) qpic(form.qs[+f.dataset.pic], file); }; });
    gia();
  }
  /* Ảnh thu nhỏ ở máy người dùng; máy chủ nhận tối đa khoảng 200 KB mỗi ảnh */
  async function qpic(x, file) {
    var f = form, my = gen; if (f.qs.filter(function (y) { return y.img; }).length >= 10) { u.toast(L('Mỗi khảo sát tối đa 10 ảnh.', 'Up to 10 photos per survey.')); return; }
    try { var d = '', s = [1000, 800, 600, 400]; for (var i = 0; i < s.length; i++) { d = await A.shrink(file, s[i], 0.72); if (d.length < 265000) break; } if (my !== gen || !u || form !== f) return; qread(); x.img = d; qdraw(); } catch (e) { if (u) u.toast(e.message); }
  }
  function qact(a, v) {
    qread(); var l = form.qs, i = parseInt(v, 10), foc = null;
    if (a === 'qadd') { if (l.length >= 20) return; if (l.length === 1 && !form.title) form.title = l[0].q; l.push(blank()); foc = '[data-qi="' + (l.length - 1) + '"] [data-q]'; }
    else if (a === 'qdel') l.splice(i, 1);
    else if (a === 'qopt') { l[i].opts.push(''); foc = '[data-qi="' + i + '"] .hd-in:last-child input'; }
    else if (a === 'qnop') l[i].img = '';
    else if (a === 'qtype') { var t = v.split(':')[1]; if (t === 'text' && l[i].t !== 'text' && l.filter(function (x) { return x.t === 'text'; }).length >= 3) { u.toast(L('Mỗi khảo sát tối đa 3 câu viết tay.', 'Up to 3 written questions per survey.')); return; } l[i].t = t; }
    qdraw(); if (foc && u.$(foc)) u.$(foc).focus();
  }
  async function postHoi() {
    qread(); var l = form.qs, bad = function (i, t, s) { u.toast(t); var e = u.$(i < 0 ? '#hd-t' : '[data-qi="' + i + '"] ' + (s || '[data-q]')); if (e) e.focus(); };
    for (var i = 0; i < l.length; i++) { if (l[i].q.length < 3) return bad(i, 'Bạn chưa viết câu hỏi.'); if (l[i].t !== 'text' && l[i].opts.filter(Boolean).length < 2) return bad(i, 'Cần ít nhất 2 phương án trả lời.', '[data-o]'); }
    if (l.length > 1 && form.title.length < 6) return bad(-1, L('Bạn đặt tên cho khảo sát nhé.', 'Please give your survey a title.'));
    if (!form.cat) { u.toast(L('Bạn chọn loại khảo sát nhé.', 'Please choose a type of survey.')); u.$('[data-nh=cat]').scrollIntoView({ block: 'center' }); return; }
    var b = u.$('#hd-post'), my = gen, one = l.length === 1 && l[0].t === 'one' && !l[0].img; if (b.disabled) return; b.disabled = true;
    var send = { kind: 'hoi', q: l.length > 1 ? form.title : l[0].q, anon: !!form.anon, secret: form.secret, cat: form.cat, need: need(), slots: form.slots }, op = function (x) { return x.opts.filter(Boolean); };
    if (vang()) Object.assign(send, { coin: 'vang', days: form.days, pay: perOne(), total: volCost(perOne(), form.slots) });
    if (one) send.opts = op(l[0]); else send.qs = l.map(function (x) { return { q: x.q, t: x.t, opts: x.t === 'text' ? [] : op(x), img: x.img || undefined }; });
    try { var r = await api('POST', '', send); if (!u || my !== gen) return; cur = r; by = ''; tab = 'mine'; show(); u.toast(L('Đã đăng khảo sát.', 'Survey posted.')); gold(); }
    catch (e) { if (!u || my !== gen) return; u.toast(e.message); b.disabled = false; }
  }
  /* Người tạo chọn loại và người trả lời. Càng nhiều yêu cầu thì giá mỗi người trả lời càng cao khi trả bằng Hạt Vàng. */
  function pickHtml() {
    var c = function (a, l, f) { return '<div class="nh-row">' + l.map(function (k) { return '<button type="button" class="nh-chip" data-nh="' + a + '" data-v="' + k + '" aria-pressed="false">' + esc(f(k)) + '</button>'; }).join('') + '</div>'; };
    return '<div class="hd-l">' + esc(L('Loại khảo sát', 'Type of survey')) + '</div>' + c('cat', K.CATS, K.cat) +
      '<h3 style="margin-top:22px!important">' + esc(L('Bạn muốn hỏi ai?', 'Who do you want to ask?')) + '</h3><p class="nh-mut">' + esc(L('Bỏ trống là hỏi tất cả mọi người. App kiểm tra người trả lời đúng yêu cầu rồi mới cho vào.', 'Leave empty to ask everyone. The app checks that people match before letting them in.')) + '</p>' +
      '<label class="hd-l" for="hd-nat">' + esc(L('Khu vực', 'Area')) + '</label><div class="hd-ins"><select id="hd-nat"><option value="">' + esc(L('Mọi nơi', 'Anywhere')) + '</option></select><select id="hd-city" hidden aria-label="' + esc(L('Tỉnh, thành phố', 'City or province')) + '"></select></div>' +
      '<div class="hd-l">' + esc(L('Lứa tuổi', 'Age group')) + '</div>' + c('age', K.AGES, K.age) + '<div class="hd-l">' + esc(L('Nghề nghiệp, tối đa 5', 'Jobs, up to 5')) + '</div>' + c('jobs', K.JOBS, K.job) + '<p class="hd-sum" id="hd-gia" role="status"></p>';
  }
  async function needDraw() {
    var my = gen; if (!rules) { try { rules = await api('GET', '/board/rules'); } catch (e) { return; } } if (my !== gen || !u || view !== 'new') return;
    var s = u.$('#hd-nat'), vi = NGU.get() === 'vi'; s.insertAdjacentHTML('beforeend', Object.keys(rules.areas).map(function (c) { return [c, K.nat(c)]; }).sort(function (a, b) { return vi && (b[0] === 'VN') - (a[0] === 'VN') || a[1].localeCompare(b[1], NGU.loc); }).map(function (x) { return '<option value="' + x[0] + '">' + esc(x[1]) + '</option>'; }).join(''));
    s.onchange = function () { var l = (rules.areas[s.value] || []).slice().sort(function (a, b) { return a.localeCompare(b, NGU.loc); }), t = u.$('#hd-city'); form.area = s.value; t.hidden = !l.length; t.innerHTML = '<option value="">' + esc(L('Cả nước', 'Whole country')) + '</option>' + l.map(function (x) { return '<option translate="no">' + esc(x) + '</option>'; }).join(''); gia(); };
    u.$('#hd-city').onchange = function () { form.area = s.value + (this.value ? '|' + this.value : ''); gia(); };
    gia();
  }
  function need() { return { area: form.area || undefined, ages: form.ages, jobs: form.jobs }; }
  function gia() {
    var x = u.$('#hd-gia'); if (!x) return;
    x.innerHTML = !luat.vang ? '' : vang() ? (rules ? esc(L('Giá đang là {n} Hạt Vàng cho mỗi người trả lời. Càng nhiều yêu cầu, càng nhiều câu hỏi thì giá càng cao.', 'The price is now {n} Gold Seeds per answer. More requirements and more questions cost more.', { n: '#' })).replace('#', '<b>' + num(perOne()) + '</b>') : '') : esc(L('Cần nhiều hơn {n} người hoặc lâu hơn {h} giờ thì bạn chọn Hạt Vàng ở cuối màn này.', 'To ask more than {n} people or stay open longer than {h} hours, choose Gold Seeds at the bottom of this screen.', { n: luat.slots[luat.slots.length - 1], h: luat.hours }));
    tra();
  }
  function multi(l, v, all) { var i = l.indexOf(v); if (i < 0) l.push(v); else l.splice(i, 1); l.sort(function (a, b) { return all.indexOf(a) - all.indexOf(b); }); }
  function press(b, on) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
  function sum() {
    var x = u.$('#hd-sum'); if (!x) return; var t = form.pay * form.slots, g = window.nvdOwn ? window.nvdOwn() : 0;
    x.innerHTML = 'Quỹ thưởng: <b>' + num(t) + ' Hạt</b>, bạn có ' + num(g) + ' Hạt thưởng. ' + (g < t ? '<span class="bad">Chưa đủ Hạt, bạn giảm mức thưởng hoặc số người nhé.</span>' : 'Suất nào chưa trao, khi câu đố kết thúc sẽ hoàn lại cho bạn.'); u.$('#hd-post').disabled = g < t;
  }
  async function post() {
    if (kind === 'hoi') return postHoi();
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
  function enter() { var id = after; after = null; peeked = ''; if (id === 'tao') { gen++; create(); } else if (id === 'toi') facts(); else if (id) item(id); else list(); }

  // ---------------------------------------------------------------- bấm nút
  function submit(f) { if (f === 'login') auth(); else if (f === 'new') post(); else if (f === 'hoi' && sel) { var w = u.$('#hd-why').value.trim(); honest(function () { answer(sel, w); }); } }
  function it2() { return cur.coin === 'vang' ? L('Kết thúc khảo sát này? Hạt Vàng chưa dùng tới sẽ được trả lại bạn.', 'End this survey? Unused Gold Seeds come back to you.') : cur.slots ? L('Kết thúc khảo sát này? Hạt chưa dùng tới sẽ được trả lại bạn.', 'End this survey? Unused Seeds come back to you.') : L('Kết thúc khảo sát này?', 'End this survey?'); }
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
    else if (a === 'hua') { promised = cur.id; show(); }
    else if (a === 'sau') out();
    else if (a === 'chon') chon(b, +v);
    else if (a === 'tiep') step(1);
    else if (a === 'truoc') step(-1);
    else if (a === 'chia') nhom(v);
    else if (/^q[a-z]+$/.test(a)) qact(a, v);
    else if (a === 'kin') { form.secret = v === '1'; u.el.querySelectorAll('[data-nh=kin]').forEach(function (x) { press(x, x === b); }); }
    else if (a === 'geo') geo(b);
    else if (a === 'born') bornAsk();
    else if (a === 'job') jobAsk();
    else if (a === 'doi') doiAsk();
    else if (a === 'doilui') { nho = null; factsDraw(true); }
    else if (a === 'ai') { if (nho.on.length >= nho.max && nho.on.indexOf(v) < 0) { u.toast(L('Bạn chọn tối đa {m} người nhé.', 'You can choose up to {m} people.', { m: nho.max })); return; } multi(nho.on, v, nho.l.map(function (p) { return p.id; })); press(b, nho.on.indexOf(v) >= 0); u.$('[data-nh=nhogui]').disabled = nho.on.length < mine.need; }
    else if (a === 'nhogui') fact('job-ask', { job: nho.job, to: nho.on }, L('Đã gửi lời nhờ.', 'Request sent.'));
    else if (a === 'doithoi') u.ask(L('Thôi đổi nghề? Ngày mai bạn mới gửi lời nhờ khác được.', 'Cancel the change? You can send another request tomorrow.'), L('Thôi đổi', 'Cancel it'), function () { fact('job-stop', {}, L('Đã thôi đổi nghề.', 'Change cancelled.')); }, L('Chờ tiếp', 'Keep waiting'));
    else if (a === 'dung' || a === 'khong') fact('vouch', { id: v, yes: a === 'dung' }, L('Cảm ơn bạn đã trả lời.', 'Thank you for answering.'));
    else if (a === 'wipe') u.ask(L('Xóa khu vực, năm sinh và nghề nghiệp đã xác nhận? Sau 180 ngày bạn mới xác nhận lại được, và nghề thì cần người quen xác nhận.', 'Delete your confirmed area, year of birth and job? You can confirm them again only after 180 days, and your job will need people you know to confirm it.'), L('Xóa', 'Delete'), function () { fact('wipe'); }, L('Giữ lại', 'Keep them'));
    else if (a === 'cuatoi') { tab = 'mine'; list(); }
    else if (a === 'coin') { if (form.coin !== v) { qread(); setCoin(v); payDraw(); u.$('[data-nh=coin][data-v=' + v + ']').focus(); } }
    else if (a === 'songay') { form.days = +v; u.el.querySelectorAll('[data-nh=songay]').forEach(function (x) { press(x, x === b); }); }
    else if (a === 'thuvang') thuVang(b);
    else if (a === 'taovang') { setCoin('vang'); createHoi(); }
    else if (a === 'giahan') u.ask(L('Mở khảo sát thêm {n} ngày? Bạn không mất thêm Hạt Vàng, chỉ trả cho người trả lời.', 'Keep the survey open {n} more days? It costs no extra Gold Seeds, you only pay for answers.', { n: v }), L('Gia hạn', 'Extend'), function () { giaHan({ days: +v }); });
    else if (a === 'themnguoi') u.ask(L('Hỏi thêm {n} người với {t} Hạt Vàng? Phần chưa dùng tới sẽ được trả lại bạn.', 'Ask {n} more people for {t} Gold Seeds? Unused ones come back to you.', { n: num(v), t: num(cur.more.cost[cur.more.add.indexOf(+v)]) }), L('Thêm người', 'Add people'), function () { giaHan({ add: +v, was: cur.slots }); });
    else if (a === 'songuoi') { form.slots = +v; u.el.querySelectorAll('[data-nh=songuoi]').forEach(function (x) { press(x, x === b); }); tra(); }
    else if (a === 'cat') { form.cat = v; u.el.querySelectorAll('[data-nh=cat]').forEach(function (x) { press(x, x === b); }); }
    else if (a === 'age') { multi(form.ages, +v, K.AGES); press(b, form.ages.indexOf(+v) >= 0); gia(); }
    else if (a === 'jobs') { if (form.jobs.length >= 5 && form.jobs.indexOf(v) < 0) { u.toast(L('Bạn chọn tối đa 5 nghề nhé.', 'You can choose up to 5 jobs.')); return; } multi(form.jobs, v, K.JOBS); press(b, form.jobs.indexOf(v) >= 0); gia(); }
    else if (a === 'map') { ret = false; u.close(); setTimeout(function () { window.mxOpen('suynghi'); }, 350); }
    else if (a === 'share') share();
    else if (a === 'ring') ring(b);
    else if (a === 'like') { b.disabled = true; b.textContent = '👍 Đã thích'; api('POST', '/' + cur.id + '/like').catch(function (e) { if (u) u.toast(e.message); }); }
    else if (a === 'report') u.ask(kind === 'do' ? 'Báo câu này có đáp án sai? Khi nhiều người cùng báo, câu sẽ bị ẩn.' : 'Báo câu hỏi này không phù hợp?', 'Báo', function () { b.disabled = true; b.textContent = 'Đã báo'; api('POST', '/' + cur.id + '/report').then(function () { if (u) u.toast('Cảm ơn bạn đã báo.'); }, function (e) { if (u) u.toast(e.message); }); });
    else if (a === 'close') u.ask(kind === 'do' ? 'Kết thúc câu đố? Quỹ thưởng còn dư sẽ hoàn lại cho bạn.' : it2(), 'Kết thúc', async function () { var my = gen; try { var r = await api('POST', '/' + cur.id + '/close'); if (my !== gen || !u) return; cur = r; result(); gold(); } catch (e) { if (u) u.toast(e.message); } });
    else if (a === 'idea') { u.$('#hd-q,[data-q]').value = b.textContent; u.$('#hd-q,[data-q]').focus(); }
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
  if ((id === 'ds' || id === 'tao' || id === 'toi') && !window.NHOM.active) go2(id);
  if (/^[0-9a-f-]{36}$/i.test(id) && !window.NHOM.active) { start(); if (A.token()) item(id); else peek(id); }
})();
