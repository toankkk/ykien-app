/* Cây gia phả sống, riêng tư (20/12/2026).
   - Gia phả trên máy được đưa lên máy chủ khi người dùng muốn mời cả họ; từ đó cả họ cùng xem, cùng sửa (đồng bộ từng người).
   - Mặc định riêng tư: chỉ người được mời vào họ mới xem; link mời không chứa dữ liệu cây, hết hạn sau 7 ngày, xem trước cũng phải đăng nhập.
   - Không có nút chia sẻ/xuất ảnh sơ đồ. Mỗi người tự chọn ẩn số điện thoại, ngày sinh, địa chỉ của mình.
   - Chống chụp: app Android chặn chụp/quay màn hình khi đang mở gia phả (FLAG_SECURE); web/iPhone in mờ tên người xem lên màn hình,
     làm mờ khi rời app, không cho chọn chữ, giữ ảnh hay in trang. */
(function () {
  var Y = window.YK, A = window.MXHAPI, M = window.MXH;
  if (!Y || !A || !M) return;
  var esc = Y.esc, toast = Y.toast;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  var EN = {
    'Đăng nhập để họ hàng trong gia phả cùng thấy.': 'Log in so your relatives in this tree can see it.',
    'Gia phả để riêng tư, không xuất ảnh hay chia sẻ ra ngoài.': 'The family tree is private: no image export or outside sharing.',
    '📱 Gia phả này đang lưu trên máy bạn.': '📱 This tree is only saved on this device.',
    'Đưa lên để cả họ cùng xem và cùng sửa. Gia phả luôn riêng tư: chỉ người bạn mời mới xem được.': 'Upload it so the whole clan can view and edit together. It stays private: only people you invite can see it.',
    'Đưa gia phả lên, mời cả họ': 'Upload and invite the clan', 'Đăng nhập để đưa gia phả lên và mời cả họ (gia phả vẫn riêng tư).': 'Log in to upload the tree and invite your clan (it stays private).',
    '🔒 Riêng tư · {n} người trong họ xem được': '🔒 Private · {n} clan members can see it', 'Cập nhật {x}': 'Updated {x}', 'Đang đồng bộ…': 'Syncing…', 'Chưa đồng bộ được, sẽ thử lại': 'Could not sync, will retry',
    '👥 Người trong họ': '👥 Members', '🔒 Thông tin của tôi': '🔒 My privacy', 'Đã đưa gia phả lên. Giờ bạn mời cả họ nhé.': 'Tree uploaded. Now invite your clan.',
    'Mời vào gia phả {x}': 'Invite to the {x} tree', 'Gia phả riêng tư: chỉ người nhận link và đăng nhập mới vào được. Link hết hạn sau {d} ngày, không chứa dữ liệu gia phả.': 'Private tree: only people who get the link and log in can join. The link expires in {d} days and contains no tree data.',
    'Gửi link qua Zalo': 'Send link', 'Chép link': 'Copy link', 'Đã chép link mời. Bạn dán vào nhóm Zalo của họ nhé.': 'Invite link copied. Paste it into your family chat.',
    'Mời bạn vào gia phả {x} trên Zoyume (riêng tư, chỉ người trong họ xem): ': 'Join the {x} family tree on Zoyume (private, clan only): ',
    'Lời mời vào gia phả': 'Family tree invitation', '{x} mời bạn vào gia phả': '{x} invites you to the family tree', '{n} người đã có trong gia phả.': '{n} people are already in the tree.',
    'Gia phả riêng tư: chỉ người trong họ xem. Không chia sẻ hay chụp ra ngoài.': 'Private tree: clan members only. Please don\'t share or screenshot it.',
    'Vào gia phả': 'Join the tree', 'Để sau': 'Later', 'Đăng nhập để vào gia phả họ (riêng tư).': 'Log in to join the clan tree (private).', 'Đã vào gia phả {x}': 'Joined the {x} tree',
    'Bạn đã ở trong gia phả này.': 'You are already in this tree.', 'Người giữ gia phả': 'Keeper', 'Bạn': 'You', 'Là {x} trong gia phả': 'Is {x} in the tree', 'Chưa chọn mình là ai': 'Has not picked their box',
    'Mời ra khỏi họ': 'Remove', 'Mời {x} ra khỏi gia phả?': 'Remove {x} from the tree?', 'Rời gia phả này': 'Leave this tree',
    'Rời gia phả? Gia phả sẽ không còn trên máy bạn. Muốn vào lại cần người trong họ mời.': 'Leave the tree? It will be removed from this device. Someone must invite you again to rejoin.',
    'Đã rời gia phả': 'Left the tree', 'Ẩn với người khác trong họ': 'Hide from other clan members', 'Số điện thoại': 'Phone number', 'Ngày sinh': 'Birth date', 'Địa chỉ': 'Address',
    'Người ngoài họ không bao giờ thấy gia phả. Ở đây bạn chọn ẩn thêm với chính người trong họ.': 'People outside the clan never see the tree. Here you can also hide details from clan members.',
    'Bạn chưa chọn mình là ai trong gia phả. Chọn ô của mình trước nhé.': 'You have not picked your box in the tree yet. Pick it first.', 'Lưu': 'Save', 'Đã lưu': 'Saved',
    'Gia phả riêng tư · {x} đang xem · {d}': 'Private tree · viewed by {x} · {d}', 'vừa xong': 'just now', '{x} phút trước': '{x} min ago'
  };
  function L(s, p) {
    var r = ((Y.S && Y.S.lang) || 'vi') === 'vi' ? s : NGU.x(EN[s] || s);
    if (p) for (var k in p) r = r.split('{' + k + '}').join(p[k]);
    return r;
  }
  function err(e) { toast((e && e.message) || 'Có lỗi, bạn thử lại nhé'); }
  function topWin() { try { return window.top.location.href ? window.top : window; } catch (e) { return window; } }
  function isClanView() { return /^clan/.test(Y.view || ''); }
  function cur() { var s = Y.CLS(); return s.list.find(function (c) { return c.id === s.cur; }) || s.list[0] || null; }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }

  /* ------------------------------------------------------------ đồng bộ với máy chủ */
  var ST = (function () { try { return JSON.parse(localStorage.getItem('gp-sync') || '{}'); } catch (e) { return {}; } })();
  function stSave() { try { localStorage.setItem('gp-sync', JSON.stringify(ST)); } catch (e) {} }
  var SKIP = { id: 1, ps: 1, me: 1, myPid: 1, cl: 1, at: 1, demo: 1, srv: 1, name: 1, side: 1, gpInfo: 1, mvs: 1, mvr: 1 };
  function cfgOf(c) { var o = {}; for (var k in c) if (!SKIP[k]) o[k] = c[k]; return o; }
  function hashes(c) { var h = {}; c.ps.forEach(function (p) { h[p.id] = hash(JSON.stringify(p)); }); return h; }
  var applying = false, syncT = 0, busySync = {}, again = {}, info = {};

  function apply(c, r, replaceAll) {
    applying = true;
    try {
      var s = ST[c.srv] || (ST[c.srv] = {});
      if (replaceAll || r.full) c.ps = [];
      r.persons.forEach(function (p) {
        var q = Y.clClean(p) ? Object.assign({}, p) : null; if (!q) return;
        var i = c.ps.findIndex(function (x) { return x.id === q.id; });
        if (i < 0) c.ps.push(q); else c.ps[i] = q;
      });
      if (r.deleted && r.deleted.length) c.ps = c.ps.filter(function (p) { return r.deleted.indexOf(p.id) < 0; });
      c.name = r.tree.name; c.side = r.tree.side;
      var ch = hash(JSON.stringify(r.tree.cfg || {}));
      if (ch !== s.cfgH) { var cfg = r.tree.cfg || {}; for (var k in cfg) if (!SKIP[k]) c[k] = cfg[k]; }
      if (r.me && r.me.pid && !c.myPid) c.myPid = r.me.pid;
      s.cfgH = hash(JSON.stringify(cfgOf(c)));
      s.h = hashes(c); s.since = r.now; s.pid = r.me ? r.me.pid : s.pid;
      info[c.srv] = { members: r.members, me: r.me, ownerId: r.tree.ownerId, at: Date.now() };
      stSave(); Y.save();
    } finally { applying = false; }
    if (isClanView() && cur() === c && !document.querySelector('#modal.on')) Y.render();
  }
  function chunks(list) {
    var out = [], curC = [], size = 0;
    list.forEach(function (p) { var n = JSON.stringify(p).length; if (curC.length && size + n > 2400000) { out.push(curC); curC = []; size = 0; } curC.push(p); size += n; });
    if (curC.length) out.push(curC);
    return out;
  }
  async function syncOne(c, pullOnly) {
    if (!c.srv || !A.token()) return;
    if (busySync[c.srv]) { again[c.srv] = 1; return; }
    busySync[c.srv] = 1; paintBar('busy');
    try {
      var s = ST[c.srv] || (ST[c.srv] = {}), old = s.h || {}, now = hashes(c);
      var put = c.ps.filter(function (p) { return old[p.id] !== now[p.id]; });
      var del = Object.keys(old).filter(function (id) { return !(id in now); });
      var cfg = cfgOf(c), cfgH = hash(JSON.stringify(cfg));
      var body = { since: s.since, del: del };
      if (cfgH !== s.cfgH) body.cfg = cfg;
      if (c.name !== s.name || c.side !== s.side) { body.name = c.name; body.side = c.side; }
      var r;
      if (!put.length && !del.length && !body.cfg && !body.name) r = await A.get('/trees/' + c.srv + (s.since ? '?since=' + encodeURIComponent(s.since) : ''));
      else {
        var parts = chunks(put); if (!parts.length) parts = [[]];
        for (var i = 0; i < parts.length; i++) { body.put = parts[i]; r = await A.post('/trees/' + c.srv + '/sync', body); body.del = []; delete body.cfg; delete body.name; }
      }
      s.name = r.tree.name; s.side = r.tree.side;
      apply(c, r);
      if (c.myPid && c.myPid !== (r.me && r.me.pid)) { try { var me = await A.post('/trees/' + c.srv + '/me', { pid: c.myPid }); s.pid = me.pid; info[c.srv].me = me; stSave(); } catch (e) { /* ô đã có người nhận */ } }
      paintBar('ok'); pull(c);
    } catch (e) {
      if (/không ở trong dòng họ|Không tìm thấy dòng họ/.test(e.message || '')) { dropLocal(c); toast(e.message); }
      paintBar('err');
    }
    busySync[c.srv] = 0;
    if (again[c.srv]) { again[c.srv] = 0; setTimeout(function () { syncOne(c); }, 300); }
  }
  function syncAll() { Y.CLS().list.forEach(function (c) { if (c.srv) syncOne(c); }); }
  window.YKsaved = function () { if (applying) return; clearTimeout(syncT); syncT = setTimeout(syncAll, 1500); };
  setInterval(function () { var c = cur(); if (c && c.srv && isClanView() && document.visibilityState === 'visible') syncOne(c); }, 30000);
  function dropLocal(c) {
    var s = Y.CLS(); s.list = s.list.filter(function (x) { return x !== c; }); if (s.cur === c.id) s.cur = s.list[0] ? s.list[0].id : null;
    if (Y.S.wish) delete Y.S.wish['c:' + c.id];
    delete ST[c.srv]; stSave(); applying = true; Y.save(); applying = false; Y.render();
  }

  /* ------------------------------------------------------------ lời chúc, việc của từng gia đình: mỗi gia phả một kho riêng trên máy chủ */
  var DAY = /^\d{4}-\d\d-\d\d$/, TM = /^\d\d:\d\d$/, OCC = ['tet', 'sn', 'tho', 'pn', 'vui'], MTY = ['cuoi', 'tan', 'dh', 'xe', 'sn', 'tho', 'dt', 'khac'];
  function str(x, n) { return String(x == null ? '' : x).slice(0, n); }
  function viecOf(d, me) {
    var m = d.data || {}, days = (Array.isArray(m.days) ? m.days : []).slice(0, 3).filter(function (x) { return x && DAY.test(x.d); }).map(function (x) {
      var ml = {}; ['s', 'tr', 'c', 't'].forEach(function (k) { if (x.ml && TM.test(x.ml[k])) ml[k] = x.ml[k]; }); return { d: x.d, lb: str(x.lb, 40), ml: ml };
    });
    return { id: d.key, ty: MTY.indexOf(m.ty) < 0 ? 'khac' : m.ty, tt: str(m.tt, 60), who: str(m.who, 60), host: str(m.host, 40), hostN: str(m.hostN, 50), place: str(m.place, 120), days: days,
      inv: (Array.isArray(m.inv) ? m.inv : []).slice(0, 200).filter(function (x) { return x && x.pid; }).map(function (x) { return { pid: str(x.pid, 40), m: x.m === 'p' ? 'p' : 'h' }; }),
      rem: m.rem && typeof m.rem === 'object' ? { w: m.rem.w ? 1 : 0, d: m.rem.d ? 1 : 0, h: m.rem.h ? 1 : 0 } : {}, note: str(m.note, 300), at: +new Date(d.at) || 0, byU: d.by, mine: d.by === me ? 1 : 0, sv: 1 };
  }
  function traOf(d) { var r = d.data || {}; return { id: d.key, v: str(r.v, 90), k: str(r.k, 40), s: ['yes', 'no', 'maybe'].indexOf(r.s) < 0 ? 'maybe' : r.s, n: Math.max(0, Math.min(50, +r.n || 0)), nm: str(r.nm, 50), msg: str(r.msg, 200), at: +new Date(d.at) || 0, by: d.by, sv: 1 }; }
  function loiOf(d, me) { var w = d.data || {}; return { id: d.key, o: OCC.indexOf(w.o) < 0 ? 'vui' : w.o, x: str(w.x, 300), fr: str(w.fr || '?', 40), to: str(w.to, 40), hh: str(w.hh, 40), hn: str(w.hn, 60), ty: +w.ty || 0, at: +new Date(d.at) || 0, mine: d.by === me ? 1 : 0, sv: 1 }; }
  function send(c, kind, key, data, quiet) { return A.post('/trees/' + c.srv + '/docs', { kind: kind, key: key, data: data, quiet: quiet ? 1 : undefined }); }
  function viecData(c, m) { var o = Object.assign({}, m); delete o.mine; delete o.sv; delete o.byU; delete o.up; return Object.assign(o, YKMV.more(c, m)); }
  /* Chưa lên máy chủ: giữ trên máy. Mục của chính mình viết từ bản cũ thì đưa lên một lần. */
  async function older(c, have) {
    var W = (Y.S.wish || {})['c:' + c.id] || [], n = 0;
    for (var m of (c.mvs || []).slice()) if (!m.sv && !m.demo && !m.up && !have[m.id] && c.myPid && m.host === c.myPid) { m.up = 1; try { await send(c, 'viec', m.id, viecData(c, m), true); n++; } catch (e) { /* giữ trên máy */ } }
    for (var w of W.slice()) if (!w.sv && !w.demo && !w.up && w.mine && !have[w.id]) { w.up = 1; try { await send(c, 'loi', w.id, { o: w.o, x: w.x, fr: w.fr, to: w.to, hh: w.hh, hn: w.hn, ty: w.ty }, true); n++; } catch (e) { /* giữ trên máy */ } }
    return n;
  }
  var pulling = {};
  async function pull(c, force) {
    if (!c || !c.srv || !A.token() || (pulling[c.srv] && !force)) return;
    pulling[c.srv] = 1;
    try {
      var get = async function () { return (await A.get('/trees/' + c.srv + '/docs')).list; };
      var l = await get(), have = {}; l.forEach(function (d) { have[d.key] = 1; });
      if (await older(c, have)) { l = await get(); l.forEach(function (d) { have[d.key] = 1; }); }
      var me = (A.user() || {}).id, k = 'c:' + c.id, WS = Y.S.wish || (Y.S.wish = {}), of = function (kind) { return l.filter(function (d) { return d.kind === kind; }); };
      var mine = function (a) { return (a || []).filter(function (x) { return x.demo || (!x.sv && !have[x.id]); }); };
      var before = JSON.stringify([c.mvs, c.mvr, WS[k]]);
      c.mvs = mine(c.mvs).concat(of('viec').map(function (d) { return viecOf(d, me); }));
      c.mvr = mine(c.mvr).concat(of('tra').map(traOf));
      WS[k] = mine(WS[k]).concat(of('loi').map(function (d) { return loiOf(d, me); }));
      if (before !== JSON.stringify([c.mvs, c.mvr, WS[k]])) {
        applying = true; try { Y.save(); } finally { applying = false; }
        var v = Y.view, a = document.activeElement, x = document.querySelector('#wix');
        if (!force && (v === 'clan' || v === 'clanvc' || v === 'clanvcv' || v === 'clanp' || (v === 'wish' && Y.arg === 'c')) && cur() === c && !document.querySelector('#modal.on') && !(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) && !(x && x.value)) Y.render();
      }
    } catch (e) { /* mất mạng: dùng bản trên máy */ }
    pulling[c.srv] = 0;
  }
  function pullAll() { Y.CLS().list.forEach(function (c) { pull(c); }); }
  async function put(c, kind, key, data) {
    if (M.needLogin(L('Đăng nhập để họ hàng trong gia phả cùng thấy.'))) throw new Error(L('Đăng nhập để họ hàng trong gia phả cùng thấy.'));
    await send(c, kind, key, data); await pull(c, true);
  }
  async function del(c, kind, key) { await A.post('/trees/' + c.srv + '/docs/del', { kind: kind, key: key }); await pull(c, true); }
  window.addEventListener('ykho', function (e) { var id = e.detail && e.detail.treeId; Y.CLS().list.forEach(function (c) { if (c.srv === id) pull(c); }); });
  window.addEventListener('mxh-online', pullAll);
  /* Bấm thông báo: mở đúng gia phả đó */
  function openTree(id, v, a) {
    var s = Y.CLS(), c = s.list.find(function (x) { return x.srv === id; }); M.close();
    if (!c) return pullJoined(id);
    s.cur = c.id; applying = true; Y.save(); applying = false; pull(c); Y.go(v || 'clan', a);
  }

  async function upload(c, btn) {
    if (M.needLogin(L('Đăng nhập để đưa gia phả lên và mời cả họ (gia phả vẫn riêng tư).'))) return false;
    M.busy(btn, true);
    try {
      var r = await A.post('/trees', { name: c.name, side: c.side, cfg: cfgOf(c), pid: c.myPid || undefined, persons: c.ps.slice(0, 1) });
      c.srv = r.tree.id; ST[c.srv] = { since: null, h: {}, cfgH: hash(JSON.stringify(cfgOf(c))), name: c.name, side: c.side };
      stSave(); applying = true; Y.save(); applying = false;
      /* Người thứ 2 trở đi gửi theo lô để không vượt giới hạn dung lượng một lần gửi */
      ST[c.srv].h = {}; ST[c.srv].h[c.ps[0] && c.ps[0].id] = c.ps[0] ? hash(JSON.stringify(c.ps[0])) : 0;
      await syncOne(c);
      toast(L('Đã đưa gia phả lên. Giờ bạn mời cả họ nhé.'));
      return true;
    } catch (e) { err(e); M.busy(btn, false); return false; }
  }

  /* ------------------------------------------------------------ mời vào họ (link máy chủ) */
  async function invite(c) {
    try { Y.S && document.querySelector('#modal.on') && document.querySelector('#modal').classList.remove('on'); } catch (e) {}
    if (!c.srv) { if (!(await upload(c))) return; }
    var b = M.sheet('<p class="mx-mut">…</p>', { title: L('Mời vào gia phả {x}', { x: c.name }), id: 'gpinv' });
    try {
      var r = await A.get('/trees/' + c.srv + '/invite'), w = topWin(), u;
      try { u = new URL(w.location.href); } catch (e) { u = new URL(location.href); }
      u.search = ''; u.hash = ''; u.searchParams.set('giapha', r.code); u = M.outUrl(u);
      var url = A.gt(u.href, 'giapha'), text = L('Mời bạn vào gia phả {x} trên Zoyume (riêng tư, chỉ người trong họ xem): ', { x: c.name });
      b.innerHTML = '<p>🔒 ' + L('Gia phả riêng tư: chỉ người nhận link và đăng nhập mới vào được. Link hết hạn sau {d} ngày, không chứa dữ liệu gia phả.', { d: r.days }) + '</p>' +
        '<div class="mx-row"><button class="mx-btn" id="gpShare" style="background:#0068ff">' + L('Gửi link qua Zalo') + '</button><button class="mx-btn ghost" id="gpCopy">' + L('Chép link') + '</button></div>';
      var copy = async function () { try { await navigator.clipboard.writeText(text + url); toast(L('Đã chép link mời. Bạn dán vào nhóm Zalo của họ nhé.')); } catch (e) { prompt(L('Chép link'), url); } };
      $('#gpCopy', b).onclick = copy;
      $('#gpShare', b).onclick = async function () {
        if (navigator.share) { try { await navigator.share({ title: L('Lời mời vào gia phả'), text: text, url: url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
        copy();
      };
    } catch (e) { b.innerHTML = '<p class="mx-mut">' + esc(e.message) + '</p>'; }
  }

  /* ------------------------------------------------------------ nhận lời mời (?giapha=) */
  var pending = null;
  function readInvite() {
    var w = topWin(), code = null;
    try { var u = new URL(w.location.href); code = u.searchParams.get('giapha'); if (code) { u.searchParams.delete('giapha'); w.history.replaceState(w.history.state, '', u.href); } } catch (e) {}
    if (code) localStorage.setItem('gp-moi', code); else code = localStorage.getItem('gp-moi');
    if (!code) return;
    pending = code;
    if (M.needLogin(L('Đăng nhập để vào gia phả họ (riêng tư).'))) return;
    showInvite(code);
  }
  async function showInvite(code) {
    var b = M.sheet('<p class="mx-mut">…</p>', { title: L('Lời mời vào gia phả'), id: 'gpjoin' });
    try {
      var r = await A.get('/trees/invite/' + encodeURIComponent(code));
      if (r.already) { localStorage.removeItem('gp-moi'); pending = null; b.innerHTML = '<p>' + L('Bạn đã ở trong gia phả này.') + '</p>'; await pullJoined(r.id); return; }
      b.innerHTML = '<div class="mx-center"><div style="font-size:56px">🌳</div><h3>' + esc(r.name) + '</h3><p>' + L('{x} mời bạn vào gia phả', { x: esc(r.by.name) }) + '. ' + L('{n} người đã có trong gia phả.', { n: r.persons }) + '</p></div>' +
        '<div class="mx-note">🔒 ' + L('Gia phả riêng tư: chỉ người trong họ xem. Không chia sẻ hay chụp ra ngoài.') + '</div>' +
        '<div class="mx-row"><button class="mx-btn" id="gpJoin">' + L('Vào gia phả') + '</button><button class="mx-btn ghost" id="gpNo">' + L('Để sau') + '</button></div>';
      $('#gpNo', b).onclick = function () { localStorage.removeItem('gp-moi'); pending = null; M.close(); };
      $('#gpJoin', b).onclick = async function () {
        M.busy(this, true);
        try { var j = await A.post('/trees/join', { code: code }); localStorage.removeItem('gp-moi'); pending = null; M.close(); addJoined(j); toast(L('Đã vào gia phả {x}', { x: j.tree.name })); }
        catch (e) { err(e); M.busy(this, false); }
      };
    } catch (e) { localStorage.removeItem('gp-moi'); pending = null; b.innerHTML = '<p class="mx-mut">' + esc(e.message) + '</p>'; }
  }
  function addJoined(r) {
    var s = Y.CLS(), c = s.list.find(function (x) { return x.srv === r.tree.id; });
    if (!c) { c = { id: 's' + r.tree.id.slice(0, 12), srv: r.tree.id, name: r.tree.name, side: r.tree.side, me: (A.user() || {}).name || '', myPid: r.me.pid || null, ps: [], evs: [], gid: '', cl: 0, at: Date.now() }; s.list.push(c); }
    s.cur = c.id; ST[c.srv] = { name: r.tree.name, side: r.tree.side };
    apply(c, r, true);
    Y.go('clan');
  }
  async function pullJoined(id) { try { addJoined(await A.get('/trees/' + id)); M.close(); } catch (e) { err(e); } }
  /* Đăng nhập trên máy mới: tải về các gia phả mình đã ở trong */
  async function pullMine() {
    if (!A.token()) return;
    try {
      var list = await A.get('/trees'), s = Y.CLS();
      for (var i = 0; i < list.length; i++) if (!s.list.some(function (c) { return c.srv === list[i].id; })) {
        var r = await A.get('/trees/' + list[i].id), keep = s.cur;
        var c = { id: 's' + r.tree.id.slice(0, 12), srv: r.tree.id, name: r.tree.name, side: r.tree.side, me: (A.user() || {}).name || '', myPid: r.me.pid || null, ps: [], evs: [], gid: '', cl: 0, at: Date.now() };
        s.list.push(c); if (!keep) s.cur = c.id; ST[c.srv] = { name: c.name, side: c.side }; apply(c, r, true);
      }
    } catch (e) { /* mất mạng */ }
  }

  /* ------------------------------------------------------------ người trong họ, thông tin riêng */
  async function openMembers(c) {
    var b = M.sheet('<p class="mx-mut">…</p>', { title: L('👥 Người trong họ'), id: 'gpmem' });
    try {
      var r = await A.get('/trees/' + c.srv), me = A.user() || {}, owner = r.me.role === 'owner';
      apply(c, r);
      var nm = function (pid) { var p = c.ps.find(function (x) { return x.id === pid; }); return p ? p.n : ''; };
      b.innerHTML = r.members.map(function (m) {
        var mine = m.user.id === me.id;
        return '<div class="mx-nt" style="cursor:default"><span class="mx-av" style="width:40px;height:40px;background:#8a5a12">' + esc((m.user.name || '?').slice(0, 1).toUpperCase()) + '</span><span style="flex:1"><b>' + esc(m.user.name) + (mine ? ' (' + L('Bạn') + ')' : '') + '</b>' + (m.role === 'owner' ? ' · 🛡️ ' + L('Người giữ gia phả') : '') +
          '<small>' + (m.pid && nm(m.pid) ? L('Là {x} trong gia phả', { x: esc(nm(m.pid)) }) : L('Chưa chọn mình là ai')) + '</small></span>' +
          (owner && !mine ? '<button class="mx-btn sm ghost" data-gprm="' + m.user.id + '" data-n="' + esc(m.user.name) + '">' + L('Mời ra khỏi họ') + '</button>' : '') + '</div>';
      }).join('') + '<button class="mx-lnk danger" id="gpLeave">' + L('Rời gia phả này') + '</button>';
      b.querySelectorAll('[data-gprm]').forEach(function (x) {
        x.onclick = async function () {
          if (!confirm(L('Mời {x} ra khỏi gia phả?', { x: x.dataset.n }))) return;
          try { await A.post('/trees/' + c.srv + '/remove', { userId: x.dataset.gprm }); openMembers(c); } catch (e) { err(e); }
        };
      });
      $('#gpLeave', b).onclick = async function () {
        if (!confirm(L('Rời gia phả? Gia phả sẽ không còn trên máy bạn. Muốn vào lại cần người trong họ mời.'))) return;
        try { await A.post('/trees/' + c.srv + '/leave'); M.close(); dropLocal(c); toast(L('Đã rời gia phả')); } catch (e) { err(e); }
      };
    } catch (e) { b.innerHTML = '<p class="mx-mut">' + esc(e.message) + '</p>'; }
  }
  async function openPrivacy(c) {
    var i = info[c.srv] || {}, me = i.me || {}, h = me.hide || {};
    var b = M.sheet('<p class="mx-mut">' + L('Người ngoài họ không bao giờ thấy gia phả. Ở đây bạn chọn ẩn thêm với chính người trong họ.') + '</p>' +
      (c.myPid ? '' : '<div class="mx-note">' + L('Bạn chưa chọn mình là ai trong gia phả. Chọn ô của mình trước nhé.') + '</div>') +
      '<p class="mx-lbl">' + L('Ẩn với người khác trong họ') + '</p>' +
      [['ph', 'Số điện thoại'], ['bd', 'Ngày sinh'], ['addr', 'Địa chỉ']].map(function (x) { return '<label class="mx-chk"><input type="checkbox" value="' + x[0] + '"' + (h[x[0]] ? ' checked' : '') + '>' + L(x[1]) + '</label>'; }).join('') +
      '<button class="mx-btn" id="gpPriv" style="width:100%">' + L('Lưu') + '</button>', { title: L('🔒 Thông tin của tôi'), id: 'gppriv' });
    $('#gpPriv', b).onclick = async function () {
      var hide = {}; b.querySelectorAll('.mx-chk input').forEach(function (x) { hide[x.value] = x.checked; });
      M.busy(this, true);
      try { var r = await A.post('/trees/' + c.srv + '/me', { hide: hide, pid: c.myPid || undefined }); (info[c.srv] = info[c.srv] || {}).me = r; toast(L('Đã lưu')); M.close(); } catch (e) { err(e); M.busy(this, false); }
    };
  }

  /* ------------------------------------------------------------ thanh trạng thái + chống lộ khi xem gia phả */
  var barState = 'ok';
  function ago(t) { var s = (Date.now() - t) / 1000; return s < 60 ? L('vừa xong') : L('{x} phút trước', { x: Math.floor(s / 60) }); }
  function barHtml(c) {
    if (!c.srv) return '<b>' + L('📱 Gia phả này đang lưu trên máy bạn.') + '</b><p class="mx-mut mx-small" style="margin:4px 0">' + L('Đưa lên để cả họ cùng xem và cùng sửa. Gia phả luôn riêng tư: chỉ người bạn mời mới xem được.') + '</p><button class="mx-btn sm" data-gpa="up">' + L('Đưa gia phả lên, mời cả họ') + '</button>';
    var i = info[c.srv] || {}, n = (i.members || []).length || 1;
    var st = barState === 'busy' ? L('Đang đồng bộ…') : barState === 'err' ? L('Chưa đồng bộ được, sẽ thử lại') : i.at ? L('Cập nhật {x}', { x: ago(i.at) }) : '';
    return '<b>' + L('🔒 Riêng tư · {n} người trong họ xem được', { n: n }) + '</b> <span class="mx-mut mx-small">· ' + esc(st) + '</span><div class="mx-row" style="margin-top:2px"><button class="mx-btn sm ghost" data-gpa="mem">' + L('👥 Người trong họ') + '</button><button class="mx-btn sm ghost" data-gpa="priv">' + L('🔒 Thông tin của tôi') + '</button></div>';
  }
  function paintBar(st) {
    if (st) barState = st;
    var el = $('#gpBar'), c = cur(); if (el && c) el.innerHTML = barHtml(c);
  }
  function wmUrl() {
    var u = A.user(), who = (u && u.name) || L('Bạn'), d = new Date(), ds = d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
    var txt = L('Gia phả riêng tư · {x} đang xem · {d}', { x: who, d: ds }).replace(/[<&>]/g, '');
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="220"><text x="0" y="120" transform="rotate(-24 210 110)" font-family="Arial" font-size="17" fill="rgba(120,90,60,.16)">' + txt + '</text></svg>';
    return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")';
  }
  var secureOn = false, secureP = null;
  function secure(on) {
    if (on === secureOn) return; secureOn = on;
    try {
      var cap = topWin().Capacitor; if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return;
      secureP = secureP || (cap.registerPlugin ? cap.registerPlugin('Secure') : cap.Plugins && cap.Plugins.Secure);
      if (secureP) (on ? secureP.on() : secureP.off()).catch(function () {});
    } catch (e) {}
  }
  function guard() {
    var on = isClanView(), html = document.documentElement;
    html.classList.toggle('gp-priv', on);
    secure(on);
    var wm = $('#gpWm');
    if (on) {
      if (!wm) { wm = document.createElement('div'); wm.id = 'gpWm'; wm.setAttribute('aria-hidden', 'true'); document.body.appendChild(wm); }
      var bg = wmUrl(); if (wm.dataset.bg !== bg) { wm.style.backgroundImage = bg; wm.dataset.bg = bg; }
      var m = $('#main'), c = cur();
      if (m && c && Y.view === 'clan' && !$('#gpBar', m)) {
        var bar = document.createElement('div'); bar.id = 'gpBar'; bar.className = 'mx-ring'; bar.innerHTML = barHtml(c);
        var band = $('.rband', m); band ? band.after(bar) : m.prepend(bar);
        if (c.srv && (!info[c.srv] || Date.now() - info[c.srv].at > 20000)) syncOne(c);
      }
    } else if (wm) wm.remove();
  }
  new MutationObserver(guard).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-gpa]'); if (!a) return;
    var c = cur(); if (!c) return;
    if (a.dataset.gpa === 'up') upload(c, a).then(function (ok) { if (ok) invite(c); });
    if (a.dataset.gpa === 'mem') openMembers(c);
    if (a.dataset.gpa === 'priv') openPrivacy(c);
  });
  /* Rời app (chuyển app, chụp từ trình chuyển app) thì làm mờ gia phả */
  function hideOn(v) { document.documentElement.classList.toggle('gp-hide', v && isClanView()); }
  document.addEventListener('visibilitychange', function () { hideOn(document.visibilityState !== 'visible'); });
  window.addEventListener('pagehide', function () { hideOn(true); });
  window.addEventListener('pageshow', function () { hideOn(false); });
  document.addEventListener('contextmenu', function (e) { if (isClanView() && e.target.closest('#main')) e.preventDefault(); });
  document.addEventListener('keydown', function (e) {
    if (isClanView() && (e.ctrlKey || e.metaKey) && /^[ps]$/i.test(e.key)) { e.preventDefault(); toast(L('Gia phả để riêng tư, không xuất ảnh hay chia sẻ ra ngoài.')); }
  });
  var css = document.createElement('style');
  css.textContent = '#gpWm{position:fixed;inset:0;z-index:40;pointer-events:none;background-repeat:repeat}' +
    'html.gp-priv #main{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}html.gp-priv #main img{-webkit-user-drag:none;pointer-events:auto}' +
    'html.gp-hide #main{filter:blur(18px)}@media print{html.gp-priv body{display:none!important}}';
  document.head.appendChild(css);

  /* Ô "Chat cả họ": nhóm chat thật của mọi người trong gia phả */
  async function chat(c) {
    try { var mo = document.querySelector('#modal.on'); if (mo) mo.classList.remove('on'); } catch (e) {}
    if (!c.srv) { if (!(await upload(c))) return; }
    try { var g = await A.post('/trees/' + c.srv + '/group'); M.openGroup(g.id); } catch (e) { err(e); }
  }
  window.GP = { L: L, invite: invite, sync: syncAll, chat: chat, put: put, del: del, open: openTree, putViec: function (c, m) { return put(c, 'viec', m.id, viecData(c, m)); } };
  A.on(function () { if (A.token()) { if (pending) showInvite(pending); pullMine().then(pullAll); } });
  readInvite(); pullMine().then(pullAll);
})();
