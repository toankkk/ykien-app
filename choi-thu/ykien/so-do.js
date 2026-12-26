/* Số đo hằng tuần (chỉ chủ app thấy): mỗi tuần bao nhiêu món được nhận, bao nhiêu người quay lại.
   Máy chủ quyết định ai là chủ app (biến OWNER_LOGIN), trả /me có owner: true; số lấy từ /v1/social/metrics, chỉ có tổng, không có tên ai. */
(function () {
  var Y = window.YK, X = window.MXH, A = window.MXHAPI;
  if (!A || !Y || !X || !Y.V) return;
  var esc = Y.esc;
  var EN = {
    'Dành cho chủ app': 'For the app owner',
    'Số đo hằng tuần': 'Weekly numbers', 'Món được nhận, người quay lại. Chỉ bạn thấy mục này.': 'Items received, people coming back. Only you can see this.',
    'Đang lấy số liệu…': 'Loading the numbers…', 'Thử lại': 'Try again',
    'Tuần này': 'This week', 'Tuần này từ {a} đến {b}, còn đang tính tiếp.': 'This week runs from {a} to {b} and is still being counted.',
    'Món được nhận': 'Items received', 'Tuần trước: {n}': 'Last week: {n}', 'Người quay lại': 'People who came back',
    'trong {n} người dùng app tuần trước': 'of {n} people who used the app last week', 'Cần đủ hai tuần mới so được. Có số từ tuần {d}.': 'This needs two weeks to compare. Numbers start in the week of {d}.',
    'Từng tuần': 'Week by week', 'Tuần từ': 'Week of', 'Món mới đăng cho': 'New items offered', 'Lượt xin nhận': 'Requests to receive', 'Món mới cần': 'New items needed',
    'Người dùng app': 'People using the app', 'Dùng từ 2 ngày trở lên': 'Used it on 2 or more days', 'Người mới đăng ký': 'New sign-ups', '{a} trong {b}': '{a} of {b}',
    'Cách đếm': 'How it is counted',
    'Tuần bắt đầu từ thứ Hai, theo giờ Việt Nam.': 'Weeks start on Monday, Vietnam time.',
    'Món được nhận: người đăng tin đã bấm "Đã trao xong" hoặc "Đã nhận xong". Chưa bấm thì chưa được tính.': 'Items received: the person who posted marked it as handed over or received. Until they do, it is not counted.',
    'Người quay lại: có mở app cả tuần trước lẫn tuần đó.': 'People who came back: opened the app both that week and the week before.',
    'Chỉ đếm người đã đăng nhập, không tính bạn.': 'Only signed-in people are counted, not you.',
    'Số người dùng app được đếm từ ngày {d}. Dấu – là tuần chưa đếm.': 'App use has been counted since {d}. A – means a week before that.'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function dm(d) { return new Date(d + 'T00:00:00Z').toLocaleDateString(Y.S.lang === 'vi' ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'numeric', timeZone: 'UTC' }); }
  function owner() { var u = A.token() && A.user(), me = X.me; return !!(u && me && me.owner && me.user.id === u.id); }
  function num(v) { return v == null ? '–' : v; }

  /* Cột từng tuần, cũ bên trái, tuần này đậm; số ghi trên đầu cột nên không cần trục */
  function bars(ws, k) {
    var l = ws.slice().reverse(), max = Math.max.apply(null, l.map(function (w) { return w[k] || 0; })) || 1;
    return '<div class="sd-b" aria-hidden="true">' + l.map(function (w, i) {
      return '<span title="' + esc(dm(w.from) + ' - ' + dm(w.to) + ': ' + num(w[k])) + '"' + (i === l.length - 1 ? ' class="on"' : '') + '><em>' + num(w[k]) + '</em><i style="height:' + Math.round((w[k] || 0) / max * 64) + 'px"></i><small>' + dm(w.from) + '</small></span>';
    }).join('') + '</div>';
  }
  function html(d) {
    var ws = d.weeks, w = ws[0], rows = [
      ['Món được nhận', 'received'], ['Người quay lại', 'back'], ['Món mới đăng cho', 'gives'], ['Lượt xin nhận', 'asked'], ['Món mới cần', 'needs'],
      ['Người dùng app', 'active'], ['Dùng từ 2 ngày trở lên', 'often'], ['Người mới đăng ký', 'joined']];
    var next = ws.filter(function (x) { return x.active != null; }).pop();
    var start = next && new Date(Date.parse(next.from) + 7 * 864e5).toISOString().slice(0, 10);
    return '<p class="mx-mut">' + L('Tuần này từ {a} đến {b}, còn đang tính tiếp.', { a: dm(w.from), b: dm(w.to) }) + '</p>' +
      '<section class="sd-c"><h3>' + L('Món được nhận') + '</h3><p><b>' + w.received + '</b> ' + L('Tuần trước: {n}', { n: ws[1].received }) + '</p>' + bars(ws, 'received') + '</section>' +
      '<section class="sd-c"><h3>' + L('Người quay lại') + '</h3><p><b>' + num(w.back) + '</b> ' +
      (w.back != null ? L('trong {n} người dùng app tuần trước', { n: w.backOf }) : start ? L('Cần đủ hai tuần mới so được. Có số từ tuần {d}.', { d: dm(start) }) : '') + '</p>' + (w.back != null ? bars(ws, 'back') : '') + '</section>' +
      '<h3>' + L('Từng tuần') + '</h3><div class="sd-t" tabindex="0" role="region" aria-label="' + esc(L('Từng tuần')) + '"><table><thead><tr><th scope="col">' + L('Tuần từ') + '</th>' +
      ws.map(function (x, i) { return '<th scope="col">' + (i ? dm(x.from) : L('Tuần này')) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><th scope="row">' + L(r[0]) + '</th>' + ws.map(function (x) { return '<td>' + (r[1] === 'back' && x.back != null ? L('{a} trong {b}', { a: x.back, b: x.backOf }) : num(x[r[1]])) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>' +
      '<h3>' + L('Cách đếm') + '</h3><ul class="sd-n">' + ['Tuần bắt đầu từ thứ Hai, theo giờ Việt Nam.', 'Món được nhận: người đăng tin đã bấm "Đã trao xong" hoặc "Đã nhận xong". Chưa bấm thì chưa được tính.',
        'Người quay lại: có mở app cả tuần trước lẫn tuần đó.', 'Chỉ đếm người đã đăng nhập, không tính bạn.'].map(function (s) { return '<li>' + L(s) + '</li>'; }).join('') +
      (d.since ? '<li>' + L('Số người dùng app được đếm từ ngày {d}. Dấu – là tuần chưa đếm.', { d: dm(d.since) }) + '</li>' : '') + '</ul>';
  }
  async function open(keep) {
    var o = { title: L('Số đo hằng tuần'), id: 'sodo' };
    X.sheet('<p class="mx-mut" role="status">' + L('Đang lấy số liệu…') + '</p>', Object.assign({ keep: keep }, o));
    var h;
    try { h = html(await A.get('/metrics')); } catch (e) { h = '<div class="mx-empty" role="alert">' + esc(e.message) + '</div><button class="mx-btn" data-sodo="1">' + L('Thử lại') + '</button>'; }
    if (X.sheetId() === 'sodo') X.sheet(h, Object.assign({ keep: true }, o));
  }
  X.backTo.sodo = function () { open(true); };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-sodo]'); if (b) open(b.dataset.sodo === '1'); });

  var more = Y.V.more;
  Y.V.more = function () {
    return more() + (owner() ? '<h2>' + L('Dành cho chủ app') + '</h2><div class="motiles"><button class="motile" data-sodo><span class="ic">📊</span><b>' + L('Số đo hằng tuần') + '</b><small>' + L('Món được nhận, người quay lại. Chỉ bạn thấy mục này.') + '</small></button></div>' : '');
  };

  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.sd-c{border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin:0 0 14px}.sd-c h3{margin:0;font-size:17px}.sd-c p{margin:0;color:var(--mut);font-size:15px;line-height:1.45}' +
    '.sd-c p b{font-size:40px;line-height:1.2;color:var(--ink);margin-right:6px}' +
    '.sd-b{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));margin:10px 0 0}.sd-b span{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:108px}' +
    '.sd-b em{font-style:normal;font-size:14px;color:var(--ink)}.sd-b i{width:min(24px,70%);background:color-mix(in srgb,var(--pri) 45%,var(--bg));border-radius:4px 4px 0 0}.sd-b .on i{background:var(--pri)}.sd-b .on em{font-weight:700}' +
    '.sd-b small{align-self:stretch;text-align:center;border-top:1px solid var(--line);padding-top:4px;font-size:12.5px;color:var(--mut);white-space:nowrap}' +
    '.sd-t{overflow-x:auto;margin:0 0 16px}.sd-t table{border-collapse:collapse;font-size:15px}.sd-t :is(th,td){padding:10px;border-bottom:1px solid var(--line);text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}' +
    '.sd-t thead th{color:var(--mut);font-size:14px}.sd-t :is(th,td):first-child{position:sticky;left:0;background:var(--bg);text-align:left;white-space:normal;min-width:120px;padding-left:0;font-weight:400}' +
    '.sd-n{margin:0 0 12px;padding-left:20px;font-size:15px;line-height:1.5;color:var(--mut)}</style>');
})();
