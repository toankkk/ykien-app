/* Nút Tin tức (người dùng yêu cầu 24/12/2026): bấm mới mở, chia nhóm. Mở app không thấy tin nào, trang chủ chỉ có cái nút.
   Màn V.tintuc (MH-98): chưa chọn nhóm thì chỉ hiện 4 nhóm, chọn rồi mới tải tiêu đề. Chỉ có tiêu đề, tên báo, giờ đăng và link báo gốc,
   mới nhất trước, không đếm lượt xem, có điểm dừng. Máy chủ: GET /v1/social/news?topic=&lang= (news.ts). */
(function () {
  var A = window.MXHAPI, Y = window.YK, X = window.MXH;
  if (!A || !Y || !X) return;
  var esc = Y.esc;
  var EN = {
    'Tin tức': 'News', 'Chọn điều bạn muốn đọc. App không tự hiện tin.': 'Pick what you want to read. The app never pushes news at you.',
    'Thời sự': 'Current affairs', 'Khoa học': 'Science', 'Mẹo cuộc sống': 'Life tips', 'Thời trang': 'Fashion',
    'Chuyện đang diễn ra trong nước và thế giới': 'What is happening around the world', 'Khám phá mới, vũ trụ, thiên nhiên, công nghệ': 'Discoveries, space, nature, technology', 'Cách làm hay cho nhà cửa, sức khỏe, đồ dùng': 'Useful ways for home, health and everyday things', 'Cách mặc đẹp, xu hướng, trang phục truyền thống': 'Style, trends and what to wear',
    'Mới nhất trước, không xếp theo lượt xem. Bấm tiêu đề để đọc ở báo gốc.': 'Newest first, never ranked by views. Tap a headline to read it at the source.',
    'Nguồn báo': 'Sources', 'Tiếng Việt': 'Tiếng Việt', 'Tiếng Anh': 'English', 'Nhóm tin': 'News topics',
    'Đang tải…': 'Loading…', 'Máy chủ đang thức dậy, chờ khoảng 1 phút nhé…': 'The server is waking up, about 1 minute…', 'Chưa lấy được tin lúc này.': 'Could not get the news right now.', 'Thử lại': 'Retry',
    'Chưa kết nối được. Đây là tin lưu trên máy từ lần xem trước.': 'No connection. These are the headlines saved from your last visit.', 'Bạn đã xem hết tin mới của nhóm này.': 'That is all the latest for this topic.', 'mở trang báo': 'opens the news site'
  };
  function app() { return Y.S && Y.S.lang && Y.S.lang !== 'vi' ? 'en' : 'vi'; }
  function L(s) { return app() === 'en' ? NGU.x(EN[s] || s) : s; }
  function $(s) { return document.querySelector(s); }
  var T = [
    ['thoisu', '🌍', 'Thời sự', 'Chuyện đang diễn ra trong nước và thế giới'],
    ['khoahoc', '🔭', 'Khoa học', 'Khám phá mới, vũ trụ, thiên nhiên, công nghệ'],
    ['meo', '💡', 'Mẹo cuộc sống', 'Cách làm hay cho nhà cửa, sức khỏe, đồ dùng'],
    ['thoitrang', '👗', 'Thời trang', 'Cách mặc đẹp, xu hướng, trang phục truyền thống']
  ];

  /* Báo tiếng nào: theo ngôn ngữ của app, người đọc đổi được */
  function lang() { var l = localStorage.getItem('tt-lang'); return l === 'vi' || l === 'en' ? l : app(); }
  function topic() { return T.filter(function (x) { return x[0] === Y.arg; })[0] || null; }

  /* ------------------------------------------------------------ dữ liệu */
  var D = {}, TTL = 10 * 60000;
  function saved(k) { try { return JSON.parse(localStorage.getItem('tt-c:' + k) || 'null'); } catch (e) { return null; } }
  function load(force) {
    var tp = topic(); if (!tp) return;
    var l = lang(), k = tp[0] + ':' + l, s = D[k] || (D[k] = {});
    if (s.busy || !force && (s.err || s.got && Date.now() - s.got < TTL)) return;
    s.busy = true; s.err = s.slow = false;
    var slow = setTimeout(function () { s.slow = true; paint(); }, 3500);
    A.req('GET', '/news?topic=' + tp[0] + '&lang=' + l).then(function (r) {
      if (!r.items || !r.items.length) throw new Error();
      r.items.forEach(function (x) { x.title = plain(x.title); });
      s.r = r; s.got = Date.now();
      try { localStorage.setItem('tt-c:' + k, JSON.stringify(r)); } catch (e) {}
    }).catch(function () { s.err = true; if (!s.r) s.r = saved(k); }).then(function () { clearTimeout(slow); s.busy = false; paint(); });
  }

  /* Có báo ghi chữ có dấu dạng &ocirc;. Ô textarea chỉ đổi thành chữ, không chạy mã; lúc vẽ vẫn qua esc() */
  function plain(v) { v = String(v || ''); if (v.indexOf('&') < 0) return v; var b = document.createElement('textarea'); b.innerHTML = v; return b.value; }

  /* ------------------------------------------------------------ màn hình */
  function link(u) { return /^https:\/\//.test(u) ? u : '#'; }
  function row(x) {
    return '<li><a href="' + esc(link(x.url)) + '" target="_blank" rel="noopener noreferrer"><b>' + esc(x.title) + '</b><small>' + esc(x.source) + ' · ' + esc(X.ago(x.at)) + '<span class="tt-sr">, ' + L('mở trang báo') + '</span></small></a></li>';
  }
  function body() {
    var tp = topic(), l = lang(), s = D[tp[0] + ':' + l] || {}, r = s.r;
    if (!r) return '<div class="mx-empty" role="status">' + (s.err ? L('Chưa lấy được tin lúc này.') + '<br><button class="mx-btn sm" data-tt-re>' + L('Thử lại') + '</button>' : L(s.slow ? 'Máy chủ đang thức dậy, chờ khoảng 1 phút nhé…' : 'Đang tải…')) + '</div>';
    return (s.err ? '<p class="tt-old" role="status">' + L('Chưa kết nối được. Đây là tin lưu trên máy từ lần xem trước.') + ' <button class="lnk" data-tt-re>' + L('Thử lại') + '</button></p>' : '') +
      '<ul class="tt-ls" lang="' + l + '">' + r.items.map(row).join('') + '</ul><p class="tt-end">✓ ' + L('Bạn đã xem hết tin mới của nhóm này.') + '<br><small>' + L('Nguồn báo') + ': ' + esc((r.sources || []).join(', ')) + '</small></p>';
  }
  function paint() { var b = $('#ttBody'); if (b && topic()) b.innerHTML = body(); }
  Y.V.tintuc = function () {
    var tp = topic();
    if (!tp) return '<h1>📰 ' + L('Tin tức') + '</h1><p class="mut">' + L('Chọn điều bạn muốn đọc. App không tự hiện tin.') + '</p><div class="motiles">' + T.map(function (x) {
      return '<button class="motile" data-go="tintuc" data-arg="' + x[0] + '"><span class="ic">' + x[1] + '</span><b>' + L(x[2]) + '</b><small>' + L(x[3]) + '</small></button>';
    }).join('') + '</div>';
    var l = lang(); setTimeout(load, 0);
    return '<h1>' + tp[1] + ' ' + L(tp[2]) + '</h1><p class="mut">' + L('Mới nhất trước, không xếp theo lượt xem. Bấm tiêu đề để đọc ở báo gốc.') + '</p>' +
      '<div class="tt-tp" role="group" aria-label="' + esc(L('Nhóm tin')) + '">' + T.map(function (x) { return '<button data-tt-tp="' + x[0] + '" aria-pressed="' + (x === tp) + '">' + L(x[2]) + '</button>'; }).join('') + '</div>' +
      '<div class="tt-lg" role="group" aria-label="' + esc(L('Nguồn báo')) + '"><span>' + L('Nguồn báo') + '</span>' + [['vi', 'Tiếng Việt'], ['en', 'Tiếng Anh']].map(function (x) { return '<button data-tt-lg="' + x[0] + '" aria-pressed="' + (x[0] === l) + '">' + L(x[1]) + '</button>'; }).join('') + '</div>' +
      '<div id="ttBody">' + body() + '</div>';
  };
  /* Lối vào: một dòng trong Thêm; nút trên trang chủ do dong-tin.js vẽ */
  var _more = Y.V.more;
  Y.V.more = function () { return _more().replace(/(?=<button class="motile" data-go="shop")/, '<button class="motile" data-go="tintuc"><span class="ic">📰</span><b>' + L('Tin tức') + '</b><small>' + L('Chọn điều bạn muốn đọc. App không tự hiện tin.') + '</small></button>'); };
  window.TINTUC = { btn: function () { return '<button class="tt-btn" data-go="tintuc">' + (window.YKICON ? YKICON('news', 24) : '📰') + '<span>' + L('Tin tức') + '</span></button>'; } };

  document.addEventListener('click', function (e) {
    var x = e.target.closest('[data-tt-tp],[data-tt-lg],[data-tt-re]'); if (!x) return;
    var d = x.dataset;
    if (d.ttTp) { if (d.ttTp !== Y.arg) swap(d.ttTp); return; }
    if (d.ttLg) { localStorage.setItem('tt-lang', d.ttLg); Y.render(); var n = $('[data-tt-lg="' + d.ttLg + '"]'); if (n) n.focus({ preventScroll: true }); return; }
    load(true); paint();
  });
  function swap(k) { Y.go('tintuc', k); var n = $('[data-tt-tp="' + k + '"]'); if (n) n.focus({ preventScroll: true }); }

  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.dt-fr{display:flex;gap:8px;align-items:center;margin:10px 0 0}.dt-fr .dt-find{margin:0!important;flex:1 1 0;min-width:0}.dt-fr .dt-find svg{flex:none}.dt-fr .dt-find span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.tt-btn{flex:none;display:flex;align-items:center;gap:8px;min-height:46px;padding:0 16px 0 12px;border:0;border-radius:99px;background:var(--bg2);color:var(--ink);font:inherit;font-size:16px;font-weight:700;cursor:pointer;white-space:nowrap}' +
    '.tt-tp{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 10px}.tt-tp button{border:1px solid var(--line);border-radius:99px;background:var(--bg);color:var(--ink);font:inherit;font-size:15px;font-weight:700;min-height:44px;padding:0 14px;cursor:pointer}.tt-tp button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}' +
    '.tt-lg{display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px;color:var(--mut);font-size:15px}.tt-lg button{border:0;background:none;color:var(--mut);font:inherit;min-height:44px;padding:0 8px;cursor:pointer}.tt-lg button[aria-pressed=true]{color:var(--ink);font-weight:700;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}' +
    '.tt-ls{list-style:none;margin:4px 0 0;padding:0;border-top:1px solid var(--line)}.tt-ls li{border-bottom:1px solid var(--line)}.tt-ls a{display:block;padding:14px 2px;color:var(--ink);text-decoration:none}.tt-ls b{display:block;font-size:17px;line-height:1.4;font-weight:700;overflow-wrap:anywhere}.tt-ls small{display:block;margin-top:4px;color:var(--mut);font-size:14px}.tt-ls a:hover b{text-decoration:underline}' +
    '.tt-end{text-align:center;color:var(--mut);margin:22px 0 8px;line-height:1.6}.tt-old{background:var(--bg2);border-radius:12px;padding:10px 12px;margin:8px 0;font-size:15px}' +
    '.tt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}</style>');
  if (Y.view === 'more' || Y.view === 'tintuc') Y.render();
})();
