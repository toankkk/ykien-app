/* Dữ liệu chung của nhóm gia đình, lưu trên máy chủ Nhanh và Đúng (/v1/social/fam).
   App Zoyume có sẵn lớp CLOUD với 7 hàm kiểu Firestore (init, get, set, add, del, watchDoc, watch).
   File này là "máy chủ riêng" thay cho Firebase: khi đã đăng nhập tài khoản Zoyume, mọi đường dẫn families/...
   (Lịch gia đình, Quy tắc nhà mình, Cùng chăm con, Bữa ăn nhà mình, Nhật ký yêu thương, nhóm Bố mẹ - con…)
   đi lên máy chủ để cả nhà cùng xem, cùng ghi. Đường dẫn khác (asks, clans, teams…) vẫn lưu trên máy như cũ.
   Thay đổi đến nhanh nhờ sự kiện 'mxh' {type:'fam'} qua Socket.IO; không có thì tự hỏi lại 20 giây/lần. */
(function () {
  var A = window.MXHAPI, Y = window.YKC;
  if (!A || !Y) return;
  var CLOUD = Y.CLOUD, cBoot = Y.cBoot, FM = Y.FM, JR = Y.JR, fApply = Y.fApply, cP = Y.cP, save = Y.save, fWatch = Y.fWatch,
    render = Y.render, pfName = Y.pfName, fDay = Y.fDay, jrfUp = Y.jrfUp;
  /* Đang nối trực tiếp thì máy chủ tự báo khi nhà có thay đổi (sự kiện ykfam), chỉ hỏi lại thưa để phòng sót */
  function live() { return !!(window.MXH && window.MXH.live && window.MXH.live()); }
  var POLL = 20000, POLL_LIVE = 300000, LOCAL = new Error('local');
  var fams = {}, watchers = [], nextW = 1;

  function fidOf(p) { var s = String(p).split('/'); return s[0] === 'families' && s[1] ? s[1] : null; }
  function parent(p) { return p.slice(0, p.lastIndexOf('/')); }
  function fam(fid) {
    return fams[fid] || (fams[fid] = { at: 0, docs: new Map(), ready: false, busy: false, again: false, t: 0, err: 0 });
  }
  function cmp(a, op, b) {
    switch (op) {
      case '==': return a === b; case '!=': return a !== b;
      case '>': return a > b; case '>=': return a >= b; case '<': return a < b; case '<=': return a <= b;
      case 'in': return Array.isArray(b) && b.indexOf(a) >= 0;
      case 'array-contains': return Array.isArray(a) && a.indexOf(b) >= 0;
    }
    return true;
  }
  function listOf(w) {
    var f = fam(w.fid), out = [];
    f.docs.forEach(function (d, p) { if (parent(p) === w.p) out.push(Object.assign({ _id: p.slice(p.lastIndexOf('/') + 1) }, d)); });
    var o = w.o || {};
    if (o.where) out = out.filter(function (x) { return cmp(x[o.where[0]], o.where[1], o.where[2]); });
    if (o.order) { var k = o.order[0], dir = o.order[1] === 'desc' ? -1 : 1; out.sort(function (a, b) { return (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * dir; }); }
    if (o.limit) out = out.slice(0, o.limit);
    return out;
  }
  function fire(fid, changed) {
    watchers.forEach(function (w) {
      if (w.fid !== fid) return;
      if (changed && !changed.has(w.p)) return;
      try { w.cb(w.doc ? (fam(fid).docs.get(w.p) || null) : listOf(w)); } catch (e) { console.warn('fam watch', w.p, e); }
    });
  }
  /* Đánh dấu đường dẫn đã đổi: tài liệu và bộ sưu tập chứa nó */
  function touch(set, p) { set.add(p); set.add(parent(p)); }

  async function sync(fid) {
    var f = fam(fid);
    if (f.busy) { f.again = true; return; }
    if (!A.token()) return;
    f.busy = true; clearTimeout(f.t);
    var changed = new Set(), first = !f.ready;
    try {
      for (var round = 0; round < 20; round++) {
        // lấy lùi 3 giây để không sót bản ghi cùng lúc
        var r = await A.post('/fam/sync', { fid: fid, since: f.at ? Math.max(0, f.at - 3000) : 0 });
        (r.docs || []).forEach(function (x) {
          if (x.del) { if (f.docs.has(x.p)) { f.docs.delete(x.p); touch(changed, x.p); } }
          else { var old = f.docs.get(x.p); if (!old || JSON.stringify(old) !== JSON.stringify(x.d)) { f.docs.set(x.p, x.d); touch(changed, x.p); } }
          if (x.at > f.at) f.at = x.at;
        });
        if (!r.more) break;
      }
      f.ready = true; f.err = 0; f.okAt = Date.now();
      if (first) fire(fid); else if (changed.size) fire(fid, changed);
    } catch (e) {
      f.err++;
      if (e.status === 404 && !f.gone) { f.gone = true; gone(fid); }
      if (!f.ready && first) { f.ready = true; fire(fid); }
    } finally {
      f.busy = false;
      if (f.again) { f.again = false; f.t = setTimeout(function () { sync(fid); }, 300); }
      else schedule(fid);
    }
  }
  /* Thôi theo dõi một nhóm và xóa dữ liệu của nhóm đó trên máy này */
  function drop(fid) {
    Object.keys(CLOUD.w).forEach(function (k) { if (k.slice(-fid.length) === fid) { try { CLOUD.w[k](); } catch (e) {} delete CLOUD.w[k]; } });
    watchers = watchers.filter(function (w) { return w.fid !== fid; });
    if (fams[fid]) { clearTimeout(fams[fid].t); delete fams[fid]; }
    var S = window.YK && YK.S || {}; if (S.fam && S.fam.fid === fid) delete S.fam;
    delete JR().p['f:' + fid]; save();
  }
  /* Máy chủ nói mình không ở trong nhóm: hỏi lại cho chắc, đúng là đã được mời ra (hoặc đã rời ở máy khác) thì mới xóa trên máy */
  async function gone(fid) {
    try {
      var r = await A.get('/fam/mine'); if (!Array.isArray(r.list) || r.list.some(function (x) { return x.fid === fid; })) return;
      var S = window.YK && YK.S || {}, cur = S.fam && S.fam.fid === fid; drop(fid);
      if (cur) { YK.toast(YK.t('fm_gone')); if (/^(famc|famp)$/.test(YK.view)) YK.go('famstart'); else render(); }
    } catch (e) { if (fams[fid]) fams[fid].gone = false; }
  }
  function schedule(fid, ms) {
    var f = fam(fid); clearTimeout(f.t);
    if (!watchers.some(function (w) { return w.fid === fid; })) return;
    f.t = setTimeout(function () { if (document.hidden) schedule(fid); else sync(fid); }, ms != null ? ms : (f.err ? Math.min(120000, POLL * (1 + f.err)) : live() ? POLL_LIVE : POLL));
  }
  /* Ghi xong thì cập nhật ngay trên máy (không chờ máy chủ), rồi hỏi lại máy chủ cho chắc */
  function local(p, d, merge) {
    var fid = fidOf(p), f = fam(fid), ch = new Set();
    if (d === null) f.docs.delete(p);
    else { var was = f.docs.get(p); f.docs.set(p, Object.assign({}, merge ? was || {} : {}, d, { by: p === 'families/' + fid && was && was.by || CLOUD.uid })); } /* sửa cài đặt nhóm không đổi người giữ nhóm */
    touch(ch, p); if (f.ready) fire(fid, ch); schedule(fid, 1500);
  }

  var SRV = {
    async init() { var u = A.user(); if (!A.token() || !u || !u.id) throw new Error('not logged in'); return u.id; },
    async get(p) {
      var fid = fidOf(p); if (!fid) return null;
      var f = fam(fid); if (f.ready && f.docs.has(p)) return f.docs.get(p);
      try { return (await A.post('/fam/get', { p: p })).d || null; } catch (e) { return null; }
    },
    async set(p, d, merge) {
      if (!fidOf(p)) throw LOCAL;
      await A.post('/fam/set', { p: p, d: d, merge: !!merge }); local(p, d, merge);
    },
    async add(p, d) {
      if (!fidOf(p)) throw LOCAL;
      var r = await A.post('/fam/add', { p: p, d: d }); local(p + '/' + r.id, d); if (r.hat !== undefined) dispatchEvent(new CustomEvent('ykhat', { detail: r.hat })); return r.id;
    },
    async del(p) {
      if (!fidOf(p)) throw LOCAL;
      await A.post('/fam/del', { p: p }); local(p, null);
    },
    watchDoc(p, cb) { return reg(p, cb, null, true); },
    watch(p, cb, o) { return reg(p, cb, o || {}, false); }
  };
  function reg(p, cb, o, doc) {
    var fid = fidOf(p); if (!fid) return function () {};
    var w = { id: nextW++, fid: fid, p: p, cb: cb, o: o, doc: doc };
    watchers.push(w);
    var f = fam(fid);
    if (f.ready) setTimeout(function () { if (watchers.indexOf(w) >= 0) try { cb(doc ? (f.docs.get(p) || null) : listOf(w)); } catch (e) {} }, 0);
    else if (!f.busy) setTimeout(function () { sync(fid); }, 50);
    return function () { watchers = watchers.filter(function (x) { return x !== w; }); };
  }

  function stop() {
    Object.keys(CLOUD.w).forEach(function (k) { try { CLOUD.w[k](); } catch (e) {} });
    CLOUD.w = {}; watchers = []; Object.keys(fams).forEach(function (k) { clearTimeout(fams[k].t); }); fams = {};
    CLOUD.on = false; CLOUD.be = null; CLOUD.uid = null; CLOUD.st = 'off'; CLOUD.p = Promise.resolve(false);
  }
  var startP = null;
  function start() {
    if (CLOUD.on && CLOUD.be === SRV && CLOUD.uid === (A.user() || {}).id) return CLOUD.p;
    if (CLOUD.be === SRV) stop();
    if (!A.token() || CLOUD.on) return CLOUD.p;
    startP = SRV.init().then(function (u) {
      CLOUD.be = SRV; CLOUD.uid = u; CLOUD.on = true; CLOUD.st = 'on'; CLOUD.srv = true; return true;
    }, function () { return false; });
    CLOUD.p = startP;
    return startP.then(function (ok) { if (ok) { try { cBoot(true); } catch (e) { console.warn('cBoot', e); } restore(); } return ok; });
  }
  // link mời ?f-… chờ đúng lời hứa này
  var _cfg = CLOUD.cfg.bind(CLOUD);
  CLOUD.cfg = function () { return _cfg() || (A.token() ? { srv: 1 } : null); };

  /* Máy mới đăng nhập: tìm lại nhóm gia đình mình đang ở trên máy chủ */
  /* fid: vừa được nhận vào nhóm này thì chuyển sang, kể cả khi máy đang ở nhóm khác */
  async function restore(fid) {
    fid = typeof fid === 'string' ? fid : '';
    try {
      var F = FM(); if (fid ? F.fid === fid : F.fid) return;
      var S = window.YK && YK.S || {}; if (fid) delete S.famOff; else if (S.famOff) return; /* máy này đã bấm rời nhóm thì không tự vào lại */
      var r = await A.get('/fam/mine'), l = r.list || [], x = fid ? l.filter(function (y) { return y.fid === fid; })[0] : l.filter(function (y) { return y.owner !== CLOUD.uid; })[0] || l[0]; /* ưu tiên nhóm được người nhà mời vào hơn nhóm tự lập */
      if (!x || (!fid && FM().fid)) return;
      var me = await SRV.get('families/' + x.fid + '/mem/' + CLOUD.uid);
      Object.assign(F, { fid: x.fid, role: me && me.role === 'parent' ? 'parent' : 'child', me: (me && me.n) || pfName() || '',
        members: [], log: [], cl: 2, auto: true, since: fDay() });
      fApply(cP(x.d && x.d.j)); save(); fWatch(); render();
    } catch (e) { console.warn('fam restore', e); }
  }

  Y.famRestore = restore;

  /* Nhật ký yêu thương viết khi chưa lên máy chủ: đưa lên khi nhóm vừa lên máy chủ */
  Y.wrapFUp(function (_fUp) { return async function () {
    var F = FM(), key = 'f:' + F.fid, J = JR(), loc = (J.p[key] || []).filter(function (p) { return p.mine && !p.demo; });
    await _fUp();
    if (F.cl !== 2 || !CLOUD.on) return;
    loc.forEach(function (p) { var o = Object.assign({}, p); delete o.id; delete o.mine; jrfUp('families/' + F.fid, o).catch(function (e) { console.warn('jr up', e); }); });
  }; });

  window.addEventListener('ykfam', function (e) { var fid = e.detail && e.detail.fid; if (fid && fams[fid]) { clearTimeout(fams[fid].t); fams[fid].t = setTimeout(function () { sync(fid); }, 200); } });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) Object.keys(fams).forEach(function (fid) { if (!live() || Date.now() - (fams[fid].okAt || 0) > 60000) schedule(fid, 300); }); });
  window.addEventListener('mxh-online', function () { Object.keys(fams).forEach(function (fid) { schedule(fid, 300); }); });
  A.on(function () { if (A.token()) start(); else if (CLOUD.be === SRV) { stop(); render(); } });
  window.YKFAM = { drop: drop, start: start, sync: sync, fams: function () { return fams; } };
  start();
})();
