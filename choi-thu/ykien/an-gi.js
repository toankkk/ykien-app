/* "Trưa nay / Tối nay ăn gì?": gợi ý món theo vùng, thời tiết, mùa; cả nhóm bấm chọn, chat và chốt món.
   - Gia đình: nằm trong Bữa ăn nhà mình (V.meal chừa sẵn <section id="agBox" data-c="family">). Bỏ qua món ai đó phải kiêng,
     chốt xong món tự vào thực đơn, có danh sách cần mua.
   - Bạn bè, Đồng nghiệp: màn V.angi, bản gọn (món ăn quán, bấm chọn, chat), không có phần đi chợ.
   Bình chọn là tin nhắn kind 'meal' trong nhóm chat (máy chủ /v1/social/meals), nên hiện cả trong khung chat. Món: mon-an.js. */
(function () {
  var A = window.MXHAPI, Y = window.YK, C = window.YKC, M = window.MONAN, X = window.MXH;
  if (!A || !Y || !C || !M || !X) return;
  var esc = Y.esc, toast = Y.toast;
  var EN = {
    'Bạn bè': 'Friends', 'Đồng nghiệp': 'Co-workers',
    'Trưa nay ăn gì?': 'What’s for lunch?', 'Tối nay ăn gì?': 'What’s for dinner?', 'Trưa nay': 'Lunch', 'Tối nay': 'Dinner',
    'Chọn nơi đang ở để gợi ý đúng món, đúng thời tiết': 'Choose where you live for local, weather-based ideas', 'Nơi đang ở': 'Where you live', '📍 Dùng vị trí': '📍 Use my location', 'Miền Bắc': 'North', 'Miền Trung': 'Central', 'Tây Nguyên': 'Central Highlands', 'Miền Nam': 'South', 'Nước ngoài': 'Abroad',
    'Vị trí chỉ dùng trên máy này để tìm nơi gần nhất, không gửi đi.': 'Your location is only used on this device to find the nearest place.', 
    'Đang xem thời tiết…': 'Checking the weather…', 'có mưa': 'rain', 'ước theo mùa': 'seasonal estimate', 'Dự báo: MET Norway': 'Forecast: MET Norway',
    'Trời lạnh, hợp món nóng, kho, hầm': 'Cold: hot, braised and stewed dishes', 'Trời mát, món nào cũng hợp': 'Mild: anything goes', 'Trời nóng, hợp món mát, canh chua, luộc': 'Hot: light, sour and boiled dishes', 'Mưa thì thêm món nước, món cay ấm': 'Rainy: soups and warming dishes',
    '🗳️ Hỏi cả nhà {n} món này': '🗳️ Ask the family about these {n}', '🗳️ Hỏi cả nhóm {n} món này': '🗳️ Ask the group about these {n}', '🔄 Món khác': '🔄 Other ideas', 'Bấm vào món để bỏ ra hoặc chọn lại.': 'Tap a dish to leave it out or put it back.',
    'Đã bỏ qua món có thứ người nhà đang kiêng.': 'Dishes someone must avoid are left out.', '＋ Thêm món này': '＋ Add', '＋ Vào thực đơn': '＋ Add to menu', 'Đã đưa vào thực đơn': 'Added to the menu', 'Thêm món từ gợi ý': 'Add from ideas',
    'Bạn giữ lại ít nhất một món nhé': 'Keep at least one dish', 'Đã gửi, mọi người sẽ thấy ngay': 'Sent, everyone can see it now', 'Thêm món khác': 'Another dish', 'Thêm': 'Add', 'Chốt': 'Pick', 'Chọn': 'Vote', '✓ Đã chọn': '✓ Voted', 'Chưa ai chọn': 'No votes yet',
    '✅ Đã chốt: {x}': '✅ Decided: {x}', '{x} chốt': 'Decided by {x}', 'Chọn lại': 'Choose again', '🧺 Tôi đi chợ': '🧺 I’ll shop', '🧺 {x} đi chợ': '🧺 {x} is shopping', '🧺 Bạn đi chợ · Thôi': '🧺 You are shopping · Cancel', 'Cần mua: {x}': 'To buy: {x}', '＋ Vào danh sách đi chợ': '＋ Add to shopping list', 'Đã thêm vào danh sách đi chợ': 'Added to the shopping list', 'Danh sách đi chợ đã có đủ rồi': 'Already on the shopping list',
    '⚠️ {w} kiêng {i}': '⚠️ {w} avoids {i}', '💬 Bàn nhau ở đây': '💬 Talk it over here', 'Nhắn cho cả nhóm…': 'Message the group…', 'Gửi': 'Send', 'Mở khung chat đầy đủ': 'Open full chat', 'Chưa có tin nào. Bạn mở lời trước nhé.': 'No messages yet. Say something first.',
    'Đăng nhập để cả nhà cùng chọn món và chat ở đây.': 'Log in so the family can vote and chat here.', 'Đăng nhập để cả nhóm cùng chọn món và chat ở đây.': 'Log in so the group can vote and chat here.', 'Tạo tài khoản / Đăng nhập': 'Sign up / Log in', 'Hỏi nhóm nào': 'Which group', '{n} người': '{n} people',
    'Chưa có ai để hỏi. Bạn mời người thân vào vòng này trước nhé.': 'Nobody to ask yet. Invite people to this circle first.', '🔗 Mời người thân': '🔗 Invite people', 'Đang tải…': 'Loading…', 'Có lỗi, bạn thử lại nhé': 'Something went wrong, please try again',
    'Cả nhóm cùng chọn món, không cần hỏi từng người.': 'Decide together without asking everyone.', '🎡 Quay ngẫu nhiên': '🎡 Spin for it', '⚡ Hỏi nhanh bằng link': '⚡ Quick poll by link', 'Tin nhắn thoại': 'Voice message', 'Ảnh': 'Photo',
    'Chọn quán': 'Pick a place', 'Rủ nhau đi ăn ở đâu?': 'Where shall we eat?', 'Đóng': 'Close', 'Tên quán hoặc món': 'Place or dish', 'Gợi ý món, bấm để thêm:': 'Ideas, tap to add:', 'Bỏ {x}': 'Remove {x}', 'Hỏi cả nhóm': 'Ask the group', 'Thêm vào bình chọn': 'Add to the vote', '＋ Thêm quán khác': '＋ Another place', 'Bạn thêm ít nhất một quán hoặc món nhé': 'Add at least one place or dish', 'Đã thêm vào bình chọn': 'Added to the vote'
  };
  function lang() { return Y.S && Y.S.lang === 'en' ? 'en' : 'vi'; }
  function L(s, p) { var r = lang() === 'en' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function low(s) { return String(s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim(); }

  /* ------------------------------------------------------------ món */
  var BYN = {}, KINDS = ['man', 'canh', 'rau', 'to', 'quan'];
  KINDS.slice().reverse().forEach(function (k) { M[k].forEach(function (d) { BYN[low(d.x)] = d; }); });
  function parts(x) { return String(x || '').split(/\s*[+,;]\s*/).filter(Boolean); }
  function ing(x) { var o = []; parts(x).forEach(function (p) { var d = BYN[low(p)]; if (d) d.i.forEach(function (i) { if (o.indexOf(i) < 0) o.push(i); }); }); return o; }
  /* Tên quán tự gõ ("Quán Lan, 12 Lê Lợi") thì giữ nguyên */
  function name(x) { return lang() === 'en' && parts(x).some(function (p) { return BYN[low(p)]; }) ? parts(x).map(function (p) { var d = BYN[low(p)]; return d ? NGU.x(d.en) : p; }).join(' + ') : x; }
  function bad(x) { try { return C.mealBad(x, ing(x)); } catch (e) { return []; } }

  /* số ngẫu nhiên có hạt giống: vẽ lại màn không làm đổi món đang xem */
  function rnd(seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619); return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function pool(k, o) {
    var fit = function (d) { return (!o.reg || d.r.indexOf(o.reg) >= 0) && !(o.reg === 'b' && d.mo && d.mo.indexOf(o.mon) < 0); };
    var sky = function (d) { return !o.w || d.w.indexOf(o.w) >= 0; };
    var safe = o.home ? function (d) { return !bad(d.x).length; } : function () { return true; };
    var all = M[k].filter(fit), a = all.filter(function (d) { return sky(d) && safe(d); });
    if (a.length < 3) a = all.filter(safe);
    var r = o.rnd;
    /* món hợp ngày mưa, món riêng của vùng được ưu tiên hơn món nơi nào cũng có */
    return a.map(function (d) { return { d: d, s: r() + (o.rain && d.w.indexOf('r') >= 0 ? 0.35 : 0) + (o.reg && d.r.length <= 3 ? 0.2 : 0) }; }).sort(function (x, y) { return y.s - x.s; }).map(function (x) { return x.d; });
  }
  var PROT = [/bò/, /thịt|sườn|chân giò|heo|lợn/, /^gà/, /vịt/, /^cá( |$)/, /tôm|cua|mực|ngao/, /trứng/, /đậu phụ/];
  function prot(d) { var o = []; d.i.forEach(function (x) { var k = PROT.findIndex(function (r) { return r.test(x); }); if (k >= 0) o.push(k); }); return o; }
  function suggest(o) {
    o.rnd = rnd([o.day, o.m, o.reg, o.n, o.home].join('|'));
    if (!o.home) return pool('quan', o).slice(0, 5).map(function (d) { return d.x; });
    var man = pool('man', o), canh = pool('canh', o), rau = pool('rau', o), to = pool('to', o), out = [];
    for (var i = 0; i < 3 && man.length; i++) {
      var a = man[i % man.length], used = [a];
      /* không để cả mâm cùng một thứ: tránh trùng thịt cá trước, không được thì tránh trùng nguyên liệu chính */
      var take = function (list) {
        var free = function (f) { return list.findIndex(function (d) { return !used.some(function (u) { return f(u, d); }); }); };
        var j = free(function (u, d) { return u.i[0] === d.i[0] || prot(u).some(function (p) { return prot(d).indexOf(p) >= 0; }); });
        if (j < 0) j = free(function (u, d) { return u.i[0] === d.i[0]; });
        if (j < 0) return null;
        used.push(list[j]); return list.splice(j, 1)[0].x;
      };
      out.push([a.x, take(canh), take(rau)].filter(Boolean).join(' + '));
    }
    to.slice(0, 2).forEach(function (d) { out.push(d.x); });
    return out.filter(function (x, i) { return out.indexOf(x) === i; });
  }

  /* ------------------------------------------------------------ nơi ở, thời tiết */
  var REG = { b: 'Miền Bắc', t: 'Miền Trung', g: 'Tây Nguyên', n: 'Miền Nam', x: 'Nước ngoài' };
  /* nhiệt độ trung bình từng tháng, chỉ dùng khi chưa lấy được dự báo */
  var MEAN = { b: [17, 18, 21, 25, 28, 30, 30, 29, 28, 26, 22, 18], t: [21, 22, 24, 27, 29, 30, 30, 30, 28, 26, 24, 22], g: [20, 21, 23, 25, 25, 24, 23, 23, 23, 23, 22, 20], n: [27, 28, 29, 30, 30, 29, 28, 28, 28, 28, 28, 27] };
  var wx = {};
  function place() { var n = localStorage.getItem('ag-loc'); return M.places.filter(function (p) { return p.n === n; })[0] || null; }
  function setPlace(n) { localStorage.setItem('ag-loc', n); st.n = 0; st.off = {}; paint(true); }
  function near(la, lo) {
    var k = Math.PI / 180, best = null, bd = 1e9;
    M.places.forEach(function (p) { var a = (p.la - la) * k, b = (p.lo - lo) * k * Math.cos((p.la + la) / 2 * k), d = a * a + b * b; if (d < bd) { bd = d; best = p; } });
    return best;
  }
  function slotAt(m) { var d = new Date(); d.setHours(m === 'tr' ? 11 : 18, 0, 0, 0); return Math.max(d.getTime(), Date.now()); }
  function weather(m) {
    var p = place(); if (!p) return null;
    var e = wx[p.n];
    if (!e || (e.at && Date.now() - e.at > 36e5)) {
      e = wx[p.n] = { wait: true, at: Date.now(), hours: e && e.hours };
      A.req('GET', '/weather?lat=' + p.la + '&lon=' + p.lo).then(function (r) { e.hours = r && r.hours; }, function () { }).then(function () { e.wait = false; paint(); });
      setTimeout(function () { if (e.wait) { e.wait = false; paint(); } }, 9000);
    }
    if (e.hours && e.hours.length) {
      var t = slotAt(m), h = e.hours.reduce(function (a, b) { return Math.abs(b.t - t) < Math.abs(a.t - t) ? b : a; });
      if (Math.abs(h.t - t) < 4 * 36e5) return kindOf(Math.round(h.c), h.rain >= 0.2 || /rain|sleet|shower/.test(h.sym), true);
    }
    if (e.wait) return { wait: true };
    var mean = MEAN[p.r]; return mean ? kindOf(mean[new Date().getMonth()], false, false) : null;
  }
  function kindOf(c, rain, live) { return { c: c, rain: rain, live: live, w: c < 20 ? 'l' : c <= 27 ? 'm' : 'h' }; }

  /* ------------------------------------------------------------ dữ liệu nhóm */
  var st = { c: null, m: null, n: 0, off: {}, data: null, err: '', busy: false, msgs: null, gid: null, draft: '', add: '' }, tick = 0, seq = 0;
  function today() { return C.fDay(); }
  function home() { return st.c === 'family'; }
  function fid() { try { return home() && C.CLOUD.srv && C.CLOUD.on && C.FM().cl === 2 ? C.FM().fid || '' : ''; } catch (e) { return ''; } }
  function gkey() { return 'ag-g:' + st.c; }
  /* Nhóm để hỏi: nhóm đang có bình chọn bữa này, nhóm chọn lần trước, nhóm của nhà, nhóm của vòng */
  function pickGroup() {
    var d = st.data; if (!d || !d.groups.length) return null;
    var has = function (id) { return d.groups.some(function (g) { return g.id === id; }); };
    if (st.gid && has(st.gid)) return st.gid;
    var p = d.polls.filter(function (p) { return p.meal.d === today() && p.meal.m === st.m; })[0]; if (p) return p.groupId;
    var s = localStorage.getItem(gkey()); if (s && has(s)) return s;
    if (fid() && !d.groups.some(function (g) { return g.kind === 'fam'; })) return null;
    var by = function (k) { return d.groups.filter(function (g) { return g.kind === k; })[0]; }, g = by('fam') || by('ring');
    return g ? g.id : null;
  }
  function poll() {
    var g = pickGroup(); if (!g) return null;
    return st.data.polls.filter(function (p) { return p.groupId === g && p.meal.d === today() && p.meal.m === st.m; })[0] || null;
  }
  async function load() {
    if (!A.token() || !st.c) return;
    var me = ++seq, c = st.c;
    try {
      var d = await A.req('GET', '/meals?circle=' + c);
      if (me !== seq || c !== st.c) return;
      st.data = d; st.err = '';
      var g = pickGroup();
      if (g) { var th = await A.req('GET', '/groups/' + g); if (me !== seq || c !== st.c) return; st.msgs = th.messages; st.mg = g; } else st.msgs = [];
    } catch (e) { if (me === seq) st.err = e.message; }
    paint();
  }
  function took(d) { if (d && d.polls) { seq++; st.data = d; if (d.groupId) st.gid = d.groupId; } paint(); X.reloadChat(); }
  async function run(btn, fn) {
    if (st.busy) return; st.busy = true; X.busy(btn, true);
    try { await fn(); } catch (e) { toast(e.message || L('Có lỗi, bạn thử lại nhé')); if (/kết nối|mời/i.test(e.message || '')) { st.alone = /chưa có ai/i.test(e.message); } }
    st.busy = false; if (btn && btn.isConnected) X.busy(btn, false); paint();
  }

  /* ------------------------------------------------------------ vẽ */
  function pollHtml(p, isHome, more) {
    var m = p.meal, fam = m.circle === 'family', id = esc(p.id), tot = Math.max(1, m.o.reduce(function (s, o) { return s + o.who.length; }, 0));
    var h = '<div class="ag-poll" data-agp="' + id + '"><b class="ag-q">🍲 ' + L(m.m === 'tr' ? 'Trưa nay ăn gì?' : 'Tối nay ăn gì?') + '</b>';
    if (m.fin) {
      h += '<div class="ag-fin">' + esc(L('✅ Đã chốt: {x}', { x: name(m.fin) })) + (m.finBy ? '<small>' + esc(L('{x} chốt', { x: m.finBy })) + '</small>' : '') + '</div>';
      if (fam) {
        var need = ing(m.fin);
        if (need.length) h += '<p class="ag-need">' + esc(L('Cần mua: {x}', { x: need.join(', ') })) + '</p>';
        h += '<div class="ag-row"><button class="mx-btn sm" data-ag="buy">' + esc(!m.buy ? L('🧺 Tôi đi chợ') : m.buy.me ? L('🧺 Bạn đi chợ · Thôi') : L('🧺 {x} đi chợ', { x: m.buy.name })) + '</button>' +
          (isHome && need.length ? '<button class="mx-btn sm ghost" data-ag="shop">' + L('＋ Vào danh sách đi chợ') + '</button>' : '') + '<button class="mx-btn sm ghost" data-ag="open">' + L('Chọn lại') + '</button></div>';
      } else h += '<div class="ag-row"><button class="mx-btn sm ghost" data-ag="open">' + L('Chọn lại') + '</button></div>';
      return h + '</div>';
    }
    m.o.forEach(function (o, i) {
      var w = fam ? bad(o.x) : [];
      h += '<div class="ag-o' + (o.me ? ' on' : '') + '"><button class="ag-v" data-ag="vote" data-i="' + i + '" aria-pressed="' + !!o.me + '"><i style="width:' + Math.round(o.who.length / tot * 100) + '%"></i><span><b>' + esc(name(o.x)) + '</b><small>' + (o.who.length ? o.who.length + ' · ' + esc(o.who.join(', ')) : L('Chưa ai chọn')) + '</small>' +
        w.slice(0, 2).map(function (x) { return '<small class="ag-bad">' + esc(L('⚠️ {w} kiêng {i}', { w: x.w, i: x.i })) + '</small>'; }).join('') + '</span><em>' + (o.me ? L('✓ Đã chọn') : L('Chọn')) + '</em></button>' +
        '<button class="ag-f" data-ag="fin" data-i="' + i + '">' + L('Chốt') + '</button></div>';
    });
    if (more) h += '<div class="ag-row"><button class="mx-btn sm ghost" data-agc="open" data-m="' + m.m + '">' + L('＋ Thêm quán khác') + '</button></div>';
    return h + '</div>';
  }
  function skyHtml(p, w) {
    if (!p) return '';
    if (!w) return '';
    if (w.wait) return '<p class="ag-sky">' + L('Đang xem thời tiết…') + '</p>';
    return '<p class="ag-sky"><b>' + (w.rain ? '🌧️' : w.w === 'l' ? '🧣' : w.w === 'm' ? '🌤️' : '☀️') + ' ' + w.c + '°C' + (w.rain ? ', ' + L('có mưa') : '') + (w.live ? '' : ' (' + L('ước theo mùa') + ')') + '</b> ' +
      L(w.w === 'l' ? 'Trời lạnh, hợp món nóng, kho, hầm' : w.w === 'm' ? 'Trời mát, món nào cũng hợp' : 'Trời nóng, hợp món mát, canh chua, luộc') + (w.rain ? '. ' + L('Mưa thì thêm món nước, món cay ấm') : '') + '.' +
      (w.live ? ' <a href="https://www.met.no/en" target="_blank" rel="noopener">' + L('Dự báo: MET Norway') + '</a>' : '') + '</p>';
  }
  function placeHtml(p) {
    var by = {}; M.places.forEach(function (x) { (by[x.r] = by[x.r] || []).push(x); });
    return (p ? '' : '<p class="ag-ask">📍 ' + L('Chọn nơi đang ở để gợi ý đúng món, đúng thời tiết') + '</p>') + '<div class="ag-loc"><select id="agLoc" aria-label="' + L('Nơi đang ở') + '">' + (p ? '' : '<option value="">' + L('Nơi đang ở') + '</option>') +
      Object.keys(REG).filter(function (r) { return r !== 'x'; }).map(function (r) { return '<optgroup label="' + L(REG[r]) + '">' + by[r].map(function (x) { return '<option' + (p === x ? ' selected' : '') + '>' + esc(x.n) + '</option>'; }).join('') + '</optgroup>'; }).join('') + NOIO.groups(p ? p.n : '') + '</select>' +
      (p || !navigator.geolocation ? '' : '<button class="mx-btn sm ghost" data-ag="geo">' + L('📍 Dùng vị trí') + '</button>') + '</div>' + (p ? '' : '<p class="mut ag-tip">' + L('Vị trí chỉ dùng trên máy này để tìm nơi gần nhất, không gửi đi.') + '</p>');
  }
  function sugs() {
    var p = place(), w = weather(st.m);
    return suggest({ day: today(), m: st.m, reg: p ? p.r : '', mon: new Date().getMonth() + 1, w: w && w.w, rain: w && w.rain, n: st.n, home: home() });
  }
  function sugHtml(pl) {
    var list = sugs(), on = list.filter(function (x) { return !st.off[x]; }).length, log = !!A.token(), h = '';
    list.forEach(function (x, i) {
      var pick = log && !pl;
      h += '<div class="ag-s' + (pick && !st.off[x] ? ' on' : '') + '">' + (pick ? '<button data-ag="tog" data-i="' + i + '" aria-pressed="' + !st.off[x] + '"><i>' + (st.off[x] ? '' : '✓') + '</i><span>' + esc(name(x)) + '</span></button>' : '<span>' + esc(name(x)) + '</span>' +
        (log ? '<button class="mx-btn sm ghost" data-ag="sadd" data-i="' + i + '">' + L('＋ Thêm món này') + '</button>' : home() ? '<button class="mx-btn sm ghost" data-ag="menu" data-i="' + i + '">' + L('＋ Vào thực đơn') + '</button>' : '')) + '</div>';
    });
    var av = home() && C.mealAvoids();
    return h + (log && !pl ? '<p class="mut ag-tip">' + L('Bấm vào món để bỏ ra hoặc chọn lại.') + (av ? ' ' + L('Đã bỏ qua món có thứ người nhà đang kiêng.') : '') + '</p>' : '') +
      '<div class="ag-row">' + (log && !pl ? '<button class="mx-btn" data-ag="ask"' + (on ? '' : ' disabled') + '>' + L(home() ? '🗳️ Hỏi cả nhà {n} món này' : '🗳️ Hỏi cả nhóm {n} món này', { n: on }) + '</button>' : '') + '<button class="mx-btn ghost" data-ag="more">' + L('🔄 Món khác') + '</button></div>';
  }
  function shortOf(m) { return m.kind === 'voice' ? '🎤 ' + L('Tin nhắn thoại') : X.shortOf(m) || (m.image ? '📷 ' + L('Ảnh') : ''); }
  function chatHtml() {
    var ms = (st.mg === pickGroup() && st.msgs || []).filter(function (m) { return m.kind !== 'meal'; }).slice(-12);
    return ms.length ? ms.map(function (m) { return '<div class="ag-m' + (m.mine ? ' me' : '') + '">' + (m.mine || !m.from ? '' : '<b>' + esc(m.from.name) + '</b>') + '<span>' + esc(shortOf(m)) + '</span></div>'; }).join('') : '<p class="mut">' + L('Chưa có tin nào. Bạn mở lời trước nhé.') + '</p>';
  }
  function put(el, h) { if (el && el._h !== h) { el._h = h; el.innerHTML = h; return true; } return false; }

  function paint(force) {
    var b = $('#agBox'); if (!b) return;
    var p = place(), log = !!A.token(), pl = log ? poll() : null;
    if (!b._ok) {
      b._ok = true;
      b.innerHTML = '<div class="ag-tabs" role="tablist"></div><div class="ag-w"></div><div class="ag-g"></div><div class="ag-p"></div><div class="ag-add hhadd" hidden><input id="agNew" maxlength="100"><button class="btn" data-ag="add"></button></div>' +
        '<div class="ag-l"></div><div class="ag-c" hidden><h3></h3><div class="ag-th"></div><form class="hhadd" id="agSend"><input name="t" maxlength="1000" autocomplete="off"><button class="btn"></button></form><button class="lnk" data-ag="full"></button></div>';
      var f = $('#agSend', b), n = $('#agNew', b);
      f.t.value = st.draft; f.t.oninput = function () { st.draft = this.value; }; n.value = st.add; n.oninput = function () { st.add = this.value; };
      n.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); $('[data-ag=add]', b).click(); } };
      f.onsubmit = function (e) { e.preventDefault(); send(f); };
    }
    put($('.ag-tabs', b), ['tr', 't'].map(function (m) { return '<button role="tab" data-ag="slot" data-m="' + m + '" aria-selected="' + (st.m === m) + '" class="' + (st.m === m ? 'on' : '') + '">' + (m === 'tr' ? '☀️ ' + L('Trưa nay') : '🌙 ' + L('Tối nay')) + '</button>'; }).join(''));
    put($('.ag-w', b), placeHtml(p) + skyHtml(p, p ? weather(st.m) : null));
    var gs = (st.data && st.data.groups) || [], g = pickGroup();
    put($('.ag-g', b), log && gs.length > 1 ? '<label class="ag-gl">' + L('Hỏi nhóm nào') + ' <select id="agGr">' + (g ? '' : '<option value=""></option>') + gs.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === g ? ' selected' : '') + '>' + esc(x.name) + ' (' + L('{n} người', { n: x.members }) + ')</option>'; }).join('') + '</select></label>' : '');
    var add = $('.ag-add', b); add.hidden = !pl || !!pl.meal.fin; $('#agNew', b).placeholder = L('Thêm món khác'); $('[data-ag=add]', add).textContent = L('Thêm');
    var ph = '';
    if (!log) ph = '<div class="ag-login"><p>' + L(home() ? 'Đăng nhập để cả nhà cùng chọn món và chat ở đây.' : 'Đăng nhập để cả nhóm cùng chọn món và chat ở đây.') + '</p><button class="mx-btn sm" data-mx="login">' + L('Tạo tài khoản / Đăng nhập') + '</button></div>';
    else if (st.alone) ph = '<div class="ag-login"><p>' + L('Chưa có ai để hỏi. Bạn mời người thân vào vòng này trước nhé.') + '</p><button class="mx-btn sm" data-mx="people">' + L('🔗 Mời người thân') + '</button></div>';
    else if (!st.data) ph = '<p class="mut">' + (st.err ? esc(st.err) : L('Đang tải…')) + '</p>';
    if (pl) ph = pollHtml(pl, home());
    put($('.ag-p', b), ph);
    var lh = pl && pl.meal.fin ? '' : pl ? '<details class="ag-d"' + (st.det ? ' open' : '') + '><summary>' + L('Thêm món từ gợi ý') + '</summary>' + sugHtml(pl) + '</details>' : sugHtml(null);
    if (put($('.ag-l', b), lh)) { var d = $('.ag-d', b); if (d) d.ontoggle = function () { st.det = d.open; }; }
    var c = $('.ag-c', b); c.hidden = !log || !st.data || !!st.alone;
    $('h3', c).textContent = L('💬 Bàn nhau ở đây'); $('#agSend', c).t.placeholder = L('Nhắn cho cả nhóm…'); $('#agSend .btn', c).textContent = L('Gửi');
    var full = $('[data-ag=full]', c); full.textContent = L('Mở khung chat đầy đủ'); full.hidden = !g;
    var th = $('.ag-th', c); if (put(th, chatHtml())) th.scrollTop = th.scrollHeight;
  }

  /* ------------------------------------------------------------ bấm nút */
  function act(id, body) { return A.post('/meals/' + id, body); }
  function rerender() { var a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && $('#main').contains(a)) return; if (Y.view === 'meal') Y.render(); }
  async function send(f) {
    var v = f.t.value.trim(); if (!v) return;
    await run($('.btn', f), async function () {
      var g = pickGroup();
      if (!g) { g = (await A.post('/meals/group', { circle: st.c, fid: fid() || undefined })).id; st.gid = g; st.alone = false; }
      var r = await A.post('/groups/' + g + '/messages', { text: v });
      f.t.value = ''; st.draft = ''; seq++; st.msgs = r.messages; st.mg = g;
      if (!st.data.groups.some(function (x) { return x.id === g; })) await load();
    });
    if (f.isConnected) f.t.focus();
  }
  function findPoll(id) { return ((st.data && st.data.polls) || []).concat(X.chatMsgs()).filter(function (p) { return p.id === id && p.meal; })[0]; }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-ag]'); if (!el) return;
    var k = el.dataset.ag, i = +el.dataset.i, card = el.closest('[data-agp]');
    if (card) {
      var p = findPoll(card.dataset.agp); if (!p) return; var o = p.meal.o[i], fam = p.meal.circle === 'family';
      if (k === 'shop') { toast(L(C.mealShop(p.meal.fin, ing(p.meal.fin)) ? 'Đã thêm vào danh sách đi chợ' : 'Danh sách đi chợ đã có đủ rồi')); rerender(); return; }
      run(el, async function () {
        var r = await act(p.id, { op: k, x: o ? o.x : undefined });
        if (fam && k === 'fin') C.mealSet(p.meal.m, o.x);
        if (fam && k === 'open') C.mealUnset(p.meal.m, p.meal.fin);
        if (p.meal.circle === st.c) took(r); else X.reloadChat();
        if (fam && (k === 'fin' || k === 'open')) rerender();
      });
      return;
    }
    if (k === 'slot') { st.m = el.dataset.m; st.n = 0; st.off = {}; paint(); }
    else if (k === 'more') { st.n++; st.off = {}; paint(); }
    else if (k === 'tog') { var x = sugs()[i]; if (st.off[x]) delete st.off[x]; else st.off[x] = 1; paint(); }
    else if (k === 'geo') {
      X.geo(function (g) { setPlace(near(g.coords.latitude, g.coords.longitude).n); });
    }
    else if (k === 'menu') { C.mealSet(st.m, sugs()[i]); toast(L('Đã đưa vào thực đơn')); rerender(); }
    else if (k === 'full') { var g = pickGroup(); if (g) X.openGroup(g); }
    else if (k === 'ask') {
      var xs = sugs().filter(function (x) { return !st.off[x]; }); if (!xs.length) return toast(L('Bạn giữ lại ít nhất một món nhé'));
      run(el, async function () {
        var g = pickGroup(), r = await A.post('/meals', { circle: st.c, groupId: g || undefined, fid: g ? undefined : fid() || undefined, d: today(), m: st.m, o: xs });
        st.alone = false; took(r); toast(L('Đã gửi, mọi người sẽ thấy ngay'));
      });
    }
    else if (k === 'sadd' || k === 'add') {
      var n = $('#agNew'), v = k === 'add' ? n.value.trim() : sugs()[i], pl = poll(); if (!pl) return; if (!v) return n.focus();
      run(el, async function () { took(await act(pl.id, { op: 'add', x: v })); if (k === 'add') { st.add = ''; if ($('#agNew')) $('#agNew').value = ''; } });
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'agLoc' && e.target.value) { setPlace(e.target.value); e.target.blur(); }
    if (e.target.id === 'agGr' && e.target.value) { st.gid = e.target.value; localStorage.setItem(gkey(), st.gid); st.msgs = null; e.target.blur(); paint(); load(); }
  });

  /* ------------------------------------------------------------ màn của Bạn bè, Đồng nghiệp */
  Y.V.angi = function () {
    /* một màn cho cả hai: chọn hỏi bạn bè hay đồng nghiệp, nhớ lần chọn trước */
    var a = Y.arg === 'w' || Y.arg === 'b' ? Y.arg : localStorage.getItem('ag-ai') === 'w' ? 'w' : 'b'; localStorage.setItem('ag-ai', a);
    return '<h1>🍜 ' + Y.t('rt_eat') + '</h1><div class="ag-tabs" role="group">' + ['b', 'w'].map(function (k) { return '<button data-go="angi" data-arg="' + k + '" aria-pressed="' + (k === a) + '"' + (k === a ? ' class="on"' : '') + '>' + (k === 'b' ? '💛 ' + L('Bạn bè') : '👔 ' + L('Đồng nghiệp')) + '</button>'; }).join('') + '</div><p class="mut">' + L('Cả nhóm cùng chọn món, không cần hỏi từng người.') + '</p><section class="mlbox" id="agBox" data-c="' + (a === 'w' ? 'colleagues' : 'friends') + '"></section>' +
      '<div class="ag-row"><button class="lnk" data-go="picker">' + L('🎡 Quay ngẫu nhiên') + '</button><button class="lnk" data-qkopen>' + L('⚡ Hỏi nhanh bằng link') + '</button></div>';
  };

  /* Màn vừa vẽ có ô trống #agBox thì điền vào; màn khác thì dừng */
  function mount() {
    var b = $('#agBox'); if (!b || b._ok) return;
    var c = b.dataset.c;
    if (st.c !== c) { st = { c: c, m: new Date().getHours() < 13 || c === 'colleagues' && new Date().getHours() < 15 ? 'tr' : 't', n: 0, off: {}, data: null, err: '', busy: false, msgs: null, gid: null, draft: '', add: '' }; }
    paint(); if (Date.now() - (st.at || 0) > 1500) { st.at = Date.now(); load(); }
  }
  new MutationObserver(mount).observe(document.body, { childList: true, subtree: true });
  addEventListener('mxlive', function (e) { var d = e.detail || {}; if ($('#agBox') && d.type === 'group') { clearTimeout(tick); tick = setTimeout(load, 250); } });
  setInterval(function () { if ($('#agBox') && document.visibilityState === 'visible' && !X.live()) load(); }, 15000);
  document.addEventListener('visibilitychange', function () { if ($('#agBox') && document.visibilityState === 'visible') load(); });
  A.on(function () { st.c = null; var b = $('#agBox'); if (b) { b._ok = false; b.innerHTML = ''; mount(); } });

  /* ------------------------------------------------------------ chọn quán ngay trong khung chat nhóm bạn, nhóm đồng nghiệp (người dùng yêu cầu 24/12/2026):
     bấm nút trên ô nhắn tin, gõ tên quán hoặc lấy món gợi ý, gửi; bình chọn, thêm quán, chốt đều ở trong tin đó */
  function chat(bb, gid, circle) {
    var w = $('.mx-sendw', bb); if (!w) return;
    w.insertAdjacentHTML('afterbegin', '<div class="ag-pk" hidden></div><button type="button" class="ag-pb" data-agc="open">🍜 ' + L('Chọn quán') + '</button>');
    var box = $('.ag-pk', w), btn = $('.ag-pb', w), m = 't', n = 0, sel = [];
    function live() { return X.chatMsgs().filter(function (p) { return p.meal && !p.meal.fin && p.meal.circle === circle && p.meal.d === today() && p.meal.m === m; })[0]; }
    function sug() {
      var p = place(), s = p ? weather(m) : null, had = (live() ? live().meal.o.map(function (o) { return low(o.x); }) : []).concat(sel.map(low));
      return suggest({ day: today(), m: m, reg: p ? p.r : '', mon: new Date().getMonth() + 1, w: s && s.w, rain: s && s.rain, n: n, home: false }).filter(function (x) { return had.indexOf(low(x)) < 0; }).slice(0, 4);
    }
    function draw() {
      var v = $('input', box) ? $('input', box).value : '', s = sug();
      box.innerHTML = '<div class="ag-ph"><b>' + L('Rủ nhau đi ăn ở đâu?') + '</b><button type="button" data-agc="shut" aria-label="' + L('Đóng') + '">✕</button></div>' +
        '<div class="ag-tabs">' + ['tr', 't'].map(function (k) { return '<button type="button" data-agc="slot" data-m="' + k + '" aria-pressed="' + (m === k) + '"' + (m === k ? ' class="on"' : '') + '>' + (k === 'tr' ? '☀️ ' + L('Trưa nay') : '🌙 ' + L('Tối nay')) + '</button>'; }).join('') + '</div>' +
        '<form class="ag-pf"><input maxlength="100" autocomplete="off" aria-label="' + L('Tên quán hoặc món') + '" placeholder="' + L('Tên quán hoặc món') + '"><button class="mx-btn sm ghost">' + L('Thêm') + '</button></form>' +
        (sel.length ? '<div class="ag-pc">' + sel.map(function (x, i) { return '<button type="button" class="on" data-agc="del" data-i="' + i + '" aria-label="' + esc(L('Bỏ {x}', { x: name(x) })) + '">' + esc(name(x)) + ' ✕</button>'; }).join('') + '</div>' : '') +
        '<p class="ag-tip">' + L('Gợi ý món, bấm để thêm:') + '</p><div class="ag-pc">' + s.map(function (x) { return '<button type="button" data-agc="add" data-x="' + esc(x) + '">＋ ' + esc(name(x)) + '</button>'; }).join('') + '<button type="button" data-agc="more">' + L('🔄 Món khác') + '</button></div>' +
        '<button type="button" class="mx-btn" data-agc="ask">🗳️ ' + L(live() ? 'Thêm vào bình chọn' : 'Hỏi cả nhóm') + '</button>';
      $('input', box).value = v;
    }
    function take(x) { x = String(x).replace(/\s+/g, ' ').trim(); if (x && !sel.some(function (y) { return low(y) === low(x); }) && sel.length < 12) sel.push(x); }
    function typed() { var i = $('input', box); take(i.value); i.value = ''; }
    function shut() { box.hidden = true; btn.hidden = false; sel = []; box.innerHTML = ''; }
    box.addEventListener('submit', function (e) { e.preventDefault(); e.stopPropagation(); typed(); draw(); $('input', box).focus(); });
    bb.addEventListener('click', async function (e) {
      var el = e.target.closest('[data-agc]'); if (!el) return; var k = el.dataset.agc;
      if (k === 'shut') return shut();
      if (k === 'open') { m = el.dataset.m || (new Date().getHours() < 13 ? 'tr' : 't'); box.hidden = false; btn.hidden = true; return draw(); } /* không tự mở bàn phím, kẻo che mất gợi ý */
      if (k === 'slot') m = el.dataset.m;
      else if (k === 'more') n++;
      else if (k === 'add') take(el.dataset.x);
      else if (k === 'del') sel.splice(+el.dataset.i, 1);
      else if (k === 'ask') {
        typed(); if (!sel.length) { toast(L('Bạn thêm ít nhất một quán hoặc món nhé')); return $('input', box).focus(); }
        var old = live(); X.busy(el, true);
        try {
          await A.post('/meals', { circle: circle, groupId: gid, d: today(), m: m, o: sel });
          shut(); await X.reloadChat(); toast(L(old ? 'Đã thêm vào bình chọn' : 'Đã gửi, mọi người sẽ thấy ngay'));
          var c = old && $('[data-agp="' + old.id + '"]', bb); if (c) c.scrollIntoView({ block: 'center' });
        } catch (x) { toast(x.message); if (el.isConnected) { X.busy(el, false); draw(); } }
        return;
      }
      draw();
    });
  }

  window.ANGI = { card: function (m) { return pollHtml(m, false, m.meal.circle !== 'family' && m.meal.d === today()); }, chat: chat, ing: ing, suggest: suggest };
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.ag-tabs{display:flex;gap:8px;margin-bottom:10px}.ag-tabs button{flex:1;min-height:48px;border:1.5px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);font-size:17px;font-weight:700;cursor:pointer}.ag-tabs .on{background:var(--co);border-color:var(--co);color:#fff}' +
    '.ag-ask{font-weight:700;margin:4px 0 6px}.ag-loc{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ag-loc select,.ag-gl select{flex:1 1 170px;min-width:0;max-width:100%;min-height:44px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font-size:16px;padding:0 10px}' +
    '.ag-sky{margin:10px 0;line-height:1.45;font-size:16px}.ag-sky a{font-size:12px;color:var(--mut)}.ag-tip{font-size:13.5px;margin:6px 0}.ag-gl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0;font-size:15px}' +
    '.ag-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 2px}.ag-login{background:var(--bg);border-radius:14px;padding:10px 12px;margin:10px 0}.ag-login p{margin:0 0 8px}' +
    '.ag-s{display:flex;align-items:center;gap:8px;border:1.5px solid var(--line);border-radius:14px;margin:8px 0;background:var(--bg);font-size:17px;line-height:1.35;overflow:hidden}.ag-s>span{flex:1;padding:10px 12px}.ag-s>.mx-btn{margin:6px 8px 6px 0;flex:none}' +
    '.ag-s>button[data-ag=tog]{display:flex;width:100%;gap:10px;align-items:center;text-align:left;border:0;background:none;color:inherit;font:inherit;padding:11px 12px;min-height:48px;cursor:pointer}.ag-s i{flex:none;width:24px;height:24px;border:2px solid var(--line);border-radius:7px;font-style:normal;display:grid;place-items:center;font-size:15px}.ag-s.on{border-color:var(--co)}.ag-s.on i{background:var(--co);border-color:var(--co);color:#fff}' +
    '.ag-poll{margin:10px 0;text-align:left}.ag-q{display:block;font-size:18px;margin-bottom:6px}.ag-o{display:flex;gap:6px;margin:7px 0}.ag-v{position:relative;flex:1;min-width:0;display:flex;align-items:center;gap:8px;text-align:left;border:1.5px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);padding:9px 12px;min-height:52px;font:inherit;cursor:pointer;overflow:hidden}' +
    '.ag-v>i{position:absolute;inset:0 auto 0 0;background:var(--co);opacity:.13}.ag-v>span{position:relative;flex:1;min-width:0}.ag-v b{display:block;font-size:16.5px;line-height:1.3}.ag-v small{display:block;font-size:13px;opacity:.75}.ag-v .ag-bad{color:#a3261a;opacity:1;font-weight:700}.ag-v em{position:relative;flex:none;font-style:normal;font-size:14px;font-weight:700;color:var(--cot)}.ag-o.on .ag-v{border-color:var(--co)}' +
    '.ag-f{flex:none;border:1.5px solid var(--line);border-radius:14px;background:var(--bg2);color:var(--ink);padding:0 12px;font-size:15px;font-weight:700;cursor:pointer}.ag-fin{background:#e6f3ea;color:#1f5a33;border-radius:14px;padding:10px 12px;font-size:17px;font-weight:700}.ag-fin small{display:block;font-weight:500;font-size:13px}.ag-need{margin:8px 0;line-height:1.45}' +
    '.ag-d summary{cursor:pointer;padding:10px 0;font-weight:700;color:var(--cot)}.ag-c{border-top:1px solid var(--line);margin-top:14px;padding-top:4px}.ag-c h3{margin:8px 0}.ag-th{max-height:260px;overflow:auto;display:flex;flex-direction:column;gap:6px}.ag-m{align-self:flex-start;max-width:85%;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:7px 11px;font-size:16px;overflow-wrap:anywhere}.ag-m b{display:block;font-size:12.5px;color:var(--mut)}.ag-m.me{align-self:flex-end;background:var(--co);border-color:var(--co);color:#fff}' +
    '.ag-c[hidden],.ag-add[hidden],.ag-pb[hidden],.ag-pk[hidden]{display:none}.ag-pb{align-self:flex-start;border:1.5px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:99px;min-height:44px;padding:0 16px;font:inherit;font-size:16px;font-weight:700;cursor:pointer}.ag-pk{background:var(--bg2);border-radius:16px;padding:10px 12px 12px;max-height:56vh;overflow:auto}.ag-pk>.mx-btn{width:100%;margin:10px 0 0}.ag-ph{display:flex;align-items:center;justify-content:space-between;font-size:17px;margin-bottom:6px}.ag-ph button{border:0;background:none;color:var(--ink);width:44px;height:44px;margin:-6px -8px -6px 0;font-size:18px;cursor:pointer}.ag-pk .ag-tabs button{min-height:44px;font-size:16px}.ag-pf{display:flex;gap:8px}.ag-pf input{flex:1;min-width:0;background:var(--bg)}.ag-pc{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.ag-pc button{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;min-height:44px;padding:4px 14px;font:inherit;font-size:15px;text-align:left;cursor:pointer;max-width:100%;overflow-wrap:anywhere}.ag-pc .on{background:var(--pri);border-color:var(--pri);color:var(--prit)}.mx-bub.k-meal{max-width:96%;width:96%;background:var(--bg2);color:var(--ink);border:1px solid var(--line)}.k-meal .ag-row .mx-btn{margin-top:0}body:has(#agBox) #mxFab{display:none}.k-meal .ag-v,.k-meal .ag-f{background:var(--bg);color:var(--ink)}</style>');
  mount();
})();
