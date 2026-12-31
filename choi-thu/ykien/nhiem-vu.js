/* Cửa sổ nhiệm vụ chăm cây. Người dùng muốn 29/12/2026: bấm một việc ở Cây của tôi hay Cây Gia Đình thì cửa sổ của việc đó hiện ra ngay,
   góc phải có nút ✕, góc trái có nút quay lại chăm cây; làm xong thì hiện lời chúc mừng kèm số giọt nước, bấm "Nhận quà" là về cây xem thành quả.
   Tệp này giữ phần chung: đang làm việc nào, đầu cửa sổ (mxh.js, index.html gọi), lời chúc mừng. Việc nào mở cửa sổ nào, được mấy giọt: cay-toi.js, cay.js.
   Số giọt luôn lấy từ máy chủ. Việc không được giọt nào (đủ mức trong ngày, bài riêng tư...) thì cảm ơn và nói lý do, không chúc mừng. */
(function () {
  var Y = window.YK, X = window.MXH; if (!Y || !X) return;
  var esc = Y.esc, VIEW = { u: 'caytoi', f: 'cay' };
  var EN = {
    'Chăm cây': 'Tree care', 'Quay lại chăm cây': 'Back to the tree', 'Đóng': 'Close', 'Chúc mừng bạn': 'Well done', 'Đang tưới cây…': 'Watering the tree…',
    'Chúc mừng bạn đã được {n} giọt nước để tưới cây!': 'Well done! You earned {n} drops of water for the tree!', 'Chúc mừng bạn đã được 1 giọt nước để tưới cây!': 'Well done! You earned 1 drop of water for the tree!',
    'Nhận quà': 'Collect', 'Về chăm cây': 'Back to the tree', 'Cảm ơn bạn!': 'Thank you!', '+{n} Hạt cho bạn': '+{n} Seeds for you',
    'Việc của bạn đã được ghi. Máy chủ trả lời hơi chậm, cây sẽ nhận giọt nước sau ít phút.': 'What you did is saved. The server is a little slow, so the tree will get its water in a few minutes.',
    'Người nhận tin: {x}.': 'Who will be told: {x}.', 'và {n} người nữa': 'and {n} more',
    'Mời một người thân trước nhé': 'Invite a family member first', 'Chưa có ai trong vòng Gia đình nên chưa có người nhận tin bình an của bạn. Khi người ấy vào, bạn báo một cái là họ biết ngay.': 'Nobody is in your Family circle yet, so there is no one to tell. Once they join, one tap lets them know you are fine.', 'Gửi link mời người thân': 'Send an invite link',
    'Báo người thân: tôi bình an': 'Tell your people you are well', 'Bấm một cái là người trong gia đình biết hôm nay bạn vẫn khỏe, khỏi phải gọi hỏi.': 'One tap and your family knows you are fine today.', 'Tôi bình an': 'I am well'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  var cur = null, turn = 0, late = 0, shown = null;
  function modal() { return document.getElementById('modal'); }
  function open() { return X.sheetId() !== '' || modal().classList.contains('on'); }
  function shut() { clearTimeout(late); X.close(); modal().classList.remove('on'); }

  /* tree: 'u' cây của tôi, 'f' cây gia đình. note: một câu dưới tiêu đề, nói làm xong thì cây được gì */
  function start(tree, k, note) { cur = { tree: tree, k: k, note: note || '', view: Y.view, go: null }; return ++turn; }
  function on() { if (cur && cur.view !== Y.view) cur = null; return !!cur; }
  function is(tree) { return on() && cur.tree === tree; }
  /* Nút góc trái và nút Nhận quà: về cây. go do lời chúc mừng đặt, để cây nảy lên và hiện việc vừa làm */
  function tree() {
    var c = cur; cur = null; shut(); if (!c) return;
    if (c.go) c.go(); else if (Y.view !== VIEW[c.tree]) Y.go(VIEW[c.tree]);
  }
  /* Nút ✕: ở lại màn đang xem. Đang ở sẵn màn cây thì vẫn cho thấy cây vừa được gì */
  function end() { var c = cur; cur = null; clearTimeout(late); if (c && c.go && c.view === VIEW[c.tree] && Y.view === c.view) c.go(); }

  function strip() { return on() && cur.note ? '<p class="vc-n">💧 <span>' + esc(cur.note) + '</span></p>' : ''; }
  function back() { return '<span aria-hidden="true">‹</span> ' + L('Chăm cây'); }
  /* Đầu cửa sổ cho bảng #modal (bảng .mx-sh của mxh.js đã có sẵn hai nút) */
  function head(t) { return on() ? '<div class="vc-h"><button class="vc-ve" data-vcve aria-label="' + L('Quay lại chăm cây') + '">' + back() + '</button><b>' + esc(t) + '</b><button class="mx-x" data-close aria-label="' + L('Đóng') + '">✕</button></div>' + strip() : ''; }

  /* ------------------------------------------------------------ chờ máy chủ cộng giọt */
  function wait() {
    if (!on()) return 0; shut(); cur.note = '';
    var b = X.sheet('<div class="vc-win" role="status">' + drop('') + '<p>' + L('Đang tưới cây…') + '</p></div>', { title: L('Chăm cây'), id: 'viecxong' }), my = turn;
    late = setTimeout(function () { if (mine(my) && b.isConnected && X.sheetId() === 'viecxong') slow(); }, 12000);
    return my;
  }
  function mine(t) { return on() && t === turn; }
  function slow() { win({ n: 0, p: [L('Việc của bạn đã được ghi. Máy chủ trả lời hơi chậm, cây sẽ nhận giọt nước sau ít phút.')] }); }

  /* ------------------------------------------------------------ lời chúc mừng
     o: n số giọt, t tiêu đề khi không có giọt, p các câu kể thêm (đã là HTML an toàn), hat, gift: có quà khác giọt nước (hoa, nắng...),
     share: { t, fn }, go: về cây, inline: chèn lên đầu bảng đang mở (câu trả lời, món vừa đăng) thay vì mở bảng mới */
  function drop(t) { return '<svg class="vc-d" viewBox="0 0 120 132" aria-hidden="true"><path d="M60 6c20 28 40 48 40 74a40 40 0 0 1-80 0C20 54 40 34 60 6z" fill="#2f8fe0"/><path d="M29 82a31 31 0 0 0 12 26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><text x="60" y="94" text-anchor="middle" font-size="34" font-weight="800" fill="#fff">' + t + '</text></svg>'; }
  function html(o) {
    var got = o.n > 0 || o.hat || o.gift;
    return '<div class="vc-win' + (o.inline ? ' in' : '') + '" role="status">' + (o.n > 0 ? drop('+' + o.n) : '<span class="vc-e" aria-hidden="true">' + (o.gift ? '🌳' : '💚') + '</span>') +
      '<h2>' + (o.n > 0 ? L(o.n === 1 ? 'Chúc mừng bạn đã được 1 giọt nước để tưới cây!' : 'Chúc mừng bạn đã được {n} giọt nước để tưới cây!', { n: o.n }) : o.t || L('Cảm ơn bạn!')) + '</h2>' +
      (o.p || []).filter(Boolean).map(function (x) { return '<p>' + x + '</p>'; }).join('') + (o.hat ? '<p><b>🌱 ' + L('+{n} Hạt cho bạn', { n: o.hat }) + '</b></p>' : '') +
      '<button class="mx-btn vc-b" data-vcve>' + (got ? '🎁 ' + L('Nhận quà') : L('Về chăm cây')) + '</button>' + (o.share ? '<button class="mx-btn ghost vc-b" data-vcshare>' + o.share.t + '</button>' : '') + '</div>';
  }
  function win(o) {
    if (!on()) return; clearTimeout(late); cur.note = ''; cur.go = o.go || cur.go; shown = o;
    var tt = document.getElementById('toast'); if (tt) tt.classList.remove('on'); /* lời chúc mừng đã nói đủ, đừng để dòng báo che nút */
    var b = o.inline && document.querySelector('#mxSheet.on .mx-body');
    if (b) {
      var s = document.querySelector('#mxSheet .vc-n'), w = b.querySelector('.vc-win'); if (s) s.remove(); if (w) w.remove();
      b.insertAdjacentHTML('afterbegin', html(o)); b.scrollTop = 0;
    } else { o.inline = false; shut(); b = X.sheet(html(o), { title: L(o.n > 0 ? 'Chúc mừng bạn' : 'Chăm cây'), id: 'viecxong' }); }
    var f = b.querySelector('[data-vcve]'); if (f) f.focus({ preventScroll: true });
  }
  X.backTo.viecxong = function () { if (on() && shown) X.sheet(html(shown), { title: L('Chăm cây'), id: 'viecxong', keep: true }); else X.close(); };

  /* Việc chỉ cần một nút bấm. o: ic, h, p, b chữ trên nút, a thuộc tính của nút, id */
  function ask(o) { return X.sheet('<div class="vc-win"><span class="vc-e" aria-hidden="true">' + o.ic + '</span><h2>' + o.h + '</h2><p>' + o.p + '</p><button class="mx-btn vc-b" ' + o.a + '>' + o.b + '</button></div>', { title: o.h, id: o.id }); }
  /* Chưa có ai trong vòng Gia đình thì tin bình an không tới được ai (máy chủ chỉ báo cho vòng Gia đình). Chưa tải xong thông tin thì coi như có */
  function alone() { return !!(X.me && !X.famN()); }
  function peace(a) { return alone() ? ask({ ic: '👪', h: L('Mời một người thân trước nhé'), p: L('Chưa có ai trong vòng Gia đình nên chưa có người nhận tin bình an của bạn. Khi người ấy vào, bạn báo một cái là họ biết ngay.'), b: L('Gửi link mời người thân'), a: 'data-mxmoi="family"', id: 'viecok' }) : told(ask({ ic: '☀️', h: L('Báo người thân: tôi bình an'), p: '<span data-vcai></span>' + L('Bấm một cái là người trong gia đình biết hôm nay bạn vẫn khỏe, khỏi phải gọi hỏi.'), b: L('Tôi bình an'), a: a, id: 'viecok' })); }
  /* Nói rõ ai sẽ nhận tin: tên hai người đầu trong vòng Gia đình, còn lại thì đếm */
  function told(b) {
    X.ensureLinks().then(function () {
      var l = X.accepted().filter(function (m) { return m.circle === 'family' && m.user; }).map(function (m) { return Y.esc(m.user.name); }), e = b.querySelector('[data-vcai]');
      if (e && l.length) e.innerHTML = '<b>' + L('Người nhận tin: {x}.', { x: l.slice(0, 2).join(', ') + (l.length > 2 ? ' ' + L('và {n} người nữa', { n: l.length - 2 }) : '') }) + '</b><br>';
    }).catch(function () { /* mất mạng: không có tên thì vẫn báo được */ });
    return b;
  }

  document.addEventListener('click', function (e) {
    var q = function (s) { return e.target.closest && e.target.closest(s); };
    if (cur && !open()) cur = null; /* cửa sổ đã khép từ trước: việc này coi như thôi */
    if (cur && (q('#modal [data-close]') || e.target.id === 'modal')) end();
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-vcve],[data-vcshare]'); if (!b) return;
    if ('vcve' in b.dataset) tree(); else if (shown && shown.share) shown.share.fn();
  });
  window.VIEC = { start: start, on: on, is: is, tree: tree, end: end, strip: strip, back: back, head: head, wait: wait, mine: mine, slow: slow, win: win, ask: ask, peace: peace, alone: alone, L: L };

  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.vc-ve{flex:none;border:0;border-radius:99px;min-height:40px;padding:0 13px 0 10px;background:#dff3e4;color:#0e3d1f;font:inherit;font-size:14.5px;font-weight:800;white-space:nowrap;cursor:pointer}.vc-ve span{font-size:19px;line-height:1}' +
    '.vc-h{position:sticky;top:-20px;z-index:3;display:flex;align-items:center;gap:8px;margin:-8px -8px 8px;padding:8px 0;background:var(--bg)}.vc-h b{flex:1;min-width:0;text-align:center;font-size:16px;line-height:1.2}.vc-h .mx-x{flex:none}' +
    '.vc-n{display:flex;gap:6px;margin:0;padding:9px 16px;background:#e3efff;color:#0b2f4a;font-size:15px;line-height:1.35;font-weight:600}#modal .vc-n{margin:0 0 12px;border-radius:12px;padding:9px 12px}' +
    '.vc-win{text-align:center;padding:10px 4px 4px}.vc-win h2{margin:8px 0 6px;font-size:22px;line-height:1.3;text-wrap:balance}.vc-win p{margin:0 0 6px;font-size:16.5px;line-height:1.45}.vc-win.in{margin:0 0 18px;padding:12px 14px 14px;border-radius:20px;background:#e3efff;color:#0b2f4a}.vc-win.in h2{color:inherit;font-size:20px}' +
    '.vc-e{display:block;font-size:62px;line-height:1.1}.vc-d{display:block;width:104px;height:114px;margin:0 auto;animation:vcd .7s cubic-bezier(.3,1.6,.5,1)}.vc-win.in .vc-d{width:72px;height:80px}.mx-btn.vc-b{display:flex;width:100%;min-height:52px;font-size:17px}' +
    '#hnvForm .hn-c{margin:4px 0 12px}.vc-two{display:grid;gap:10px}.vc-two button{display:flex;align-items:center;gap:14px;width:100%;min-height:76px;padding:12px 16px;border:1.5px solid var(--line);border-radius:18px;background:var(--bg);color:var(--ink);font:inherit;text-align:left;cursor:pointer}.vc-two i{font-style:normal;font-size:32px}.vc-two b{display:block;font-size:17px}.vc-two small{font-size:14.5px;color:var(--mut)}' +
    '@keyframes vcd{0%{transform:translateY(-46px) scale(.7);opacity:0}100%{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.vc-d{animation:none}}</style>');
})();
