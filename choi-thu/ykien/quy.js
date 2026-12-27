/* Quỹ nhóm bạn bè, ví dụ "Đồng niên 88" (người dùng yêu cầu 24/12/2026): mỗi nhóm có mục Chat và mục Quỹ.
   Chi khoản gì thì chụp bill, nói hoặc gõ nội dung; app ghi ngày chi, lý do, ai đi cùng và trừ vào số quỹ còn lại.
   - Dữ liệu ở máy chủ (/v1/social/funds), gắn vào nhóm chat; mỗi lần ghi, sửa, xóa có một dòng ở Lịch sử.
   - Ghi, xem tiền bạc chỉ ở mục Quỹ; trong Chat chỉ có một dòng báo mỗi khi có khoản mới (người dùng yêu cầu 24/12/2026). Có khoản mới thì mục Quỹ có chấm đỏ.
   - Số tiền trên bill đọc ngay trên máy bằng Tesseract (thư mục doc-bill), người dùng luôn xem lại trước khi lưu.
   - App chỉ ghi sổ, không giữ hay chuyển tiền. Người chưa dùng app vẫn ghi tên được ('n:<tên>').
   Thêm chữ mới: viết tiếng Việt và thêm dòng vào EN. */
(function () {
  var Y = window.YK, X = window.MXH, A = window.MXHAPI, K = window.YKC, T = window.TIEN;
  if (!A || !Y || !X || !K || !T) return;
  var esc = Y.esc, HERE = document.currentScript.src;
  var EN = {
    'Nhóm bạn & quỹ nhóm': 'Friend groups & group funds', 'Mỗi nhóm có chỗ chat và một cuốn sổ quỹ chung.': 'Each group has a chat and one shared fund book.', 'Chat và quỹ chung của từng nhóm bạn': 'Chat and a shared fund for each group',
    'App chỉ ghi sổ. Tiền thật vẫn do người giữ quỹ của nhóm cầm.': 'The app only keeps the book. The real money stays with whoever holds the fund.',
    'Tạo nhóm bạn': 'New friend group', 'Tạo nhóm': 'Create group', 'Tên nhóm': 'Group name', 'Ví dụ: Đồng niên 88': 'For example: Class of 88', 'Thêm bạn vào nhóm': 'Add friends', 'Bạn chưa kết nối với ai. Cứ tạo nhóm trước, rồi gửi link mời cho cả nhóm.': 'You have no connections yet. Create the group first, then send everyone an invite link.',
    'Người chưa dùng app': 'People not on the app', 'Tên cách nhau bằng dấu phẩy, ví dụ: Hùng, Lan': 'Names separated by commas, for example: Sam, Lily', 'Loại tiền': 'Currency',
    'Bạn chưa có nhóm nào. Tạo một nhóm, mời bạn bè vào, rồi cùng ghi quỹ.': 'No groups yet. Create one, invite your friends, then keep the fund together.', 'Đăng nhập để tạo nhóm và ghi quỹ cùng bạn bè.': 'Log in to create a group and keep a fund with friends.', 'Đăng nhập': 'Log in',
    '{n} người': '{n} people', 'Quỹ còn {x}': '{x} left', 'Chưa ghi quỹ': 'No fund yet', 'Đang tải…': 'Loading…', 'Chat': 'Chat', 'Quỹ nhóm': 'Group fund', 'Quỹ còn lại': 'Left in the fund', 'Quỹ đang âm': 'The fund is short by', 'Đã góp {a}, đã chi {b}.': '{a} put in, {b} spent.',
    'Ghi khoản chi': 'Add expense', 'Ghi tiền góp': 'Add money in', 'Bảng chi': 'Expenses', 'Tiền góp': 'Money in', 'Ngày': 'Date', 'Lý do, ai đi cùng': 'What for, who came', 'Số tiền': 'Amount', 'Ai góp': 'Who put in', 'còn {x}': '{x} left',
    'Chưa có khoản chi nào. Khi chi, bạn chụp bill rồi nói hoặc gõ nội dung.': 'No expenses yet. When you spend, take a photo of the bill, then say or type what it was for.', 'Chưa ai góp quỹ. Ghi số tiền mỗi người góp để biết quỹ có bao nhiêu.': 'Nothing put in yet. Record what each person puts in to see the fund total.',
    'Đã góp đến nay': 'Put in so far', 'Quỹ có sẵn': 'Opening balance', 'Cả nhóm': 'Everyone', '{x} và {n} người': '{x} and {n} others', 'Có ảnh bill': 'Has a bill photo',
    'Chụp bill hoặc chọn ảnh': 'Take or choose a bill photo', 'Đổi ảnh': 'Change photo', 'Bỏ ảnh': 'Remove photo', 'Đang đọc số tiền trên bill…': 'Reading the amount on the bill…', 'Số đọc được trên bill, bạn kiểm tra lại nhé:': 'Amounts found on the bill, please check:', 'Chưa đọc được số tiền. Bạn nhập tay nhé.': 'Could not read the amount. Please type it in.',
    'Nói hoặc gõ nội dung': 'Say or type what it was for', 'Ví dụ: ăn lẩu 850k cùng Nam, Hương': 'For example: dinner 85 with Sam, Lily', 'Bấm để nói': 'Tap to speak', 'Đang nghe, bấm để dừng': 'Listening, tap to stop', 'Muốn nói thì bấm micro trên bàn phím.': 'To speak, tap the microphone on your keyboard.', 'Máy chưa cho dùng micro. Bạn gõ nội dung nhé.': 'The microphone is not available. Please type instead.',
    'Lý do chi': 'What for', 'Ngày chi': 'Date', 'Ai trả tiền?': 'Who paid?', 'Ai đi cùng?': 'Who came along?', 'Tên người khác': 'Another name', 'Thêm': 'Add', 'Lưu': 'Save', 'Sửa khoản chi': 'Edit expense', 'Sửa tiền góp': 'Edit money in',
    'Mỗi người góp': 'Each person puts in', 'Ngày góp': 'Date', 'Ai góp?': 'Who put in?', 'Không chọn ai thì ghi là quỹ có sẵn.': 'Leave everyone off to record an opening balance.', 'Ghi chú': 'Note', 'Ví dụ: Quỹ quý 1': 'For example: First quarter', 'Tổng cộng {x}': 'Total {x}',
    'Bạn ghi lý do chi nhé.': 'Please say what it was for.', 'Số tiền chưa đúng. Ví dụ: {x}.': 'That amount does not look right. For example: {x}.', 'Đã ghi. Quỹ còn {x}.': 'Saved. {x} left.', 'Đã xóa.': 'Deleted.',
    'Khoản chi': 'Expense', 'Người trả': 'Paid by', 'Đi cùng': 'Who came', 'Người ghi': 'Recorded by', 'Sửa': 'Edit', 'Xóa': 'Delete', 'Xóa khoản này? Lịch sử vẫn ghi lại là bạn đã xóa, cả nhóm nhận được thông báo.': 'Delete this entry? The history will show you deleted it, and the group will be told.',
    'Lịch sử': 'History', 'Có khoản mới': 'New entries', 'Ai ghi, sửa hay xóa khoản nào đều lưu lại ở đây, cả nhóm cùng xem.': 'Every entry added, edited or deleted is kept here for the whole group to see.', 'Trước khi sửa: {x}': 'Before: {x}', 'Chưa có gì. Khoản đầu tiên sẽ hiện ở đây.': 'Nothing yet. The first entry will show here.', 'Xem ảnh bill cỡ lớn': 'Open the full bill photo',
    'Thành viên': 'Members', 'Thêm, mời': 'Add, invite', 'Gửi link mời vào nhóm': 'Send group invite link', 'Ai mở link rồi đăng nhập là vào được nhóm, xem được chat và quỹ.': 'Anyone who opens the link and logs in joins the group and sees its chat and fund.', 'Đổi link mới': 'Make a new link', 'Link cũ sẽ hết dùng được. Đổi link mới?': 'The old link will stop working. Make a new one?', 'Đã đổi link mới.': 'New link made.',
    'Mời ra': 'Remove', 'Mời {x} ra khỏi nhóm? Link mời cũ cũng hết dùng được.': 'Remove {x} from the group? The old invite link will stop working too.', 'Người lập nhóm': 'Group creator', '{x} (bạn)': '{x} (you)', 'Bỏ tên': 'Remove', 'Thêm bạn đã kết nối': 'Add connected friends',
    'Biết ngay khi nhóm vừa chi hoặc có người góp quỹ.': 'Know right away when the group spends or someone chips in.',
    'Mời bạn vào nhóm {x}': 'Join the group {x}', '{x}: nhóm có chat và sổ quỹ chung. Bấm vào để tham gia: ': '{x}: a group with a chat and a shared fund. Tap to join: ', 'Đã chép link mời. Bạn dán vào Zalo gửi cả nhóm nhé.': 'Invite link copied. Paste it into your group chat.', 'Chép link này:': 'Copy this link:',
    'Lời mời vào nhóm': 'Group invite', 'Bạn được mời vào nhóm {x}, đang có {n} người.': 'You are invited to {x}, a group of {n}.', 'Người trong nhóm thấy tên và ảnh của bạn. Bạn cùng xem chat và sổ quỹ của nhóm.': 'Members see your name and photo. You can see the group chat and fund.', 'Vào nhóm': 'Join group', 'Để sau': 'Not now', 'Đăng nhập hoặc tạo tài khoản để vào nhóm {x}.': 'Log in or create an account to join {x}.',
    'Góp quỹ': 'Money in', 'Chi': 'Spent', 'Sửa khoản góp': 'Edited money in', 'Xóa khoản góp': 'Deleted money in', 'Xóa khoản chi': 'Deleted expense', 'Nhóm mới có mình bạn. Gửi link mời để mọi người cùng xem quỹ.': 'You are the only one here. Send the invite link so everyone can see the fund.', 'Bạn đặt tên nhóm nhé.': 'Please name the group.', 'Chọn hết': 'Select all', 'Bỏ chọn hết': 'Clear all'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function loc() { return Y.S.lang === 'vi' ? 'vi-VN' : navigator.language && navigator.language.slice(0, 2) === Y.S.lang ? navigator.language : Y.S.lang || 'en'; }
  function dShort(d) { return new Date(d + 'T00:00:00Z').toLocaleDateString(loc(), { day: 'numeric', month: 'numeric', timeZone: 'UTC' }); }
  function dLong(d) { return new Date(d + 'T00:00:00Z').toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }); }
  function moName(m) { return new Date(m + '-01T00:00:00Z').toLocaleDateString(loc(), { month: 'long', year: 'numeric', timeZone: 'UTC' }); }
  function err(e) { Y.toast(e.message); }
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    var b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
    return Array.from(b, function (x, i) { return ([4, 6, 8, 10].indexOf(i) >= 0 ? '-' : '') + x.toString(16).padStart(2, '0'); }).join('');
  }
  function myKey() { var u = A.user(); return u ? 'u:' + u.id : ''; }
  function curSel(c, attr) {
    var l = T.CUR.indexOf(c) < 0 ? [c].concat(T.CUR) : T.CUR, nm = null; try { nm = new Intl.DisplayNames([loc()], { type: 'currency' }); } catch (e) { /* máy cũ */ }
    return '<select ' + attr + '>' + l.map(function (x) { return '<option value="' + x + '"' + (x === c ? ' selected' : '') + '>' + x + (nm ? ' · ' + esc(nm.of(x)) : '') + '</option>'; }).join('') + '</select>';
  }

  /* ------------------------------------------------------------ màn Nhóm bạn (MH-102) và thẻ ở vòng Bạn thân */
  var GL = null, glOf = '';
  function row(g) { return '<button class="tn-in" data-qy="' + esc(g.id) + '"><i aria-hidden="true">👥</i><span><b>' + esc(g.name) + (fresh(g.id, g.fundAt) ? dot() : '') + '</b><small>' + L('{n} người', { n: g.members }) + ' · ' + (g.cur ? L('Quỹ còn {x}', { x: '<strong>' + T.fmt(g.left, g.cur) + '</strong>' }) : L('Chưa ghi quỹ')) + '</small></span><em aria-hidden="true">›</em></button>'; }
  function listHtml() {
    if (!A.token()) return '<p>' + L('Đăng nhập để tạo nhóm và ghi quỹ cùng bạn bè.') + '</p><button class="mx-btn" data-qy-login>' + L('Đăng nhập') + '</button>';
    if (!GL || glOf !== myKey()) return '<p class="mx-mut">' + L('Đang tải…') + '</p>';
    return (GL.err ? '<p class="mx-mut">' + esc(GL.err) + '</p>' : GL.length ? GL.map(row).join('') : '<p class="mx-mut">' + L('Bạn chưa có nhóm nào. Tạo một nhóm, mời bạn bè vào, rồi cùng ghi quỹ.') + '</p>') + '<button class="mx-btn" data-qy-new>＋ ' + L('Tạo nhóm bạn') + '</button>';
  }
  function paintList() { var e = $('#qyList'); if (e) e.innerHTML = listHtml(); }
  async function loadList() {
    if (!A.token()) return paintList();
    var me = myKey();
    try { var l = await A.get('/funds'); if (me === myKey()) { GL = l; glOf = me; } } catch (e) { if (!GL || glOf !== me) { GL = []; GL.err = e.message; glOf = me; } }
    paintList();
  }
  Y.V.nhomban = function () {
    setTimeout(loadList, 0);
    return '<h1>👥 ' + L('Nhóm bạn & quỹ nhóm') + '</h1><p>' + L('Mỗi nhóm có chỗ chat và một cuốn sổ quỹ chung.') + '</p><section id="qyList">' + listHtml() + '</section><p class="mx-mut mx-small">' + L('App chỉ ghi sổ. Tiền thật vẫn do người giữ quỹ của nhóm cầm.') + '</p>';
  };
  (function () {
    var b = Y.V.bf, card = function () { return '<button class="tn-in" data-go="nhomban"><i aria-hidden="true">👥</i><span><b>' + L('Nhóm bạn & quỹ nhóm') + '</b><small>' + L('Chat và quỹ chung của từng nhóm bạn') + '</small></span><em aria-hidden="true">›</em></button>'; };
    Y.V.bf = function () { return card() + b(); };
  })();

  function openNew() {
    if (X.needLogin(L('Đăng nhập để tạo nhóm và ghi quỹ cùng bạn bè.'))) return;
    var b = X.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Tạo nhóm bạn'), id: 'quynhom' });
    X.ensureLinks().catch(function () { return null; }).then(function () {
      if (X.sheetId() !== 'quynhom') return;
      var acc = X.accepted();
      b.innerHTML = '<form class="mx-form" id="qyNew"><label>' + L('Tên nhóm') + '<input name="name" maxlength="60" autocomplete="off" placeholder="' + esc(L('Ví dụ: Đồng niên 88')) + '" required></label>' +
        '<p class="qy-lb">' + L('Thêm bạn vào nhóm') + '</p>' + (acc.length ? X.memberChecks(acc, function () { return false; }) : '<p class="mx-mut">' + L('Bạn chưa kết nối với ai. Cứ tạo nhóm trước, rồi gửi link mời cho cả nhóm.') + '</p>') +
        '<label>' + L('Người chưa dùng app') + '<input name="g" maxlength="600" autocomplete="off" placeholder="' + esc(L('Tên cách nhau bằng dấu phẩy, ví dụ: Hùng, Lan')) + '"></label><label>' + L('Loại tiền') + curSel(T.defCur(), 'name="cur"') + '</label><button class="mx-btn">' + L('Tạo nhóm') + '</button></form>';
      $('#qyNew', b).onsubmit = async function (e) {
        e.preventDefault(); var f = e.target, bt = $('button.mx-btn', f); if (bt.disabled) return; if (!f.elements.name.value.trim()) return Y.toast(L('Bạn đặt tên nhóm nhé.'));
        X.busy(bt, true);
        try {
          var g = await A.post('/funds', { name: f.elements.name.value, cur: f.elements.cur.value, guests: f.elements.g.value.split(/[,;\n]/), memberIds: Array.from(f.querySelectorAll('.mx-chk input:checked'), function (x) { return x.value; }) });
          X.close(); loadList(); openFund(g.id);
        } catch (x) { err(x); X.busy(bt, false); }
      };
      $('#qyNew input', b).focus();
    });
  }

  /* ------------------------------------------------------------ mục Quỹ của một nhóm */
  var D = null, tab = 'out', loadN = 0; /* D: sổ quỹ đang mở */
  function seenKey(gid) { return 'qy-seen:' + myKey() + ':' + gid; }
  function fresh(gid, at) { return !!at && Date.parse(at) > Date.parse(localStorage.getItem(seenKey(gid)) || 0); }
  function dot() { return ' <span class="qy-dot" role="img" aria-label="' + esc(L('Có khoản mới')) + '"></span>'; }
  function tabs(gid, on, at) { return '<div class="mx-tabs qy-tab"><button data-qy-chat="' + esc(gid) + '"' + (on === 'c' ? ' class="on" aria-current="page"' : '') + '>💬 ' + L('Chat') + '</button><button data-qy-fund="' + esc(gid) + '"' + (on === 'q' ? ' class="on" aria-current="page"' : '') + '>💰 ' + L('Quỹ nhóm') + (on === 'c' && fresh(gid, at) ? dot() : '') + '</button></div>'; }
  function cur() { return D.cur || T.defCur(); }
  function everyone() { return D.members.map(function (u) { return { k: 'u:' + u.id, n: u.name }; }).concat(D.guests.map(function (n) { return { k: 'n:' + n, n: n }; })); }
  function names(ps) {
    if (!ps.length) return '';
    var all = everyone(); if (all.length > 2 && ps.length >= all.length && all.every(function (x) { return ps.some(function (p) { return p.k === x.k; }); })) return L('Cả nhóm');
    var l = ps.map(function (p) { return p.n; }); return esc(l.length > 4 ? L('{x} và {n} người', { x: l.slice(0, 3).join(', '), n: l.length - 3 }) : l.join(', '));
  }
  async function openFund(gid, keep, t) {
    if (X.needLogin()) return;
    X.backTo.quy = function (x) { openFund(x, true); };
    if (t) tab = t;
    if (!D || D.group.id !== gid) D = null;
    var b = X.sheet(D ? '' : tabs(gid, 'q') + '<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: D ? D.group.name : L('Quỹ nhóm'), id: 'quy:' + gid, keep: keep });
    if (D) paint();
    await load(gid, b);
  }
  async function load(gid, b) {
    var n = ++loadN;
    try { var r = await A.get('/funds/' + gid); if (n !== loadN) return; D = r; paint(); }
    catch (e) { if (n === loadN && !D && b && X.sheetId() === 'quy:' + gid) b.innerHTML = tabs(gid, 'q') + '<p class="mx-mut">' + esc(e.message) + '</p>'; }
  }
  function got(r) { loadN++; D = r; loadList(); }
  function paint() {
    if (!D || X.sheetId() !== 'quy:' + D.group.id) return;
    var b = $('#mxSheet .mx-body'), y = b.scrollTop, c = cur(), left = {}, sum = 0, l = D.items, all = everyone();
    $('#mxSheet .mx-ttl').textContent = D.group.name;
    for (var i = l.length - 1; i >= 0; i--) { sum += l[i].k === 'in' ? l[i].a : -l[i].a; left[l[i].id] = sum; }
    var show = l.filter(function (x) { return x.k === tab; }), mo = '', by = {};
    if (tab === 'in') show.forEach(function (x) { x.ps.forEach(function (p) { by[p.k] = by[p.k] || { n: p.n, a: 0 }; by[p.k].a += x.each; }); });
    b.innerHTML = tabs(D.group.id, 'q') +
      '<section class="qy-hero"><small>' + L(D.left < 0 ? 'Quỹ đang âm' : 'Quỹ còn lại') + '</small><b' + (D.left < 0 ? ' class="am"' : '') + '>' + T.fmt(Math.abs(D.left), c) + '</b><p>' + L('Đã góp {a}, đã chi {b}.', { a: T.fmt(D.in, c), b: T.fmt(D.out, c) }) + '</p></section>' +
      '<div class="qy-act"><button class="mx-btn" data-qy-f="out">＋ ' + L('Ghi khoản chi') + '</button><button class="mx-btn ghost" data-qy-f="in">＋ ' + L('Ghi tiền góp') + '</button></div>' +
      '<button class="qy-mem" data-qy-mem><span>👥 ' + L('{n} người', { n: all.length }) + ' · ' + esc(all.map(function (x) { return x.n; }).join(', ')) + '</span><em>' + L('Thêm, mời') + '</em></button>' +
      (D.members.length < 2 && !D.guests.length ? '<p class="mx-note">' + L('Nhóm mới có mình bạn. Gửi link mời để mọi người cùng xem quỹ.') + '</p>' : X.pushNote(L('Biết ngay khi nhóm vừa chi hoặc có người góp quỹ.'))) +
      '<div class="mx-tabs">' + [['out', 'Bảng chi'], ['in', 'Tiền góp'], ['log', 'Lịch sử']].map(function (z) { return '<button data-qy-tab="' + z[0] + '"' + (tab === z[0] ? ' class="on" aria-current="true"' : '') + '>' + L(z[1]) + '</button>'; }).join('') + '</div>' +
      (Object.keys(by).length ? '<p class="qy-lb">' + L('Đã góp đến nay') + '</p><ul class="qy-pp">' + all.filter(function (p) { return by[p.k]; }).concat(Object.keys(by).filter(function (k) { return !all.some(function (p) { return p.k === k; }); }).map(function (k) { return { k: k, n: by[k].n }; })).map(function (p) { return '<li><span>' + esc(p.n) + '</span><b>' + T.fmt(by[p.k].a, c) + '</b></li>'; }).join('') + '</ul>' : '') +
      (tab === 'log' ? logHtml(c) : show.length ? '<table class="qy-t"><thead><tr><th scope="col">' + L('Ngày') + '</th><th scope="col">' + L(tab === 'out' ? 'Lý do, ai đi cùng' : 'Ai góp') + '</th><th scope="col">' + L('Số tiền') + '</th></tr></thead><tbody>' + show.map(function (x) {
        var m = x.d.slice(0, 7), h = m === mo ? '' : '<tr class="mo"><td colspan="3">' + esc(moName(m)) + '</td></tr>', nm = names(x.ps); mo = m;
        var big = x.k === 'out' ? esc(x.n) : nm || L('Quỹ có sẵn'), sub = x.k === 'out' ? nm : esc(x.n);
        return h + '<tr' + (x.k === 'in' ? ' class="qy-in"' : '') + '><td>' + dShort(x.d) + '</td><td><button data-qy-i="' + esc(x.id) + '">' + big + (x.image ? ' <span role="img" aria-label="' + esc(L('Có ảnh bill')) + '">🧾</span>' : '') + '</button>' + (sub ? '<small>' + sub + '</small>' : '') + '</td><td><b>' + (x.k === 'in' ? '+' : '') + T.fmt(x.a, c) + '</b><small>' + L('còn {x}', { x: T.fmt(left[x.id], c) }) + '</small></td></tr>';
      }).join('') + '</tbody></table>' : '<p class="mx-mut">' + L(tab === 'out' ? 'Chưa có khoản chi nào. Khi chi, bạn chụp bill rồi nói hoặc gõ nội dung.' : 'Chưa ai góp quỹ. Ghi số tiền mỗi người góp để biết quỹ có bao nhiêu.') + '</p>') +
      (l.length ? '' : '<label class="tn-cur" style="margin-top:14px"><span>' + L('Loại tiền') + '</span>' + curSel(c, 'data-qy-cur') + '</label>') + '<p class="mx-mut mx-small">' + L('App chỉ ghi sổ. Tiền thật vẫn do người giữ quỹ của nhóm cầm.') + '</p>';
    b.scrollTop = y;
    if (D.log && D.log[0] && fresh(D.group.id, D.log[0].at)) { localStorage.setItem(seenKey(D.group.id), D.log[0].at); paintList(); }
  }
  /* Lịch sử ghi sổ: ai ghi, sửa, xóa khoản nào, lúc nào, quỹ còn bao nhiêu; khoản đã xóa vẫn còn dấu ở đây */
  function logHtml(c) {
    var l = D.log || [];
    return '<p class="mx-mut">' + L('Ai ghi, sửa hay xóa khoản nào đều lưu lại ở đây, cả nhóm cùng xem.') + '</p>' + (l.length ? '<ul class="qy-log">' + l.map(function (x) {
      var w = x.was || {}, old = [w.a ? T.fmt(w.a, x.cur || c) : '', w.n ? esc(w.n) : '', w.d ? dShort(w.d) : ''].filter(Boolean).join(' · ');
      return '<li' + (x.op === 'del' ? ' class="del"' : '') + '><b>' + word(x) + ' ' + T.fmt(x.a, x.cur || c) + '</b>' + (x.n ? '<span>' + esc(x.n) + '</span>' : '') + (old ? '<span>' + L('Trước khi sửa: {x}', { x: old }) + '</span>' : '') +
        '<small>' + esc(x.by) + ' · ' + esc(new Date(x.at).toLocaleString(loc(), { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })) + ' · ' + L('Quỹ còn {x}', { x: T.fmt(x.left, x.cur || c) }) + '</small></li>';
    }).join('') + '</ul>' : '<p class="mx-mut">' + L('Chưa có gì. Khoản đầu tiên sẽ hiện ở đây.') + '</p>');
  }

  /* ------------------------------------------------------------ xem một khoản */
  function openItem(id, keep) {
    X.backTo.quyct = function (i) { openItem(i, true); };
    var x = D && D.items.filter(function (z) { return z.id === id; })[0]; if (!x) return;
    var out = x.k === 'out', c = cur(), dl = [['Ngày', esc(dLong(x.d))], ['Người trả', x.who && esc(x.who.n)], [out ? 'Đi cùng' : 'Ai góp', x.ps.length ? esc(x.ps.map(function (p) { return p.n; }).join(', ')) : out ? '' : L('Quỹ có sẵn')], ['Mỗi người góp', x.each && x.ps.length > 1 ? T.fmt(x.each, c) : ''], ['Ghi chú', out ? '' : esc(x.n)], ['Người ghi', esc(x.by)]];
    var b = X.sheet('<section class="qy-hero"><small>' + (out ? esc(x.n) : L('Tiền góp')) + '</small><b>' + T.fmt(x.a, c) + '</b></section><dl class="qy-dl">' + dl.filter(function (z) { return z[1]; }).map(function (z) { return '<div><dt>' + L(z[0]) + '</dt><dd>' + z[1] + '</dd></div>'; }).join('') + '</dl>' +
      (x.can ? '<div class="mx-row"><button class="mx-btn ghost" data-e>' + L('Sửa') + '</button><button class="mx-lnk danger" data-x>' + L('Xóa') + '</button></div>' : '') +
      (x.image ? '<a href="' + esc(X.src(x.image)) + '" target="_blank" rel="noopener" aria-label="' + esc(L('Xem ảnh bill cỡ lớn')) + '"><img class="qy-full" src="' + esc(X.src(x.image)) + '" alt=""></a>' : ''), { title: L(out ? 'Khoản chi' : 'Tiền góp'), id: 'quyct:' + x.id, keep: keep });
    if (!x.can) return;
    $('[data-e]', b).onclick = function () { openForm(x.k, x); };
    $('[data-x]', b).onclick = async function () {
      if (this.disabled || !confirm(L('Xóa khoản này? Lịch sử vẫn ghi lại là bạn đã xóa, cả nhóm nhận được thông báo.'))) return; X.busy(this, true);
      try { got(await A.del('/funds/' + D.group.id + '/items/' + x.id)); X.back(); Y.toast(L('Đã xóa.')); } catch (e) { err(e); X.busy(this, false); }
    };
  }

  /* ------------------------------------------------------------ nghe và hiểu câu nói: "Nam trả ăn lẩu 850 nghìn cùng Hương, Bình" */
  var NUM = { 'một': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'tư': 4, 'năm': 5, 'lăm': 5, 'sáu': 6, 'bảy': 7, 'bẩy': 7, 'tám': 8, 'chín': 9, 'mốt': 1 };
  /* Số đọc bằng chữ, chỉ đổi khi đứng ngay trước nghìn, triệu, tỷ: "tám trăm năm mươi nghìn" thành "850 nghìn" */
  function digitsOf(s) {
    return s.replace(/(?<!\p{L})((?:(?:một|hai|ba|bốn|tư|năm|lăm|sáu|bảy|bẩy|tám|chín|mốt|mười|mươi|trăm|linh|lẻ)\s+)+)(?=(?:nghìn|ngàn|triệu|tỷ|tỉ)(?!\p{L}))/giu, function (m) {
      var t = 0, d = 0; m.trim().toLowerCase().split(/\s+/).forEach(function (w) {
        if (w === 'trăm') { t += (d || 1) * 100; d = 0; } else if (w === 'mươi') { t += (d || 1) * 10; d = 0; } else if (w === 'mười') { t += 10; d = 0; } else if (w !== 'linh' && w !== 'lẻ') d = NUM[w];
      }); return t + d + ' ';
    });
  }
  function plain(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }
  function toks(s) { return s.toLowerCase().normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(Boolean); }
  /* Tìm người theo tên đầy đủ, rồi tên gọi (chữ cuối; tên kiểu "Sam Lee" thì cả chữ đầu). Hai người trùng tên gọi thì không đoán. */
  function find(s, all) {
    var w = toks(s), np = w.join(' ') === plain(w.join(' ')), n = function (x) { return np ? plain(x) : x; }, line = ' ' + w.map(n).join(' ') + ' ', out = [];
    all.forEach(function (p) { var f = n(toks(p.n).join(' ')); if (f && line.indexOf(' ' + f + ' ') >= 0) { out.push(p); line = line.replace(' ' + f + ' ', ' '); } });
    var short = {}; all.forEach(function (p) { if (out.indexOf(p) >= 0) return; var t = toks(p.n).map(n); [t[t.length - 1], Y.S.lang !== 'vi' ? t[0] : ''].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).forEach(function (k) { (short[k] = short[k] || []).push(p); }); });
    Object.keys(short).forEach(function (k) { if (short[k].length === 1 && line.indexOf(' ' + k + ' ') >= 0) out.push(short[k][0]); });
    return out;
  }
  /* Tên gọi trùng của hai người trong nhóm: không đoán, cũng không thêm người mới */
  function same(z, all) { var t = toks(z).join(' '); return all.some(function (p) { return (' ' + toks(p.n).join(' ') + ' ').indexOf(' ' + t + ' ') >= 0; }); }
  function understand(s, c) {
    s = digitsOf(String(s || '').normalize('NFC')).trim(); var all = everyone(), r = { ps: null, who: null }, m;
    /* Lấy chỗ "cùng / với" sớm nhất mà phía sau có tên người trong nhóm */
    var re = /(?<!\p{L})(đi cùng với|đi cùng|đi với|cùng với|cùng|với|gồm có|gồm|có|di cung|cung|voi|gom|co|with)(?!\p{L})/giu;
    while (!r.ps && (m = re.exec(s))) {
      var tail = s.slice(re.lastIndex), every = /^\s*(cả nhóm|cả bọn|cả lớp|mọi người|tất cả|ca nhom|moi nguoi|everyone|the group|all of us)(?!\p{L})/iu.exec(tail), ps = every ? all : find(tail, all);
      /* Tên viết hoa mà nhóm chưa có ("cùng Nam, Hương") thì thêm người mới, để không bỏ sót ai */
      var fresh = every ? [] : tail.split(/[,;.]|(?<!\p{L})(?:và|va|and|với|cùng)(?!\p{L})/iu).map(function (z) { return z.replace(/[\d$€£].*$/, '').trim(); }).filter(function (z) { return /^\p{Lu}[\p{Ll}]*(\s\p{Lu}[\p{Ll}]*){0,3}$/u.test(z) && !find(z, all).length && !same(z, all); });
      if (!ps.length && !(fresh.length && /^(đi|cùng|với|with)/i.test(m[1]))) continue;
      r.ps = ps.concat(fresh.map(function (z) { return { k: 'n:' + z, n: z }; }));
      /* Phần sau có thể còn số tiền hoặc ngày: "ăn lẩu cùng Nam 850k" */
      s = s.slice(0, m.index) + ' ' + (tail.match(/(?:hôm qua|hôm kia|yesterday)|\d[\d.,/]*\s*(?:nghìn|ngàn|triệu|trăm|tỷ|tr|k|đồng|đ|[$€£])?\s*(?:\d{1,3}(?!\d)|rưỡi)?/giu) || []).join(' ');
    }
    if ((m = /^(.{1,40}?)\s+(trả tiền|trả|chi tiền|chi|tra|paid for|paid)(?!\p{L})\s*/iu.exec(s))) { var w = /^(tôi|mình|em|anh|i|toi|minh)$/i.test(m[1]) ? all.filter(function (p) { return p.k === myKey(); }) : find(m[1], all); if (w.length === 1 && toks(m[1]).length <= toks(w[0].n).length) { r.who = w[0]; s = s.slice(m[0].length); } }
    var p = T.parse(s, c); r.a = p.a; r.n = p.n; r.d = p.d; return r;
  }
  var ear = null;
  function hush() { if (ear) { var e = ear; ear = null; e.abort(); } }
  function listen(btn, box) {
    if (ear) { ear.stop(); return; }
    var R = window.SpeechRecognition || window.webkitSpeechRecognition, r = ear = new R(); r.lang = loc(); r.interimResults = true;
    var done = function () { if (ear === r) ear = null; btn.classList.remove('on'); btn.setAttribute('aria-label', L('Bấm để nói')); };
    r.onresult = function (e) { if (ear !== r || !box.isConnected) return; box.value = Array.from(e.results, function (x) { return x[0].transcript; }).join(' ').trim(); box.dispatchEvent(new Event('input', { bubbles: true })); };
    r.onerror = function (e) { if (e.error !== 'aborted' && e.error !== 'no-speech') Y.toast(L('Máy chưa cho dùng micro. Bạn gõ nội dung nhé.')); done(); };
    r.onend = done;
    try { r.start(); btn.classList.add('on'); btn.setAttribute('aria-label', L('Đang nghe, bấm để dừng')); } catch (e) { done(); }
  }

  /* ------------------------------------------------------------ đọc số tiền trên bill, ngay trên máy */
  var reader = null;
  function getReader() {
    if (!reader) reader = (async function () {
      var at = function (f) { return new URL('doc-bill/' + f, HERE).href; };
      if (!window.Tesseract) await new Promise(function (ok, no) { var s = document.createElement('script'); s.src = at('tesseract.min.js'); s.onload = ok; s.onerror = no; document.head.appendChild(s); });
      return window.Tesseract.createWorker('vie', 1, { workerPath: at('worker.min.js'), corePath: at('tesseract-core-simd-lstm.wasm.js'), langPath: at('').replace(/\/$/, ''), gzip: false, workerBlobURL: false });
    })().catch(function (e) { reader = null; throw e; });
    return reader;
  }
  function gray(url) {
    return new Promise(function (ok, no) {
      var i = new Image(); i.onerror = no; i.onload = function () {
        var k = Math.min(2, 1800 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k);
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height);
        var d = g.getImageData(0, 0, c.width, c.height), p = d.data; for (var j = 0; j < p.length; j += 4) p[j] = p[j + 1] = p[j + 2] = p[j] * .3 + p[j + 1] * .59 + p[j + 2] * .11;
        g.putImageData(d, 0, 0); ok(c);
      }; i.src = url;
    });
  }
  /* Chọn số tiền trong chữ đọc được: ưu tiên dòng "tổng cộng, thanh toán", bỏ tiền khách đưa, tiền thối, số điện thoại, ngày giờ. Trả tối đa 3 số, số đầu là số đoán. */
  function amountsIn(text, c) {
    var dec = Math.round(Math.log10(T.money('1', c === 'VND' ? 'USD' : c) || 100)); if (c === 'VND') dec = 0;
    var got = [], ls = text.split('\n').map(function (s) { return plain(s.normalize('NFC')).toLowerCase(); });
    ls.forEach(function (s, i) {
      var bad = /khach dua|khach tra|tien mat|tien thoi|thoi lai|tra lai|cash|change|tendered|dien thoai|hotline|\btel\b|\bsdt\b|\bmst\b|ma so|so hd|so phieu|invoice no|giam gia|chiet khau|discount|\bvat\b|thue|\btax\b/.test(s),
        w = /hoa don|phieu|hinh thuc|phuong thuc/.test(s) ? 0 : /thanh toan|phai tra|grand total|amount due|total due/.test(s) ? 4 : /tong cong/.test(s) ? 3 : /tong tien|thanh tien|\btong\b|\btotal\b|\bcong\b/.test(s) && !/sub\s?total|so luong|tong sl/.test(s) ? 2 : 0;
      var nums = function (t) {
        var l = []; t = t.replace(/\d{1,2}[:h]\d{2}(:\d{2})?|\d{1,4}[\/-]\d{1,2}([\/-]\d{2,4})?/g, ' ').replace(/(\d)([.,])\s(?=\d{3}(?![.,]?\d))/g, '$1$2');
        (t.match(/\d[\d.,]*\d|\d/g) || []).forEach(function (z) {
          var v = dec ? +(/[.,]\d{1,2}$/.test(z) ? z.replace(/[.,](?=\d{3})/g, '').replace(/,(\d{1,2})$/, '.$1') : z.replace(/[.,]/g, '')) : /^\d{1,3}([.,]\d{3})+$/.test(z) ? +z.replace(/[.,]/g, '') : /^\d{4,9}$/.test(z) && z[0] !== '0' ? +z : 0;
          if (!dec && v && (v < 1000 || v % 100)) v = 0; if (dec && !/[.,]\d{2}$/.test(z) && !w) v = 0;
          if (v > 0 && v < 1e10) l.push(Math.round(v * Math.pow(10, dec)));
        }); return l;
      };
      var l = nums(s); if (w && !l.length && ls[i + 1] && !bad && !/[a-z]{4}/.test(ls[i + 1])) l = nums(ls[i + 1]); /* số nằm ở dòng dưới */
      if (!bad) l.forEach(function (v) { got.push({ v: v, w: w }); });
    });
    got.sort(function (a, b) { return b.w - a.w || b.v - a.v; });
    return got.map(function (x) { return x.v; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 3);
  }

  /* ------------------------------------------------------------ ghi khoản chi, ghi tiền góp */
  var F = null; /* khoản đang ghi */
  function openForm(k, x) {
    var out = k === 'out', c = cur(), me = myKey(), can = window.SpeechRecognition || window.webkitSpeechRecognition;
    hush(); F = { k: k, id: x ? x.id : uuid(), edit: !!x, img: undefined, old: x && x.image, hand: {}, extra: x ? x.ps.concat(x.who || []) : [], ps: {}, gid: D.group.id, read: 0 };
    (x ? x.ps.map(function (p) { return p.k; }) : out ? [me] : []).forEach(function (p) { F.ps[p] = 1; });
    var b = X.sheet('<form class="mx-form" id="qyF">' + (out ? '<div id="qyB"></div>' + (x ? '' : '<label class="qy-lb" for="qySay">' + L('Nói hoặc gõ nội dung') + '</label><div class="qy-say"><input id="qySay" maxlength="300" autocomplete="off" enterkeyhint="done" placeholder="' + esc(L('Ví dụ: ăn lẩu 850k cùng Nam, Hương')) + '">' + (can ? '<button type="button" class="qy-mic" aria-label="' + esc(L('Bấm để nói')) + '">🎤</button>' : '') + '</div>' + (can ? '' : '<small class="mx-mut">' + L('Muốn nói thì bấm micro trên bàn phím.') + '</small>')) +
        '<label>' + L('Lý do chi') + '<input name="n" maxlength="160" autocomplete="off" value="' + esc(x ? x.n : '') + '"></label>' : '') +
      '<label>' + L(out ? 'Số tiền' : 'Mỗi người góp') + ' (' + c + ')<input name="a" autocomplete="off" maxlength="40" value="' + esc(x ? T.raw(x.each || x.a, c) : '') + '" placeholder="' + esc(T.eg(c)) + '"></label><small class="tn-sh" id="qySum" aria-live="polite"></small>' +
      '<label>' + L(out ? 'Ngày chi' : 'Ngày góp') + '<input name="d" type="date" required max="' + K.fDay() + '" value="' + (x ? x.d : K.fDay()) + '"></label>' +
      (out ? '<label>' + L('Ai trả tiền?') + '<select name="who"></select></label>' : '') + '<p class="qy-lb">' + L(out ? 'Ai đi cùng?' : 'Ai góp?') + '</p>' + (out ? '' : '<small class="mx-mut">' + L('Không chọn ai thì ghi là quỹ có sẵn.') + '</small>') + '<div class="qy-ps" role="group" aria-label="' + esc(L(out ? 'Ai đi cùng?' : 'Ai góp?')) + '"></div>' +
      '<div class="qy-add"><input id="qyNm" maxlength="40" autocomplete="off" aria-label="' + esc(L('Tên người khác')) + '" placeholder="' + esc(L('Tên người khác')) + '"><button type="button" class="mx-btn ghost" data-nm>' + L('Thêm') + '</button></div>' +
      (out ? '' : '<label>' + L('Ghi chú') + '<input name="n" maxlength="160" autocomplete="off" placeholder="' + esc(L('Ví dụ: Quỹ quý 1')) + '" value="' + esc(x ? x.n : '') + '"></label>') + '<p class="tn-er" role="alert"></p><button class="mx-btn">' + L('Lưu') + '</button></form>',
      { title: L(x ? out ? 'Sửa khoản chi' : 'Sửa tiền góp' : out ? 'Ghi khoản chi' : 'Ghi tiền góp'), id: out ? 'quychi' : 'quygop' });
    var f = $('#qyF', b), E = f.elements, mine = F, kept = F.extra.slice();
    function folks() { var l = everyone(); F.extra.forEach(function (p) { if (!l.some(function (z) { return z.k === p.k; })) l.push(p); }); return l; }
    function people() {
      var l = folks(), all = l.every(function (p) { return F.ps[p.k]; });
      $('.qy-ps', f).innerHTML = (l.length > 2 ? '<button type="button" data-all>' + L(all ? 'Bỏ chọn hết' : 'Chọn hết') + '</button>' : '') + l.map(function (p) { return '<button type="button" data-p="' + esc(p.k) + '" aria-pressed="' + !!F.ps[p.k] + '">' + (F.ps[p.k] ? '✓ ' : '') + esc(p.n) + '</button>'; }).join('');
      if (E.who) { var w = E.who.value || (x && x.who ? x.who.k : me); E.who.innerHTML = l.map(function (p) { return '<option value="' + esc(p.k) + '">' + esc(p.k === me ? L('{x} (bạn)', { x: p.n }) : p.n) + '</option>'; }).join(''); E.who.value = w; }
      sum();
    }
    function sum() { var a = T.money(E.a.value, c), n = folks().filter(function (p) { return F.ps[p.k]; }).length; $('#qySum', f).textContent = !a ? '' : !out && n > 1 ? T.fmt(a, c) + ' × ' + n + '. ' + L('Tổng cộng {x}', { x: T.fmt(a * n, c) }) : T.fmt(a, c); }
    function bill(state, l) {
      var u = F.img || (F.img === undefined && F.old ? X.src(F.old) : ''), h = $('#qyB', f); if (!h) return;
      var pick = function (t, cls) { return '<label class="' + cls + '">' + t + '<input type="file" accept="image/*" style="position:absolute;opacity:0;width:1px;height:1px" data-bill></label>'; };
      h.innerHTML = !u ? pick('📷 ' + L('Chụp bill hoặc chọn ảnh'), 'qy-cam') : '<div class="qy-bill"><img src="' + esc(u) + '" alt=""><div aria-live="polite">' + (state === 'read' ? '<p>' + L('Đang đọc số tiền trên bill…') + '</p>' : l ? l.length ? '<p>' + L('Số đọc được trên bill, bạn kiểm tra lại nhé:') + '</p><div class="qy-ns">' + l.map(function (v) { return '<button type="button" data-v="' + v + '" aria-pressed="' + (T.money(E.a.value, c) === v) + '">' + T.fmt(v, c) + '</button>'; }).join('') + '</div>' : '<p>' + L('Chưa đọc được số tiền. Bạn nhập tay nhé.') + '</p>' : '') +
        '<div class="mx-row">' + pick(L('Đổi ảnh'), 'mx-lnk') + '<button type="button" class="mx-lnk" data-nobill>' + L('Bỏ ảnh') + '</button></div></div></div>';
    }
    async function read(file) {
      var n = ++F.read, img;
      try { img = await A.shrink(file, 1280, 0.72); } catch (e) { return err(e); }
      if (F !== mine || n !== F.read) return; F.img = img; bill('read'); F.nums = [];
      var url = URL.createObjectURL(file);
      try { var w = await getReader(), r = await w.recognize(await gray(url)); F.nums = amountsIn(r.data.text, c); } catch (e) { F.nums = []; }
      URL.revokeObjectURL(url);
      if (F !== mine || n !== F.read || !f.isConnected) return;
      if (F.nums.length && !F.hand.a && !E.a.value.trim()) { E.a.value = T.raw(F.nums[0], c); sum(); }
      bill('', F.nums);
    }
    function say() {
      var r = understand($('#qySay', f).value, c);
      if (!F.hand.n) E.n.value = r.n; if (r.a && !F.hand.a) { E.a.value = T.raw(r.a, c); if (F.nums) bill('', F.nums); }
      if (!F.hand.d) E.d.value = r.d <= K.fDay() ? r.d : K.fDay();
      if (r.who && !F.hand.who) E.who.value = r.who.k;
      if (r.ps && !F.hand.ps) { F.ps = {}; F.ps[E.who.value] = 1; r.ps.forEach(function (p) { F.ps[p.k] = 1; }); F.extra = kept.concat(r.ps); people(); }
      sum();
    }
    function addName() {
      var i = $('#qyNm', f), l = folks(); if (!i.value.trim()) return true;
      i.value.split(/[,;]/).map(function (s) { return s.replace(/\s+/g, ' ').trim().slice(0, 40); }).filter(Boolean).forEach(function (n) {
        var p = l.filter(function (z) { return z.n.toLowerCase() === n.toLowerCase(); })[0]; if (!p) { p = { k: 'n:' + n, n: n }; F.extra.push(p); } F.ps[p.k] = 1;
      });
      i.value = ''; F.hand.ps = 1; people();
    }
    people(); bill(); if (!out) setTimeout(function () { E.a.focus(); }, 60);
    f.addEventListener('input', function (e) { var t = e.target; if (t.id === 'qySay') return say(); if (t.name) F.hand[t.name] = 1; if (t.name === 'a') { sum(); if (F.nums && F.img) f.querySelectorAll('[data-v]').forEach(function (z) { z.setAttribute('aria-pressed', T.money(E.a.value, c) === +z.dataset.v); }); } });
    f.addEventListener('change', function (e) { if ('bill' in e.target.dataset && e.target.files[0]) read(e.target.files[0]); });
    f.addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; if (e.target.id === 'qyNm') { e.preventDefault(); addName(); } else if (e.target.id === 'qySay') { e.preventDefault(); e.target.blur(); } });
    f.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.classList.contains('qy-mic')) listen(t, $('#qySay', f));
      else if (t.dataset.p) { F.hand.ps = 1; if (F.ps[t.dataset.p]) delete F.ps[t.dataset.p]; else F.ps[t.dataset.p] = 1; var k = t.dataset.p; people(); f.querySelectorAll('[data-p]').forEach(function (z) { if (z.dataset.p === k) z.focus(); }); }
      else if ('all' in t.dataset) { var l = folks(), on = !l.every(function (p) { return F.ps[p.k]; }); F.hand.ps = 1; F.ps = {}; if (on) l.forEach(function (p) { F.ps[p.k] = 1; }); people(); $('[data-all]', f).focus(); }
      else if ('nm' in t.dataset) addName();
      else if (t.dataset.v) { F.hand.a = 1; E.a.value = T.raw(+t.dataset.v, c); sum(); bill('', F.nums); }
      else if ('nobill' in t.dataset) { F.read++; F.img = null; F.nums = null; bill(); }
    });
    f.onsubmit = async function (e) {
      e.preventDefault(); var bt = $('button.mx-btn:not([type])', f), er = $('.tn-er', f), a; if (bt.disabled) return; hush(); addName(); er.textContent = '';
      a = T.money(E.a.value, c);
      if (out && !E.n.value.trim()) { er.textContent = L('Bạn ghi lý do chi nhé.'); return E.n.focus(); }
      if (!a) { er.textContent = L('Số tiền chưa đúng. Ví dụ: {x}.', { x: T.eg(c) }); return E.a.focus(); }
      X.busy(bt, true);
      try {
        var r = await A.post('/funds/' + F.gid + '/items', { id: F.id, edit: F.edit, k: k, a: a, cur: c, n: E.n.value, d: E.d.value, who: out ? E.who.value : '', ps: folks().filter(function (p) { return F.ps[p.k]; }).map(function (p) { return p.k; }), image: F.img });
        got(r); tab = k; if (F !== mine || !f.isConnected) return;
        F = null; Y.toast(L('Đã ghi. Quỹ còn {x}.', { x: T.fmt(r.left, r.cur) })); X.back();
      } catch (z) { er.textContent = z.message; X.busy(bt, false); }
    };
  }

  /* ------------------------------------------------------------ thành viên, link mời */
  function openMem(keep) {
    var own = D.group.ownerId === (A.user() || {}).id, gid = D.group.id;
    X.backTo.quymem = function () { openMem(true); };
    var b = X.sheet((D.group.own ? '<button class="mx-btn" data-qy-inv="' + esc(gid) + '" style="width:100%">🔗 ' + L('Gửi link mời vào nhóm') + '</button><p class="mx-mut mx-small">' + L('Ai mở link rồi đăng nhập là vào được nhóm, xem được chat và quỹ.') + (own ? ' <button class="mx-lnk" data-fresh>' + L('Đổi link mới') + '</button>' : '') + '</p>' : '') +
      '<p class="qy-lb">' + L('Thành viên') + '</p><ul class="qy-pp">' + D.members.map(function (u) { return '<li><span>' + esc('u:' + u.id === myKey() ? L('{x} (bạn)', { x: u.name }) : u.name) + (u.id === D.group.ownerId ? ' <small class="mx-mut">' + L('Người lập nhóm') + '</small>' : '') + '</span>' + (own && D.group.own && 'u:' + u.id !== myKey() ? '<button class="mx-lnk danger" data-kick="' + esc(u.id) + '">' + L('Mời ra') + '</button>' : '') + '</li>'; }).join('') + '</ul>' +
      '<button class="mx-btn ghost sm" data-addf>' + L('Thêm bạn đã kết nối') + '</button><p class="qy-lb">' + L('Người chưa dùng app') + '</p><ul class="qy-pp">' + D.guests.map(function (n, i) { return '<li><span>' + esc(n) + '</span><button class="mx-lnk danger" data-gx="' + i + '">' + L('Bỏ tên') + '</button></li>'; }).join('') + '</ul>' +
      '<form class="qy-add mx-form"><input maxlength="300" autocomplete="off" aria-label="' + esc(L('Người chưa dùng app')) + '" placeholder="' + esc(L('Tên cách nhau bằng dấu phẩy, ví dụ: Hùng, Lan')) + '"><button class="mx-btn ghost">' + L('Thêm') + '</button></form>', { title: L('Thành viên'), id: 'quymem', keep: keep });
    async function guests(l, bt) { X.busy(bt, true); try { got(await A.post('/funds/' + gid, { cur: cur(), guests: l })); if (X.sheetId() === 'quymem') openMem(true); } catch (e) { err(e); X.busy(bt, false); } }
    $('form', b).onsubmit = function (e) { e.preventDefault(); var v = $('input', this).value; if (v.trim()) guests(D.guests.concat(v.split(/[,;]/)), $('button', this)); };
    b.querySelectorAll('[data-gx]').forEach(function (z) { z.onclick = function () { guests(D.guests.filter(function (n, i) { return i !== +z.dataset.gx; }), z); }; });
    b.querySelectorAll('[data-kick]').forEach(function (z) {
      z.onclick = async function () {
        var u = D.members.filter(function (m) { return m.id === z.dataset.kick; })[0]; if (!u || !confirm(L('Mời {x} ra khỏi nhóm? Link mời cũ cũng hết dùng được.', { x: u.name }))) return;
        X.busy(z, true); try { got(await A.post('/funds/' + gid + '/kick', { userId: u.id })); if (X.sheetId() === 'quymem') openMem(true); } catch (e) { err(e); X.busy(z, false); }
      };
    });
    $('[data-addf]', b).onclick = function () { X.addPeople(gid, D.members.map(function (u) { return u.id; }), function () { load(gid).then(function () { X.back(); }); }); };
    var fr = $('[data-fresh]', b); if (fr) fr.onclick = async function () { if (!confirm(L('Link cũ sẽ hết dùng được. Đổi link mới?'))) return; try { await A.post('/funds/' + gid + '/invite', { fresh: true }); Y.toast(L('Đã đổi link mới.')); } catch (e) { err(e); } };
  }
  async function invite(gid, bt) {
    X.busy(bt, true);
    try {
      var r = await A.post('/funds/' + gid + '/invite'), u = X.publicUrl(), t = L('Mời bạn vào nhóm {x}', { x: r.name }), s = L('{x}: nhóm có chat và sổ quỹ chung. Bấm vào để tham gia: ', { x: r.name });
      u.searchParams.set('nhomban', r.code); u = new URL(A.gt(u.href, 'nhom')); X.busy(bt, false);
      if (navigator.share) { try { return await navigator.share({ title: t, text: s, url: u.href }); } catch (e) { if (e && e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(s + u.href); Y.toast(L('Đã chép link mời. Bạn dán vào Zalo gửi cả nhóm nhé.')); } catch (e) { prompt(L('Chép link này:'), u.href); }
    } catch (e) { err(e); X.busy(bt, false); }
  }
  /* Mở app từ link mời ?nhomban=<mã>. Chưa đăng nhập thì đăng nhập trước; chờ các bảng khác (mã khôi phục, lời mời vào vòng) đóng rồi mới hỏi */
  var JK = 'yk-nhomban', join = null, joinT = 0;
  async function readJoin() {
    var w = X.topWin(), c = null;
    try { var u = new URL(w.location.href); c = u.searchParams.get('nhomban'); if (c) { u.searchParams.delete('nhomban'); w.history.replaceState(w.history.state, '', u.href); localStorage.setItem(JK, c); } } catch (e) { /* khung khác tên miền */ }
    c = c || localStorage.getItem(JK); if (!c) return;
    try { join = await A.get('/group-invite/' + encodeURIComponent(c)); join.code = c; } catch (e) { if (e.status) localStorage.removeItem(JK); return err(e); }
    if (!A.token() && X.sheetId() === '') X.needLogin(L('Đăng nhập hoặc tạo tài khoản để vào nhóm {x}.', { x: join.name }));
    waitJoin();
  }
  function waitJoin() { clearInterval(joinT); if (join) joinT = setInterval(function () { if (A.token() && X.sheetId() === '') { clearInterval(joinT); openJoin(); } }, 700); }
  function openJoin() {
    var j = join; join = null;
    var b = X.sheet('<div class="mx-center"><p style="font-size:44px;margin:0">👥</p><h3>' + esc(j.name) + '</h3><p>' + L('Bạn được mời vào nhóm {x}, đang có {n} người.', { x: esc(j.name), n: j.members }) + '</p></div><p class="mx-mut">' + L('Người trong nhóm thấy tên và ảnh của bạn. Bạn cùng xem chat và sổ quỹ của nhóm.') + '</p><div class="mx-row"><button class="mx-btn" data-ok>' + L('Vào nhóm') + '</button><button class="mx-btn ghost" data-no>' + L('Để sau') + '</button></div>', { title: L('Lời mời vào nhóm'), id: 'quyvao' });
    $('[data-ok]', b).onclick = async function () { X.busy(this, true); try { var r = await A.post('/funds/join', { code: j.code }); localStorage.removeItem(JK); X.close(); loadList(); openFund(r.id); } catch (e) { err(e); if (e.status) localStorage.removeItem(JK); X.busy(this, false); } };
    $('[data-no]', b).onclick = function () { localStorage.removeItem(JK); X.close(); };
  }

  /* ------------------------------------------------------------ nối vào khung chat và các nút */
  function word(f) { return L(f.op === 'add' ? f.k === 'in' ? 'Góp quỹ' : 'Chi' : (f.op === 'del' ? 'Xóa khoản ' : 'Sửa khoản ') + (f.k === 'in' ? 'góp' : 'chi')); }
  window.QUY = {
    tabs: tabs, open: openFund, understand: function (s, c, d) { D = d || D; return understand(s, c); }, amountsIn: amountsIn,
    /* Dòng báo trong Chat mỗi khi quỹ có khoản mới (người dùng muốn giữ, 24/12/2026); bấm vào thì sang mục Quỹ */
    card: function (m) { var f = m.fund, gid = X.sheetId().slice(3); return '<button class="qy-card" data-qy="' + esc(gid) + '" data-t="' + (f.k === 'in' ? 'in' : 'out') + '"><b>💰 ' + word(f) + ' ' + T.fmt(f.a, f.cur) + '</b>' + (f.n ? '<span>' + esc(f.n) + '</span>' : '') + '<small>' + L('Quỹ còn {x}', { x: T.fmt(f.left, f.cur) }) + '</small></button>'; }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-qy],[data-qy-login],[data-qy-new],[data-qy-chat],[data-qy-fund],[data-qy-f],[data-qy-mem],[data-qy-tab],[data-qy-i],[data-qy-inv]'); if (!b) return; var d = b.dataset;
    if (d.qy) openFund(d.qy, /^gr:/.test(X.sheetId()), d.t || 'out');
    else if ('qyLogin' in d) X.needLogin(L('Đăng nhập để tạo nhóm và ghi quỹ cùng bạn bè.'));
    else if ('qyNew' in d) openNew();
    else if (d.qyChat) { if (X.sheetId() !== 'gr:' + d.qyChat) X.openGroup(d.qyChat, true); }
    else if (d.qyFund) { if (X.sheetId() !== 'quy:' + d.qyFund) openFund(d.qyFund, true); }
    else if (d.qyF) D && openForm(d.qyF);
    else if ('qyMem' in d) D && openMem();
    else if (d.qyTab) { tab = d.qyTab; paint(); $('[data-qy-tab=' + tab + ']').focus({ preventScroll: true }); }
    else if (d.qyI) openItem(d.qyI);
    else if (d.qyInv) invite(d.qyInv, b);
  });
  document.addEventListener('change', async function (e) { if (!e.target.matches || !e.target.matches('[data-qy-cur]')) return; try { got(await A.post('/funds/' + D.group.id, { cur: e.target.value })); } catch (x) { err(x); } paint(); });
  window.addEventListener('mxlive', function (e) { var d = e.detail; if (d.type !== 'group') return; if (d.kind === 'fund' && X.sheetId() === 'gr:' + d.groupId) { var q = $('[data-qy-fund]'); if (q && !$('.qy-dot', q)) q.insertAdjacentHTML('beforeend', dot()); } if (D && d.groupId === D.group.id && !d.quiet && /^quy/.test(X.sheetId())) load(D.group.id); if (d.kind === 'fund' && Y.view === 'nhomban') loadList(); });
  A.on(function () { if (!A.token()) { D = null; GL = null; } paintList(); if (Y.view === 'nhomban') loadList(); waitJoin(); });
  readJoin();
  if (Y.view === 'nhomban') Y.render();
})();
