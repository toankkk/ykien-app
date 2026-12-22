/* Góc game nhóm: Vẽ và đoán, Tam sao thất bản, Mật mã đồng đội, Ai là kẻ giả mạo.
   Luật và nhịp ván chạy trên máy chủ (src/modules/party, socket /nhom); file này chỉ vẽ màn hình và gửi thao tác.
   Không cần đăng nhập: bấm link ?nhom=<mã> là vào phòng. */
(function () {
  if (window.NHOM) return;
  var A = window.MXHAPI, SITE = 'https://toankkk.github.io/ykien-app/choi-thu/';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var COL = ['#ffcf4a', '#43e6ff', '#6be585', '#ff9f43', '#c9a0ff', '#ff8fbf', '#9ad0ff', '#f7f3a1', '#ff8a8a', '#b8f5e0', '#e0c3a5', '#d5d9e8'];
  var G = {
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
      i: '<path d="M14 30q36-16 72 0 4 34-18 44-10 4-18-6-8 10-18 6Q10 64 14 30z" fill="#2a1048" stroke="#fff" stroke-width="4"/><path d="M26 42q10-9 19 3-10 9-19-3zM74 42q-10-9-19 3 10 9 19-3z" fill="#ffd23f"/><text x="50" y="97" text-anchor="middle" font-size="26" font-weight="800" fill="#ffd23f" font-family="Arial">?</text>' }
  };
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
    var u = A && A.user(); if (u && u.name) return u.name.slice(0, 16);
    try { n = JSON.parse(localStorage.getItem('nvd-wallet') || '{}').name; } catch (e) {}
    return n && n !== 'Bạn' ? n.slice(0, 16) : '';
  }
  function base() { return (window.NVD_SERVER || (A && A.base) || 'https://nhanh-va-dung-may-chu.onrender.com').replace(/\/$/, ''); }
  /* Link mời: trong app Android trang chạy ở https://localhost nên phải dùng địa chỉ web */
  function link(c) { var native = window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform(); return (native ? SITE : location.origin + location.pathname.replace(/index\.html$/, '')) + '?choi=1&nhom=' + c + '&tro=' + st.game; }

  // ------------------------------------------------------------------ khung
  function frame() {
    if (el) return;
    el = document.createElement('div'); el.id = 'nh'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Góc game nhóm');
    el.innerHTML = '<div class="nh-bar"><button class="nh-back" data-nh="back" aria-label="Quay lại">‹</button><b id="nh-ttl"></b><span class="nh-time" id="nh-time" hidden></span></div><div id="nh-body"></div>';
    document.body.appendChild(el); body = $('#nh-body');
    var s = document.getElementById('stage'), r = document.getElementById('rot'); if (s) s.style.display = 'none'; if (r) r.style.display = 'none';
    ori(true); fit();
    el.addEventListener('click', onClick); el.addEventListener('submit', onSubmit);
    try { history.pushState({ nh: 1 }, ''); } catch (e) {}
  }
  /* App Android khóa màn ngang cho game chính; góc game nhóm chơi được cả dọc */
  function ori(free) { try { var C = window.Capacitor, P = C && C.isNativePlatform() && C.isPluginAvailable('ScreenOrientation') && C.Plugins.ScreenOrientation; if (P) { if (free) P.unlock(); else P.lock({ orientation: 'landscape' }); } } catch (e) {} }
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
    code = ''; st = null; album = {}; chat = []; pad = null; want = null; setUrl('');
    if (el) { el.remove(); el = body = null; }
    var g = document.getElementById('stage'), r = document.getElementById('rot'); if (g) g.style.display = ''; if (r) r.style.display = '';
    ori(false); dispatchEvent(new Event('resize'));
    N.active = false;
  }
  function setUrl(c) {
    try { var q = new URLSearchParams(location.search); q.delete('nhom'); q.delete('tro'); if (c) { q.set('nhom', c); q.set('choi', '1'); } history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '')); } catch (e) {}
  }
  var tt;
  function toast(m) { if (!el) return; var t = $('#nh-toast') || el.appendChild(Object.assign(document.createElement('div'), { id: 'nh-toast' })); t.setAttribute('role', 'status'); t.textContent = m; clearTimeout(tt); tt = setTimeout(function () { t.remove(); }, 3200); }
  function ask(msg, yes, fn) {
    var o = document.createElement('div'); o.className = 'nh-ask2'; o.innerHTML = '<div><p>' + esc(msg) + '</p><div class="nh-row" style="justify-content:center"><button class="nh-btn r">' + esc(yes) + '</button><button class="nh-btn">Ở lại</button></div></div>';
    o.addEventListener('click', function (e) { var b = e.target.closest('button'); e.stopPropagation(); if (!b && e.target !== o) return; o.remove(); if (b && b.classList.contains('r')) fn(); });
    el.appendChild(o); $('button', o).focus();
  }
  function back() { if ($('.nh-ask2')) return; if (code && st && st.phase !== 'cho' && st.phase !== 'het') ask('Bạn muốn rời ván đang chơi? Máy sẽ chơi thay bạn.', 'Rời phòng', close); else close(); }
  addEventListener('popstate', function () { if (!el) return; if (code && st && st.phase !== 'cho' && st.phase !== 'het') { try { history.pushState({ nh: 1 }, ''); } catch (e) {} } back(); });
  document.addEventListener('keydown', function (e) { if (el && e.key === 'Escape') { e.stopImmediatePropagation(); back(); } }, true);
  /* Dựng lại màn hình chỉ khi sang màn khác, để không mất chữ đang gõ và nét đang vẽ */
  function mount(k, html) { if (body.dataset.k === k) return false; body.dataset.k = k; pad = null; body.innerHTML = html; return true; }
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
    sock.on('st', function (d) { if (me !== sock || !el) return; st = d; endAt = d.left ? Date.now() + d.left : 0; paint(); });
    sock.on('ch', function (c) { chat.push(c); if (chat.length > 80) chat.shift(); addLog(c); });
    sock.on('chs', function (l) { chat = l; fillLog(); });
    sock.on('dr', function (d) { if (pad && pad.remote) pad.remote(d); else if (st && st.game === 've') early.push(d); });
    sock.on('prev', function (p) { prev = p; paint(); });
    sock.on('al', function (x) { (album[x.c] = album[x.c] || [])[x.i] = x.item; paint(); });
    sock.on('warn', toast);
    sock.on('bye', function (m) { code = ''; st = null; setUrl(''); if (sock) { sock.disconnect(); sock = null; } wait(m, true); });
  }
  var early = [];
  function enter() {
    if (!want && !code) return;
    var q = code ? { code: code, name: myName(), key: key } : { code: want.code, game: want.game, name: want.name, key: key, copied: copied };
    busyIn = true;
    sock.emit('in', q, function (r) {
      busyIn = false; if (!el) return;
      if (r.dup) { copied = false; keepKey(newKey()); enter(); return; }
      if (r.err) { code = ''; st = null; setUrl(''); var g = (want && want.game) || 've'; want = null; intro(g); toast(r.err); return; }
      copied = false; keepKey(key); code = r.code; want = null; setUrl(code); if (st) paint();
    });
  }
  function send(a, d) { if (sock) sock.emit('do', { a: a, d: d || {} }); }
  function wait(m, end) { if (!el) return; $('#nh-time').hidden = true; title('Góc game nhóm'); body.dataset.k = ''; mount('wait' + m, '<div class="nh-scroll" style="display:grid;place-items:center;text-align:center"><div style="display:grid;gap:16px;justify-items:center"><p style="font-size:20px">' + esc(m) + '</p>' + (end ? '<button class="nh-btn g" data-nh="home">Về góc game</button>' : '') + '</div></div>'); }

  // ------------------------------------------------------------------ giới thiệu, tạo phòng, nhập mã
  function intro(k, c) {
    N.active = true; frame(); title('Góc game nhóm'); $('#nh-time').hidden = true; body.dataset.k = '';
    var g = G[k];
    mount('intro', '<div class="nh-scroll"><div class="nh-wrap"><div class="nh-hero">' + icon(k) + '<div><h2>' + g.n + '</h2><p>' + g.d + '</p><p class="nh-mut">' + g.s + ' · thiếu người thì có máy chơi cùng</p></div></div>' +
      '<div class="nh-two"><form class="nh-card" data-f="in" style="display:grid;gap:12px;align-content:start"><label><h3>Tên của bạn</h3><input id="nh-name" maxlength="16" autocomplete="nickname" placeholder="Ví dụ: Bố, Mẹ, Tí…" value="' + esc(myName()) + '"></label>' +
      (c ? '<p>Bạn được mời vào phòng <b style="color:var(--hi)">' + esc(c) + '</b></p><button class="nh-btn g big" data-nh="join" data-v="' + esc(c) + '">Vào phòng ' + esc(c) + '</button>'
        : '<button class="nh-btn g big" data-nh="make" data-v="' + k + '">Tạo phòng mới</button><div class="nh-row" style="flex-wrap:nowrap"><input id="nh-code" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="Hoặc nhập mã 4 chữ" aria-label="Mã phòng" style="text-transform:uppercase"><button class="nh-btn" data-nh="joinc" style="white-space:nowrap">Vào phòng</button></div>') +
      '</form><div class="nh-card"><h3>Cách chơi</h3><ol class="nh-steps">' + g.r.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div></div></div></div>');
  }
  function go(w) {
    var n = ($('#nh-name').value || '').replace(/\s+/g, ' ').trim().slice(0, 16);
    if (!n) { toast('Bạn nhập tên để mọi người nhận ra nhé.'); $('#nh-name').focus(); return; }
    ls('nh-name', n); w.name = n; want = w; code = ''; st = null; chat = []; album = {}; early = [];
    wait('Đang vào phòng…'); connect(); if (sock && sock.connected && !busyIn) enter();
  }

  // ------------------------------------------------------------------ vẽ màn hình theo trạng thái
  function P(id) { return (st.players.find(function (p) { return p.id === id; })) || { n: '?', c: 11 }; }
  function av(p) { return '<span class="nh-av" style="background:' + COL[p.c % COL.length] + '">' + (p.bot ? '🤖' : esc(p.n.slice(0, 1).toUpperCase())) + '</span>'; }
  function meP() { return P(st.me); }
  function isHost() { return st.host === st.me; }
  function paint() {
    if (!st || !el || !code) return;
    var tm = $('#nh-time'); tm.hidden = !endAt; tick();
    if (st.phase === 'cho') { album = {}; prev = null; lobby(); }
    else if (st.phase === 'het') over();
    else ({ ve: ve, tamsao: ts, matma: mm, giamao: gm })[st.game]();
  }
  function tick() {
    if (!el || !st || !endAt) return;
    var s = Math.max(0, Math.ceil((endAt - Date.now()) / 1000)), t = $('#nh-time');
    t.textContent = s; t.classList.toggle('low', s <= 10);
    if (s === 0 && st.game === 'tamsao' && body.dataset.k.indexOf('ts:') === 0) tsSend(true);
  }
  setInterval(tick, 250);

  // ---------- phòng chờ
  function lobby() {
    var g = G[st.game], h = isHost(), on = st.players.filter(function (p) { return p.on; }).length;
    title(g.n, 'Phòng ' + st.code);
    mount('lobby', '<div class="nh-scroll"><div class="nh-wrap"><div class="nh-two"><div class="nh-card" style="display:grid;gap:12px;align-content:start"><div class="nh-row"><div><h3>Mã phòng</h3><div class="nh-code">' + st.code + '</div></div><button class="nh-btn g big" data-nh="share" style="margin-left:auto">Gửi link mời</button></div>' +
      '<div id="nh-inv"></div></div><div class="nh-card" id="nh-set"></div></div><div class="nh-card"><h3 id="nh-cnt"></h3><div class="nh-ps" id="nh-ps"></div><div class="nh-row" id="nh-go" style="margin-top:14px;justify-content:center"></div></div><div class="nh-card"><h3 id="nh-gn"></h3><ol class="nh-steps" id="nh-rl"></ol></div></div></div>');
    put('#nh-inv', A && A.token() ? '<p class="nh-mut" style="margin-bottom:6px">Hoặc gửi thẳng vào nhóm chat Ýkiến:</p><div class="nh-row">' + ['family', 'clan', 'friends', 'colleagues'].map(function (k) { var c = A.CIRCLES.find(function (x) { return x.k === k; }); return '<button class="nh-chip" data-nh="inv" data-v="' + k + '">' + c.ic + ' ' + c.n + '</button>'; }).join('') + '</div>' : '<p class="nh-mut">Người nhận chỉ cần bấm link, không phải đăng ký hay tải app.</p>');
    var chip = function (a, v, t, on) { return '<button class="nh-chip' + (on ? ' on' : '') + '" data-nh="' + a + '" data-v="' + v + '"' + (h ? '' : ' disabled') + '>' + t + '</button>'; };
    put('#nh-set', '<h3>' + (h ? 'Chọn game' : 'Chủ phòng đang chọn game') + '</h3><div class="nh-row">' + Object.keys(G).map(function (k) { return chip('game', k, G[k].n, st.game === k); }).join('') + '</div>' +
      (st.game === 've' || st.game === 'giamao' ? '<h3 style="margin-top:12px!important">Số vòng</h3><div class="nh-row">' + [1, 2, 3, 5].map(function (n) { return chip('rounds', n, n, st.opts.rounds === n); }).join('') + '</div>' : '') +
      (st.game === 've' || st.game === 'tamsao' ? '<h3 style="margin-top:12px!important">Thời gian vẽ</h3><div class="nh-row">' + [60, 80, 120].map(function (n) { return chip('time', n, n + ' giây', st.opts.time === n); }).join('') + '</div>' : ''));
    put('#nh-cnt', 'Người chơi (' + on + '/10)');
    put('#nh-ps', st.players.map(function (p) {
      return '<div class="nh-p' + (p.on ? '' : ' off') + (p.id === st.me ? ' me' : '') + (st.game === 'matma' ? ' t' + p.team : '') + '">' + av(p) + '<span class="nm">' + esc(p.n) + '<small>' + (p.on ? (p.id === st.host ? 'Chủ phòng' : p.id === st.me ? 'Bạn' : p.bot ? 'Máy' : 'Đã vào') : 'Đang rời màn hình') + (st.game === 'matma' ? ' · ' + (p.team ? 'Đội Xanh' : 'Đội Đỏ') : '') + '</small></span>' +
        (st.game === 'matma' && (h || p.id === st.me) ? '<button class="nh-kick" data-nh="team" data-v="' + p.id + '" aria-label="Đổi đội cho ' + esc(p.n) + '">⇄</button>' : '') + (h && p.id !== st.me ? '<button class="nh-kick" data-nh="kick" data-v="' + p.id + '" aria-label="Mời ' + esc(p.n) + ' ra">✕</button>' : '') + '</div>';
    }).join(''));
    var min = { ve: 3, tamsao: 4, matma: 4, giamao: 4 }[st.game], lack = min - on;
    put('#nh-go', h ? '<button class="nh-btn" data-nh="bot" data-v="1"' + (st.players.length >= 10 ? ' disabled' : '') + '>+ Thêm máy</button><button class="nh-btn g big" data-nh="start">Bắt đầu' + (lack > 0 ? ' (thêm ' + lack + ' máy cho đủ)' : '') + '</button>' : '<p>Đang chờ <b style="color:var(--hi)">' + esc(P(st.host).n) + '</b> bấm bắt đầu…</p>');
    put('#nh-gn', 'Cách chơi ' + g.n); put('#nh-rl', g.r.map(function (x) { return '<li>' + x + '</li>'; }).join(''));
  }
  async function share() {
    var u = link(st.code), t = 'Vào chơi ' + G[st.game].n + ' cùng mình nhé! Mã phòng ' + st.code;
    if (navigator.share) { try { await navigator.share({ title: G[st.game].n, text: t, url: u }); return; } catch (e) { if (e.name === 'AbortError') return; } }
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
  function row(c) { return '<div class="' + c.k + '">' + (c.n && c.k !== 'ok' ? '<b style="color:' + COL[P(c.f).c % COL.length] + '">' + esc(c.n) + ':</b> ' : '') + esc(c.t) + '</div>'; }
  function addLog(c) { var l = el && $('#nh-log'); if (!l || !st) return; l.insertAdjacentHTML('beforeend', row(c)); while (l.children.length > 80) l.firstChild.remove(); l.scrollTop = l.scrollHeight; }
  function fillLog() { var l = el && $('#nh-log'); if (!l || !st) return; l.innerHTML = chat.map(row).join(''); l.scrollTop = l.scrollHeight; }

  // ---------- bảng vẽ (tọa độ chung 1000 x 700)
  var INK = ['#22222a', '#e8384f', '#ff7a1a', '#ffb800', '#1f9d4c', '#2b7de9', '#7b4bd1', '#ff7ab6', '#8a5a2b'], SZ = [6, 14, 34];
  function toolHtml() {
    return INK.map(function (c, i) { return '<button data-nh="ink" data-v="' + c + '" style="background:' + c + '!important" class="' + (i ? '' : 'on') + '" aria-label="Màu ' + (i + 1) + '"></button>'; }).join('') +
      SZ.map(function (s, i) { return '<button class="sz' + (i ? '' : ' on') + '" data-nh="sz" data-v="' + s + '" aria-label="Nét ' + (i + 1) + '"><i style="width:' + (6 + i * 6) + 'px;height:' + (6 + i * 6) + 'px"></i></button>'; }).join('') +
      '<button class="tx" data-nh="era">Tẩy</button><button class="tx" data-nh="undo">Lùi</button><button class="tx" data-nh="clr">Xóa hết</button>';
  }
  function Pad(cv, emit) {
    var s = [], x = cv.getContext('2d'), k = 1, me = { c: INK[0], w: SZ[0], s: s }, cur = null, buf = [], sent = false, n = 0, timer;
    function seg(a, from) {
      x.strokeStyle = x.fillStyle = a.c; x.lineWidth = a.w * k; x.lineCap = x.lineJoin = 'round'; var p = a.p, i = Math.max(0, from - 2);
      x.beginPath(); x.moveTo(p[i] * k, p[i + 1] * k); if (p.length - i === 2) x.lineTo(p[i] * k + 0.1, p[i + 1] * k); for (i += 2; i < p.length; i += 2) x.lineTo(p[i] * k, p[i + 1] * k); x.stroke();
    }
    function all() { x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); s.forEach(function (a) { seg(a, 0); }); }
    function size() { var r = cv.getBoundingClientRect(); if (!r.width) return; var w = Math.round(r.width * Math.min(3, devicePixelRatio || 1)); if (w === cv.width) return; cv.width = w; cv.height = Math.round(w * 0.7); k = w / 1000; all(); }
    new ResizeObserver(size).observe(cv); size();
    function flush() { clearTimeout(timer); timer = 0; if (!cur || !buf.length) return; if (emit) emit(Object.assign({ op: sent ? 'more' : 'new', c: cur.c, w: cur.w }, { p: buf })); sent = true; buf = []; }
    function pt(e) { var r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 700)]; }
    cv.addEventListener('pointerdown', function (e) {
      if (!me.on || cur || e.button > 0) return; e.preventDefault(); if (document.activeElement) document.activeElement.blur();
      if (n > 3900) { toast('Bức vẽ đã đầy nét, bạn xóa bớt để vẽ tiếp nhé.'); return; }
      try { cv.setPointerCapture(e.pointerId); } catch (x2) {}
      cur = { c: me.c, w: me.w, p: pt(e), id: e.pointerId }; s.push(cur); buf = cur.p.slice(); sent = false; n++; seg(cur, 0); flush();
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
      else if (d.op === 'all') { cur = null; s.length = 0; d.s.forEach(function (a) { s.push({ c: a.c, w: a.w, p: a.p.slice() }); }); n = s.reduce(function (t, a) { return t + a.p.length / 2; }, 0); all(); }
      else if (d.op === 'more' && s.length) { var a = s[s.length - 1], L = a.p.length; a.p = a.p.concat(d.p); seg(a, L); }
      else { a = { c: d.c, w: d.w, p: d.p.slice() }; s.push(a); seg(a, 0); }
    };
    return me;
  }
  function svg(d) { return '<svg viewBox="0 0 1000 700" role="img" aria-label="Hình vẽ">' + d.map(function (a) { var p = a.p.slice(); if (p.length === 2) p.push(p[0] + 0.1, p[1]); return '<polyline points="' + p.map(Number).join(' ') + '" fill="none" stroke="' + esc(a.c) + '" stroke-width="' + Number(a.w) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('') + '</svg>'; }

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
    put('#nh-w', st.phase === 've' ? (mine ? 'Hãy vẽ: <span style="color:var(--hi)">' + esc(st.word) + '</span>' : got ? '✓ ' + esc(st.word) : '<span class="m">' + esc(st.mask).replace(/ /g, '&nbsp;') + '</span> <small class="nh-mut">' + cnt(st.mask) + '</small>') : '');
    put('#nh-ps', st.players.filter(function (p) { return !p.spec; }).sort(function (a, b) { return b.s - a.s; }).map(function (p) { return '<div class="nh-p' + (p.on ? '' : ' off') + (p.id === st.me ? ' me' : '') + '"' + (st.got.indexOf(p.id) >= 0 ? ' style="background:#1a7a3d"' : '') + '>' + av(p) + '<span class="nm">' + esc(p.n) + '<small>' + p.s + ' điểm' + (p.id === st.drawer ? ' · ✏️' : st.got.indexOf(p.id) >= 0 ? ' · ✓' : '') + '</small></span></div>'; }).join(''));
    var o = $('#nh-ov'); o.hidden = st.phase === 've';
    if (st.phase === 'chon') put('#nh-ov', mine ? '<b class="big">Chọn từ để vẽ</b><div class="nh-row" style="justify-content:center">' + st.choices.map(function (w, i) { return '<button class="nh-btn g" data-nh="pick" data-v="' + i + '">' + esc(w) + '</button>'; }).join('') + '</div>' : av(dr) + '<b class="big">' + esc(dr.n) + '</b>đang chọn từ để vẽ…');
    if (st.phase === 'lo') put('#nh-ov', 'Đáp án là<b class="big">' + esc(st.word) + '</b>' + (st.players.filter(function (p) { return p.gain; }).sort(function (a, b) { return b.gain - a.gain; }).map(function (p) { return '<span>' + esc(p.n) + ' <b style="color:#7dff9a">+' + p.gain + '</b></span>'; }).join('') || 'Lần này chưa ai đoán ra.'));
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
      if (mount(k, '<div class="nh-ts"><p class="nh-ask">Hãy vẽ câu này, đừng viết chữ:<b>' + esc(item && item.v) + '</b></p><div class="nh-pad"><div class="nh-paper"><canvas id="nh-cv" class="on"></canvas></div></div><div class="nh-tools">' + toolHtml() + '<button class="nh-btn g" data-nh="tsdone" style="width:auto;height:40px;min-height:40px;border-radius:20px!important">Vẽ xong</button></div><div id="nh-ov" class="nh-over" hidden></div></div>')) { pad = Pad($('#nh-cv')); pad.on = true; }
    } else if (mount(k, '<div class="nh-ts"><p class="nh-ask"><b>Hình này vẽ gì?</b></p><div class="nh-pad"><div class="nh-paper">' + svg((item && item.v) || []) + '</div></div><form class="fr" data-f="ts"><input id="nh-in" maxlength="80" autocomplete="off" placeholder="Gõ câu bạn đoán…" aria-label="Câu bạn đoán"><button class="nh-btn g">Gửi</button></form><div id="nh-ov" class="nh-over" hidden></div></div>')) { /* chờ người chơi gõ */ }
    var done = st.done.indexOf(st.me) >= 0, all = st.players.filter(function (p) { return !p.spec; });
    if (done && pad) pad.on = false;
    $('#nh-ov').hidden = !done;
    if (done) put('#nh-ov', '<b class="big">Xong!</b>Đang chờ ' + all.filter(function (p) { return st.done.indexOf(p.id) < 0; }).map(function (p) { return esc(p.n); }).join(', '));
  }
  function tsSend(auto) {
    var k = st.match + ':' + st.step; if (!st.done || st.done.indexOf(st.me) >= 0 || meP().spec || autoSent === k) return;
    var v = st.phase === 've' ? pad && pad.s.map(function (a) { return { c: a.c, w: a.w, p: a.p }; }) : ($('#nh-in') || {}).value;
    if (st.phase !== 've' && !String(v || '').trim()) { if (!auto) toast('Bạn gõ một câu đã nhé.'); return; }
    if (st.phase === 've' && !auto && !v.length) { toast('Bạn vẽ vài nét đã nhé.'); return; }
    if (auto) autoSent = k;
    send('put', { step: st.step, v: v });
  }
  function itemHtml(x, c, i) {
    var id = c + ':' + i, n = st.likes[id] || 0, by = P(x.by), own = x.by === st.me || meP().spec;
    return '<div class="nh-it"><div class="by">' + av(by) + '<span>' + esc(x.n) + (x.k === 'd' ? ' vẽ' : i ? ' đoán' : ' viết') + '</span><button class="nh-like' + (st.liked.indexOf(id) >= 0 ? ' on' : '') + '" data-nh="like" data-v="' + id + '"' + (own ? ' disabled' : '') + ' aria-label="Buồn cười">😂 ' + (n || '') + '</button></div>' + (x.k === 'd' ? '<div class="nh-paper">' + (x.v.length ? svg(x.v) : '<div class="nh-over">(chưa kịp vẽ)</div>') + '</div>' : '<div class="tx">' + esc(x.v) + '</div>') + '</div>';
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
    return st.board.map(function (x, i) { return '<button class="nh-w ' + (x.r !== undefined ? 'r' + x.r : x.k !== undefined ? 'k' + x.k : '') + (mine === i && x.r === undefined ? ' sel' : '') + '" data-nh="mark" data-v="' + i + '"' + (can && x.r === undefined ? '' : ' disabled') + '>' + (x.r === 3 ? '💣 ' : '') + esc(x.w) + (mk[i] && x.r === undefined ? '<i>' + mk[i].length + '</i>' : '') + '</button>'; }).join('');
  }
  function mmHist() { return st.log.slice().reverse().map(function (l) { return '<div class="t' + l.t + '"><b>' + esc(l.w) + ' ' + l.n + '</b>: ' + (l.hit.map(function (x) { return esc(x.w) + (x.k === l.t ? ' ✓' : ' ✗'); }).join(', ') || '…') + '</div>'; }).join('') || '<div class="nh-mut">Chưa có gợi ý nào.</div>'; }
  function mm() {
    var me = meP(), boss = st.boss.indexOf(st.me) >= 0, my = me.team === st.turn && !me.spec, tn = TEAM[st.turn];
    title('Mật mã đồng đội', me.spec ? 'Bạn đang xem' : TEAM[me.team] + (boss ? ' · bạn là đội trưởng' : ''));
    if (mount('mm:' + st.match, '<div class="nh-mm"><div class="s" id="nh-ts"></div><div class="b" id="nh-bd"></div><div class="a nh-act" id="nh-ac"></div><div class="x"><div class="nh-hist" id="nh-hi"></div>' + chatBox(boss ? 'Đội trưởng chỉ gợi ý ở ô gợi ý' : 'Bàn với mọi người…') + '</div></div>')) { fillLog(); if (boss) $('#nh-say').disabled = true; }
    put('#nh-ts', [0, 1].map(function (t) { return '<div class="nh-team t' + t + (st.turn === t ? ' on' : '') + '"><b>' + st.need[t] + '</b><span>' + TEAM[t] + (st.turn === t ? ' · đang đi' : '') + '<br>' + st.players.filter(function (p) { return p.team === t && !p.spec; }).map(function (p) { return (st.boss[t] === p.id ? '★' : '') + esc(p.n); }).join(', ') + '</span></div>'; }).join(''));
    put('#nh-bd', board()); put('#nh-hi', mmHist());
    var i = st.marks[st.me], h;
    if (st.phase === 'goiy') h = my && boss ? '<form class="nh-row" data-f="clue" style="flex-wrap:nowrap;width:100%;max-width:560px"><input id="nh-cl" maxlength="24" autocomplete="off" placeholder="Từ gợi ý" aria-label="Từ gợi ý"><input id="nh-cn" type="number" inputmode="numeric" min="1" max="9" value="1" aria-label="Số từ liên quan" style="width:70px;flex:none"><button class="nh-btn g" style="flex:none">Gợi ý</button></form>' : '<span>Đội trưởng <b>' + tn + '</b> (' + esc(P(st.boss[st.turn]).n) + ') đang nghĩ gợi ý…</span>';
    else {
      h = '<span>Gợi ý: <b style="font-size:22px">' + esc(st.clue.w) + ', ' + st.clue.n + '</b> <small class="nh-mut">còn ' + st.tries + ' lượt lật</small></span>';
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
    put('#nh-kw', ph === 'lo' ? '<div class="nh-key"><span>Từ của cả nhóm<br><b>' + esc(st.pair[0]) + '</b></span><span>Từ của kẻ giả mạo<br><b>' + esc(st.pair[1]) + '</b></span></div>' : me.spec ? '<div class="nh-key">Bạn đang xem, vòng chơi sau sẽ tham gia.</div>' : '<div class="nh-key"><span>Từ của bạn:</span><b>' + esc(st.word) + '</b></div>');
    put('#nh-sy', st.players.filter(function (p) { return !p.spec; }).map(function (p) {
      var ss2 = st.said.filter(function (s) { return s.by === p.id; }), vs = st.votes ? Object.keys(st.votes).filter(function (v) { return st.votes[v] === p.id; }) : [];
      var tag = ph === 'lo' && p.id === fake ? '🎭 Giả mạo' : st.speaker === p.id ? 'đang tả…' : ph === 'bau' && st.voted.indexOf(p.id) >= 0 ? 'đã bầu' : ph === 'lo' && p.gain ? '+' + p.gain : '';
      return '<button class="nh-say' + (st.speaker === p.id ? ' sp' : '') + (st.myVote === p.id && ph === 'bau' ? ' my' : '') + (ph === 'lo' && p.id === fake ? ' bad' : '') + '" data-nh="vote" data-v="' + p.id + '"' + (vote && p.id !== st.me ? '' : ' disabled') + '><span class="hd">' + av(p) + esc(p.n) + (p.id === st.me ? ' (bạn)' : '') + '<em>' + tag + '</em></span>' + ss2.map(function (s) { return '<p>“' + esc(s.t) + '”</p>'; }).join('') + (vs.length ? '<p class="nh-mut">Bị bầu bởi: ' + vs.map(function (v) { return esc(P(v).n); }).join(', ') + '</p>' : '') + '</button>';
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

  // ---------- kết thúc ván
  function reward() {
    if (!st.gold || !window.nvdGold) return; var l = []; try { l = JSON.parse(ls('nh-paid') || '[]'); } catch (e) {}
    if (l.indexOf(st.match) >= 0) return; l.push(st.match); ls('nh-paid', JSON.stringify(l.slice(-30))); window.nvdGold(st.gold);
  }
  function over() {
    var g = G[st.game], ps = st.players.filter(function (p) { return !p.spec; }).sort(function (a, b) { return b.s - a.s; }), top = ps[0], h = isHost(), me = meP();
    title(g.n, 'Hết ván'); reward();
    var hd = st.game === 'matma' ? TEAM[st.win] + ' thắng!' : st.game === 'tamsao' ? (top && top.s ? 'Vui nhất: ' + top.n : 'Hết chuyện rồi!') : (top.id === st.me ? 'Bạn đứng đầu!' : top.n + ' đứng đầu!');
    mount('het:' + st.match, '<div class="nh-scroll"><div class="nh-wrap"><div class="nh-hero">' + icon(st.game) + '<div><h2>' + esc(hd) + '</h2><p id="nh-why"></p></div></div><div class="nh-row" id="nh-go"></div><div class="nh-two"><div class="nh-card"><h3>' + (st.game === 'tamsao' ? 'Được cười nhiều nhất' : 'Kết quả') + '</h3><div class="nh-rank" id="nh-rk"></div></div><div class="nh-card" id="nh-ex"></div></div></div></div>');
    put('#nh-why', (st.why === 'bom' ? 'Đội kia lật trúng bom. ' : st.why === 'het' ? 'Đã tìm hết từ của đội mình. ' : '') + (st.gold && window.nvdGold ? 'Bạn nhận <b style="color:var(--hi)">+' + st.gold + ' vàng</b>.' : ''));
    put('#nh-go', h ? '<button class="nh-btn g big" data-nh="start">Chơi ván nữa</button><button class="nh-btn" data-nh="lobby">Đổi game, mời thêm người</button>' : '<p>Đang chờ <b style="color:var(--hi)">' + esc(P(st.host).n) + '</b> mở ván mới…</p>');
    put('#nh-rk', ps.map(function (p, i) { return '<div class="' + (p.id === st.me ? 'me' : '') + '"><span style="width:26px;text-align:center">' + (st.game === 'matma' ? (p.team === st.win ? '🏆' : '') : ['🥇', '🥈', '🥉'][i] || i + 1) + '</span>' + av(p) + esc(p.n) + '<b>' + p.s + '</b></div>'; }).join(''));
    if (st.game === 'tamsao') put('#nh-ex', '<h3>Xem lại các chuyện</h3>' + Object.keys(album).map(function (c) { return '<details><summary style="cursor:pointer;padding:8px 0;font-size:17px">' + esc(album[c][0].v) + '</summary><div class="nh-al">' + album[c].map(function (x, i) { return itemHtml(x, c, i); }).join('') + '</div></details>'; }).join(''));
    else if (st.game === 'matma') put('#nh-ex', '<h3>Bàn chơi</h3><div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-auto-rows:46px;gap:4px">' + board(true) + '</div>');
    else put('#nh-ex', '<h3>Rủ thêm người</h3><p style="margin-bottom:10px">Càng đông càng vui. Gửi link để người nhà vào ngay ván sau.</p><button class="nh-btn g" data-nh="share">Gửi link mời</button>');
    if (me.spec) put('#nh-why', 'Ván sau bạn sẽ được chơi cùng.');
  }

  // ------------------------------------------------------------------ thao tác
  function onSubmit(e) {
    e.preventDefault(); e.stopPropagation(); var f = e.target.dataset.f, v;
    if (f === 'in') { var b = $('[data-nh=join],[data-nh=make]', e.target), c0 = $('#nh-code'); if (c0 && c0.value.trim()) b = $('[data-nh=joinc]'); act(b); }
    else if (f === 'say') { var i = $('#nh-say'); v = i.value.trim(); if (v) send('say', { t: v }); i.value = ''; }
    else if (f === 'ts') tsSend();
    else if (f === 'clue') send('clue', { w: $('#nh-cl').value, n: +$('#nh-cn').value || 1 });
    else if (f === 'desc') send('desc', { t: $('#nh-ds').value });
    else if (f === 'last') send('last', { t: $('#nh-ls').value });
  }
  function onClick(e) { e.stopPropagation(); var b = e.target.closest('[data-nh]'); if (!b || b.disabled) return; if (b.closest('form') && b.dataset.nh !== 'idea') e.preventDefault(); act(b); }
  function act(b) {
    var v = b.dataset.v, a = b.dataset.nh, now = Date.now();
    if (a === 'back') back();
    else if (a === 'home') { if (sock) { sock.disconnect(); sock = null; } intro('ve'); }
    else if (a === 'make') go({ game: v });
    else if (a === 'join') go({ code: v });
    else if (a === 'joinc') { var c = $('#nh-code').value.trim().toUpperCase(); if (c.length !== 4) { toast('Mã phòng gồm 4 chữ cái.'); $('#nh-code').focus(); } else go({ code: c }); }
    else if (a === 'share') share();
    else if (a === 'inv') invite(b);
    else if (a === 'game') send('game', { g: v });
    else if (a === 'rounds') send('opt', { rounds: +v });
    else if (a === 'time') send('opt', { time: +v });
    else if (a === 'bot') send('bot', { on: 1 });
    else if (a === 'kick' || a === 'team') send(a, { id: v });
    else if (a === 'start' || a === 'lobby') { if (now - lastTry < 800) return; lastTry = now; send(a); }
    else if (a === 'pick') send('pick', { i: +v });
    else if (a === 'ink' || a === 'sz' || a === 'era') {
      if (!pad) return; if (a === 'sz') pad.w = +v; else { pad.c = a === 'era' ? '#ffffff' : v; if (a === 'era' && pad.w < 34) { pad.w = 34; mark('sz', '34'); } }
      if (a === 'sz') mark('sz', v); else { el.querySelectorAll('[data-nh=ink],[data-nh=era]').forEach(function (x) { x.classList.toggle('on', x === b); }); }
    }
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

  var N = window.NHOM = { active: false, open: intro, G: G, icon: icon };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-nhom]'); if (b) intro(b.dataset.nhom); });
  /* Mở bằng link mời (hoặc tải lại trang giữa ván): vào thẳng phòng, không chờ game chính tải xong */
  var c = '', k0 = 've'; try { var q0 = new URLSearchParams(location.search); c = (q0.get('nhom') || '').toUpperCase(); if (Object.keys(G).indexOf(q0.get('tro')) >= 0) k0 = q0.get('tro'); } catch (e) {}
  if (/^[A-Z]{4}$/.test(c)) { intro(k0, c); if (ss('nh-key') && myName()) go({ code: c }); }
})();
