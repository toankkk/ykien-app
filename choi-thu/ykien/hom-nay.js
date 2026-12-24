/* "Hôm nay của bạn" ở trang chủ, ngay dưới hai nút cho và nhận (người dùng muốn 24/12/2026): bạn vui không, hôm nay làm được gì ý nghĩa.
   Dùng chung dữ liệu với màn Bản thân (S.self: days[ngày].mood, gr và deeds), nên ghi ở đâu cũng thấy ở cả hai nơi. Chỉ lưu trên máy.
   Không điểm, không đếm chuỗi ngày, không so với ai. dong-tin.js gọi HOMNAY.card(). */
(function () {
  var Y = window.YK, X = window.MXH, K = window.YKC;
  if (!Y || !X || !K || !Y.SF) return;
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
    'Chỉ lưu trên máy này. Đổi máy hoặc xóa dữ liệu trình duyệt thì sẽ mất.': 'Kept on this device only. It is lost if you change devices or clear browser data.', 'Mở Bản thân': 'Open Myself'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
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
    var d = today(), l = deeds(day), m = d.mood != null ? MOOD[d.mood] : null, short = m && l.length && !open;
    var h = '<section class="hn" id="hnCard" aria-label="' + esc(L('Hôm nay của bạn')) + '"><div class="hn-h"><h2>' + L('Hôm nay của bạn') + '</h2><small>' + lock() + L('Chỉ mình bạn thấy') + '</small></div>';
    if (short) h += '<p class="hn-sum"><span class="hn-e">' + m[0] + '</span><span><b>' + L(m[1]) + '</b><button class="hn-l" data-hn="more">' + L('Đổi') + '</button></span></p>';
    else h += '<p class="hn-q" id="hnQ1">' + L('Hôm nay bạn vui không?') + '</p><div class="hn-m" role="group" aria-labelledby="hnQ1">' + MOOD.map(function (x, i) {
      return '<button data-hn-m="' + i + '" aria-pressed="' + (d.mood === i) + '"><span>' + x[0] + '</span>' + L(x[1]) + '</button>'; }).join('') + '</div>';
    if (m && !short) h += '<p class="hn-r" role="status">' + L(m[2]) + '</p>';
    if (m && d.mood > 2) h += '<button class="hn-l" data-hn="msg">' + L('Nhắn cho người thân') + '</button>';
    if (l.length) h += '<ul class="hn-d">' + l.map(function (x) { return '<li>' + esc(x.x) + '</li>'; }).join('') + '</ul>';
    if ((m || l.length) && !short) h += '<form class="hn-f" id="hnForm"><label class="hn-q" for="hnX">' + L('Hôm nay bạn làm được gì ý nghĩa?') + '</label>' +
      '<div><input id="hnX" maxlength="140" autocomplete="off" placeholder="' + esc(L('Việc nhỏ cũng tính')) + '" value="' + esc(text) + '"><button class="mx-btn sm">' + L('Ghi lại') + '</button></div></form>' +
      '<div class="hn-c">' + QUICK.map(function (x) { return '<button data-hn-k="' + esc(L(x)) + '">' + L(x) + '</button>'; }).join('') + '</div>';
    var f = short ? '<button class="hn-l" data-hn="more">' + L('Ghi thêm') + '</button><button class="hn-l" data-hn="tell">' + L('Kể cho người thân') + '</button>' : m && l.length ? '<button class="hn-l" data-hn="less">' + L('Xong') + '</button>' : '';
    if (past()) f += '<button class="hn-l" data-hn="past">' + L('Những ngày qua') + '</button>';
    return h + (f ? '<footer>' + f + '</footer>' : '') + '</section>';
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
    if (!deeds(d).some(function (x) { return x.x === v; })) { s.deeds.unshift({ id: 'k' + Y.uid(), x: v, d: d, hn: 1 }); s.deeds = s.deeds.slice(0, 400); Y.save(); }
    text = ''; open = false; paint();
    var n = $('#hnCard [data-hn=more],#hnX'); if (n) n.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------ những ngày qua */
  function when(k) {
    var p = k.split('-');
    return new Date(Date.UTC(+p[0], p[1] - 1, +p[2])).toLocaleDateString(Y.S.lang === 'vi' ? 'vi-VN' : Y.S.lang || 'en', { weekday: 'long', day: 'numeric', month: 'numeric', timeZone: 'UTC' });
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
      '<p class="mx-mut mx-small">' + L('Chỉ lưu trên máy này. Đổi máy hoặc xóa dữ liệu trình duyệt thì sẽ mất.') + '</p><button class="mx-btn ghost" data-hn="self">' + L('Mở Bản thân') + '</button>';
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
      var i = +d.hnM, t = Y.sfD(); t.mood = t.mood === i ? null : i; Y.save(); if (deeds(K.fDay()).length) open = true; paint();
      var n = $('[data-hn-m="' + i + '"]'); if (n) n.focus({ preventScroll: true }); return;
    }
    if (d.hnK) return add(d.hnK);
    if (d.hnX) {
      if (!confirm(L('Xóa dòng này?'))) return;
      var s = Y.SF(); s.deeds = s.deeds.filter(function (x) { return x.id !== d.hnX; }); Y.save(); paint(); return showPast(true);
    }
    if (d.hn === 'more') { open = true; paint(); $('#hnX').focus({ preventScroll: true }); }
    else if (d.hn === 'less') { open = false; paint(); }
    else if (d.hn === 'past') showPast();
    else if (d.hn === 'self') { X.close(); Y.go('self'); }
    else if (d.hn === 'msg') { if (window.MXHAPI && MXHAPI.token()) X.open('msgs'); else Y.go('nguoithan'); }
    else if (d.hn === 'tell') X.open('compose', { kind: 'moment', text: deeds(K.fDay()).map(function (x) { return x.x; }).reverse().join('\n') });
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && day !== K.fDay()) paint(); });

  window.HOMNAY = { card: function () { keep(); return card(); } };
})();
