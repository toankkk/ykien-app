/* Đưa các mục trước đây chỉ nằm trên máy lên tài khoản, để đổi máy vẫn còn (người dùng 29/12):
   Sơ đồ bạn thân, nhóm Đồng nghiệp, Ước mơ của tôi, sức khỏe mỗi ngày, hồ sơ sở thích, lời chúc, ghi chép nhà khi chưa có nhóm…
   Mỗi thứ nhỏ là một mục có mã riêng (bf/<người>, sm/<ước mơ>…), nên hai máy sửa hai người khác nhau không đè lên nhau.
   Máy chủ: POST /social/keep/sync, mã hóa, chỉ chính mình đọc được.

   Bản gương 'yk-lt:<id tài khoản>' = { since, h: { mã: [dấu nội dung | 0 đã xóa, giờ sửa] }, cho: { mã: nội dung chưa gửi | null } }.
   Nội dung thật vẫn nằm trong S như cũ. S.ltU là tài khoản mà S đang chứa.
   Trang có thể mở ở hai khung cùng lúc, nên chỉ coi là "đã xóa" khi chính khung này từng thấy mục đó. */
(function () {
  'use strict';
  var A = window.MXHAPI, Y = window.YK, K = window.YKC;
  if (!A || !Y || !K) return;
  var OK = /^[a-z]{2}(\/[A-Za-z0-9_.:@+-]{1,60}){1,2}$/, MAX = 390000, PART = 700000;

  function arr(x) { return Array.isArray(x) ? x : []; }
  function some(x) { return x && typeof x === 'object' && Object.keys(x).length ? x : undefined; }
  function without(o, k) { var r = Object.assign({}, o); k.forEach(function (z) { delete r[z]; }); return r; }
  function alone() { var F = K.FM(); return !F.fid && F.cl !== 2; }
  var DAY = { w: 0, sl: null, wk: 0, ck: null, med: {} };

  /* ------------------------------------------------------------ S -> các mục */
  function flat() {
    var S = Y.S, o = {}, s = S.self || {}, u = S.user || {}, p = S.pf, F = K.FM();
    function put(k, v) { if (v !== undefined && v !== null && OK.test(k)) o[k] = v; }
    function list(pre, l) { arr(l).forEach(function (x) { if (x && x.id && !x.demo) put(pre + x.id, x); }); }
    function groups(pre, m) { Object.keys(m || {}).forEach(function (g) { list(pre + g + '/', m[g]); }); }
    arr(S.bf && S.bf.list).forEach(function (f) { if (!f.id || f.demo) return; put('bf/' + f.id, without(f, ['mem'])); list('bm/' + f.id + '/', f.mem); });
    arr(S.co && S.co.teams).forEach(function (t) { if (!t.id || t.demo) return; put('ct/' + t.id, without(t, ['items', 'cl'])); list('ci/' + t.id + '/', t.items); });
    list('sm/', s.dreams); list('pl/', arr(S.polls).filter(function (x) { return x.owner === 'me'; })); list('qa/', arr(S.qa).filter(function (x) { return x.owner === 'me'; }));
    Object.keys(s.days || {}).forEach(function (d) {
      var x = s.days[d], v = {}; Object.keys(DAY).forEach(function (k) { if (x[k] && JSON.stringify(x[k]) !== '{}') v[k] = x[k]; }); put('sd/' + d, some(v));
    });
    put('sa/meds', some(s.meds)); put('sa/goals', some(s.goals)); put('sa/drrv', some(s.drrv)); if (s.wg && s.wg !== 8) put('sa/wg', s.wg);
    if (p && (p.bd || p.so || p.st || p.sd || p.mo || arr(p.cons).length)) put('sa/pf', p);
    put('sa/pfMine', some(S.pfMine));
    if (u.city !== 'bn' || u.gender !== 'f' || u.age !== 27) put('sa/user', { city: u.city, gender: u.gender, age: u.age });
    put('sa/shop', some(S.shop && S.shop.saved));
    groups('ws/', S.wish);
    groups('jp/', without(S.jr && S.jr.p || {}, F.fid ? ['f:' + F.fid] : []));
    if (S.ct) { list('cp/', S.ct.posts); ['pin', 'thx', 'sv', 'hide', 'sub'].forEach(function (k) { put('cc/' + k, some(S.ct[k])); }); }
    if (S.wdp) { groups('wp/', S.wdp.p); ['hide', 'thx'].forEach(function (k) { put('wc/' + k, some(S.wdp[k])); }); }
    if (S.tg) { list('th/', S.tg.ch); ['sm', 'th', 'hid', 'mo', 'inb'].forEach(function (k) { put('tg/' + k, some(S.tg[k])); }); if (S.tg.city !== 'hn') put('tg/city', S.tg.city); }
    /* Ghi chép nhà khi chưa có nhóm Gia đình. Có nhóm rồi thì nằm trong nhóm, mục ở đây tự xóa */
    if (alone()) Object.keys(F).forEach(function (k) { if (Array.isArray(F[k]) && ['members', 'log', 'albPics'].indexOf(k) < 0) put('fm/' + k, some(F[k].filter(function (x) { return !x || !x.demo; }))); });
    return o;
  }

  /* ------------------------------------------------------------ một mục -> S (v = null: xóa) */
  function inList(l, id, v) { var i = l.findIndex(function (x) { return x && x.id === id; }); if (v === null) { if (i >= 0) l.splice(i, 1); } else if (i < 0) l.push(v); else l[i] = v; }
  function sub(o, k, d) { return o[k] || (o[k] = d); }
  function same(o, k, v, d) { if (v === null) o[k] = d; else o[k] = v; }
  function apply(k, v) {
    var S = Y.S, p = k.split('/'), t = p[0], a = p[1], b = p[2], s = Y.SF(), old;
    if (t === 'bf' || t === 'ct') {
      var l = t === 'bf' ? sub(sub(S, 'bf', { list: [], seeded: 1, clean6: 1 }), 'list', []) : sub(sub(S, 'co', { teams: [], cur: null }), 'teams', []), kid = t === 'bf' ? 'mem' : 'items';
      old = l.filter(function (x) { return x.id === a; })[0];
      if (v) { v = Object.assign({}, v); v[kid] = old && old[kid] || []; if (t === 'ct') v.cl = old && old.cl || 0; }
      return inList(l, a, v);
    }
    if (t === 'bm' || t === 'ci') {
      old = arr(t === 'bm' ? S.bf && S.bf.list : S.co && S.co.teams).filter(function (x) { return x.id === a; })[0];
      return old && inList(sub(old, t === 'bm' ? 'mem' : 'items', []), b, v);
    }
    if (t === 'sm') return inList(sub(s, 'dreams', []), a, v);
    if (t === 'pl' || t === 'qa') return inList(sub(S, t === 'pl' ? 'polls' : 'qa', []), a, v);
    if (t === 'sd') { var d = s.days[a]; if (!d) { if (!v) return; d = s.days[a] = { mood: null, gr: '' }; } Object.keys(DAY).forEach(function (z) { d[z] = v && v[z] !== undefined ? v[z] : z === 'med' ? {} : DAY[z]; }); return; }
    if (t === 'sa') {
      if (a === 'meds' || a === 'goals') return same(s, a, v, []);
      if (a === 'drrv') return same(s, a, v, {});
      if (a === 'wg') return same(s, a, v, 8);
      if (a === 'pf') { if (v) S.pf = v; else delete S.pf; return; }
      if (a === 'pfMine') return same(S, a, v, []);
      if (a === 'user') { if (v) Object.assign(S.user, { city: v.city, gender: v.gender, age: v.age }); return; }
      if (a === 'shop') return same(sub(S, 'shop', {}), 'saved', v, []);
      return;
    }
    if (t === 'ws') return inList(sub(sub(S, 'wish', {}), a, []), b, v);
    if (t === 'jp') return inList(sub(K.JR().p, a, []), b, v);
    var CT = { pin: [], posts: [], thx: {}, sv: {}, hide: {}, rep: {}, seen: {}, sub: {} }, WD = { p: {}, hide: {}, thx: {}, tab: 'how', seed: {} }, TG = { city: 'hn', sm: [], th: {}, hid: {}, ch: [], mo: [], inb: {}, ff: 0 };
    if (t === 'cp') return inList(sub(S, 'ct', CT).posts, a, v);
    if (t === 'cc' && a in CT) return same(sub(S, 'ct', CT), a, v, CT[a]);
    if (t === 'wp') return inList(sub(sub(S, 'wdp', WD).p, a, []), b, v);
    if (t === 'wc' && a in WD) return same(sub(S, 'wdp', WD), a, v, WD[a]);
    if (t === 'th') return inList(sub(S, 'tg', TG).ch, a, v);
    if (t === 'tg' && a in TG) return same(sub(S, 'tg', TG), a, v, TG[a]);
    if (t === 'fm' && alone() && ['members', 'log', 'albPics'].indexOf(a) < 0 && (v === null || Array.isArray(v))) return same(K.FM(), a, v, []);
  }
  /* Người và nhóm phải có trước kỷ niệm, việc của họ */
  function order(l) { function n(x) { return /^(bm|ci)\//.test(x) ? 1 : 0; } return l.sort(function (a, b) { return n(a) - n(b); }); }

  /* ------------------------------------------------------------ bản gương */
  function hash(v) { var s = JSON.stringify(v), a = 0xdeadbeef, b = 0x41c6ce57; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + s.length.toString(36); }
  function uid() { var u = A.token() && A.user(); return u ? u.id : null; }
  function key(u) { return 'yk-lt:' + u; }
  function read(u) { var r = null; try { r = JSON.parse(localStorage.getItem(key(u))); } catch (e) { /* hỏng thì lấy lại từ máy chủ */ } return r && r.h && r.cho ? r : { since: 0, h: {}, cho: {} }; }
  function write(u, r) { try { localStorage.setItem(key(u), JSON.stringify(r)); return true; } catch (e) { return false; } }
  function waiting(r) { return Object.keys(r.cho).length > 0; }

  var cur = null, last = {}, quiet = false; /* cur: tài khoản khung này đang theo; last: dấu các mục khung này đang thấy */
  function hashes() { var o = flat(), h = {}; Object.keys(o).forEach(function (k) { h[k] = hash(o[k]); }); return { o: o, h: h }; }
  function keep() { quiet = true; try { Y.save(); } finally { quiet = false; } }
  /* Bản chép của nhóm Gia đình cũng bỏ: nhóm nằm trên máy chủ, đăng nhập lại là gia-dinh-chung.js tự tìm về */
  function wipe() {
    order(Object.keys(flat())).reverse().forEach(function (k) { apply(k, null); });
    var S = Y.S, F = K.FM(); if (F.fid && F.cl === 2) { if (S.jr && S.jr.p) delete S.jr.p['f:' + F.fid]; delete S.fam; }
  }

  /* Ghi các mục vừa đổi trên màn vào bản gương */
  function collect() {
    var u = uid(); if (!u || cur !== u) return false;
    if (Y.S.ltU !== u) { open(u); return true; } /* S vừa bị thay cả cụm (khôi phục dữ liệu): lấy lại từ máy chủ, không coi là xóa */
    var x = hashes(), edit = [], r;
    Object.keys(x.h).forEach(function (k) { if (last[k] !== x.h[k]) edit.push(k); });
    Object.keys(last).forEach(function (k) { if (!(k in x.h)) edit.push(k); });
    last = x.h; if (!edit.length) return false;
    r = read(u);
    edit.forEach(function (k) {
      var v = k in x.o ? x.o[k] : null; if (v !== null && JSON.stringify(v).length > MAX) return;
      r.h[k] = [v === null ? 0 : x.h[k], Math.max(Date.now(), (r.h[k] ? r.h[k][1] : 0) + 1)]; r.cho[k] = v;
    });
    write(u, r); return true;
  }

  /* Bắt đầu theo một tài khoản: S của người khác thì dọn; mục chưa gửi thì đặt lại; S thiếu mục nào thì tải lại hết */
  function open(u) {
    var S = Y.S, r = read(u), mine = S.ltU === u, full = !mine;
    if (S.ltU && !mine) wipe();
    order(Object.keys(r.cho)).forEach(function (k) { apply(k, r.cho[k]); });
    var x = hashes();
    if (mine) {
      Object.keys(r.h).forEach(function (k) { if (r.h[k][0] === 0) { if (k in x.h) apply(k, null); } else if (x.h[k] !== r.h[k][0]) full = true; });
      Object.keys(x.h).forEach(function (k) { if (!r.h[k]) full = true; });
    }
    if (full) { r.since = 0; write(u, r); }
    S.ltU = u; cur = u; last = hashes().h; keep(); sync();
  }

  var busy = false, again = false, syncAt = 0, retry = 0, wait = 0, soon = 0;
  function send() { clearTimeout(soon); soon = setTimeout(sync, 800); }
  function typing() { var a = document.activeElement, m = document.getElementById('modal'); return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || m && m.classList.contains('on'); }
  async function sync() {
    var u = uid(); if (!u || cur !== u) return;
    if (busy) { again = true; return; }
    busy = true; clearTimeout(retry); syncAt = Date.now();
    try {
      do {
        again = false; collect();
        var r = read(u), first = !r.since, sent = {}, items = [], n = 0;
        /* Lần đầu trên máy này: lấy về trước, rồi mới gửi phần máy chủ chưa có */
        order(Object.keys(r.cho)).some(function (k) { var z = JSON.stringify(r.cho[k]).length; if (items.length >= 400 || items.length && n + z > PART) return true; n += z; sent[k] = r.h[k][1]; items.push({ id: k, v: r.cho[k], at: r.h[k][1] }); });
        var res = await A.post('/keep/sync', { since: Math.max(0, r.since - 5000), items: items });
        if (uid() !== u || cur !== u) return;
        collect(); r = read(u); /* trong lúc chờ có thể vừa ghi thêm */
        Object.keys(sent).forEach(function (k) { if (r.h[k] && r.h[k][1] === sent[k]) delete r.cho[k]; });
        var got = {}, hit = false;
        res.items.forEach(function (x) { if (k0(r, x) || !OK.test(x.id)) return; got[x.id] = x; });
        order(Object.keys(got)).forEach(function (k) { var x = got[k]; if (x.v === null ? k in last : last[k] !== hash(x.v)) { apply(k, x.v); hit = true; } delete r.cho[k]; r.h[k] = [x.v === null ? 0 : hash(x.v), x.at]; });
        var now = hashes();
        Object.keys(got).forEach(function (k) { if (k in now.h && r.h[k][0]) r.h[k][0] = now.h[k]; });
        if (first) Object.keys(now.h).forEach(function (k) { if (!r.h[k] && JSON.stringify(now.o[k]).length <= MAX) { r.h[k] = [now.h[k], Date.now()]; r.cho[k] = now.o[k]; } });
        last = now.h; r.since = res.now; write(u, r); wait = 0;
        if (hit) { keep(); if (!typing()) Y.render(); }
      } while (again || waiting(read(u)));
    } catch (e) {
      /* Máy chủ ngủ, mất mạng: thử lại thưa dần. Lỗi khác thì chờ lần mở sau */
      if (e.net || e.status >= 500) { wait = Math.min(300000, wait ? wait * 2 : 15000); retry = setTimeout(sync, wait); }
      else if (!e.status) console.warn('luu', e);
    } finally { busy = false; }
  }
  /* Mục trên máy mới hơn hoặc đã có thì bỏ qua. Tải lại hết (since = 0) thì chỉ mục chưa gửi mới được giữ */
  function k0(r, x) { var o = r.h[x.id]; return o && (x.id in r.cho ? o[1] >= x.at : r.since && o[1] >= x.at); }

  function owner() {
    var u = uid(), was = Y.S.ltU; if (u) { if (cur !== u) open(u); return; }
    if (!was) { cur = null; return; }
    /* Đăng xuất: dọn khỏi máy để người dùng chung không đọc được. Phần chưa gửi còn trong bản gương, lần sau đăng nhập gửi tiếp */
    cur = null; last = {}; clearTimeout(soon); clearTimeout(retry);
    if (!waiting(read(was))) localStorage.removeItem(key(was));
    wipe(); delete Y.S.ltU; keep(); Y.render();
  }

  var saved = window.YKsaved, t = 0;
  window.YKsaved = function () { if (saved) saved(); if (quiet || !cur) return; clearTimeout(t); t = setTimeout(function () { if (collect()) send(); }, 300); };
  addEventListener('pagehide', function () { collect(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (collect()) sync(); } else if (Date.now() - syncAt > 60000) sync(); });
  addEventListener('mxh-online', sync);
  A.on(owner); owner();
  /* Xóa tài khoản: bỏ luôn phần chưa gửi */
  function forget() { var u = uid(); if (u) localStorage.removeItem(key(u)); cur = null; }
  window.LUU = { sync: sync, flat: flat, forget: forget };
})();
