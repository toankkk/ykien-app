/* Mạng xã hội Zoyume: kết nối máy chủ (dùng chung cho game và app Zoyume).
   Tài khoản lưu ở localStorage cùng tên miền, nên đăng nhập một lần là game và Zoyume cùng biết bạn là ai. */
(function () {
  if (window.MXHAPI) return;
  function T(s) { return window.NGU ? NGU.tr(s) : s; } /* câu máy chủ trả về bằng tiếng Việt, dịch khi app đang dùng tiếng Anh */
  var BASE = (window.NVD_SERVER || localStorage.getItem('mxh-srv') || 'https://nhanh-va-dung-may-chu.onrender.com').replace(/\/$/, '');
  var SRV = BASE + '/v1/social';
  var TK = 'mxh-token', UK = 'mxh-user';
  var listeners = [];
  var HERE = (document.currentScript && document.currentScript.src) || location.href;
  /* Đăng nhập Google, Apple: mã ứng dụng công khai, phải trùng GOOGLE_CLIENT_ID, APPLE_CLIENT_ID trên máy chủ. Để trống thì nút không hiện. */
  var OAUTH = { google: '584792589743-sjemve8lopob15krv49tnuov5huueolf.apps.googleusercontent.com', apple: '' };
  var ONAME = { google: 'Google', apple: 'Apple' };
  var OICON = {
    google: '<svg viewBox="0 0 18 18" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" width="20" height="20" fill="#fff" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>'
  };
  /* App đóng gói (Android, iPhone) chạy ở địa chỉ nội bộ nên Google, Apple không trả người dùng về được. Ở đó: mở trang đăng nhập bằng trình duyệt
     của máy, trang dang-nhap/ trên web nhận kết quả rồi gọi app mở lại qua APPLINK. Chuỗi gốc (nonce) không rời máy, nên app khác nhặt được link cũng không vào được. */
  var LIVE = 'https://toankkk.github.io/ykien-app/choi-thu/', APPLINK = 'com.zoyume.app://dang-nhap';
  function cap() { var C; try { C = window.top.Capacitor || window.Capacitor; } catch (e) { C = window.Capacitor; } return C && C.isNativePlatform && C.isNativePlatform() ? C : null; }
  function plug(n) { var C = cap(); return C && C.isPluginAvailable(n) ? C.Plugins[n] : null; }
  function hex(b) { return Array.from(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function rnd() { return hex(crypto.getRandomValues(new Uint8Array(24))); }
  var A = {
    base: BASE,
    srv: SRV,
    /* Địa chỉ của link gửi ra ngoài. Facebook, Zalo in tên miền này dưới ảnh, nên khi có tên miền Zoyume trỏ về máy chủ thì chỉ đổi ở đây. */
    share: (window.NVD_SHARE || BASE) + '/v1/social',
    CIRCLES: [
      { k: 'self', n: 'Chỉ mình tôi', s: 'Nhật ký riêng, không ai thấy', ic: '🌱', c: '#2f7a4a' },
      { k: 'family', n: 'Gia đình', s: 'Người trong gia đình', ic: '🏡', c: '#b23a2c' },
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
      if (!A.token() || !A.CACHE.test(p)) return pull(p);
      var key = 'mxh-c:' + p, old = null;
      try { old = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
      var live = pull(p).then(function (d) {
        try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) {}
        /* Màn sẽ vẽ lại ngay sau sự kiện này: đưa luôn dữ liệu vừa nhận, khỏi hỏi máy chủ lần nữa */
        if (live.stale) { ready[p] = { at: Date.now(), r: Promise.resolve(d) }; dispatchEvent(new CustomEvent('mxh-fresh', { detail: p })); }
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
    /* Hỏi trước những thứ sắp cần, để đi chung một lượt gọi với lượt đang gửi. Lần A.get kế tiếp dùng luôn kết quả này. */
    ahead: function (ps) {
      if (A.token()) ps.forEach(function (p) { var r = A.req('GET', p); r.catch(function () {}); ready[p] = { at: Date.now(), r: r }; });
    },
    req: function (method, path, body) {
      var key = method + ' ' + path.split('?')[0], quiet = method === 'GET' || BATCH[key];
      if (!quiet) ready = {};
      var r = BATCH[key] && A.token() && !noBatch && JSON.stringify(body || 0).length < 2e5 ? new Promise(function (ok, no) {
        line.push({ p: path, b: body, m: method, t: A.token(), ok: ok, no: no });
        if (!lineT) lineT = setTimeout(sendLine, 30);
      }) : A.send(method, path, body);
      /* Vừa ghi gì đó lên máy chủ: màn nào giữ dữ liệu cũ thì biết để tải lại */
      return quiet ? r : r.then(function (d) { ready = {}; dispatchEvent(new CustomEvent('mxh-wrote', { detail: path })); return d; });
    },
    send: async function (method, path, body) {
      var h = {}, t = A.token();
      if (body) h['Content-Type'] = 'application/json'; /* không gửi kèm khi chỉ đọc: khách xem khỏi bị trình duyệt hỏi máy chủ thêm một lượt */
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
    /* App đóng gói để đưa lên store: ẩn quảng cáo mẫu, thanh toán thử (hai store không cho) */
    native: function () { return !!cap(); },
    /* Google, Apple đang bật */
    oauthList: function () {
      if (cap() && !(plug('App') && plug('Browser'))) return [];
      /* iPhone: nút Apple của máy, không cần khai gì thêm, và Apple đòi nút này không kém nút Google */
      if (plug('AppleId')) return ['apple', 'google'];
      return Object.keys(OAUTH).filter(function (p) { return OAUTH[p]; });
    },
    oauthName: function (p) { return ONAME[p]; },
    /* act: in (đăng nhập) | link (nối vào tài khoản đang mở) | del (xác nhận xóa tài khoản). next: '?...' mở lại chỗ đang xem. */
    oauthBtns: function (list, act, next) {
      return list.map(function (p) {
        var b = p === 'apple' ? 'background:#000;color:#fff;border:1px solid #555' : 'background:#fff;color:#1f1f1f;border:1px solid #747775';
        return '<button type="button" data-oauth="' + p + '" data-oact="' + act + '" data-next="' + (next || '') + '" style="' + b + ';display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:46px;margin:8px 0;padding:0 16px;border-radius:99px;font:600 15px system-ui,sans-serif;cursor:pointer">' + OICON[p] + '<span>' + T(act === 'del' ? 'Xác nhận bằng ' + ONAME[p] : 'Tiếp tục với ' + ONAME[p]) + '</span></button>';
      }).join('');
    },
    oauthGo: async function (p, act, next) {
      var inApp = plug('Browser'), nonce = rnd(), state = (inApp ? 'app.' : '') + rnd();
      var hash = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(nonce)));
      localStorage.setItem('mxh-oauth', JSON.stringify({ p: p, act: act, next: next || '', nonce: nonce, state: state, at: Date.now() }));
      if (p === 'apple' && plug('AppleId')) {
        var x = { state: state };
        try { var g = await plug('AppleId').signIn({ nonce: hash }); x.token = g.token; x.code = g.code; x.name = g.name; }
        catch (e) { x.error = /cancel/.test(String(e && e.message)) ? 'cancel' : 'apple'; }
        localStorage.setItem('mxh-oauth-r', JSON.stringify(x)); window.top.mxOpen('oauth'); return;
      }
      var q = { client_id: OAUTH[p], redirect_uri: new URL('dang-nhap/', inApp ? LIVE : HERE).href, state: state, nonce: hash };
      if (p === 'google') Object.assign(q, { response_type: 'id_token', scope: 'openid profile', prompt: 'select_account' });
      else Object.assign(q, { response_type: 'code id_token', response_mode: 'fragment' });
      var to = (p === 'google' ? 'https://accounts.google.com/o/oauth2/v2/auth?' : 'https://appleid.apple.com/auth/authorize?') + new URLSearchParams(q).toString().replace(/\+/g, '%20');
      if (inApp) await inApp.open({ url: to }); else window.top.location.href = to;
    },
    /* Kết quả vừa mang về từ trang dang-nhap/, lấy ra đúng một lần. Trả null nếu không phải lần bấm nút của chính máy này. */
    oauthTake: function () {
      var a = null, r = null;
      try { a = JSON.parse(localStorage.getItem('mxh-oauth')); r = JSON.parse(localStorage.getItem('mxh-oauth-r')); } catch (e) {}
      localStorage.removeItem('mxh-oauth'); localStorage.removeItem('mxh-oauth-r');
      if (!a || !r || a.state !== r.state || Date.now() - a.at > 9e5) return null;
      return { act: a.act, next: a.next, error: r.error || (r.token ? '' : 'empty'), name: r.name || '', id: { provider: a.p, token: r.token, nonce: a.nonce, code: r.code } };
    },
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
  /* Gom các lượt gọi phát ra gần như cùng lúc (mở app, chuyển màn) thành một lượt /batch.
     Danh sách này phải khớp với batch.controller.ts của máy chủ. Máy chủ bản cũ chưa có /batch thì gọi từng cái như trước. */
  var BATCH = {}, line = [], lineT = 0, noBatch = false, ready = {};
  ['/me', '/today', '/peace', '/links', '/feed', '/events', '/notifications', '/messages', '/groups', '/give', '/trees', '/fam/mine', '/funds', '/think', '/my-tree', '/garden'].forEach(function (p) { BATCH['GET ' + p] = 1; });
  ['/diary/sync', '/money/sync', '/keep/sync'].forEach(function (p) { BATCH['POST ' + p] = 1; });
  function pull(p) {
    var x = ready[p]; delete ready[p];
    return x && Date.now() - x.at < 15000 ? x.r : A.req('GET', p);
  }
  function each(xs) { xs.forEach(function (x) { A.send(x.m, x.p, x.b).then(x.ok, x.no); }); }
  async function sendLine() {
    var xs = line.splice(0, 20); lineT = line.length ? setTimeout(sendLine, 0) : 0;
    if (xs.length < 2 || xs.some(function (x) { return x.t !== A.token(); })) return each(xs);
    try {
      var rs = await A.send('POST', '/batch', { calls: xs.map(function (x) { return x.b ? { p: x.p, b: x.b } : { p: x.p }; }) });
      xs.forEach(function (x, i) {
        var r = rs[i] || { s: 500 };
        if (r.s === 200) return x.ok(r.d);
        var bad = new Error(T(r.m || 'Lỗi máy chủ ' + r.s)); bad.status = r.s; x.no(bad);
      });
    } catch (e) {
      if (e.status === 404) { noBatch = true; return each(xs); }
      xs.forEach(function (x) { x.no(e); });
    }
  }
  /* Báo máy chủ ngôn ngữ và múi giờ đang dùng, để giờ yên tĩnh đúng nơi ở, thông báo và câu đố hằng ngày cùng thứ tiếng. Mỗi tài khoản chỉ gửi khi đổi. */
  function sayLang() {
    var u = A.user(); if (!window.NGU || !A.token() || !u) return;
    var tz = -new Date().getTimezoneOffset(), v = u.id + ':' + NGU.get() + ':' + tz; if (localStorage.getItem('mxh-lang') === v) return;
    A.post('/me/lang', { lang: NGU.get(), tz: tz }).then(function () { localStorage.setItem('mxh-lang', v); }, function () {});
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
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-oauth]'); if (!b || b.disabled) return;
    var say = (window.YK && YK.toast) || window.toast || alert;
    /* Google chặn đăng nhập trong trình duyệt gắn sẵn của Zalo, Facebook... */
    if (b.dataset.oauth === 'google' && !cap() && /FBAN|FBAV|Instagram|Zalo|Line\/|; wv\)/i.test(navigator.userAgent)) return say(T('Google không cho đăng nhập ngay trong Zalo, Facebook. Bạn bấm nút ⋯ ở góc rồi chọn mở bằng trình duyệt nhé.'));
    b.disabled = true;
    A.oauthGo(b.dataset.oauth, b.dataset.oact, b.dataset.next).then(function () { if (cap()) b.disabled = false; }).catch(function () { b.disabled = false; say(T('Có lỗi, bạn thử lại nhé')); });
  });
  /* Bấm Quay lại từ trang Google: trang cũ hiện lại, mở khóa nút */
  addEventListener('pageshow', function (e) { if (e.persisted) document.querySelectorAll('[data-oauth]').forEach(function (b) { b.disabled = false; }); });
  window.MXHAPI = A;
  /* Mã màn (MH-xx, PU-xx) chỉ để báo sửa trên bản web */
  if (cap()) document.head.insertAdjacentHTML('beforeend', '<style>.sid{display:none!important}</style>');
  /* Trang dang-nhap/ gọi app mở lại: cất kết quả rồi mở tiếp chỗ đang dở. Chỉ khung ngoài cùng nghe. */
  if (window.top === window && plug('App')) {
    var back = function (r) {
      var u = String((r && r.url) || ''); if (u.indexOf(APPLINK) !== 0) return;
      var h = new URLSearchParams(u.split('#')[1] || '');
      localStorage.setItem('mxh-oauth-r', JSON.stringify({ state: h.get('state') || '', token: h.get('id_token') || '', error: h.get('error') || '' }));
      if (plug('Browser')) plug('Browser').close().catch(function () {});
      (function go(n) { if (window.mxOpen) window.mxOpen('oauth'); else if (n) setTimeout(function () { go(n - 1); }, 300); })(40);
    };
    plug('App').addListener('appUrlOpen', back);
    /* Máy thiếu bộ nhớ có thể tắt app lúc đang ở trang Google; link cũ đọc lại cũng vô hại vì oauthTake chỉ nhận đúng một lần */
    plug('App').getLaunchUrl().then(function (r) { if (r && localStorage.getItem('mxh-oauth')) back(r); }).catch(function () {});
  }
})();
