/* Mạng xã hội Zoyume: kết nối máy chủ (dùng chung cho game và app Zoyume).
   Tài khoản lưu ở localStorage cùng tên miền, nên đăng nhập một lần là game và Zoyume cùng biết bạn là ai. */
(function () {
  if (window.MXHAPI) return;
  function T(s) { return window.NGU ? NGU.tr(s) : s; } /* câu máy chủ trả về bằng tiếng Việt, dịch khi app đang dùng tiếng Anh */
  var BASE = (window.NVD_SERVER || localStorage.getItem('mxh-srv') || 'https://nhanh-va-dung-may-chu.onrender.com').replace(/\/$/, '');
  var SRV = BASE + '/v1/social';
  var TK = 'mxh-token', UK = 'mxh-user';
  var listeners = [];
  var A = {
    base: BASE,
    srv: SRV,
    CIRCLES: [
      { k: 'self', n: 'Chỉ mình tôi', s: 'Nhật ký riêng, không ai thấy', ic: '🌱', c: '#2f7a4a' },
      { k: 'family', n: 'Gia đình', s: 'Người trong nhà', ic: '🏡', c: '#b23a2c' },
      { k: 'clan', n: 'Họ hàng', s: 'Cả họ, gia đình cũng thấy', ic: '🌳', c: '#8a5a12' },
      { k: 'friends', n: 'Bạn thân', s: 'Những người bạn thân', ic: '💛', c: '#b0500a' },
      { k: 'colleagues', n: 'Đồng nghiệp', s: 'Người cùng chỗ làm', ic: '👔', c: '#2563a6' },
      { k: 'world', n: 'Thế giới', s: 'Ai dùng Zoyume cũng thấy', ic: '🌏', c: '#0f7b8a' }
    ],
    token: function () { return localStorage.getItem(TK); },
    user: function () { try { return JSON.parse(localStorage.getItem(UK) || 'null'); } catch (e) { return null; } },
    setUser: function (u) { localStorage.setItem(UK, JSON.stringify(u)); },
    setAuth: function (r) { localStorage.setItem(TK, r.accessToken); A.setUser(r.user); keepInvite(r.user.id); A.emit(); },
    logout: function () { localStorage.removeItem(TK); localStorage.removeItem(UK); A.clearCache(); A.emit(); },
    /* Máy chủ miễn phí ngủ sau 15 phút, lần mở đầu phải chờ nó dậy. Các màn chính hiện ngay dữ liệu lần trước
       (lưu trên máy), khi máy chủ trả lời thì tự cập nhật (sự kiện 'mxh-fresh'). */
    CACHE: /^\/(me|today|peace|links|groups|feed|events|notifications|messages|elder|funds)(\b|\?|$)/,
    clearCache: function () { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('mxh-c:') === 0) localStorage.removeItem(k); }); } catch (e) {} },
    get: function (p) {
      if (!A.token() || !A.CACHE.test(p)) return A.req('GET', p);
      var key = 'mxh-c:' + p, old = null;
      try { old = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
      var live = A.req('GET', p).then(function (d) {
        try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) {}
        if (live.stale) dispatchEvent(new CustomEvent('mxh-fresh', { detail: p }));
        return d;
      });
      if (!old) return live;
      return new Promise(function (ok, no) {
        var done = false;
        var t = setTimeout(function () { if (done) return; done = true; live.stale = true; dispatchEvent(new CustomEvent('mxh-stale', { detail: p })); ok(old); }, 2500);
        live.then(function (d) { if (done) return; done = true; clearTimeout(t); ok(d); }, function (e) {
          if (done) return; done = true; clearTimeout(t);
          if (/401|đăng nhập/.test(e.message)) return no(e);
          live.stale = true; dispatchEvent(new CustomEvent('mxh-stale', { detail: p })); ok(old);
        });
      });
    },
    req: async function (method, path, body) {
      var h = { 'Content-Type': 'application/json' }, t = A.token();
      if (t) h.Authorization = 'Bearer ' + t;
      var r;
      try {
        r = await fetch(SRV + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined });
      } catch (e) {
        var net = new Error(T('Chưa kết nối được máy chủ. Máy chủ miễn phí có thể đang khởi động, bạn thử lại sau khoảng 1 phút nhé.')); net.net = true; throw net;
      }
      var d = null;
      try { d = await r.json(); } catch (e) {}
      if (r.status === 401 && t) { A.logout(); throw new Error(T('Phiên đăng nhập đã hết, bạn đăng nhập lại nhé.')); }
      if (!r.ok) { var bad = new Error(T((d && (Array.isArray(d.message) ? d.message[0] : d.message)) || ('Lỗi máy chủ ' + r.status))); bad.status = r.status; throw bad; }
      return d;
    },
    post: function (p, b) { return A.req('POST', p, b || {}); },
    patch: function (p, b) { return A.req('PATCH', p, b || {}); },
    del: function (p) { return A.req('DELETE', p); },
    on: function (fn) { listeners.push(fn); },
    emit: function () { listeners.forEach(function (f) { try { f(); } catch (e) {} }); },
    /* Thu nhỏ ảnh ở máy người dùng trước khi gửi (ảnh đăng ~1280px, ảnh đại diện 256px) */
    shrink: function (file, max, q) {
      return new Promise(function (ok, no) {
        var url = URL.createObjectURL(file), img = new Image();
        img.onload = function () {
          var k = Math.min(1, max / Math.max(img.width, img.height)), w = Math.round(img.width * k), h = Math.round(img.height * k);
          var c = document.createElement('canvas'); c.width = w; c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
          ok(c.toDataURL('image/jpeg', q || 0.78));
        };
        img.onerror = function () { URL.revokeObjectURL(url); no(new Error(T('Không đọc được ảnh này'))); };
        img.src = url;
      });
    }
  };
  /* Báo máy chủ ngôn ngữ đang dùng, để thông báo và câu đố hằng ngày cùng thứ tiếng. Mỗi tài khoản chỉ gửi khi đổi. */
  function sayLang() {
    var u = A.user(); if (!window.NGU || !A.token() || !u) return;
    var v = u.id + ':' + NGU.get(); if (localStorage.getItem('mxh-lang') === v) return;
    A.post('/me/lang', { lang: NGU.get() }).then(function () { localStorage.setItem('mxh-lang', v); }, function () {});
  }
  A.on(sayLang); setTimeout(sayLang, 1500);

  /* ------------------------------------------------------------ mời bạn mới, người mời được Hạt
     Link gửi đi mang ?gt=<mã mời>-<gửi từ đâu>. Người nhận mở link thì máy nhớ mã 30 ngày; tạo tài khoản xong thì báo máy chủ,
     máy chủ tự kiểm tra và cộng Hạt cho người mời (src/modules/social/referral.service.ts). */
  var IN = 'mxh-gt', SEND = 'mxh-gt-cho', MINE = 'mxh-ma';
  function rd(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function wr(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  (function () {
    try {
      var u = new URL(location.href), m = /^([a-z0-9]{4,12})(?:-([a-z]{1,12}))?$/i.exec(u.searchParams.get('gt') || '');
      if (m) wr(IN, { code: m[1].toUpperCase(), via: m[2] || '', at: Date.now(), hoi: 1 });
      if (u.searchParams.has('gt')) { u.searchParams.delete('gt'); history.replaceState(history.state, '', u.href); }
    } catch (e) {}
  })();
  A.invited = function () { var v = rd(IN); return v && v.code && Date.now() - v.at < 30 * 864e5 ? v : null; };
  /* hoi: vừa mở link mời, chưa mời tạo tài khoản lần nào */
  A.invitedOnce = function () { var v = A.invited(); if (!v || !v.hoi) return null; delete v.hoi; wr(IN, v); return v; };
  A.setInvited = function (code) { code ? wr(IN, { code: code, via: 'ma', at: Date.now() }) : localStorage.removeItem(IN); };
  /* Gắn mã mời của mình vào một link gửi đi */
  A.gt = function (url, via) {
    var m = rd(MINE), u = A.user(); if (!A.token() || !u || !m || m.u !== u.id) return url;
    var p = url.split('#'); return p[0] + (p[0].indexOf('?') < 0 ? '?' : '&') + 'gt=' + m.c + (via ? '-' + via : '') + (p[1] ? '#' + p[1] : '');
  };
  A.setCode = function (c) { var u = A.user(); if (u && c) wr(MINE, { u: u.id, c: c }); };
  function myCode() {
    var u = A.user(), m = rd(MINE); if (!A.token() || !u || m && m.u === u.id) return;
    A.req('GET', '/refer').then(function (r) { A.setCode(r.code); }, function () { /* lần mở sau lấy lại */ });
  }
  /* Vừa đăng nhập: máy này chưa từng có tài khoản thì giữ lại lời mời để báo máy chủ */
  function keepInvite(uid) {
    var v = A.invited(), moi = localStorage.getItem('mxh-moi'); localStorage.removeItem(IN);
    if (!localStorage.getItem('mxh-had') && (v || moi)) wr(SEND, { u: uid, b: v ? { code: v.code, via: v.via } : { moi: moi, via: 'vong' } });
  }
  var sending = false;
  async function sendInvite() {
    var v = rd(SEND), u = A.user(); if (sending || !v || !A.token() || !u) return;
    if (v.u !== u.id) return localStorage.removeItem(SEND);
    var d = localStorage.getItem('mxh-may'); if (!d) { d = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); localStorage.setItem('mxh-may', d); }
    sending = true;
    try {
      var r = await A.post('/refer', Object.assign({ device: d }, v.b)); localStorage.removeItem(SEND);
      if (r.ok) dispatchEvent(new CustomEvent('mxh-refer', { detail: r }));
    } catch (e) { if (e.status && e.status < 500) localStorage.removeItem(SEND); /* mất mạng, máy chủ ngủ: lần sau gửi lại */ }
    sending = false;
  }
  function inviteTick() { sendInvite(); myCode(); }
  A.on(inviteTick); setTimeout(inviteTick, 2500); addEventListener('online', inviteTick);
  addEventListener('storage', function (e) { if (e.key === TK) A.emit(); });
  /* Báo "hôm nay có mở app" một lần mỗi ngày (giờ VN) khi màn hình đang hiện, để chủ app biết mỗi tuần bao nhiêu người quay lại */
  function visit() {
    var u = A.user(); if (!A.token() || !u || document.visibilityState !== 'visible') return;
    var v = u.id + ':' + new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
    if (localStorage.getItem('mxh-visit') === v) return;
    A.post('/visit').then(function () { localStorage.setItem('mxh-visit', v); }, function () { /* máy chủ ngủ, mất mạng: lần sau gửi lại */ });
  }
  A.on(visit); document.addEventListener('visibilitychange', visit); setInterval(visit, 3e5); setTimeout(visit, 3000);
  window.MXHAPI = A;
})();
