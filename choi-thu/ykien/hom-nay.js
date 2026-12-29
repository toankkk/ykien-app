/* "Hôm nay của bạn" ở trang chủ, ngay dưới hai nút cho và nhận (người dùng muốn 24/12/2026): bạn vui không, hôm nay làm được gì ý nghĩa.
   Dùng chung dữ liệu với màn Bản thân (S.self: days[ngày].mood, gr và deeds), nên ghi ở đâu cũng thấy ở cả hai nơi. Đã đăng nhập thì lưu trong tài khoản (/v1/social/diary/sync),
   đổi máy vẫn còn; chưa đăng nhập thì lưu trên máy, đăng nhập xong tự đưa lên.
   Không điểm, không đếm chuỗi ngày, không so với ai. dong-tin.js gọi HOMNAY.card(). */
(function () {
  var Y = window.YK, X = window.MXH, K = window.YKC, A = window.MXHAPI;
  if (!A || !Y || !X || !K || !Y.SF) return;
  var esc = Y.esc;
  var EN = {
    'Hôm nay của bạn': 'Your day', 'Chỉ mình bạn thấy': 'Only you can see this', 'Hôm nay bạn vui không?': 'Are you happy today?',
    'Rất vui': 'Great', 'Vui': 'Good', 'Bình thường': 'Okay', 'Buồn': 'Sad', 'Rất buồn': 'Very sad',
    'Thật vui khi bạn có một ngày như vậy.': 'So glad you are having a day like this.', 'Một ngày vui, đáng nhớ lắm.': 'A good day, worth remembering.', 'Ngày bình thường cũng là một ngày quý.': 'An ordinary day is precious too.',
    'Buồn cũng không sao. Bạn cứ từ từ nhé.': 'It is okay to be sad. Take your time.', 'Bạn không phải chịu một mình. Kể cho một người bạn tin nhé.': 'You do not have to carry this alone. Talk to someone you trust.', 'Nhắn cho người thân': 'Message someone close',
    'Hôm nay bạn làm được gì ý nghĩa?': 'What meaningful thing did you do today?', 'Việc nhỏ cũng tính': 'Small things count', 'Ghi lại': 'Save',
    'Gọi bố mẹ': 'Called my parents', 'Giúp một người': 'Helped someone', 'Cho đi một món': 'Gave something away', 'Nói lời cảm ơn': 'Said thank you',
    'Ghi thêm': 'Add more', 'Kể cho người thân': 'Tell my people', 'Những ngày qua': 'Past days', 'Xong': 'Done', 'Đổi': 'Change',
    'Chưa có ngày nào được ghi.': 'Nothing written yet.', 'Biết ơn: {x}': 'Grateful for: {x}', 'Xóa': 'Delete', 'Xóa dòng này?': 'Delete this line?',
    'Đang lưu trên máy này. Đăng nhập để đổi máy vẫn còn.': 'Kept on this device for now. Log in to keep it when you change devices.', 'Đăng nhập': 'Log in',
    'Đã lưu trong tài khoản của bạn, đổi máy vẫn còn.': 'Saved in your account. It stays when you change devices.', 'Đang chờ gửi lên máy chủ. App sẽ tự gửi lại.': 'Waiting to be sent to the server. The app will retry by itself.', 'Đăng nhập để cảm xúc và việc bạn ghi không mất khi đổi máy.': 'Log in so your moods and notes stay when you change devices.',
    'Riêng bạn': 'Private', 'Đã ghi 1 việc ý nghĩa': '1 good thing noted', 'Đã ghi {n} việc ý nghĩa': '{n} good things noted', 'Mở Bản thân': 'Open Myself', 'Ghi một việc ý nghĩa hôm nay': 'Note one good thing you did today', 'Bấm một việc bạn vừa làm, hoặc tự viết.': 'Tap something you did, or write your own.', 'Hôm nay bạn đã ghi': 'Written today', 'Bạn ghi việc này rồi, thử một việc khác nhé': 'You already wrote this one. Try another.'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  /* Cùng thứ tự với SF_MOOD trong index.html */
  var MOOD = [['😄', 'Rất vui', 'Thật vui khi bạn có một ngày như vậy.'], ['🙂', 'Vui', 'Một ngày vui, đáng nhớ lắm.'], ['😐', 'Bình thường', 'Ngày bình thường cũng là một ngày quý.'],
    ['😔', 'Buồn', 'Buồn cũng không sao. Bạn cứ từ từ nhé.'], ['😢', 'Rất buồn', 'Bạn không phải chịu một mình. Kể cho một người bạn tin nhé.']];
  var QUICK = ['Gọi bố mẹ', 'Giúp một người', 'Cho đi một món', 'Nói lời cảm ơn'];
  var text = '', open = false, day = K.fDay();

  function today() { return Y.SF().days[K.fDay()] || {}; }
  function deeds(d) { return Y.SF().deeds.filter(function (x) { return x.d === d; }); }
  function past() { var s = Y.SF(); return s.deeds.length || Object.keys(s.days).some(function (k) { return s.days[k].mood != null || s.days[k].gr; }); }
  function lock() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'; }
  function card() {
    if (day !== K.fDay()) { day = K.fDay(); open = false; }
    /* Người dùng chốt 29/12/2026: ở trang chủ chỉ là một hàng để món đang cho hiện ngay lúc mở app.
       Chưa chọn: một hàng mặt cười. Chọn rồi: một hàng tóm tắt. Bấm vào thì mới mở phần ghi việc, danh sách, chia sẻ. */
    var d = today(), l = deeds(day), m = d.mood != null ? MOOD[d.mood] : null;
    var old = past() ? '<button class="hn-l hn-p" data-hn="past" aria-label="' + esc(L('Những ngày qua')) + '" title="' + esc(L('Những ngày qua')) + '">📅</button>' : '';
    var h = '<section class="hn' + (open ? '' : ' gon') + '" id="hnCard" aria-label="' + esc(L('Hôm nay của bạn')) + '">';
    if (!open && (m || l.length)) return h + '<div class="hn-1"><span class="hn-e" aria-hidden="true">' + (m ? m[0] : '🌼') + '</span><p><b>' + L(m ? m[1] : 'Hôm nay của bạn') + '</b><small>' + (l.length ? L(l.length === 1 ? 'Đã ghi 1 việc ý nghĩa' : 'Đã ghi {n} việc ý nghĩa', { n: l.length }) : L('Hôm nay của bạn')) + '</small></p><button class="hn-l" data-hn="more">' + L('Ghi thêm') + '</button>' + old + '</div></section>';
    h += '<div class="hn-h"><h2 id="hnQ1">' + L('Hôm nay bạn vui không?') + '</h2><small>' + lock() + L('Riêng bạn') + '</small>' + (open ? '' : old) + '</div><div class="hn-m" role="group" aria-labelledby="hnQ1">' + MOOD.map(function (x, i) {
      return '<button data-hn-m="' + i + '" aria-label="' + esc(L(x[1])) + '" title="' + esc(L(x[1])) + '" aria-pressed="' + (d.mood === i) + '"><span aria-hidden="true">' + x[0] + '</span></button>'; }).join('') + '</div>';
    if (!open) return h + '</section>';
    if (m) h += '<p class="hn-r" role="status"><b>' + L(m[1]) + '.</b> ' + L(m[2]) + (d.mood > 2 ? ' <button class="hn-l" data-hn="msg">' + L('Nhắn cho người thân') + '</button>' : '') + '</p>';
    if (l.length) h += '<ul class="hn-d">' + l.map(function (x) { return '<li>' + esc(x.x) + '</li>'; }).join('') + '</ul>';
    h += '<form class="hn-f" id="hnForm"><label class="hn-q" for="hnX">' + L('Hôm nay bạn làm được gì ý nghĩa?') + '</label>' +
      '<div><input id="hnX" maxlength="140" autocomplete="off" placeholder="' + esc(L('Việc nhỏ cũng tính')) + '" value="' + esc(text) + '"><button class="mx-btn sm">' + L('Ghi lại') + '</button></div></form>' +
      '<div class="hn-c">' + QUICK.map(function (x) { return '<button data-hn-k="' + esc(L(x)) + '">' + L(x) + '</button>'; }).join('') + '</div>';
    h += '<footer><button class="hn-l" data-hn="less">' + L('Xong') + '</button>' + (l.length ? '<button class="hn-l" data-hn="tell">' + L('Kể cho người thân') + '</button>' : '') + (past() ? '<button class="hn-l" data-hn="past">' + L('Những ngày qua') + '</button>' : '') + '</footer>';
    return h + (l.length && !A.token() ? '<p class="hn-g">' + L('Đang lưu trên máy này. Đăng nhập để đổi máy vẫn còn.') + ' <button class="hn-l" data-hn="login">' + L('Đăng nhập') + '</button></p>' : '') + '</section>';
  }
  function paint() { var c = $('#hnCard'); if (c) c.outerHTML = card(); }
  /* Dòng tin tải xong có thể vẽ lại trang khi đang gõ: giữ chữ và con trỏ */
  function keep() {
    var a = document.activeElement; if (!a || a.id !== 'hnX') return;
    var p = a.selectionStart;
    setTimeout(function () { var n = $('#hnX'); if (n && n !== document.activeElement) { n.focus({ preventScroll: true }); try { n.setSelectionRange(p, p); } catch (e) { /* bỏ qua */ } } }, 0);
  }
  function add(v) {
    v = v.trim().slice(0, 140); if (!v) return;
    var s = Y.SF(), d = K.fDay();
    if (!deeds(d).some(function (x) { return x.x === v; })) { s.deeds.unshift({ id: 'k' + Y.uid(), x: v, d: d, hn: 1, at: Date.now() }); s.deeds = s.deeds.slice(0, 400); Y.save(); changed(); }
    text = ''; open = false; paint();
    var n = $('#hnCard [data-hn=more],#hnX'); if (n && !X.sheetId()) n.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------ những ngày qua */
  function when(k) {
    var p = k.split('-');
    return new Date(Date.UTC(+p[0], p[1] - 1, +p[2])).toLocaleDateString(Y.S.lang === 'vi' ? 'vi-VN' : NGU.l('en'), { weekday: 'long', day: 'numeric', month: 'numeric', timeZone: 'UTC' });
  }
  function pastHtml() {
    var s = Y.SF(), by = {};
    s.deeds.forEach(function (x) { (by[x.d] = by[x.d] || []).push(x); });
    Object.keys(s.days).forEach(function (k) { if (s.days[k].mood != null || s.days[k].gr) by[k] = by[k] || []; });
    var ks = Object.keys(by).sort().reverse().slice(0, 60);
    return (ks.length ? ks.map(function (k) {
      var d = s.days[k] || {}, m = d.mood != null ? MOOD[d.mood] : null;
      return '<div class="hn-day"><span class="hn-e">' + (m ? m[0] : '🌼') + '</span><div><b>' + esc(when(k)) + '</b>' + (m ? '<small>' + L(m[1]) + '</small>' : '') +
        by[k].map(function (x) { return '<p><span>' + esc(x.x) + '</span><button class="mx-more" data-hn-x="' + esc(x.id) + '" aria-label="' + esc(L('Xóa') + ': ' + x.x) + '">✕</button></p>'; }).join('') +
        (d.gr ? '<p><span>' + L('Biết ơn: {x}', { x: esc(d.gr) }) + '</span></p>' : '') + '</div></div>';
    }).join('') : '<div class="mx-empty">' + L('Chưa có ngày nào được ghi.') + '</div>') +
      '<p class="mx-mut mx-small">' + L(!A.token() ? 'Đang lưu trên máy này. Đăng nhập để đổi máy vẫn còn.' : waiting() ? 'Đang chờ gửi lên máy chủ. App sẽ tự gửi lại.' : 'Đã lưu trong tài khoản của bạn, đổi máy vẫn còn.') + '</p>' + (A.token() ? '' : '<button class="mx-btn" data-hn="login">' + L('Đăng nhập') + '</button>') + '<button class="mx-btn ghost" data-hn="self">' + L('Mở Bản thân') + '</button>';
  }
  /* Cửa sổ khi bấm việc này từ Cây của tôi (cay-toi.js): chỉ có phần ghi việc ý nghĩa */
  function viec() {
    var l = deeds(K.fDay()), b = X.sheet('<form class="hn-f" id="hnvForm"><label class="hn-q" for="hnvX">' + L('Hôm nay bạn làm được gì ý nghĩa?') + '</label><p class="mx-mut">' + L('Bấm một việc bạn vừa làm, hoặc tự viết.') + '</p><div class="hn-c">' + QUICK.map(function (x) { return '<button type="button" data-hnv>' + L(x) + '</button>'; }).join('') + '</div>' +
      '<div><input id="hnvX" maxlength="140" autocomplete="off" placeholder="' + esc(L('Việc nhỏ cũng tính')) + '"><button class="mx-btn sm">' + L('Ghi lại') + '</button></div></form>' + (l.length ? '<p class="mx-lbl">' + L('Hôm nay bạn đã ghi') + '</p><ul class="hn-d">' + l.map(function (x) { return '<li>' + esc(x.x) + '</li>'; }).join('') + '</ul>' : '') + '<p class="mx-mut mx-small">🔒 ' + L('Chỉ mình bạn thấy') + '</p>', { title: L('Ghi một việc ý nghĩa hôm nay'), id: 'hnviec' });
    function put(v) { v = v.trim(); if (!v) return $('#hnvX', b).focus(); if (deeds(K.fDay()).some(function (x) { return x.x === v; })) return Y.toast(L('Bạn ghi việc này rồi, thử một việc khác nhé')); add(v); VIEC.wait(); }
    b.querySelectorAll('[data-hnv]').forEach(function (x) { x.onclick = function () { put(x.textContent); }; });
    $('form', b).onsubmit = function (e) { e.preventDefault(); put($('#hnvX', b).value); };
  }
  function showPast(k) { X.sheet(pastHtml(), { title: L('Những ngày qua'), id: 'homnay', keep: k }); }

  document.addEventListener('input', function (e) { if (e.target.id === 'hnX') text = e.target.value; });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'hnForm') return;
    e.preventDefault(); var i = $('#hnX'); if (i.value.trim()) add(i.value); else i.focus();
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-hn],[data-hn-m],[data-hn-k],[data-hn-x]'); if (!b) return;
    var d = b.dataset;
    if (d.hnM) {
      var i = +d.hnM, t = Y.sfD(); t.mood = t.mood === i ? null : i; t.mAt = Date.now(); Y.save(); changed(); open = t.mood !== null; paint();
      var n = $('[data-hn-m="' + i + '"]'); if (n) n.focus({ preventScroll: true }); return;
    }
    if (d.hnK) return add(d.hnK);
    if (d.hnX) {
      if (!confirm(L('Xóa dòng này?'))) return;
      var s = Y.SF(), g = s.deeds.filter(function (x) { return x.id === d.hnX; })[0]; s.deeds = s.deeds.filter(function (x) { return x.id !== d.hnX; }); Y.save(); if (g) removed(g); paint(); return showPast(true);
    }
    if (d.hn === 'more') { open = true; paint(); $('#hnX').focus({ preventScroll: true }); }
    else if (d.hn === 'less') { open = false; paint(); }
    else if (d.hn === 'past') { showPast(); sync(); }
    else if (d.hn === 'login') X.needLogin(L('Đăng nhập để cảm xúc và việc bạn ghi không mất khi đổi máy.'));
    else if (d.hn === 'self') { X.close(); Y.go('self'); }
    else if (d.hn === 'msg') { if (window.MXHAPI && MXHAPI.token()) X.open('msgs'); else Y.go('nguoithan'); }
    else if (d.hn === 'tell') X.open('compose', { kind: 'moment', text: deeds(K.fDay()).map(function (x) { return x.x; }).reverse().join('\n') });
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) return; if (day !== K.fDay()) paint(); if (Date.now() - syncAt > (waiting() ? 30000 : 300000)) sync(); });

  /* ------------------------------------------------------------ lưu trong tài khoản
     Mỗi tài khoản có một bản gương trên máy: khóa 'yk-hn:<id>' = { since, days: { ngày: { m: [cảm xúc, giờ], g: [biết ơn, giờ], d: { id: [việc | null, giờ] } } }, cho: { ngày: 1 } }.
     Mục sửa sau thắng; việc đã xóa để null cho máy kia cũng xóa. 'cho' là các ngày chưa gửi được.
     S.self.hnU là chủ của phần đang hiện: đổi tài khoản hoặc đăng xuất thì dọn khỏi màn, để người dùng chung máy không đọc được. */
  function uid() { var u = A.token() && A.user(); return u ? u.id : null; }
  function key(u) { return 'yk-hn:' + u; }
  function read(u) { var r = null; try { r = JSON.parse(localStorage.getItem(key(u))); } catch (e) { /* hỏng thì lấy lại từ máy chủ */ } return r && r.days && r.cho ? r : { since: 0, days: {}, cho: {} }; }
  function write(u, r) { try { localStorage.setItem(key(u), JSON.stringify(r)); } catch (e) { /* máy đầy */ } }
  function waiting() { var u = uid(); return !!u && Object.keys(read(u).cho).length > 0; }
  function dayOf(r, k) { return r.days[k] || (r.days[k] = {}); }
  /* Đưa phần mới ghi trên màn vào bản gương. Việc không thấy trên màn KHÔNG coi là đã xóa (trang có thể mở ở hai khung) */
  function collect(r) {
    var s = Y.SF();
    Object.keys(s.days).forEach(function (k) {
      var x = s.days[k], o = r.days[k] || {}, m = x.mAt || (x.mood != null ? 1 : 0), g = x.gAt || (x.gr ? 1 : 0);
      if (m > (o.m ? o.m[1] : 0)) { dayOf(r, k).m = [x.mood == null ? null : x.mood, m]; r.cho[k] = 1; }
      if (g > (o.g ? o.g[1] : 0)) { dayOf(r, k).g = [x.gr || '', g]; r.cho[k] = 1; }
    });
    s.deeds.forEach(function (x) {
      var o = dayOf(r, x.d); o.d = o.d || {};
      if (!o.d[x.id]) { o.d[x.id] = [x.x, x.at || 1]; r.cho[x.d] = 1; }
    });
  }
  /* Đưa bản gương ra màn. Trả true nếu màn có gì đổi */
  function project(r) {
    var s = Y.SF(), was = JSON.stringify([s.days, s.deeds]), list = [], seen = {};
    s.deeds.forEach(function (x) { seen[x.id] = x; });
    Object.keys(r.days).sort().reverse().forEach(function (k) {
      var o = r.days[k];
      if (o.m || o.g) {
        var x = s.days[k] || (s.days[k] = { w: 0, sl: null, wk: 0, mood: null, gr: '', ck: null, med: {} });
        if (o.m) { x.mood = o.m[0]; x.mAt = o.m[1]; }
        if (o.g) { x.gr = o.g[0]; x.gAt = o.g[1]; }
      }
      Object.keys(o.d || {}).filter(function (i) { return o.d[i][0] !== null; }).sort(function (a, b) { return o.d[b][1] - o.d[a][1]; }).forEach(function (i) {
        list.push(Object.assign({ hn: 1 }, seen[i], { id: i, x: o.d[i][0], d: k, at: o.d[i][1] }));
      });
    });
    s.deeds = list;
    return JSON.stringify([s.days, s.deeds]) !== was;
  }
  function wipe() {
    var s = Y.SF(); s.deeds = [];
    Object.keys(s.days).forEach(function (k) { var x = s.days[k]; x.mood = null; x.gr = ''; delete x.mAt; delete x.gAt; });
  }
  function show() {
    if (X.sheetId() === 'homnay') showPast(true);
    if ($('#hnCard')) { keep(); paint(); }
    else if (Y.view === 'self' && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName)) Y.render();
  }
  function changed() { var u = uid(); if (!u) return; var r = read(u); collect(r); write(u, r); send(); }
  function removed(x) {
    var u = uid(); if (!u) return;
    var r = read(u), o = dayOf(r, x.d); o.d = o.d || {}; o.d[x.id] = [null, Date.now()]; r.cho[x.d] = 1; write(u, r); send();
  }
  var busy = false, again = false, syncAt = 0, retry = 0, wait = 0, soon = 0;
  function send() { clearTimeout(soon); soon = setTimeout(sync, 600); }
  async function sync() {
    var u = uid(); if (!u) return;
    if (busy) { again = true; return; }
    busy = true; clearTimeout(retry); syncAt = Date.now();
    try {
      do {
        again = false;
        var r = read(u), ks = Object.keys(r.cho).sort().slice(0, 100), sent = {};
        var res = await A.post('/diary/sync', { since: Math.max(0, r.since - 5000), days: ks.map(function (k) { sent[k] = JSON.stringify(r.days[k]); return Object.assign({ day: k }, r.days[k]); }) });
        if (uid() !== u) return;
        /* Đọc lại: trong lúc chờ có thể vừa ghi thêm */
        r = read(u); collect(r);
        ks.forEach(function (k) { if (JSON.stringify(r.days[k]) === sent[k]) delete r.cho[k]; });
        res.days.forEach(function (x) {
          var o = dayOf(r, x.day), late = r.cho[x.day];
          ['m', 'g'].forEach(function (f) { if (x[f] && (!late || !o[f] || x[f][1] >= o[f][1])) o[f] = x[f]; });
          Object.keys(x.d || {}).forEach(function (i) { o.d = o.d || {}; if (!late || !o.d[i] || x.d[i][1] >= o.d[i][1]) o.d[i] = x.d[i]; });
        });
        r.since = res.now; write(u, r); wait = 0;
        if (project(r)) { Y.save(); show(); } else if (X.sheetId() === 'homnay') showPast(true);
      } while (again || Object.keys(read(u).cho).length);
    } catch (e) {
      /* Máy chủ ngủ, mất mạng: thử lại thưa dần. Lỗi khác (máy chủ bản cũ chưa có mục này) thì chờ lần mở sau */
      if (e.net || e.status >= 500) { wait = Math.min(300000, wait ? wait * 2 : 15000); retry = setTimeout(sync, wait); }
    } finally { busy = false; }
  }
  function owner() {
    var u = uid(), s = Y.SF(), was = s.hnU || null;
    if (was === u) return u ? sync() : undefined;
    if (was) { if (!Object.keys(read(was).cho).length) localStorage.removeItem(key(was)); wipe(); }
    if (u) { var r = read(u); collect(r); write(u, r); project(r); }
    s.hnU = u; Y.save(); show(); if (u) sync();
  }
  A.on(owner); window.addEventListener('online', sync); setTimeout(owner, 0);

  window.HOMNAY = {
    card: function () { keep(); return card(); }, changed: changed, viec: viec,
    /* Xóa tài khoản: bỏ luôn bản trên máy */
    forget: function () { var u = uid(); if (u) localStorage.removeItem(key(u)); }
  };
})();
