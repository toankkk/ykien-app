/* Góc game: Game gia đình đấu nhau (mã nha, tên cũ Nhà đấu nhà), Vẽ và đoán, Tam sao thất bản, Mật mã đồng đội, Ai là kẻ giả mạo, cờ caro, cờ tướng, cờ vua.
   Luật và nhịp ván chạy trên máy chủ (src/modules/party, socket /nhom); file này chỉ vẽ màn hình và gửi thao tác.
   Không cần đăng nhập: bấm link ?nhom=<mã> là vào phòng. */
(function () {
  if (window.NHOM) return;
  var A = window.MXHAPI, SITE = 'https://toankkk.github.io/ykien-app/choi-thu/';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var COL = ['#ffcf4a', '#43e6ff', '#6be585', '#ff9f43', '#c9a0ff', '#ff8fbf', '#9ad0ff', '#f7f3a1', '#ff8a8a', '#b8f5e0', '#e0c3a5', '#d5d9e8'];
  var G = {
    nha: { n: 'Game gia đình đấu nhau', s: '2 người chung một máy', duo: 1, d: 'Siêu vui, gắn kết các gia đình! Hai câu hỏi cùng lúc: người lớn một câu, con một câu. Cả gia đình đấu với tối đa 5 gia đình khác.',
      r: ['Hai người ngồi chung một điện thoại, mỗi người lo một nửa màn hình.', 'Mỗi lượt hiện hai câu cùng lúc, chung một đồng hồ. Câu của con vừa với tuổi của con. Cứ đọc to và giúp nhau.', 'Một trận có 2 đến 6 gia đình. Ai đúng nhanh nhất được 4 điểm, rồi 3, 2, những người đúng còn lại 1 điểm. Sai không bị trừ. Sau 8 lượt, gia đình nhiều điểm nhất thắng.'],
      i: '<path d="M4 48L26 26l22 22v36H4z" fill="#ffd23f"/><path d="M0 50L26 23l26 27" fill="none" stroke="#e8384f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="19" y="60" width="14" height="24" rx="2" fill="#8a4b1c"/><path d="M52 48l22-22 22 22v36H52z" fill="#fff"/><path d="M48 50l26-27 26 27" fill="none" stroke="#2b7de9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="67" y="60" width="14" height="24" rx="2" fill="#12306f"/><path d="M54 4L42 22h8l-4 14 14-19h-8z" fill="#fff" stroke="#5a2d00" stroke-width="2.500" stroke-linejoin="round"/>' },
    ve: { n: 'Vẽ và đoán', s: '2 đến 10 người', d: 'Một người vẽ, cả nhóm thi nhau đoán.',
      r: ['Đến lượt bạn: chọn 1 trong 3 từ rồi vẽ, không viết chữ.', 'Người khác gõ đáp án, không dấu cũng được. Đoán càng nhanh càng nhiều điểm.', 'Có người đoán đúng thì người vẽ cũng được điểm.'],
      i: '<rect x="14" y="16" width="72" height="54" rx="7" fill="#fff"/><path d="M24 58c8-26 16-26 20-8s10 8 16-6 10-10 16-4" fill="none" stroke="#e8384f" stroke-width="5" stroke-linecap="round"/><path d="M58 78l24-34 11 8-24 34-13 5z" fill="#ffd23f" stroke="#5a2d00" stroke-width="3" stroke-linejoin="round"/><path d="M58 78l11 8-13 5z" fill="#5a2d00"/>' },
    tamsao: { n: 'Tam sao thất bản', s: '3 đến 10 người', d: 'Viết, vẽ, đoán nối tiếp nhau, cuối ván cả nhóm cùng xem lại.',
      r: ['Mỗi người viết một câu thật ngộ.', 'Người kế tiếp vẽ câu đó, người sau nữa nhìn hình đoán lại câu, cứ thế nối tiếp.', 'Cuối ván xem câu đã biến thành gì, bấm 😂 cho đoạn buồn cười nhất.'],
      i: '<path d="M10 14h42a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H28l-10 10v-10h-8z" fill="#fff"/><path d="M18 26h32M18 35h20" stroke="#0c7a67" stroke-width="4" stroke-linecap="round"/><path d="M90 46H50a8 8 0 0 0-8 8v20a8 8 0 0 0 8 8h22l10 10V82h8z" fill="#ffd23f"/><circle cx="58" cy="61" r="4" fill="#5a2d00"/><circle cx="76" cy="61" r="4" fill="#5a2d00"/><path d="M57 69q10 9 20 0" fill="none" stroke="#5a2d00" stroke-width="4" stroke-linecap="round"/>' },
    matma: { n: 'Mật mã đồng đội', s: '2 đội, từ 4 người', d: 'Đội trưởng gợi ý một từ, đồng đội tìm đúng thẻ của đội mình.',
      r: ['Bàn có 25 từ. Chỉ 2 đội trưởng biết từ nào của đội nào.', 'Đội trưởng cho 1 từ gợi ý và 1 con số, ví dụ “biển, 2” nghĩa là có 2 từ liên quan tới biển.', 'Đội tìm hết từ của mình trước thì thắng. Lật trúng bom là thua ngay.'],
      i: '<g stroke="#12306f" stroke-width="3"><rect x="8" y="18" width="25" height="28" rx="5" fill="#e8384f"/><rect x="38" y="18" width="25" height="28" rx="5" fill="#fff"/><rect x="68" y="18" width="25" height="28" rx="5" fill="#9cc6ff"/><rect x="8" y="53" width="25" height="28" rx="5" fill="#fff"/><rect x="38" y="53" width="25" height="28" rx="5" fill="#ffd23f"/><rect x="68" y="53" width="25" height="28" rx="5" fill="#e8384f"/></g><circle cx="50.500" cy="64" r="5" fill="#12306f"/><path d="M50.500 66v9" stroke="#12306f" stroke-width="5" stroke-linecap="round"/>' },
    giamao: { n: 'Ai là kẻ giả mạo', s: '3 đến 10 người', d: 'Một người nhận từ khác cả nhóm. Hỏi nhau rồi bỏ phiếu tìm ra.',
      r: ['Ai cũng nhận một từ. Riêng một người nhận từ gần giống, và người đó không biết mình khác.', 'Lần lượt tả từ của mình, đừng tả lộ quá.', 'Bỏ phiếu tìm kẻ giả mạo. Bị bắt thì kẻ giả mạo còn một cơ hội: đoán ra từ của cả nhóm.'],
      i: '<path d="M14 30q36-16 72 0 4 34-18 44-10 4-18-6-8 10-18 6Q10 64 14 30z" fill="#2a1048" stroke="#fff" stroke-width="4"/><path d="M26 42q10-9 19 3-10 9-19-3zM74 42q-10-9-19 3 10 9 19-3z" fill="#ffd23f"/><text x="50" y="97" text-anchor="middle" font-size="26" font-weight="800" fill="#ffd23f" font-family="Arial">?</text>' },
    caro: { n: 'Cờ caro', s: '2 người', co: 1, d: 'Nối đủ 5 quân liền nhau trước thì thắng.',
      r: ['Hai người thay nhau đánh X và O trên bàn 15 x 15.', 'Ai có 5 quân liền nhau (ngang, dọc hoặc chéo) trước thì thắng, kể cả khi bị chặn đầu.', 'Hết giờ một nước đi là thua. Có thể xin đi lại hoặc xin hòa.'],
      i: '<rect x="10" y="10" width="80" height="80" rx="8" fill="#fffaf0"/><path d="M36.500 10v80M63.500 10v80M10 36.500h80M10 63.500h80" stroke="#b9a98a" stroke-width="3"/><path d="M16 16l15 15M31 16L16 31M43 43l15 15M58 43L43 58" stroke="#e8384f" stroke-width="6" stroke-linecap="round"/><circle cx="77" cy="23" r="8" fill="none" stroke="#2b7de9" stroke-width="6"/><circle cx="23" cy="77" r="8" fill="none" stroke="#2b7de9" stroke-width="6"/>' },
    tuong: { n: 'Cờ tướng', s: '2 người', co: 1, d: 'Chiếu bí Tướng của đối phương.',
      r: ['Quân đỏ đi trước. Bấm quân của bạn, các ô đi được sẽ sáng lên.', 'Hết nước đi cũng là thua. Chiếu mãi không dừng là thua.', 'Chưa quen mặt chữ thì bấm “Chữ Việt” để xem tên quân.'],
      i: '<circle cx="50" cy="50" r="42" fill="#8a4b1c"/><circle cx="50" cy="48" r="39" fill="#f6dfb0"/><circle cx="50" cy="48" r="32" fill="none" stroke="#c0202f" stroke-width="3"/><text x="50" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#c0202f">帥</text>' },
    vua: { n: 'Cờ vua', s: '2 người', co: 1, d: 'Chiếu hết Vua của đối phương.',
      r: ['Quân trắng đi trước. Bấm quân của bạn, các ô đi được sẽ sáng lên.', 'Đủ luật nhập thành, bắt tốt qua đường và phong cấp.', 'Hết giờ một nước đi là thua. Có thể xin đi lại hoặc xin hòa.'],
      i: '<g transform="translate(5 5) scale(2)">' + PC('N', 0) + '</g>' }
  };
  /* Quân cờ vua tự vẽ, khung 45 x 45 */
  function PC(k, black) {
    var f = black ? '#2b2b33' : '#fff', l = black ? '#d9d9e6' : '#22222a', b = '<path d="M11 38h23l-2-5H13z"/>';
    var d = { P: '<circle cx="22.5" cy="14" r="5.500"/><path d="M19 19h7l3 14H16z"/>', R: '<path d="M13 9h4v3h3.500V9h4v3H28V9h4v8l-3 3v13H16V20l-3-3z"/>',
      B: '<circle cx="22.5" cy="8" r="2.500"/><path d="M22.500 10c6 5 8 10 5 15l1 8h-12l1-8c-3-5-1-10 5-15z"/><path d="M22.500 15v6M19.500 18h6" fill="none"/>',
      N: '<path d="M14 33c0-8 7-10 7-14l-6 3-4-3 7-9 1-4 3 3c8 1 11 8 10 24z"/><circle cx="19" cy="14" r="1" fill="' + l + '"/>',
      Q: '<path d="M9 13l5 9 3-12 5.500 11L28 10l3 12 5-9-4 20H13z"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="9" r="2"/><circle cx="28" cy="9" r="2"/><circle cx="36" cy="12" r="2"/>',
      K: '<path d="M22.500 3v10M18.500 7.500h8" fill="none" stroke-width="4.500"/><path d="M22.500 4v9M19.500 7.500h6" fill="none" stroke-width="2" stroke="' + f + '"/><path d="M22.500 13c3 0 4 3 3 6 4-4 11-2 9 5-1 4-5 6-5 9h-14c0-3-4-5-5-9-2-7 5-9 9-5-1-3 0-6 3-6z"/>' }[k];
    return '<g fill="' + f + '" stroke="' + l + '" stroke-width="1.600" stroke-linejoin="round" stroke-linecap="round">' + d + b + '</g>';
  }
  function shown() { return Object.keys(G).filter(function (k) { return !G[k].vi || NGU.get() === 'vi'; }); }
  function icon(k) { return '<svg viewBox="0 0 100 100" aria-hidden="true">' + G[k].i + '</svg>'; }

  var el = null, body = null, sock = null, st = null, code = '', endAt = 0, chat = [], album = {}, prev = null, pad = null, busyIn = false, want = null, lastTry = 0, autoSent = '';
  var $ = function (q, r) { return (r || el).querySelector(q); };
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var ss = function (k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } };
  function newKey() { var a = new Uint8Array(12); crypto.getRandomValues(a); return Array.from(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  /* Khóa nhận ra máy này khi nối lại. Mỗi tab một khóa; mở lại app thì dùng lại khóa cũ. */
  var key = ss('nh-key'), copied = false;
  if (!key) { key = ls('nh-key'); copied = !!key; if (!key) key = newKey(); }
  function keepKey(k) { key = k; ss('nh-key', k); ls('nh-key', k); }
  function myName() {
    var n = ls('nh-name'); if (n) return n;
    var u = A && A.user(); if (u && u.name) return u.name.slice(0, 16).trim();
    try { n = JSON.parse(localStorage.getItem('nvd-wallet') || '{}').name; } catch (e) {}
    return n && n !== 'Bạn' ? n.slice(0, 16) : '';
  }
  function base() { return (window.NVD_SERVER || (A && A.base) || 'https://nhanh-va-dung-may-chu.onrender.com').replace(/\/$/, ''); }
  /* Link mời: trong app Android trang chạy ở https://localhost nên phải dùng địa chỉ web */
  function site() { var native = window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform(); return native ? SITE : location.origin + location.pathname.replace(/index\.html$/, ''); }
  function link(c) { return site() + '?choi=1&nhom=' + c + '&tro=' + st.game; }
  /* Link gửi ra ngoài: trang moi/<game>.html có ảnh xem trước cho Zalo, Facebook, rồi chuyển về link(c). Thêm game mới thì chạy lại cong-cu/tao-trang-moi.js */
  function linkOut(c) { return site() + 'moi/' + (NGU.get() === 'en' && !G[st.game].vi ? 'en/' : '') + st.game + '.html?nhom=' + c; }
  function moi(u) { return A && A.gt ? A.gt(u, 'game') : u; } /* gắn mã mời của mình, bạn mới tạo tài khoản thì mình được Hạt */

  // ------------------------------------------------------------------ khung
  var ext = null; /* màn khác mượn khung này (hoi-dap.js) */
  function frame() {
    if (el) return;
    el = document.createElement('div'); el.id = 'nh'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Góc game nhóm');
    el.innerHTML = '<div class="nh-bar"><button class="nh-back" data-nh="back" aria-label="Quay lại">‹</button><b id="nh-ttl"></b>' + CHG.barHtml + '<span class="nh-time" id="nh-time" hidden></span></div><div id="nh-body"></div>';
    document.body.appendChild(el); body = $('#nh-body');
    var s = document.getElementById('stage'), r = document.getElementById('rot'); if (s) s.style.display = 'none'; if (r) r.style.display = 'none';
    fit();
    el.addEventListener('pointerdown', function (e) { var b = e.target.closest('[data-nh=tl]'); if (b && !b.disabled && !ext) act(b); });
    el.addEventListener('input', function (e) { if (!ext && e.target.dataset.h !== undefined) { H.nm[+e.target.dataset.h] = e.target.value.trim(); saveH(); } });
    el.addEventListener('change', function (e) { if (!ext && e.target.dataset.cc !== undefined) { H.cc = e.target.value; houseSet(); } });
    el.addEventListener('click', onClick); el.addEventListener('submit', onSubmit);
    try { history.pushState({ nh: 1 }, ''); } catch (e) {}
  }
  function fit() {
    if (!el) return;
    var v = window.visualViewport, h = v ? v.height : innerHeight;
    el.style.height = h + 'px'; el.style.width = (v ? v.width : innerWidth) + 'px';
    el.style.transform = v ? 'translate(' + v.offsetLeft + 'px,' + v.offsetTop + 'px)' : '';
    var typing = document.activeElement && el.contains(document.activeElement) && document.activeElement.tagName === 'INPUT';
    el.classList.toggle('kb', !!typing && h < screen.height * 0.72 && matchMedia('(pointer:coarse)').matches);
  }
  addEventListener('resize', fit);
  if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
  function close() {
    if (sock) { if (code) sock.emit('do', { a: 'leave' }); var s = sock; sock = null; setTimeout(function () { s.disconnect(); }, 300); }
    code = ''; st = null; album = {}; chat = []; pad = null; want = null; setUrl(''); if (ext) { ext.closed(); ext = null; }
    CHG.reset(); if (el) { el.remove(); el = body = null; }
    var g = document.getElementById('stage'), r = document.getElementById('rot'); if (g) g.style.display = ''; if (r) r.style.display = '';
    dispatchEvent(new Event('resize'));
    N.active = false;
    if (ret) { var then = ret; ret = false; setTimeout(function () { if (el) return; if (then.ve !== undefined) window.nvdVe(then.ve, then.arg); else if (window.nvdNha) window.nvdNha(then); }, 60); }
  }
  function setUrl(c) {
    try { var q = new URLSearchParams(location.search); ['nhom', 'tro', 'dau', 'ten'].forEach(function (k) { q.delete(k); }); if (c) { q.set('nhom', c); q.set('choi', '1'); if (st) q.set('tro', st.game); } history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '')); } catch (e) {}
  }
  var tt;
  function toast(m) { if (!el) return; var t = $('#nh-toast') || el.appendChild(Object.assign(document.createElement('div'), { id: 'nh-toast' })); t.setAttribute('role', 'status'); t.textContent = m; clearTimeout(tt); tt = setTimeout(function () { t.remove(); }, 3200); }
  function ask(msg, yes, fn, no) { /* no: chữ nút không đồng ý; có thì nút đồng ý không tô đỏ */
    var o = document.createElement('div'); o.className = 'nh-ask2'; o.innerHTML = '<div><p>' + esc(msg) + '</p><div class="nh-row" style="justify-content:center"><button class="nh-btn ' + (no ? 'g' : 'r') + '" data-y="1">' + esc(yes) + '</button><button class="nh-btn">' + esc(no || 'Ở lại') + '</button></div></div>';
    o.addEventListener('click', function (e) { var b = e.target.closest('button'); e.stopPropagation(); if (!b && e.target !== o) return; o.remove(); if (b && b.dataset.y) fn(); });
    el.appendChild(o); $('button', o).focus();
  }
  function back() { if ($('.nh-ask2')) return; if (CHG.closeShop()) return; if (ext && ext.back()) return; if (code && st && st.phase !== 'cho' && st.phase !== 'het') ask(st.nha ? (st.nha.seats.indexOf(st.me) < 0 ? 'Gia đình bạn thôi xem trận này?' : (st.nha.seats.length > 2 ? 'Rời trận là gia đình bạn bỏ cuộc, các gia đình khác chơi tiếp. Gia đình bạn vẫn muốn rời?' : 'Rời trận là gia đình kia thắng. Gia đình bạn vẫn muốn rời?')) : !st.bd ? 'Bạn muốn rời ván đang chơi? Máy sẽ chơi thay bạn.' : st.bd.seats.indexOf(st.me) < 0 ? 'Bạn thôi xem ván này?' : 'Rời ván cờ đang đánh là thua. Bạn vẫn muốn rời?', 'Rời phòng', close); else close(); }
  addEventListener('popstate', function () { if (!el) return; if (CHG.closeShop()) { try { history.pushState({ nh: 1 }, ''); } catch (e) {} return; } if (ext) { if ($('.nh-ask2')) $('.nh-ask2').remove(); else if (!ext.back()) { close(); return; } try { history.pushState({ nh: 1 }, ''); } catch (e) {} return; } if (code && st && st.phase !== 'cho' && st.phase !== 'het') { try { history.pushState({ nh: 1 }, ''); } catch (e) {} } back(); });
  document.addEventListener('keydown', function (e) { if (el && e.key === 'Escape') { e.stopImmediatePropagation(); back(); } }, true);
  /* Dựng lại màn hình chỉ khi sang màn khác, để không mất chữ đang gõ và nét đang vẽ */
  function mount(k, html) { if (body.dataset.k === k) return false; body.dataset.k = k; pad = null; body.innerHTML = html; return true; }
  /* Chữ do người chơi viết, từ cần đoán: không dịch */
  function rawT(s) { return '<bdi translate="no">' + esc(s) + '</bdi>'; }
  function title(a, b) { $('#nh-ttl').innerHTML = esc(a) + (b ? '<small>' + esc(b) + '</small>' : ''); }
  function put(q, html) { var x = $(q); if (x && x._h !== html) { x._h = html; x.innerHTML = html; } }

  // ------------------------------------------------------------------ nối máy chủ
  function connect() {
    if (sock) return;
    if (typeof io !== 'function') { toast('Thiếu thư viện kết nối, bạn tải lại trang nhé.'); return; }
    sock = io(base() + '/nhom', { transports: ['websocket'], forceNew: true, reconnectionDelayMax: 4000, timeout: 60000 });
    var me = sock;
    sock.on('connect', function () { if (me === sock) enter(); });
    sock.on('connect_error', function () { if (!code && me === sock) wait('Đang gọi máy chủ… Máy chủ miễn phí có thể mất gần 1 phút để thức dậy.'); });
    sock.on('disconnect', function (r) { if (me !== sock || !el) return; if (r === 'io server disconnect') { sock = null; code = ''; st = null; wait('Bạn đã mở phòng này ở một cửa sổ khác.', true); } else toast('Mất kết nối, đang nối lại…'); });
    sock.on('st', function (d) { if (me !== sock || !el) return; st = d; CHG.stamp(d); endAt = d.left ? Date.now() + d.left : 0; autoAt = d.auto ? Date.now() + d.auto : 0; paint(); });
    sock.on('ch', function (c) { chat.push(c); if (chat.length > 80) chat.shift(); addLog(c); });
    sock.on('chs', function (l) { chat = l; fillLog(); });
    sock.on('dr', function (d) { if (pad && pad.remote) pad.remote(d); else if (st && st.game === 've') early.push(d); });
    sock.on('prev', function (p) { prev = p; paint(); });
    sock.on('al', function (x) { (album[x.c] = album[x.c] || [])[x.i] = x.item; paint(); });
    sock.on('warn', toast);
    sock.on('helpback', CHG.back);
    sock.on('hint', function (d) { tip = d; if (st && st.bd) co(); });
    sock.on('bye', function (m) { code = ''; st = null; setUrl(''); if (sock) { sock.disconnect(); sock = null; } wait(m, true); });
  }
  var early = [], autoAt = 0, lastG = 've';
  function enter() {
    if (!want && !code) return;
    var q = code ? { code: code, name: myName(), key: key, tk: A && A.token() } : { code: want.code, tk: A && A.token(), game: want.game, name: want.name, key: key, copied: copied, quick: want.quick, vs: want.vs, house: want.house, lang: NGU.get() };
    busyIn = true;
    sock.emit('in', q, function (r) {
      busyIn = false; if (!el) return;
      if (r.dup) { copied = false; keepKey(newKey()); enter(); return; }
      if (r.err) { code = ''; st = null; setUrl(''); var g = (want && want.game) || lastG; want = null; intro(g); toast(r.err); return; }
      copied = false; keepKey(key); code = r.code; want = null; setUrl(code); if (st) paint();
    });
  }
  function send(a, d) { if (sock) sock.emit('do', { a: a, d: d || {} }); }
  function wait(m, end) { if (!el) return; $('#nh-time').hidden = true; title('Góc game'); body.dataset.k = ''; mount('wait' + m, '<div class="nh-scroll" style="display:grid;place-items:center;text-align:center"><div style="display:grid;gap:16px;justify-items:center"><p style="font-size:20px">' + esc(m) + '</p>' + (end ? '<button class="nh-btn g" data-nh="home">Về góc game</button>' : '') + '</div></div>'); }

  CHG.bind({ homes: loadHomes, G: G, esc: esc, toast: toast, ls: ls, base: base, close: function () { close(); }, $: function (q) { return $(q); }, el: function () { return el; }, st: function () { return code ? st : null; },
    emit: function (ev, d, cb) { if (sock && code) sock.emit(ev, d, cb); }, fid: function () { return A && A.token() ? H.fid || '' : ''; }, house: function () { return houseName(); }, who: function (h) { return who(h); } });
  function shopBtn(k, c) { return '<button type="button" class="nh-btn ' + (c || '') + '" data-nh="shop" data-v="' + k + '">🛍 ' + (k === 'nha' ? 'Trang trí nhà' : 'Cửa hàng') + '</button>'; }

  // ------------------------------------------------------------------ giới thiệu, tạo phòng, nhập mã
  // ---------- Nhà đấu nhà: tên nhà, ai ngồi nửa nào, nhóm tuổi (nhớ trên máy này; tên người trong nhà không gửi đi đâu)
  var LV = ['6-7 tuổi', '8-10 tuổi', '11-14 tuổi', 'Người lớn'], H = { n: '', nm: NGU.get() === 'en' ? ['Dad', 'Kid'] : ['Bố', 'Con'], lv: [3, 1], rec: true, fid: '' }, homes = null;
  try { var h0 = JSON.parse(ls('nh-nha') || 'null'); if (h0 && h0.nm && h0.lv && h0.lv.length === 2) H = h0; } catch (e) {}
  /* Chưa đăng nhập nhưng đã lập nhóm Gia đình trên máy này: gợi ý sẵn tên nhóm */
  if (!H.n) try { H.n = ((JSON.parse(ls('ykien-v1') || '{}').fam || {}).name || '').slice(0, 28); } catch (e) {}
  function saveH() { ls('nh-nha', JSON.stringify(H)); }
  function home() { return A && A.token() && (homes || []).find(function (x) { return x.fid === H.fid; }); }
  function houseName() { var h = home(); return h ? h.name : H.n; }
  /* Lá cờ cạnh tên nhà: lấy theo ngôn ngữ của máy, người chơi đổi được; '-' là không hiện cờ */
  var CC = 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PR PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW'.split(' ');
  function myCc() {
    if (H.cc) return H.cc === '-' ? '' : H.cc;
    var l = NGU.get(), a = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''], m;
    for (var i = 0; i < a.length; i++) if (a[i].slice(0, 2) === l && (m = /-([A-Z]{2})$/i.exec(a[i]))) return m[1].toUpperCase();
    return l === 'vi' ? 'VN' : '';
  }
  function ccName(c) { try { return new Intl.DisplayNames([NGU.loc], { type: 'region' }).of(c); } catch (e) { return c; } }
  function flag(c) { return /^[A-Z]{2}$/.test(c || '') ? '<span class="nh-fl" translate="no" role="img" aria-label="' + esc(ccName(c)) + '">' + c.replace(/./g, function (x) { return String.fromCodePoint(127397 + x.charCodeAt(0)); }) + '</span>' : ''; }
  var ccO = '';
  function ccHtml() {
    if (!ccO) ccO = CC.map(function (c) { return [c, ccName(c)]; }).sort(function (a, b) { return a[1].localeCompare(b[1], NGU.loc); });
    var me = myCc();
    return '<label class="nh-cc"><span>Lá cờ của gia đình mình</span><select data-cc translate="no"><option value="-">' + (NGU.get() === 'en' ? 'No flag' : 'Không hiện cờ') + '</option>' + ccO.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === me ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select></label>';
  }
  function houseSend() { return { lv: H.lv, rec: H.rec, fid: A && A.token() ? H.fid : '', n: H.n, lang: NGU.get(), two: !!H.two, cc: myCc() }; }
  /* Tên nhà do người chơi đặt thì không dịch; máy thì dịch */
  function nhaName(p, short, bare) { var n = p.bot && !p.rec ? NGU.tr(p.n) : p.n; return (bare ? '' : flag(p.cc)) + rawT(short ? brief(n) : n); }
  /* Nhà lấy từ mục Gia đình trên máy chủ: máy bố, máy mẹ đăng nhập tài khoản riêng vẫn ra cùng một nhà, cùng chỗ ngồi, cùng thành tích */
  async function loadHomes(again) {
    if (!A || !A.token()) { homes = null; H.fid = ''; return; }
    if (homes && !again) return;
    try {
      var r = await fetch(base() + '/v1/party/homes', { headers: { Authorization: 'Bearer ' + A.token() } }); if (!r.ok) throw 0;
      homes = (await r.json()).list;
      if (homes.length && !home()) H.fid = homes[0].fid; if (!homes.length) H.fid = '';
      seatsFrom(); houseSet(1);
    } catch (e) { homes = homes || null; }
  }
  function seatsFrom() {
    var h = home(); if (!h) return; var k = h.kids.filter(function (x) { return x.lv !== null && x.lv < 3; })[0];
    if (h.seats && h.seats.nm && h.seats.lv) { H.nm = h.seats.nm.slice(0, 2); H.lv = h.seats.lv.slice(0, 2); }
    else if (k) { H.nm[1] = k.n; H.lv[1] = k.lv; }
  }
  /* Nhớ chỗ ngồi cho cả nhà */
  function keepSeats() { var h = home(), d = { nm: H.nm, lv: H.lv }; if (!h || JSON.stringify([h.seats && h.seats.nm, h.seats && h.seats.lv]) === JSON.stringify([d.nm, d.lv])) return; h.seats = d; A.post('/fam/set', { p: 'families/' + h.fid + '/game/nha', d: d }).catch(function () {}); }
  function nameHtml() {
    var h = home();
    if (h) return '<h3>Gia đình mình</h3>' + (homes.length > 1 ? '<div class="nh-row">' + homes.map(function (x) { return '<button type="button" class="nh-chip' + (x === h ? ' on' : '') + '" data-nh="hfid" data-v="' + esc(x.fid) + '">🏡 ' + esc(x.name) + '</button>'; }).join('') + '</div>' : '<p class="nh-nm">🏡 ' + esc(h.name) + '</p>') +
      '<p class="nh-mut">' + (h.plays ? 'Cả gia đình đã chơi ' + h.plays + ' trận, thắng ' + h.wins + ', được ' + h.points + ' điểm.' : 'Tên lấy từ mục Gia đình. Máy nào trong gia đình chơi cũng tính chung cho ' + esc(h.name) + '.') + '</p>';
    return '<label><h3>Tên gia đình</h3><input id="nh-name" maxlength="28" autocomplete="off" placeholder="Ví dụ: Nhà Tôm" value="' + esc(H.n) + '"></label><p class="nh-mut">Muốn máy bố, máy mẹ chung một gia đình và chung điểm thì ' + (A && A.token() ? 'lập nhóm' : 'đăng nhập và lập nhóm') + ' trong mục Gia đình. <button type="button" class="hd-idea" data-nh="gohome">Mở mục Gia đình</button></p>';
  }
  function who(h) { return H.nm[h] || (h ? 'Nửa dưới' : 'Nửa trên'); }
  function houseHtml() {
    var hm = home();
    return ['Nửa trên', 'Nửa dưới'].map(function (t, h) {
      return '<div class="nh-hs"><label><b>' + t + '</b><input data-h="' + h + '" maxlength="12" autocomplete="off" placeholder="Ai ngồi đây?" value="' + esc(H.nm[h]) + '"></label><div class="nh-row" role="group" aria-label="Tuổi của người ngồi ' + t.toLowerCase() + '">' + LV.map(function (l, i) { return '<button type="button" class="nh-chip' + (H.lv[h] === i ? ' on' : '') + '" aria-pressed="' + (H.lv[h] === i) + '" data-nh="hlv" data-v="' + h + ':' + i + '">' + l + '</button>'; }).join('') + '</div>' + (hm && hm.kids.length ? '<div class="nh-kids">' + hm.kids.map(function (k, i) { return '<button type="button" class="nh-chip" data-nh="hkid" data-v="' + h + ':' + i + '">🧒 ' + esc(k.n) + '</button>'; }).join('') + '</div>' : '') + '</div>';
    }).join('') + ccHtml() + '<button type="button" class="nh-rec" role="checkbox" aria-checked="' + !!H.two + '" data-nh="htwo"><i>' + (H.two ? '✓' : '') + '</i><span>Hiện câu hỏi bằng cả tiếng Việt và tiếng Anh, vừa chơi vừa học.</span></button>' +
      '<button type="button" class="nh-rec" role="checkbox" aria-checked="' + H.rec + '" data-nh="hrec"><i>' + (H.rec ? '✓' : '') + '</i><span>Ghi lại lượt chơi để thách gia đình khác. Gia đình khác chỉ thấy tên gia đình, lá cờ, nhóm tuổi và kết quả.</span></button>';
  }
  function houseSet(quiet) {
    saveH(); if (!quiet) keepSeats(); if (!el) return;
    var i = $('#nh-name'); if (i && document.activeElement === i) H.n = i.value.trim();
    if (!i || home() || document.activeElement !== i) put('#nh-hn', nameHtml()); put('#nh-hs', houseHtml()); if (code && st && st.game === 'nha') send('nha', houseSend());
  }

  /* Mở từ thẻ trong mục Gia đình của Zoyume (ykien/nha-dau-nha.js): khép khung Zoyume, chơi với nhà đang xem, đóng game thì trở lại mục Gia đình */
  var ret = false;
  /* then: việc làm tiếp khi chơi xong về lại Zoyume (ví dụ mở Cây Gia Đình) */
  function fromYk(k, fid, name, then) {
    var x = document.querySelector('#yk-full [data-ykclose]'); if (x) x.click();
    if (fid) H.fid = fid; if (name && !H.n) H.n = name.slice(0, 28); saveH();
    setTimeout(function () { intro(k); ret = !!x && (then || true); }, 350);
  }
  /* Mở từ khung game ở cột phải trên web (ykien/khung-game.js). k: mã game; 'nd' là bảng chọn kiểu chơi Nhanh và Đúng; 'sanh' là sảnh game.
     view, arg: màn Zoyume đang xem, đóng game thì về lại đó */
  function fromWeb(k, view, arg) {
    var x = document.querySelector('#yk-full [data-ykclose]'); if (!x) return; x.click();
    if (G[k]) return void setTimeout(function () { intro(k); ret = { ve: view, arg: arg }; }, 350);
    /* Mở app xong bấm ngay thì sảnh có thể chưa tải xong: chờ sảnh hiện rồi mới mở bảng chọn */
    if (k === 'nd') { var n = 0, w = setInterval(function () { var on = document.querySelector('#s-lobby.on [data-nd]'), z = document.getElementById('yk-full'); if (on && !z && n) { clearInterval(w); on.click(); } else if (++n > 100) clearInterval(w); }, 100); }
  }
  async function house(fid) { await loadHomes(1); return (homes || []).find(function (x) { return x.fid === fid; }) || null; }

  function intro(k, c, vs) {
    N.active = true; frame(); title('Góc game'); $('#nh-time').hidden = true; body.dataset.k = '';
    var g = G[k]; lastG = k;
    mount('intro', '<div class="nh-scroll"><div class="nh-wrap"><div class="nh-hero">' + icon(k) + '<div><h2>' + g.n + '</h2><p>' + g.d + '</p><p class="nh-mut">' + g.s + ' · ' + (g.duo ? 'khoảng 4 phút một trận' : g.co ? 'chưa có bạn thì đấu với máy' : 'thiếu người thì có máy chơi cùng') + '</p></div>' + shopBtn(k, 'y cg-go') + '</div>' +
      '<div class="nh-two"><form class="nh-card" data-f="in" style="display:grid;gap:12px;align-content:start">' + (vs ? '<p class="nh-vs"><b>' + esc(vs.n || 'Một gia đình') + '</b> thách gia đình bạn!<br>Gia đình bạn sẽ đấu với lượt chơi đã ghi của họ.</p>' : '') + (k === 'nha' ? '<div id="nh-hn">' + nameHtml() + '</div><div id="nh-hs" style="display:grid;gap:12px">' + houseHtml() + '</div>' : '<label><h3>Tên của bạn</h3><input id="nh-name" maxlength="16" autocomplete="nickname" placeholder="Ví dụ: Bố, Mẹ, Tí…" value="' + esc(myName()) + '"></label>') +
      (c ? '<p>Bạn được mời vào phòng <b style="color:var(--hi)">' + esc(c) + '</b></p><button class="nh-btn g big" data-nh="join" data-v="' + esc(c) + '">Vào phòng ' + esc(c) + '</button>'
        : vs ? '<button class="nh-btn g big nh-play" data-nh="dau" data-v="' + esc(vs.id) + '">▶ Nhận lời thách</button>'
        : '<button class="nh-btn g big nh-play" data-nh="quick" data-v="' + k + '">▶ Chơi ngay</button><p class="nh-mut" style="text-align:center">' + (g.duo ? 'Trận 6 gia đình, gặp các gia đình đang chờ có con gần tuổi. Ghế trống thì có lượt chơi đã ghi của gia đình khác, hoặc máy.' : 'Chơi online với người đang chờ. Chưa có ai thì máy vào chơi cùng sau vài giây.') + '</p><button class="nh-btn" data-nh="make" data-v="' + k + '">' + (g.duo ? 'Mời gia đình ông bà, cô chú vào đấu' : 'Tạo phòng riêng, mời người thân') + '</button><div class="nh-row" style="flex-wrap:nowrap"><input id="nh-code" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="Hoặc nhập mã 4 chữ" aria-label="Mã phòng" style="text-transform:uppercase"><button class="nh-btn" data-nh="joinc" style="white-space:nowrap">Vào phòng</button></div>') +
      '</form><div class="nh-card"><h3>Cách chơi</h3><ol class="nh-steps">' + g.r.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div></div>' + (c || vs || g.duo ? '' : '<div class="nh-card" id="nh-bx"></div>') + '</div></div>');
    if (k === 'nha') loadHomes(1); else if (!c && !vs) rank(k, 'mine');
  }
  var slow = 0;
  function go(w) {
    var n = ($('#nh-name') ? $('#nh-name').value : myName()).replace(/\s+/g, ' ').trim().slice(0, 28);
    if ((w.game || lastG) === 'nha') {
      n = $('#nh-name') ? n : H.n; H.n = n; saveH(); keepSeats(); w.house = houseSend();
      n = houseName() || NGU.tr('Gia đình số') + ' ' + (10 + Math.floor(Math.random() * 90));
    } else if ((n = n.slice(0, 16))) ls('nh-name', n); else n = NGU.tr('Khách') + ' ' + (10 + Math.floor(Math.random() * 90)); /* chưa nhập tên vẫn chơi được ngay */
    w.name = n; want = w; code = ''; st = null; chat = []; album = {}; early = [];
    wait(w.quick ? (w.game === 'nha' ? 'Đang tìm gia đình khác…' : 'Đang tìm người chơi…') : 'Đang vào phòng…'); connect(); clearTimeout(slow);
    slow = setTimeout(function () { if (el && want && !code) wait('Đang gọi máy chủ… Máy chủ miễn phí có thể mất gần 1 phút để thức dậy, bạn chờ chút nhé.'); }, 4000); if (sock && sock.connected && !busyIn) enter();
  }

  // ------------------------------------------------------------------ vẽ màn hình theo trạng thái
  function P(id) { return (st.players.find(function (p) { return p.id === id; })) || { n: '?', c: 11 }; }
  /* Nhà đấu nhà: mỗi nhà một màu mái và màu tường, máy thì màu xám */
  var ROOF = [['#ff6b5e', '#a5342c'], ['#4fa8ff', '#1f5fae'], ['#4fd08a', '#17704a'], ['#c08bff', '#6a3fb5'], ['#ff9f45', '#9c5312'], ['#ff86bd', '#a53468']];
  function hue(p) { var c = p.bot && !p.rec ? ['#a9b0cc', '#4c5377'] : ROOF[Math.max(0, st.players.indexOf(p)) % ROOF.length]; return '--r:' + c[0] + ';--w:' + c[1]; }
  function av(p) { return st && st.game === 'nha' ? '<svg class="nh-avh" viewBox="0 0 40 40" aria-hidden="true" style="' + hue(p) + '"><path d="M28 6h5v9h-5z" fill="var(--w)"/><path d="M6 17h28v19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="var(--w)"/><path d="M20 3 38 19H2z" fill="var(--r)"/><path d="M16 38V27a4 4 0 0 1 8 0v11z" fill="#ffd84a"/></svg>' : '<span class="nh-av" style="background:' + COL[p.c % COL.length] + '">' + (p.bot ? '🤖' : esc(p.n.slice(0, 1).toUpperCase())) + '</span>'; }
  function meP() { return P(st.me); }
  function isHost() { return st.host === st.me; }
  function paint() {
    if (!st || !el || !code) return;
    var tm = $('#nh-time'); tm.hidden = !endAt; tick(); CHG.bar(st);
    if (st.phase === 'cho') { album = {}; prev = null; lobby(); }
    else if (st.phase === 'het') over();
    else ({ nha: nha, ve: ve, tamsao: ts, matma: mm, giamao: gm }[st.game] || co)();
  }
  function tick() {
    var q = el && $('#nh-auto'); if (q && autoAt) q.textContent = Math.max(0, Math.ceil((autoAt - Date.now()) / 1000));
    if (!el || !st || !endAt) return;
    var s = Math.max(0, Math.ceil((endAt - Date.now()) / 1000)), t = $('#nh-time');
    t.textContent = s; t.classList.toggle('low', s <= 10); var c2 = $('#nh-ns'); if (c2) c2.textContent = s;
    if (s === 0 && st.game === 'tamsao' && body.dataset.k.indexOf('ts:') === 0) tsSend(true);
  }
  setInterval(tick, 250);

  // ---------- Chơi ngay: chờ ghép người, tự bắt đầu
  function finding() {
    var g = G[st.game], ps = st.players.filter(function (p) { return p.on; });
    title(g.n, 'Chơi ngay'); CHG.bar(st);
    mount('find:' + st.code, '<div class="nh-scroll"><div class="nh-wrap nh-find"><div class="nh-card">' + icon(st.game) + '<h2 id="nh-fh"></h2><p>Bắt đầu sau <b class="nh-big" id="nh-auto"></b> giây</p><div class="nh-ps" id="nh-ps"></div><div class="nh-row" id="nh-go"></div></div><div class="nh-card"><h3>Cách chơi ' + g.n + '</h3><ol class="nh-steps">' + g.r.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div></div></div>');
    put('#nh-fh', g.duo ? (st.solo ? 'Hai người ngồi vào chỗ nhé!' : ps.length > 1 ? 'Đã có ' + ps.length + ' gia đình!' : 'Đang tìm gia đình khác…') : ps.length > 1 ? 'Đã có ' + ps.length + ' người!' : 'Đang tìm người chơi…');
    put('#nh-ps', ps.map(function (p) { return '<div class="nh-p' + (g.duo ? ' nh-roof' + CHG.cls(p.look) : '') + (p.id === st.me ? ' me' : '') + '"' + (g.duo ? ' style="' + hue(p) + '"' : '') + '>' + (g.duo ? CHG.deco(p.look) : av(p)) + '<span class="nm">' + (g.duo ? nhaName(p) : rawT(p.n)) + '<small>' + (p.id === st.me ? (g.duo ? 'Gia đình mình' : 'Bạn') : 'Đã vào') + '</small></span></div>'; }).join(''));
    put('#nh-go', (isHost() ? '<button class="nh-btn g big" data-nh="start">' + (ps.length > 1 || st.solo ? 'Bắt đầu luôn' : g.duo ? 'Chơi luôn, không chờ' : 'Chơi luôn với máy') + '</button>' : '') + (st.solo ? '' : '<button class="nh-btn" data-nh="share">Gửi link mời</button>') + shopBtn(st.game));
    tick();
  }

  // ---------- phòng chờ
  var sentFor = '';
  function lobby() {
    if (st.quick) { finding(); return; }
    var g = G[st.game], h = isHost(), on = st.players.filter(function (p) { return p.on; }).length;
    title(g.n, 'Phòng ' + st.code); CHG.bar(st);
    mount('lobby', '<div class="nh-scroll"><div class="nh-wrap"><div class="nh-two"><div class="nh-card" style="display:grid;gap:12px;align-content:start"><div class="nh-row"><div><h3>Mã phòng</h3><div class="nh-code">' + st.code + '</div></div><button class="nh-btn g big" data-nh="share" style="margin-left:auto">Gửi link mời</button></div>' +
      '<div id="nh-hs" style="display:grid;gap:12px"></div><div class="nh-row" id="nh-sb"></div><div id="nh-inv"></div></div><div class="nh-card" id="nh-set"></div></div><div class="nh-card"><h3 id="nh-cnt"></h3><div class="nh-ps" id="nh-ps"></div><div class="nh-row" id="nh-go" style="margin-top:14px;justify-content:center"></div></div><div class="nh-card"><h3 id="nh-gn"></h3><ol class="nh-steps" id="nh-rl"></ol></div></div></div>');
    if (g.duo && sentFor !== st.code) { sentFor = st.code; loadHomes(); send('nha', houseSend()); } put('#nh-hs', g.duo ? houseHtml() : ''); put('#nh-sb', shopBtn(st.game));
    put('#nh-inv', A && A.token() ? '<p class="nh-mut" style="margin-bottom:6px">Hoặc gửi thẳng vào nhóm chat Zoyume:</p><div class="nh-row">' + ['family', 'clan', 'friends', 'colleagues'].map(function (k) { var c = A.CIRCLES.find(function (x) { return x.k === k; }); return '<button class="nh-chip" data-nh="inv" data-v="' + k + '">' + c.ic + ' ' + c.n + '</button>'; }).join('') + '</div>' : '<p class="nh-mut">Người nhận chỉ cần bấm link, không phải đăng ký hay tải app.</p>');
    var chip = function (a, v, t, on) { return '<button class="nh-chip' + (on ? ' on' : '') + '" data-nh="' + a + '" data-v="' + v + '"' + (h ? '' : ' disabled') + '>' + t + '</button>'; };
    put('#nh-set', '<h3>' + (h ? 'Chọn game' : 'Chủ phòng đang chọn game') + '</h3><div class="nh-row">' + shown().map(function (k) { return chip('game', k, G[k].n, st.game === k); }).join('') + '</div>' +
      (st.game === 've' || st.game === 'giamao' ? '<h3 style="margin-top:12px!important">Số vòng</h3><div class="nh-row">' + [1, 2, 3, 5].map(function (n) { return chip('rounds', n, n, st.opts.rounds === n); }).join('') + '</div>' : '') +
      (g.co ? '<h3 style="margin-top:12px!important">Thời gian mỗi nước</h3><div class="nh-row">' + [[30, '30 giây'], [60, '1 phút'], [180, '3 phút']].map(function (n) { return chip('move', n[0], n[1], st.opts.move === n[0]); }).join('') + '</div><h3 style="margin-top:12px!important">Sức của máy</h3><div class="nh-row">' + ['Dễ', 'Vừa', 'Khó'].map(function (n, i) { return chip('lv', i + 1, n, st.opts.lv === i + 1); }).join('') + '</div>' : '') +
      (st.game === 've' || st.game === 'tamsao' ? '<h3 style="margin-top:12px!important">Thời gian vẽ</h3><div class="nh-row">' + [60, 80, 120].map(function (n) { return chip('time', n, n + ' giây', st.opts.time === n); }).join('') + '</div>' : ''));
    put('#nh-cnt', g.duo ? 'Các gia đình trong phòng (' + on + '), tối đa 6 gia đình cùng đấu' : 'Người chơi (' + on + '/10)');
    put('#nh-ps', st.players.map(function (p) {
      return '<div class="nh-p' + (p.on ? '' : ' off') + (p.id === st.me ? ' me' : '') + (st.game === 'matma' ? ' t' + p.team : '') + '">' + av(p) + '<span class="nm">' + (g.duo ? nhaName(p) : rawT(p.n)) + '<small>' + (p.on ? (p.id === st.host ? 'Chủ phòng' : p.id === st.me ? 'Bạn' : p.bot ? 'Máy' : 'Đã vào') : 'Đang rời màn hình') + (st.game === 'matma' ? ' · ' + (p.team ? 'Đội Xanh' : 'Đội Đỏ') : g.co || g.duo ? (p.sit ? ' · Đấu' : ' · Xem') : '') + '</small></span>' +
        ((g.co || g.duo) && (h || p.id === st.me) ? '<button class="nh-kick" data-nh="sit" data-v="' + p.id + '" aria-label="' + (p.sit ? 'Cho xem' : 'Cho đấu') + ': ' + esc(p.n) + '">' + (p.sit ? '👁' : '♟') + '</button>' : '') +
        (st.game === 'matma' && (h || p.id === st.me) ? '<button class="nh-kick" data-nh="team" data-v="' + p.id + '" aria-label="Đổi đội cho ' + esc(p.n) + '">⇄</button>' : '') + (h && p.id !== st.me ? '<button class="nh-kick" data-nh="kick" data-v="' + p.id + '" aria-label="Mời ' + esc(p.n) + ' ra">✕</button>' : '') + '</div>';
    }).join(''));
    var min = { ve: 3, tamsao: 4, matma: 4, giamao: 4 }[st.game] || 2, lack = min - on;
    put('#nh-go', h && g.duo ? '<button class="nh-btn g big" data-nh="start">' + (on > 1 ? 'Bắt đầu' : 'Chơi luôn, chưa chờ gia đình khác') + '</button>' : h ? '<button class="nh-btn" data-nh="bot" data-v="1"' + (st.players.length >= 10 ? ' disabled' : '') + '>+ Thêm máy</button><button class="nh-btn g big" data-nh="start">Bắt đầu' + (lack > 0 ? ' (thêm ' + lack + ' máy cho đủ)' : '') + '</button>' : '<p>Đang chờ <b style="color:var(--hi)">' + esc(P(st.host).n) + '</b> bấm bắt đầu…</p>');
    put('#nh-gn', 'Cách chơi ' + g.n); put('#nh-rl', g.r.map(function (x) { return '<li>' + x + '</li>'; }).join(''));
  }
  async function share() {
    var u = linkOut(st.code), t = (st.game === 'nha' ? (houseName() || NGU.tr('Gia đình mình')) + ' thách gia đình bạn chơi Game gia đình đấu nhau!' : 'Vào chơi ' + G[st.game].n + ' cùng mình nhé!') + ' Mã phòng ' + st.code; t = NGU.tr(t);
    send1(t, u);
  }
  /* Thách bằng lượt chơi vừa ghi: nhà nhận link chơi lúc nào cũng được */
  function dare() { send1(NGU.tr((houseName() || NGU.tr('Gia đình mình')) + ' được ' + meP().s + ' điểm trong Game gia đình đấu nhau. Gia đình bạn vượt được không?'), site() + 'moi/' + (NGU.get() === 'en' ? 'en/' : '') + 'nha.html?dau=' + st.nha.rid + (houseName() ? '&ten=' + encodeURIComponent(houseName()) : '')); }
  async function send1(t, u) {
    u = moi(u);
    if (navigator.share) { try { await navigator.share({ title: NGU.tr(G[st.game].n), text: t, url: u }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(t + ' ' + u); toast('Đã chép link. Dán vào Zalo hay Messenger để mời nhé.'); } catch (e) { ask(u, 'Đóng', function () {}); }
  }
  async function invite(b) {
    var c = A.CIRCLES.find(function (x) { return x.k === b.dataset.v; }); b.disabled = true;
    try {
      var g = await A.post('/groups/ring', { circle: c.k, name: c.n }), info = await A.req('GET', '/groups/' + g.id), n = (info.members || info.group.members || []).length - 1;
      if (n < 1) { toast('Vòng ' + c.n + ' của bạn chưa có ai. Bạn dùng nút Gửi link mời nhé.'); b.disabled = false; return; }
      await A.post('/groups/' + g.id + '/messages', { text: '🎮 Mọi người vào chơi ' + G[st.game].n + ' cùng mình nhé! Mã phòng ' + st.code + ' ' + link(st.code) });
      b.classList.add('on'); toast('Đã gửi lời mời cho ' + n + ' người trong nhóm ' + c.n + '.');
    } catch (e) { toast(e.message); b.disabled = false; }
  }

  // ---------- trò chuyện
  function chatBox(ph) { return '<div class="nh-chat"><div class="nh-log" id="nh-log" role="log" aria-live="polite"></div><form class="nh-form" data-f="say"><input id="nh-say" maxlength="80" autocomplete="off" autocorrect="off" enterkeyhint="send" placeholder="' + ph + '" aria-label="' + ph + '"><button aria-label="Gửi">Gửi</button></form></div>'; }
  function row(c) { return '<div class="' + c.k + '">' + (c.n && c.k !== 'ok' ? '<b style="color:' + COL[P(c.f).c % COL.length] + '">' + rawT(c.n) + ':</b> ' : '') + (c.k === 'msg' || c.k === 'in' ? rawT(c.t) : esc(c.t)) + '</div>'; }
  function addLog(c) { var l = el && $('#nh-log'); if (!l || !st) return; l.insertAdjacentHTML('beforeend', row(c)); while (l.children.length > 80) l.firstChild.remove(); l.scrollTop = l.scrollHeight; }
  function fillLog() { var l = el && $('#nh-log'); if (!l || !st) return; l.innerHTML = chat.map(row).join(''); l.scrollTop = l.scrollHeight; }

  // ---------- bảng vẽ (tọa độ chung 1000 x 700)
  var INK = ['#22222a', '#e8384f', '#ff7a1a', '#ffb800', '#1f9d4c', '#2b7de9', '#7b4bd1', '#ff7ab6', '#8a5a2b'], SZ = [6, 14, 34];
  function toolHtml() {
    return INK.map(function (c, i) { return '<button data-nh="ink" data-v="' + c + '" style="background:' + c + '!important" class="' + (i ? '' : 'on') + '" aria-label="Màu ' + (i + 1) + '"></button>'; }).join('') +
      SZ.map(function (s, i) { return '<button class="sz' + (i ? '' : ' on') + '" data-nh="sz" data-v="' + s + '" aria-label="Nét ' + (i + 1) + '"><i style="width:' + (6 + i * 6) + 'px;height:' + (6 + i * 6) + 'px"></i></button>'; }).join('') +
      '<button class="tx" data-nh="era">Tẩy</button><button class="tx" data-nh="undo">Lùi</button><button class="tx" data-nh="clr">Xóa hết</button>' + CHG.tools(st.own);
  }
  function Pad(cv, emit) {
    var s = [], x = cv.getContext('2d'), k = 1, me = { c: INK[0], w: SZ[0], s: s }, cur = null, buf = [], sent = false, n = 0, timer;
    function seg(a, from) {
      x.strokeStyle = x.fillStyle = a.c; x.lineWidth = a.w * k; x.lineCap = x.lineJoin = 'round'; var p = a.p, i = Math.max(0, from - 2); if (a.e && CHG.stroke(x, a, from, k)) return;
      x.beginPath(); x.moveTo(p[i] * k, p[i + 1] * k); if (p.length - i === 2) x.lineTo(p[i] * k + 0.1, p[i + 1] * k); for (i += 2; i < p.length; i += 2) x.lineTo(p[i] * k, p[i + 1] * k); x.stroke();
    }
    function all() { x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); s.forEach(function (a) { seg(a, 0); }); }
    function size() { var r = cv.getBoundingClientRect(); if (!r.width) return; var w = Math.round(r.width * Math.min(3, devicePixelRatio || 1)); if (w === cv.width) return; cv.width = w; cv.height = Math.round(w * 0.7); k = w / 1000; all(); }
    new ResizeObserver(size).observe(cv); size();
    function flush() { clearTimeout(timer); timer = 0; if (!cur || !buf.length) return; if (emit) emit(Object.assign({ op: sent ? 'more' : 'new', c: cur.c, w: cur.w, e: cur.e }, { p: buf })); sent = true; buf = []; }
    function pt(e) { var r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 700)]; }
    cv.addEventListener('pointerdown', function (e) {
      if (!me.on || cur || e.button > 0) return; e.preventDefault(); if (document.activeElement) document.activeElement.blur();
      if (n > 3900) { toast('Bức vẽ đã đầy nét, bạn xóa bớt để vẽ tiếp nhé.'); return; }
      try { cv.setPointerCapture(e.pointerId); } catch (x2) {}
      cur = { c: me.c, w: me.w, e: me.e, p: pt(e), id: e.pointerId }; s.push(cur); buf = cur.p.slice(); sent = false; n++; seg(cur, 0); flush();
    });
    cv.addEventListener('pointermove', function (e) {
      if (!cur || e.pointerId !== cur.id || n > 3950) return;
      (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(function (v) {
        var q = pt(v), p = cur.p, L = p.length; if (Math.hypot(q[0] - p[L - 2], q[1] - p[L - 1]) < 5) return; p.push(q[0], q[1]); buf.push(q[0], q[1]); n++; seg(cur, L);
      });
      if (!timer) timer = setTimeout(flush, 60);
    });
    function up(e) { if (!cur || e.pointerId !== cur.id) return; flush(); delete cur.id; cur = null; }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    me.undo = function () { if (cur) return; var a = s.pop(); if (!a) return; n -= a.p.length / 2; all(); if (emit) emit({ op: 'undo' }); };
    me.clear = function () { if (cur) return; s.length = 0; n = 0; all(); if (emit) emit({ op: 'clear' }); };
    me.stop = function () { cur = null; buf = []; };
    me.remote = function (d) {
      if (d.op === 'clear') { cur = null; s.length = 0; n = 0; all(); }
      else if (d.op === 'undo') { s.pop(); all(); }
      else if (d.op === 'all') { cur = null; s.length = 0; d.s.forEach(function (a) { s.push({ c: a.c, w: a.w, e: a.e, p: a.p.slice() }); }); n = s.reduce(function (t, a) { return t + a.p.length / 2; }, 0); all(); }
      else if (d.op === 'more' && s.length) { var a = s[s.length - 1], L = a.p.length; a.p = a.p.concat(d.p); seg(a, L); }
      else { a = { c: d.c, w: d.w, e: d.e, p: d.p.slice() }; s.push(a); seg(a, 0); }
    };
    return me;
  }
  function svg(d) { return '<svg viewBox="0 0 1000 700" role="img" aria-label="Hình vẽ">' + d.map(function (a) { if (a.e) return CHG.svg(a); var p = a.p.slice(); if (p.length === 2) p.push(p[0] + 0.1, p[1]); return '<polyline points="' + p.map(Number).join(' ') + '" fill="none" stroke="' + esc(a.c) + '" stroke-width="' + Number(a.w) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('') + '</svg>'; }

  // ---------- Vẽ và đoán
  function ve() {
    var dr = P(st.drawer), mine = st.drawer === st.me, k = 've:' + st.match;
    title('Vẽ và đoán', 'Vòng ' + st.round + '/' + st.opts.rounds + ' · ' + (mine ? 'bạn vẽ' : dr.n + ' vẽ'));
    if (mount(k, '<div class="nh-ve"><div class="w nh-word" id="nh-w"></div><div class="p" id="nh-ps"></div><div class="c"><div class="nh-pad"><div class="nh-paper"><canvas id="nh-cv"></canvas><div id="nh-ov" class="nh-over" hidden></div></div></div><div class="nh-tools" id="nh-tl"></div></div>' + chatBox('Gõ đáp án…') + '</div>')) {
      pad = Pad($('#nh-cv'), function (d) { send('dr', d); }); early.forEach(pad.remote); early = []; $('#nh-tl').innerHTML = toolHtml() + '<button class="tx" data-nh="skip">Bỏ lượt</button>'; fillLog();
    }
    var draw = mine && st.phase === 've'; if (pad.on && !draw) pad.stop();
    if (draw && !pad.on && document.activeElement) document.activeElement.blur();
    pad.on = draw; $('#nh-cv').classList.toggle('on', draw); $('#nh-tl').hidden = !draw;
    var got = st.got.indexOf(st.me) >= 0, inp = $('#nh-say');
    inp.placeholder = mine ? 'Trò chuyện (không nói đáp án)' : got ? 'Bạn đã đoán đúng!' : st.phase === 've' ? 'Gõ đáp án…' : 'Trò chuyện…';
    var cnt = function (w) { return w.split(' ').map(function (x) { return x.length; }).join(' + ') + ' chữ cái'; };
    put('#nh-w', st.phase === 've' ? (mine ? 'Hãy vẽ: <span style="color:var(--hi)">' + rawT(st.word) + '</span>' : got ? '✓ ' + rawT(st.word) : '<span class="m">' + esc(st.mask).replace(/ /g, '&nbsp;') + '</span> <small class="nh-mut">' + cnt(st.mask) + '</small>') : '');
    put('#nh-ps', st.players.filter(function (p) { return !p.spec; }).sort(function (a, b) { return b.s - a.s; }).map(function (p) { return '<div class="nh-p' + (p.on ? '' : ' off') + (p.id === st.me ? ' me' : '') + '"' + (st.got.indexOf(p.id) >= 0 ? ' style="background:#1a7a3d"' : '') + '>' + av(p) + '<span class="nm">' + rawT(p.n) + '<small>' + p.s + ' điểm' + (p.id === st.drawer ? ' · ✏️' : st.got.indexOf(p.id) >= 0 ? ' · ✓' : '') + '</small></span></div>'; }).join(''));
    var o = $('#nh-ov'); o.hidden = st.phase === 've';
    if (st.phase === 'chon') put('#nh-ov', mine ? '<b class="big">Chọn từ để vẽ</b><div class="nh-row" style="justify-content:center">' + st.choices.map(function (w, i) { return '<button class="nh-btn g" data-nh="pick" data-v="' + i + '">' + rawT(w) + '</button>'; }).join('') + '</div>' : av(dr) + '<b class="big">' + esc(dr.n) + '</b>đang chọn từ để vẽ…');
    if (st.phase === 'lo') put('#nh-ov', 'Đáp án là<b class="big">' + rawT(st.word) + '</b>' + (st.players.filter(function (p) { return p.gain; }).sort(function (a, b) { return b.gain - a.gain; }).map(function (p) { return '<span>' + rawT(p.n) + ' <b style="color:#7dff9a">+' + p.gain + '</b></span>'; }).join('') || 'Lần này chưa ai đoán ra.'));
  }

  // ---------- Tam sao thất bản
  function ts() {
    if (st.phase === 'album') { albumView(); return; }
    var k = 'ts:' + st.match + ':' + st.step, sp = meP().spec, item = prev && prev.step === st.step ? prev.item : null;
    title('Tam sao thất bản', 'Lượt ' + (st.step + 1) + '/' + st.steps);
    if (sp) { mount(k + 'sp', '<div class="nh-ts" style="justify-content:center"><p class="nh-ask"><b>Ván đang chơi dở</b>Bạn chờ chút, cuối ván xem lại cùng mọi người và chơi từ ván sau nhé.</p></div>'); return; }
    if (st.phase !== 'viet' && !item) { mount(k + 'w', '<div class="nh-ts" style="justify-content:center"><p class="nh-ask">Đang chuyển giấy…</p></div>'); return; }
    if (st.phase === 'viet') {
      if (mount(k, '<div class="nh-ts" style="justify-content:center"><p class="nh-ask"><b>Viết một câu thật ngộ</b>Người kế tiếp sẽ phải vẽ câu này.</p><form class="fr" data-f="ts"><input id="nh-in" maxlength="80" autocomplete="off" placeholder="Ví dụ: ' + esc(st.ideas[0]) + '" aria-label="Câu của bạn"><button class="nh-btn g">Gửi</button></form><div class="nh-row" style="justify-content:center">' + st.ideas.map(function (x) { return '<button class="nh-chip" data-nh="idea">' + esc(x) + '</button>'; }).join('') + '</div><div id="nh-ov" class="nh-over" hidden></div></div>')) $('#nh-in').focus({ preventScroll: true });
    } else if (st.phase === 've') {
      if (mount(k, '<div class="nh-ts"><p class="nh-ask">Hãy vẽ câu này, đừng viết chữ:<b>' + rawT(item && item.v) + '</b></p><div class="nh-pad"><div class="nh-paper"><canvas id="nh-cv" class="on"></canvas></div></div><div class="nh-tools">' + toolHtml() + '<button class="nh-btn g" data-nh="tsdone" style="width:auto;height:40px;min-height:40px;border-radius:20px!important">Vẽ xong</button></div><div id="nh-ov" class="nh-over" hidden></div></div>')) { pad = Pad($('#nh-cv')); pad.on = true; }
    } else if (mount(k, '<div class="nh-ts"><p class="nh-ask"><b>Hình này vẽ gì?</b></p><div class="nh-pad"><div class="nh-paper">' + svg((item && item.v) || []) + '</div></div><form class="fr" data-f="ts"><input id="nh-in" maxlength="80" autocomplete="off" placeholder="Gõ câu bạn đoán…" aria-label="Câu bạn đoán"><button class="nh-btn g">Gửi</button></form><div id="nh-ov" class="nh-over" hidden></div></div>')) { /* chờ người chơi gõ */ }
    var done = st.done.indexOf(st.me) >= 0, all = st.players.filter(function (p) { return !p.spec; });
    if (done && pad) pad.on = false;
    $('#nh-ov').hidden = !done;
    if (done) put('#nh-ov', '<b class="big">Xong!</b>Đang chờ ' + all.filter(function (p) { return st.done.indexOf(p.id) < 0; }).map(function (p) { return esc(p.n); }).join(', '));
  }
  function tsSend(auto) {
    var k = st.match + ':' + st.step; if (!st.done || st.done.indexOf(st.me) >= 0 || meP().spec || autoSent === k) return;
    var v = st.phase === 've' ? pad && pad.s.map(function (a) { return { c: a.c, w: a.w, e: a.e, p: a.p }; }) : ($('#nh-in') || {}).value;
    if (st.phase !== 've' && !String(v || '').trim()) { if (!auto) toast('Bạn gõ một câu đã nhé.'); return; }
    if (st.phase === 've' && !auto && !v.length) { toast('Bạn vẽ vài nét đã nhé.'); return; }
    if (auto) autoSent = k;
    send('put', { step: st.step, v: v });
  }
  function itemHtml(x, c, i) {
    var id = c + ':' + i, n = st.likes[id] || 0, by = P(x.by), own = x.by === st.me || meP().spec;
    return '<div class="nh-it"><div class="by">' + av(by) + '<span>' + rawT(x.n) + (x.k === 'd' ? ' vẽ' : i ? ' đoán' : ' viết') + '</span><button class="nh-like' + (st.liked.indexOf(id) >= 0 ? ' on' : '') + '" data-nh="like" data-v="' + id + '"' + (own ? ' disabled' : '') + ' aria-label="Buồn cười">😂 ' + (n || '') + '</button></div>' + (x.k === 'd' ? '<div class="nh-paper">' + (x.v.length ? svg(x.v) : '<div class="nh-over">(chưa kịp vẽ)</div>') + '</div>' : '<div class="tx">' + esc(x.v) + '</div>') + '</div>';
  }
  function albumView() {
    title('Xem lại', 'Chuyện số ' + (st.ci + 1) + '/' + st.chains);
    mount('al:' + st.match + ':' + st.ci, '<div class="nh-scroll" id="nh-sc"><div class="nh-al" id="nh-al"></div><div class="nh-row" style="justify-content:center;margin-top:14px" id="nh-nx"></div></div>');
    var l = album[st.ci] || [], b = $('#nh-al');
    for (var i = 0; i <= st.ii; i++) if (l[i]) { var h = itemHtml(l[i], st.ci, i), d = b.children[i]; if (!d) { b.insertAdjacentHTML('beforeend', h); b.lastChild._h = h; (function (y) { setTimeout(function () { y.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, 60); })(b.lastChild); } else if (d._h !== h) { d.outerHTML = h; b.children[i]._h = h; } }
    put('#nh-nx', isHost() ? '<button class="nh-btn g" data-nh="next">Xem tiếp ›</button>' : '');
  }

  // ---------- Mật mã đồng đội
  var TEAM = ['Đội Đỏ', 'Đội Xanh'];
  function board(end) {
    var mk = {}, mine = st.marks ? st.marks[st.me] : null; Object.keys(st.marks || {}).forEach(function (p) { (mk[st.marks[p]] = mk[st.marks[p]] || []).push(P(p).n); });
    var can = !end && st.phase === 'doan' && meP().team === st.turn && st.boss.indexOf(st.me) < 0 && !meP().spec;
    return st.board.map(function (x, i) { return '<button class="nh-w ' + (x.r !== undefined ? 'r' + x.r : x.k !== undefined ? 'k' + x.k : '') + (mine === i && x.r === undefined ? ' sel' : '') + '" data-nh="mark" data-v="' + i + '"' + (can && x.r === undefined ? '' : ' disabled') + '>' + (x.r === 3 ? '💣 ' : '') + rawT(x.w) + (mk[i] && x.r === undefined ? '<i>' + mk[i].length + '</i>' : '') + '</button>'; }).join('');
  }
  function mmHist() { return st.log.slice().reverse().map(function (l) { return '<div class="t' + l.t + '"><b>' + rawT(l.w) + ' ' + l.n + '</b>: ' + (l.hit.map(function (x) { return rawT(x.w) + (x.k === l.t ? ' ✓' : ' ✗'); }).join(', ') || '…') + '</div>'; }).join('') || '<div class="nh-mut">Chưa có gợi ý nào.</div>'; }
  function mm() {
    var me = meP(), boss = st.boss.indexOf(st.me) >= 0, my = me.team === st.turn && !me.spec, tn = TEAM[st.turn];
    title('Mật mã đồng đội', me.spec ? 'Bạn đang xem' : TEAM[me.team] + (boss ? ' · bạn là đội trưởng' : ''));
    if (mount('mm:' + st.match, '<div class="nh-mm"><div class="s" id="nh-ts"></div><div class="b" id="nh-bd"></div><div class="a nh-act" id="nh-ac"></div><div class="x"><div class="nh-hist" id="nh-hi"></div>' + chatBox(boss ? 'Đội trưởng chỉ gợi ý ở ô gợi ý' : 'Bàn với mọi người…') + '</div></div>')) { fillLog(); if (boss) $('#nh-say').disabled = true; }
    put('#nh-ts', [0, 1].map(function (t) { return '<div class="nh-team t' + t + (st.turn === t ? ' on' : '') + '"><b>' + st.need[t] + '</b><span>' + TEAM[t] + (st.turn === t ? ' · đang đi' : '') + '<br>' + st.players.filter(function (p) { return p.team === t && !p.spec; }).map(function (p) { return (st.boss[t] === p.id ? '★' : '') + rawT(p.n); }).join(', ') + '</span></div>'; }).join(''));
    put('#nh-bd', board()); put('#nh-hi', mmHist());
    var i = st.marks[st.me], h;
    if (st.phase === 'goiy') h = my && boss ? '<form class="nh-row" data-f="clue" style="flex-wrap:nowrap;width:100%;max-width:560px"><input id="nh-cl" maxlength="24" autocomplete="off" placeholder="Từ gợi ý" aria-label="Từ gợi ý"><input id="nh-cn" type="number" inputmode="numeric" min="1" max="9" value="1" aria-label="Số từ liên quan" style="width:70px;flex:none"><button class="nh-btn g" style="flex:none">Gợi ý</button></form>' : '<span>Đội trưởng <b>' + tn + '</b> (' + esc(P(st.boss[st.turn]).n) + ') đang nghĩ gợi ý…</span>';
    else {
      h = '<span>Gợi ý: <b style="font-size:22px">' + rawT(st.clue.w) + ', ' + st.clue.n + '</b> <small class="nh-mut">còn ' + st.tries + ' lượt lật</small></span>';
      if (my && !boss) h += i != null ? '<button class="nh-btn g" data-nh="open" data-v="' + i + '">Lật “' + esc(st.board[i].w) + '”</button>' : '<span>Bấm một từ để chọn.</span>';
      if (my && !boss) h += '<button class="nh-btn" data-nh="pass">Dừng lượt</button>';
    }
    put('#nh-ac', h);
  }

  // ---------- Ai là kẻ giả mạo
  function gm() {
    var me = meP(), ph = st.phase, say = ph === 'ta' && st.speaker === st.me, vote = ph === 'bau' && !me.spec, fake = st.fake;
    title('Ai là kẻ giả mạo', 'Vòng ' + st.round + '/' + st.opts.rounds + ' · ' + { xem: 'xem từ của bạn', ta: 'lần lượt tả', ban: 'bàn bạc', bau: 'bỏ phiếu', doan: 'cơ hội cuối', lo: 'kết quả' }[ph]);
    if (mount('gm:' + st.match, '<div class="nh-gm"><div class="k" id="nh-kw"></div><div class="l"><div class="nh-says" id="nh-sy"></div></div><div class="a nh-act" id="nh-ac"></div>' + chatBox('Hỏi, bàn với mọi người…') + '</div>')) fillLog();
    put('#nh-kw', ph === 'lo' ? '<div class="nh-key"><span>Từ của cả nhóm<br><b>' + rawT(st.pair[0]) + '</b></span><span>Từ của kẻ giả mạo<br><b>' + rawT(st.pair[1]) + '</b></span></div>' : me.spec ? '<div class="nh-key">Bạn đang xem, vòng chơi sau sẽ tham gia.</div>' : '<div class="nh-key"><span>Từ của bạn:</span><b>' + rawT(st.word) + '</b></div>');
    put('#nh-sy', st.players.filter(function (p) { return !p.spec; }).map(function (p) {
      var ss2 = st.said.filter(function (s) { return s.by === p.id; }), vs = st.votes ? Object.keys(st.votes).filter(function (v) { return st.votes[v] === p.id; }) : [];
      var tag = ph === 'lo' && p.id === fake ? '🎭 Giả mạo' : st.speaker === p.id ? 'đang tả…' : ph === 'bau' && st.voted.indexOf(p.id) >= 0 ? 'đã bầu' : ph === 'lo' && p.gain ? '+' + p.gain : '';
      return '<button class="nh-say' + (st.speaker === p.id ? ' sp' : '') + (st.myVote === p.id && ph === 'bau' ? ' my' : '') + (ph === 'lo' && p.id === fake ? ' bad' : '') + '" data-nh="vote" data-v="' + p.id + '"' + (vote && p.id !== st.me ? '' : ' disabled') + '><span class="hd">' + av(p) + rawT(p.n) + (p.id === st.me ? ' (bạn)' : '') + '<em>' + tag + '</em></span>' + ss2.map(function (s) { return '<p>“' + esc(s.t) + '”</p>'; }).join('') + (vs.length ? '<p class="nh-mut">Bị bầu bởi: ' + vs.map(function (v) { return esc(P(v).n); }).join(', ') + '</p>' : '') + '</button>';
    }).join(''));
    var h, r = st.ready.indexOf(st.me) >= 0;
    if (ph === 'xem') h = '<span>Nhớ kỹ từ của bạn. Bạn có thể là kẻ giả mạo mà không biết!</span>';
    else if (ph === 'ta') h = say ? '<form class="nh-row" data-f="desc" style="flex-wrap:nowrap;width:100%;max-width:620px"><input id="nh-ds" maxlength="60" autocomplete="off" placeholder="Tả từ của bạn, đừng lộ quá…" aria-label="Lời tả"><button class="nh-btn g" style="flex:none">Nói</button></form>' : '<span>Đến lượt <b>' + esc(P(st.speaker).n) + '</b> tả (lượt ' + st.lap + '/' + st.laps + ')</span>';
    else if (ph === 'ban') h = '<span>Cùng bàn xem ai khả nghi.</span>' + (me.spec ? '' : '<button class="nh-btn g" data-nh="ready"' + (r ? ' disabled' : '') + '>' + (r ? 'Đang chờ người khác' : 'Bỏ phiếu luôn') + '</button>');
    else if (ph === 'bau') h = '<span>' + (me.spec ? 'Mọi người đang bỏ phiếu' : st.myVote ? 'Bạn đã bầu <b>' + esc(P(st.myVote).n) + '</b>, đổi vẫn được.' : 'Bấm vào người bạn nghi là <b>kẻ giả mạo</b>') + ' (' + st.voted.length + ' phiếu)</span>';
    else if (ph === 'doan') h = fake === st.me ? '<form class="nh-row" data-f="last" style="flex-wrap:nowrap;width:100%;max-width:620px"><input id="nh-ls" maxlength="40" autocomplete="off" placeholder="Bạn bị bắt! Đoán từ của cả nhóm để lật kèo" aria-label="Đoán từ của cả nhóm"><button class="nh-btn g" style="flex:none">Đoán</button></form>' : '<span>Bắt đúng rồi! <b>' + esc(P(fake).n) + '</b> là kẻ giả mạo và đang có cơ hội cuối để đoán từ của cả nhóm…</span>';
    else h = '<span>' + (!st.caught ? '<b>' + esc(P(fake).n) + '</b> giả mạo và đã thoát!' : st.stolen ? '<b>' + esc(P(fake).n) + '</b> bị bắt nhưng đoán trúng “' + esc(st.guess) + '”, lật kèo!' : 'Cả nhóm đã bắt đúng <b>' + esc(P(fake).n) + '</b>!' + (st.guess ? ' Đoán cuối: “' + esc(st.guess) + '”, chưa trúng.' : '')) + '</span>' + (me.spec ? '' : '<button class="nh-btn g" data-nh="ready"' + (r ? ' disabled' : '') + '>' + (st.round < st.opts.rounds ? 'Vòng tiếp' : 'Xem kết quả') + '</button>');
    put('#nh-ac', h);
  }

  // ---------- cờ caro, cờ tướng, cờ vua
  var rwd = '', sel = null, promo = null, viet = ls('nh-viet') === '1', tip = null; /* nước máy gợi ý */
  /* Bàn đã mua của mình, mình chưa có thì theo bàn của đối thủ */
  function skin() { var l = st.bd.seats.map(P), m = meP(); return CHG.ban((m.look || {}).ban) || CHG.ban((l.map(function (p) { return (p.look || {}).ban; }).filter(Boolean))[0]) || { l: '#ece6fa', d: '#7a63b8', b: '#efc98a', k: '#7a4a1a', c: '#fffaf0', g: '#cdbfa3', h: '#ffd23f' }; }
  var HAN = { K: '帥', A: '仕', E: '相', H: '傌', R: '俥', C: '炮', P: '兵', k: '將', a: '士', e: '象', h: '馬', r: '車', c: '砲', p: '卒' };
  var TV = { K: 'Tướng', A: 'Sĩ', E: 'Tượng', H: 'Mã', R: 'Xe', C: 'Pháo', P: 'Tốt' };
  function flip() { return st.bd.seats[1] === st.me; }
  function boardSvg() {
    var b = st.bd, W = b.W, H = b.H, g = st.game, fl = flip(), S = 10, o = '', XY = function (i) { var x = i % W, y = (i / W) | 0; if (fl) { x = W - 1 - x; y = H - 1 - y; } return [x * S, y * S]; };
    var i, p, c, ps = '', last = b.last || [], sk = skin();
    if (g === 'vua') for (i = 0; i < 64; i++) { p = XY(i); o += '<rect x="' + p[0] + '" y="' + p[1] + '" width="10" height="10" fill="' + (((i % 8) + ((i / 8) | 0)) % 2 ? sk.d : sk.l) + '"/>'; }
    else if (g === 'caro') { o += '<rect width="150" height="150" fill="' + sk.c + '"/><path d="'; for (i = 0; i <= 15; i++) o += 'M' + i * 10 + ' 0v150M0 ' + i * 10 + 'h150'; o += '" stroke="' + sk.g + '" stroke-width=".5"/>'; }
    else {
      o += '<rect width="90" height="100" fill="' + sk.b + '"/><path d="'; for (i = 0; i < 10; i++) o += 'M5 ' + (5 + i * 10) + 'h80'; for (i = 0; i < 9; i++) o += i === 0 || i === 8 ? 'M' + (5 + i * 10) + ' 5v90' : 'M' + (5 + i * 10) + ' 5v40M' + (5 + i * 10) + ' 55v40';
      o += 'M35 5l20 20M55 5L35 25M35 75l20 20M55 75L35 95" fill="none" stroke="' + sk.k + '" stroke-width=".6"/><text x="25" y="52" text-anchor="middle" font-size="5" fill="' + sk.k + '">楚 河</text><text x="65" y="52" text-anchor="middle" font-size="5" fill="' + sk.k + '">漢 界</text>';
    }
    last.forEach(function (x) { if (x < 0) return; p = XY(x); o += '<rect x="' + p[0] + '" y="' + p[1] + '" width="10" height="10" rx="' + (g === 'tuong' ? 2 : 0) + '" fill="' + sk.h + '" opacity=".6"/>'; });
    if (sel && sel.f >= 0) { p = XY(sel.f); o += '<rect x="' + p[0] + '" y="' + p[1] + '" width="10" height="10" fill="#45e06a" opacity=".75"/>'; }
    for (i = 0; i < b.sq.length; i++) {
      c = b.sq[i]; if (c === '.') continue; p = XY(i); var up = c === c.toUpperCase();
      if (b.check && c.toUpperCase() === 'K' && (up ? 0 : 1) === b.turn) ps += '<circle cx="' + (p[0] + 5) + '" cy="' + (p[1] + 5) + '" r="5.300" fill="#e8384f"/>';
      if (g === 'vua') ps += '<g transform="translate(' + (p[0] + 0.3) + ' ' + p[1] + ') scale(.209)">' + PC(c.toUpperCase(), !up) + '</g>';
      else if (g === 'caro') { var win = b.line && b.line.indexOf(i) >= 0 ? '<rect x="' + p[0] + '" y="' + p[1] + '" width="10" height="10" fill="#a9f5c2"/>' : ''; ps += win + (c === 'X' ? '<path d="M' + (p[0] + 2.4) + ' ' + (p[1] + 2.4) + 'l5.200 5.200m0-5.200l-5.200 5.200" stroke="#d3243b" stroke-width="1.500" stroke-linecap="round"/>' : '<circle cx="' + (p[0] + 5) + '" cy="' + (p[1] + 5) + '" r="2.800" fill="none" stroke="#1f63c9" stroke-width="1.500"/>'); }
      else { var col = up ? '#c0202f' : '#1d2b24', t = viet ? TV[c.toUpperCase()] : HAN[c]; ps += '<circle cx="' + (p[0] + 5) + '" cy="' + (p[1] + 5.3) + '" r="4.500" fill="#8a4b1c"/><circle cx="' + (p[0] + 5) + '" cy="' + (p[1] + 5) + '" r="4.400" fill="#fbe9c4" stroke="' + col + '" stroke-width=".5"/><text x="' + (p[0] + 5) + '" y="' + (p[1] + (viet ? 6 : 6.9)) + '" text-anchor="middle" font-size="' + (viet ? 2.7 : 5.4) + '" font-weight="700" fill="' + col + '">' + t + '</text>'; }
    }
    if (sel && sel.f >= 0) (b.legal || []).forEach(function (m) { if (m[0] !== sel.f) return; p = XY(m[1]); ps += '<circle cx="' + (p[0] + 5) + '" cy="' + (p[1] + 5) + '" r="' + (b.sq[m[1]] === '.' ? 1.7 : 4.7) + '" fill="' + (b.sq[m[1]] === '.' ? '#1f9d4c' : 'none') + '" stroke="#1f9d4c" stroke-width="1"/>'; });
    if (tip && tip.n === b.n && st.phase === 'co') [tip.f, tip.t].forEach(function (x) { if (x < 0) return; p = XY(x); ps += '<rect class="cg-tip" x="' + (p[0] + 0.6) + '" y="' + (p[1] + 0.6) + '" width="8.800" height="8.800" rx="2" fill="none" stroke="#ff2fa0" stroke-width="1.300"/>'; });
    if (sel && sel.f < 0) { p = XY(sel.t); ps += '<rect x="' + (p[0] + 0.5) + '" y="' + (p[1] + 0.5) + '" width="9" height="9" rx="1.500" fill="#45e06a" opacity=".6"/>'; }
    return '<svg id="nh-svg" viewBox="0 0 ' + W * S + ' ' + H * S + '" role="img" aria-label="Bàn ' + G[g].n + '">' + o + ps + '</svg>';
  }
  function seat(i) {
    var b = st.bd, id = b.seats[i], p = st.players.find(function (x) { return x.id === id; }), g = st.game, on = st.phase === 'co' && b.turn === i;
    var side = g === 'caro' ? (i ? 'O' : 'X') : g === 'vua' ? (i ? 'Đen' : 'Trắng') : i ? 'Đen' : 'Đỏ';
    return '<div class="nh-seat' + (on ? ' on' : '') + '">' + av(p || { n: b.names[i] || '?', c: 11 }) + '<span class="nm">' + rawT(b.names[i]) + (id === st.me ? ' (bạn)' : '') + '<small>' + side + (p && !p.on ? ' · mất mạng' : on ? ' · đang nghĩ' : '') + '</small></span></div>';
  }
  function co() {
    var b = st.bd, me = b.seats.indexOf(st.me), my = me === b.turn, top = me === 1 ? 0 : 1;
    title(G[st.game].n, me < 0 ? 'Bạn đang xem' : my ? (b.check ? 'Bạn đang bị chiếu!' : 'Đến lượt bạn') : 'Chờ đối phương');
    if (mount('co:' + st.match, '<div class="nh-co"><div class="s1" id="nh-s1"></div><div class="bd"><div id="nh-bd" class="nh-board" style="--r:' + b.W / b.H + '"></div></div><div class="s2" id="nh-s2"></div><div class="a nh-act" id="nh-ac"></div>' + chatBox('Trò chuyện…') + '</div>')) { fillLog(); sel = promo = tip = null; }
    if (sel && sel.n !== b.n) sel = null; if (promo && promo.n !== b.n) promo = null;
    put('#nh-bd', boardSvg()); put('#nh-s1', seat(top)); put('#nh-s2', seat(1 - top));
    var h, a = b.ask;
    if (promo) h = '<span>Phong thành:</span>' + ['Q', 'R', 'B', 'N'].map(function (k) { return '<button class="nh-pro" data-nh="promo" data-v="' + k + '" aria-label="' + { Q: 'Hậu', R: 'Xe', B: 'Tượng', N: 'Mã' }[k] + '"><svg viewBox="0 0 45 45">' + PC(k, me) + '</svg></button>'; }).join('');
    else if (a) h = a.by === st.me ? '<span>Đang chờ đối phương trả lời…</span>' : me < 0 ? '<span>Hai bên đang thương lượng…</span>' : '<span><b>' + esc(P(a.by).n) + '</b> ' + (a.k === 'draw' ? 'xin hòa' : 'xin đi lại') + '</span><button class="nh-btn g" data-nh="ans" data-v="1">Đồng ý</button><button class="nh-btn" data-nh="ans" data-v="">Không</button>';
    else if (me < 0) h = '<span>Đang đi: <b>' + esc(b.names[b.turn]) + '</b> · nước ' + (b.n + 1) + '</span>';
    else h = (sel && sel.f < 0 ? '<button class="nh-btn g" data-nh="put">Đánh vào đây</button>' : '') + '<button class="nh-btn" data-nh="undo2">Đi lại</button><button class="nh-btn" data-nh="draw">Xin hòa</button><button class="nh-btn" data-nh="resign">Chịu thua</button>';
    put('#nh-ac', h + (st.game === 'tuong' ? '<button class="nh-btn" data-nh="viet">' + (viet ? 'Chữ Hán' : 'Chữ Việt') + '</button>' : ''));
  }
  function mv(f, t, p) { send('mv', { f: f, t: t, p: p || '', n: st.bd.n }); sel = promo = null; }
  function tapBoard(e) {
    var b = st.bd, s = $('#nh-svg'); if (!s || st.phase !== 'co' || b.seats[b.turn] !== st.me) return;
    var r = s.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * b.W), y = Math.floor((e.clientY - r.top) / r.height * b.H);
    if (x < 0 || y < 0 || x >= b.W || y >= b.H) return; if (flip()) { x = b.W - 1 - x; y = b.H - 1 - y; }
    var i = y * b.W + x, c = b.sq[i], mine = c !== '.' && (c === c.toUpperCase() ? 0 : 1) === b.turn;
    promo = null;
    if (st.game === 'caro') {
      if (c !== '.') return;
      /* Ô nhỏ trên điện thoại: chạm lần đầu để ngắm, chạm lại để đánh */
      if (matchMedia('(pointer:coarse)').matches && !(sel && sel.t === i)) sel = { f: -1, t: i, n: b.n }; else { mv(-1, i); return; }
    } else if (mine) sel = sel && sel.f === i ? null : { f: i, n: b.n };
    else if (sel) {
      var ms = b.legal.filter(function (m) { return m[0] === sel.f && m[1] === i; });
      if (ms.length > 1) promo = { f: sel.f, t: i, n: b.n }; else if (ms.length) { mv(sel.f, i); return; } else sel = null;
    }
    co();
  }

  // ---------- bảng xếp hạng tuần
  async function rank(k, scope) {
    var h = '<div class="nh-row" style="margin-bottom:8px"><h3 style="margin:0 auto 0 0!important">Xếp hạng tuần này</h3>' + (A && A.token() ? [['mine', 'Người thân'], ['all', 'Tất cả']].map(function (x) { return '<button class="nh-chip' + (scope === x[0] ? ' on' : '') + '" data-nh="rank" data-v="' + k + ':' + x[0] + '">' + x[1] + '</button>'; }).join('') : '') + '</div>';
    if (!A || !A.token()) { put('#nh-bx', h + '<p class="nh-mut">Đăng nhập Zoyume để ghi tên lên bảng. Ván có từ 2 người đăng nhập mới tính điểm.</p>'); return; }
    put('#nh-bx', h + '<p class="nh-mut">Đang tải…</p>');
    var t = ''; try {
      var r = await fetch(base() + '/v1/party/rank?game=' + k + '&scope=' + scope, { headers: { Authorization: 'Bearer ' + A.token() } }); if (!r.ok) throw 0; r = await r.json();
      t = r.rows.length ? '<div class="nh-rank">' + r.rows.map(function (x, i) { return '<div class="' + (x.me ? 'me' : '') + '"><span style="width:28px;text-align:center">' + (['🥇', '🥈', '🥉'][i] || i + 1) + '</span><span>' + rawT(x.name) + '<small class="nh-mut" style="display:block">' + x.plays + ' ván, thắng ' + x.wins + '</small></span><b>' + x.points + '</b></div>'; }).join('') + '</div>' : '<p class="nh-mut">Tuần này chưa có ai ghi điểm. Rủ một người cũng đăng nhập Zoyume vào chơi là có tên trên bảng.</p>';
    } catch (e) { t = '<p class="nh-mut">Chưa tải được bảng xếp hạng.</p>'; }
    if (el && $('#nh-bx') && body.dataset.k === 'intro' && $('[data-v="' + k + ':' + scope + '"].on')) put('#nh-bx', h + t);
  }

  // ---------- nhà đấu nhà: hai câu cùng lúc, mỗi người một nửa màn hình
  var pk = { k: '', p: [-1, -1] };
  /* Thanh điểm hẹp: “Gia đình nhà Tôm” viết gọn thành “Nhà Tôm” để hai nhà không bị cắt chữ giống nhau */
  function brief(n) { return n.replace(/^gia đình (nhà )?(?=\S)(?!mình$)/i, 'Nhà ').replace(/^the (?=\S.* family$)/i, '').replace(/(\S) family$/i, '$1'); }
  function tag(p) { return p.out ? 'Đã rời' : p.bot ? (p.rec ? 'Bản ghi ' + new Date(p.rec).getDate() + '/' + (new Date(p.rec).getMonth() + 1) : 'Máy') : p.on ? '' : 'Mất mạng'; }
  function nhaSide(id, i, gain) {
    var p = P(id), d = st.nha.done[i] || [];
    return '<div class="nh-ho nh-roof' + CHG.cls(p.look) + (st.phase === 'hoi' && d[0] && d[1] ? ' lit' : '') + (gain && p.look ? ' hop' : '') + (id === st.me ? ' me' : '') + (p.out ? ' out' : '') + '" style="' + hue(p) + '">' + (p.out ? '' : CHG.deco(p.look)) + '<span class="nm">' + nhaName(p, 1, 1) + '</span><span class="pt">' + flag(p.cc) + (p.hp ? '<span class="cg-u" role="img" aria-label="Đã dùng ' + p.hp + ' trợ giúp">' + '💡' + (p.hp > 1 ? p.hp : '') + '</span>' : '') + (p.out ? '' : st.phase === 'hoi' ? '<span class="dt" role="img" aria-label="Đã trả lời ' + d.filter(Boolean).length + ' trên 2 câu"><i class="' + (d[0] ? 'on' : '') + '"></i><i class="' + (d[1] ? 'on' : '') + '"></i></span>' : gain ? '<em>+' + gain + '</em>' : '') + '<b>' + p.s + '</b></span>' + (tag(p) ? '<small>' + tag(p).split(' ').slice(0, 2).join(' ') + '</small>' : '') + '</div>';
  }
  /* Màn thấp (cầm ngang, Safari còn thanh địa chỉ): thu nhỏ chữ cho tới khi cả câu và cả đáp án lọt khung */
  function fitNha() {
    if (!el) return;
    document.querySelectorAll('#nh .nh-nha .q,#nh .nh-nha .op button,#nh .nh-nha .nh-ho bdi').forEach(function (x) {
      x.style.fontSize = ''; var n = parseFloat(getComputedStyle(x).fontSize), min = x.tagName === 'P' ? 12 : x.tagName === 'BDI' ? 9 : 11;
      while (n > min && ((x.tagName !== 'BDI' && x.scrollHeight > x.clientHeight + 1) || x.scrollWidth > x.clientWidth + 1)) { n -= 1; x.style.fontSize = n + 'px'; }
    });
  }
  addEventListener('resize', fitNha); if (window.visualViewport) visualViewport.addEventListener('resize', fitNha);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNha);
  function nha() {
    var z = st.nha, m = Math.max(0, z.seats.indexOf(st.me)), ot = z.seats.map(function (x, i) { return i; }).filter(function (i) { return i !== m; }), many = ot.length > 1, play = z.seats.indexOf(st.me) >= 0, end = st.phase === 'dap', f = P(z.seats[ot[0]]);
    title(G.nha.n, z.r ? 'Lượt ' + z.r + '/' + z.n : 'Chuẩn bị'); $('#nh-time').hidden = st.phase !== 'san';
    if (st.phase === 'san') {
      mount('nhasan:' + st.match, '<div class="nh-scroll nh-san"><div class="nh-card"><h2 id="nh-vs"></h2><p id="nh-vt"></p>' + (play ? '<div class="nh-sit"><div><b>' + esc(who(0)) + '</b><span>ô xanh dương · ' + LV[H.lv[0]] + '</span></div><div><b>' + esc(who(1)) + '</b><span>ô xanh lá · ' + LV[H.lv[1]] + '</span></div></div><p>Hai câu sẽ hiện cùng lúc. Đọc to cho nhau nghe nhé!</p>' : '<p>Trận đang chơi, gia đình bạn xem trước. Ván sau vào đấu nhé.</p>') + '</div></div>');
      if (many) {
        put('#nh-vs', 'Trận ' + z.seats.length + ' gia đình');
        put('#nh-vt', '<span class="nh-vsl">' + ot.map(function (i) { var p = P(z.seats[i]); return '<span class="nh-roof' + CHG.cls(p.look) + '" style="' + hue(p) + '">' + CHG.deco(p.look) + nhaName(p, 1) + '<small>' + (tag(p) || 'Trực tiếp') + '</small></span>'; }).join('') + '</span>' + (ot.some(function (i) { return P(z.seats[i]).rec; }) ? '<span class="nh-mut">Bản ghi là lượt chơi hôm trước của một gia đình thật, câu của họ có thể khác câu của bạn.</span>' : ''));
        return;
      }
      put('#nh-vs', 'Đấu với ' + nhaName(f)); put('#nh-vt', f.bot ? (f.rec ? 'Đây là lượt chơi đã ghi của một gia đình thật, họ không có mặt lúc này.' : 'Chưa có gia đình nào đang chờ nên bạn đấu với máy.') : 'Hai gia đình đấu trực tiếp.');
      return;
    }
    var k = st.match + z.r, sum = function (i) { var x = z.pts[i]; return end && x ? x[0] + x[1] : 0; };
    if (pk.k !== k) pk = { k: k, p: [-1, -1] };
    mount('nha:' + st.match, '<div class="nh-nha' + (many ? ' many' : '') + '"><div class="sc" id="nh-sc"></div><section class="hf" id="nh-h0"></section><div class="ck" id="nh-ck"></div><section class="hf b" id="nh-h1"></section></div>');
    var row = [m].concat(ot).map(function (i, n) { return [n, nhaSide(z.seats[i], i, sum(i))]; }), side = function (k) { return '<div class="sd">' + row.filter(function (x) { return x[0] % 2 === k; }).map(function (x) { return x[1].replace('style="', 'style="order:' + x[0] + ';'); }).join('') + '</div>'; };
    put('#nh-sc', side(0) + side(1));
    if (!end) put('#nh-ck', '<i data-r="' + k + '" style="animation-duration:' + st.dur + 'ms;animation-delay:-' + Math.max(0, st.dur - st.left) + 'ms"></i><b id="nh-ns"></b>');
    else put('#nh-ck', '<b>' + (z.r < z.n ? 'Sang lượt ' + (z.r + 1) : 'Xem kết quả') + ' sau <span id="nh-ns"></span> giây</b>');
    [0, 1].forEach(function (h) {
      var q = z.q[h], two = H.two && q.q2, cut = q.cut || []; if (q.re === 2 && z.pick[h] < 0 && cut.indexOf(pk.p[h]) >= 0) pk.p[h] = -1; /* con sai lần đầu, được chọn lại */
      var mine = z.pick[h] >= 0 ? z.pick[h] : pk.p[h], p = z.pts[m] ? z.pts[m][h] : 0;
      var note = end ? (p ? '<em class="ok">Đúng rồi! +' + p + '</em>' : '<em class="no">' + (mine < 0 ? 'Hết giờ' : mine === q.a ? 'Đúng rồi!' : 'Chưa đúng') + '</em>') : mine >= 0 ? '<em>Đã chốt, giúp người kia nào!</em>' : q.re === 2 ? '<em class="no">Chưa đúng, chọn lại nhé!</em>' : q.re ? '<em>Được thử lại một lần</em>' : '';
      put('#nh-h' + h, '<div class="hd"><b>' + esc(play ? who(h) : 'Câu ' + (h + 1)) + '</b>' + note + '</div><p class="q' + (q.q.length > 60 || two ? ' l' : '') + '" translate="no"><span>' + esc(q.q) + (two && q.q2 !== q.q ? '<small>' + esc(q.q2) + '</small>' : '') + '</span></p><div class="op' + (two ? ' two' : '') + '" translate="no">' + q.o.map(function (x, i) {
        return '<button data-nh="tl" data-v="' + h + ':' + i + '" class="' + (end && i === q.a ? 'right' : end && i === mine ? 'wrong' : i === mine ? 'on' : '') + (!end && cut.indexOf(i) >= 0 ? ' cut' : '') + (x.length > 16 ? ' l' : '') + '"' + (end || !play || mine >= 0 ? ' disabled' : '') + '>' + esc(x) + (two && q.o2[i] !== x ? '<small>' + esc(q.o2[i]) + '</small>' : '') + '</button>'; }).join('') + '</div>');
    });
    fitNha(); tick();
  }
  function tl(v) {
    var x = v.split(':'), h = +x[0]; if (!st || st.phase !== 'hoi' || pk.p[h] >= 0 || st.nha.pick[h] >= 0) return;
    pk.p[h] = +x[1]; send('tl', { h: h, i: +x[1], r: st.nha.r }); nha();
  }

  // ---------- kết thúc ván
  /* Hạt miễn phí có trần mỗi ngày: chốt số thật sự nhận một lần cho mỗi ván, vì sau khi cộng thì phần còn lại đã đổi */
  var paidM = '', paidN = 0;
  function paid(s) { if (paidM !== s.match) { paidM = s.match; paidN = window.nvdCap ? window.nvdCap(s.gold || 0) : s.gold; } return paidN; }
  function reward() {
    paid(st);
    if (st.acc) { if (rwd !== st.match) { rwd = st.match; if (window.nvdWallet) setTimeout(window.nvdWallet, 1200); } return; } /* có tài khoản: máy chủ đã cộng vào ví */
    if (!st.gold || !window.nvdGold || (A && A.token())) return; var l = []; try { l = JSON.parse(ls('nh-paid') || '[]'); } catch (e) {}
    if (l.indexOf(st.match) >= 0) return; l.push(st.match); ls('nh-paid', JSON.stringify(l.slice(-30))); window.nvdGold(st.gold);
  }
  function recap(l) {
    var bad = []; l.forEach(function (r) { r.forEach(function (x) { if (!x.ok) bad.push(x); }); });
    var n = [0, 1].map(function (h) { return l.filter(function (r) { return r[h].ok; }).length; });
    return '<h3>Cả gia đình mình</h3><p>' + esc(who(0)) + ' đúng ' + n[0] + '/' + l.length + ' câu, ' + esc(who(1)) + ' đúng ' + n[1] + '/' + l.length + ' câu.</p>' + (bad.length ? '<h3 style="margin-top:12px!important">Câu cả gia đình cùng nhớ nhé</h3>' + bad.map(function (x) { var t = H.two && x.q2; return '<div class="hd-w"><span translate="no">' + esc(x.q) + '</span><small>Đáp án: <b translate="no">' + esc(x.a) + '</b></small>' + (t && x.q2 !== x.q ? '<small translate="no">' + esc(x.q2) + ' <b>' + esc(x.a2) + '</b></small>' : '') + '</div>'; }).join('') : '');
  }
  var WHY = { bi: 'Chiếu hết.', het: 'Đối phương hết nước đi.', gio: 'Hết giờ một nước đi.', roi: 'Đối phương đã rời phòng.', thua: 'Đối phương chịu thua.', chieu: 'Chiếu lặp lại mãi là thua.', 5: 'Nối đủ 5 quân.', pat: 'Hết nước đi nhưng không bị chiếu.', lap: 'Thế cờ lặp lại 3 lần.', lau: 'Quá lâu không ăn quân.', thieu: 'Không đủ quân để chiếu hết.', xin: 'Hai bên đồng ý hòa.', day: 'Bàn cờ đã đầy.' };
  var boom = '';
  function over() {
    var g = G[st.game], ps = st.players.filter(function (p) { return !p.spec; }).sort(function (a, b) { return (a.out ? 1 : 0) - (b.out ? 1 : 0) || b.s - a.s; }), top = ps[0], h = isHost(), me = meP();
    title(g.n, 'Hết ván'); reward();
    var b = st.bd, z = st.nha, zi = z ? z.seats.indexOf(st.me) : -1, hd = z ? (z.win < 0 ? (z.seats.length > 2 ? 'Có ' + ps.filter(function (p) { return !p.out && p.s === top.s; }).length + ' gia đình đồng hạng nhất!' : 'Hai gia đình hòa nhau!') : z.win === zi ? 'Gia đình mình thắng!' : P(z.seats[z.win]).n + ' thắng!') : b ? (b.win < 0 ? 'Hòa cờ!' : b.seats[b.win] === st.me ? 'Bạn thắng!' : b.names[b.win] + ' thắng!') : st.game === 'matma' ? TEAM[st.win] + ' thắng!' : st.game === 'tamsao' ? (top && top.s ? 'Vui nhất: ' + top.n : 'Hết chuyện rồi!') : (top.id === st.me ? 'Bạn đứng đầu!' : top.n + ' đứng đầu!');
    mount('het:' + st.match, '<div class="nh-scroll"><div class="nh-wrap"><div class="nh-hero">' + icon(st.game) + '<div><h2>' + esc(hd) + '</h2><p id="nh-why"></p></div></div><div class="nh-row" id="nh-go"></div><div class="nh-two"><div class="nh-card"><h3>' + (st.game === 'tamsao' ? 'Được cười nhiều nhất' : 'Kết quả') + '</h3><div class="nh-rank" id="nh-rk"></div></div><div class="nh-card" id="nh-ex"></div></div></div></div>');
    if (b) sel = null;
    var wn = z && z.win >= 0 && P(z.seats[z.win]); if (wn && wn.look && wn.look.phao && boom !== st.match) { boom = st.match; CHG.fire(brief(wn.n)); }
    put('#nh-why', (z && z.why ? (z.seats.length > 2 ? 'Các gia đình khác đã rời trận. ' : 'Gia đình kia đã rời trận. ') : '') + (b ? (b.win >= 0 && b.seats[1 - b.win] === st.me ? { thua: 'Bạn đã chịu thua.', gio: 'Bạn hết giờ.', het: 'Bạn hết nước đi.' }[b.why] || WHY[b.why] : WHY[b.why]) + ' ' : '') + (st.why === 'bom' ? 'Đội kia lật trúng bom. ' : st.why === 'het' ? 'Đã tìm hết từ của đội mình. ' : '') + (st.gold && window.nvdGold ? 'Bạn nhận <b style="color:var(--hi)">+' + paid(st) + ' Hạt</b>.' : ''));
    put('#nh-go', (z && z.rid ? '<button class="nh-btn y big" data-nh="dare">Thách gia đình khác bộ câu này</button>' : '') + (h ? '<button class="nh-btn g big" data-nh="start">Chơi ván nữa</button><button class="nh-btn" data-nh="lobby">Đổi game, mời thêm người</button>' : '<p>Đang chờ <b style="color:var(--hi)">' + esc(P(st.host).n) + '</b> mở ván mới…</p>') + (st.quick ? '<button class="nh-btn" data-nh="quick" data-v="' + st.game + '">' + (z ? 'Tìm gia đình khác' : 'Tìm người chơi khác') + '</button>' : '') + shopBtn(st.game));
    put('#nh-rk', ps.map(function (p, i) { return '<div class="' + (p.id === st.me ? 'me' : '') + '"><span style="width:26px;text-align:center">' + (st.game === 'matma' ? (p.team === st.win ? '🏆' : '') : ['🥇', '🥈', '🥉'][i] || i + 1) + '</span>' + av(p) + '<span>' + (z ? nhaName(p) : rawT(p.n)) + (z && tag(p) ? '<small class="nh-mut" style="display:block">' + tag(p) + '</small>' : '') + '</span><b>' + p.s + '</b></div>'; }).join(''));
    if (z && z.recap) put('#nh-ex', recap(z.recap));
    else if (st.game === 'tamsao') put('#nh-ex', '<h3>Xem lại các chuyện</h3>' + Object.keys(album).map(function (c) { return '<details><summary style="cursor:pointer;padding:8px 0;font-size:17px">' + rawT(album[c][0].v) + '</summary><div class="nh-al">' + album[c].map(function (x, i) { return itemHtml(x, c, i); }).join('') + '</div></details>'; }).join(''));
    else if (b) put('#nh-ex', '<h3>Thế cờ cuối</h3><div class="nh-board" style="--r:' + b.W / b.H + ';width:min(100%,420px);margin:0 auto">' + boardSvg() + '</div>');
    else if (st.game === 'matma') put('#nh-ex', '<h3>Bàn chơi</h3><div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-auto-rows:46px;gap:4px">' + board(true) + '</div>');
    else put('#nh-ex', '<h3>Rủ thêm người</h3><p style="margin-bottom:10px">Càng đông càng vui. Gửi link để người trong gia đình vào ngay ván sau.</p><button class="nh-btn g" data-nh="share">Gửi link mời</button>');
    if (me.spec && !b && !z) put('#nh-why', 'Ván sau bạn sẽ được chơi cùng.');
  }

  // ------------------------------------------------------------------ thao tác
  function onSubmit(e) {
    e.preventDefault(); e.stopPropagation(); var f = e.target.dataset.f, v; if (ext) { ext.submit(f, e.target); return; }
    if (f === 'in') { var b = $('[data-nh=join],[data-nh=quick],[data-nh=dau]', e.target), c0 = $('#nh-code'); if (c0 && c0.value.trim()) b = $('[data-nh=joinc]'); act(b); }
    else if (f === 'say') { var i = $('#nh-say'); v = i.value.trim(); if (v) send('say', { t: v }); i.value = ''; }
    else if (f === 'ts') tsSend();
    else if (f === 'clue') send('clue', { w: $('#nh-cl').value, n: +$('#nh-cn').value || 1 });
    else if (f === 'desc') send('desc', { t: $('#nh-ds').value });
    else if (f === 'last') send('last', { t: $('#nh-ls').value });
  }
  function onClick(e) { e.stopPropagation(); if (e.target.closest('.nh-co .nh-board')) { tapBoard(e); return; } var b = e.target.closest('[data-nh]'); if (!b || b.disabled) return; if (b.closest('form') && b.dataset.nh !== 'idea') e.preventDefault(); act(b); }
  function act(b) {
    var v = b.dataset.v, a = b.dataset.nh, now = Date.now();
    if (a === 'back') back();
    else if (CHG.act(a, v)) return;
    else if (ext) ext.act(a, v, b);
    else if (a === 'home') { if (sock) { sock.disconnect(); sock = null; } intro(lastG); }
    else if (a === 'quick') { if (now - lastTry < 800) return; lastTry = now; if (code) { send('leave'); code = ''; st = null; } go({ game: v, quick: 1 }); }
    else if (a === 'dau') go({ game: 'nha', vs: v });
    else if (a === 'tl') tl(v);
    else if (a === 'dare') dare();
    else if (a === 'hlv') { var hl = v.split(':'); H.lv[+hl[0]] = +hl[1]; houseSet(); }
    else if (a === 'hkid') { var hk = v.split(':'), kd = home().kids[+hk[1]]; H.nm[+hk[0]] = kd.n; if (kd.lv !== null) H.lv[+hk[0]] = kd.lv; houseSet(); }
    else if (a === 'hfid') { H.fid = v; seatsFrom(); houseSet(); }
    else if (a === 'gohome') { var then = ret; ret = false; close(); if (window.nvdNha) window.nvdNha(then); }
    else if (a === 'htwo') { H.two = !H.two; houseSet(); }
    else if (a === 'hrec') { H.rec = !H.rec; houseSet(); }
    else if (a === 'make') go({ game: v });
    else if (a === 'join') go({ code: v });
    else if (a === 'joinc') { var c = $('#nh-code').value.trim().toUpperCase(); if (c.length !== 4) { toast('Mã phòng gồm 4 chữ cái.'); $('#nh-code').focus(); } else go({ code: c }); }
    else if (a === 'share') share();
    else if (a === 'inv') invite(b);
    else if (a === 'game') send('game', { g: v });
    else if (a === 'rounds') send('opt', { rounds: +v });
    else if (a === 'time') send('opt', { time: +v });
    else if (a === 'move') send('opt', { move: +v });
    else if (a === 'lv') send('opt', { lv: +v });
    else if (a === 'rank') { var z = v.split(':'); rank(z[0], z[1]); }
    else if (a === 'put') { if (sel) mv(-1, sel.t); }
    else if (a === 'promo') { if (promo) mv(promo.f, promo.t, v); }
    else if (a === 'undo2') send('undo');
    else if (a === 'draw') send('draw');
    else if (a === 'resign') ask('Bạn chịu thua ván này?', 'Chịu thua', function () { send('resign'); });
    else if (a === 'ans') send('answer', { yes: !!v });
    else if (a === 'viet') { viet = !viet; ls('nh-viet', viet ? '1' : '0'); co(); }
    else if (a === 'bot') send('bot', { on: 1 });
    else if (a === 'kick' || a === 'team' || a === 'sit') send(a, { id: v });
    else if (a === 'start' || a === 'lobby') { if (now - lastTry < 800) return; lastTry = now; send(a); }
    else if (a === 'pick') send('pick', { i: +v });
    else if (a === 'ink' || a === 'sz' || a === 'era') {
      if (!pad) return; if (a === 'sz') pad.w = +v; else { pad.c = a === 'era' ? '#ffffff' : v; if (a === 'era' || pad.e === 'cau') { pad.e = undefined; mark('fx', ''); } if (a === 'era' && pad.w < 34) { pad.w = 34; mark('sz', '34'); } }
      if (a === 'sz') mark('sz', v); else { el.querySelectorAll('[data-nh=ink],[data-nh=era]').forEach(function (x) { x.classList.toggle('on', x === b); }); }
    }
    else if (a === 'fx') { if (pad) { pad.e = pad.e === v ? undefined : v; if (pad.c === '#ffffff') { pad.c = INK[0]; pad.w = SZ[1]; mark('sz', String(SZ[1])); } if (pad.w < SZ[1]) { pad.w = SZ[1]; mark('sz', String(SZ[1])); } mark('fx', pad.e || ''); el.querySelectorAll('[data-nh=ink],[data-nh=era]').forEach(function (x) { x.classList.toggle('on', pad.e !== 'cau' && x.dataset.v === pad.c); }); } }
    else if (a === 'undo') { if (pad) pad.undo(); }
    else if (a === 'clr') { if (pad) pad.clear(); }
    else if (a === 'skip') send('skip');
    else if (a === 'idea') { $('#nh-in').value = b.textContent; }
    else if (a === 'tsdone') tsSend();
    else if (a === 'next') { if (now - lastTry < 400) return; lastTry = now; send('next'); }
    else if (a === 'like') { var q = v.split(':'); send('like', { c: +q[0], i: +q[1] }); }
    else if (a === 'mark') send('mark', { i: +v, on: st.marks[st.me] !== +v });
    else if (a === 'open') send('open', { i: +v });
    else if (a === 'pass') send('pass');
    else if (a === 'vote') send('vote', { id: v });
    else if (a === 'ready') send('ready');
  }
  function mark(a, v) { el.querySelectorAll('[data-nh=' + a + ']').forEach(function (x) { x.classList.toggle('on', x.dataset.v === v); }); }

  var N = window.NHOM = { shop: function (k) { intro(k); CHG.shop(k); }, active: false, get game() { return st ? st.game : lastG; }, open: intro, fromYk: fromYk, fromWeb: fromWeb, house: house, G: G, shown: shown, icon: icon,
    /* Mở khung cho màn khác: x = {act(a, v, nút), back() trả true nếu đã tự xử lý, closed(), submit(form)} */
    screen: function (x) {
      ret = false; if (el) close(); ext = x; N.active = true; frame();
      return { el: el, body: body, $: $, mount: mount, put: put, title: title, toast: toast, ask: ask, esc: esc, close: close };
    } };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-nhom]'); if (b) intro(b.dataset.nhom); });
  /* Mở bằng link mời (hoặc tải lại trang giữa ván): vào thẳng phòng, không chờ game chính tải xong */
  var c = '', k0 = 've'; try { var q0 = new URLSearchParams(location.search); c = (q0.get('nhom') || '').toUpperCase(); if (Object.keys(G).indexOf(q0.get('tro')) >= 0) k0 = q0.get('tro'); } catch (e) {}
  /* Link thách của Nhà đấu nhà: ?dau=<mã lượt chơi>&ten=<tên nhà> */
  try { var dq = q0.get('dau') || ''; if (/^[0-9a-f-]{36}$/.test(dq)) intro('nha', '', { id: dq, n: (q0.get('ten') || '').slice(0, 28) }); } catch (e) {}
  if (/^[A-Z]{4}$/.test(c)) { intro(k0, c); if (ss('nh-key') && (k0 === 'nha' ? H.n || H.fid : myName())) go({ code: c }); }
})();
