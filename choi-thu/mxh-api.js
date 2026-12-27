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
  var OAUTH = { google: '', apple: '' };
  var ONAME = { google: 'Google', apple: 'Apple' };
  var OICON = {
    google: '<svg viewBox="0 0 18 18" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" width="20" height="20" fill="#fff" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>'
  };
  function hex(b) { return Array.from(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function rnd() { return hex(crypto.getRandomValues(new Uint8Array(24))); }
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
    setAuth: function (r) { localStorage.setItem(TK, r.accessToken); A.setUser(r.user); A.emit(); },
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
    /* Google, Apple đang bật. App Android (APK) chạy ở địa chỉ nội bộ nên hai hãng không trả người dùng về được, chưa bật ở đó. */
    oauthList: function () {
      var C = window.Capacitor; if (C && C.isNativePlatform && C.isNativePlatform()) return [];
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
      var nonce = rnd(), state = rnd();
      var hash = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(nonce)));
      localStorage.setItem('mxh-oauth', JSON.stringify({ p: p, act: act, next: next || '', nonce: nonce, state: state, at: Date.now() }));
      var q = { client_id: OAUTH[p], redirect_uri: new URL('dang-nhap/', HERE).href, state: state, nonce: hash };
      if (p === 'google') Object.assign(q, { response_type: 'id_token', scope: 'openid profile', prompt: 'select_account' });
      else Object.assign(q, { response_type: 'code id_token', response_mode: 'fragment' });
      window.top.location.href = (p === 'google' ? 'https://accounts.google.com/o/oauth2/v2/auth?' : 'https://appleid.apple.com/auth/authorize?') + new URLSearchParams(q).toString().replace(/\+/g, '%20');
    },
    /* Kết quả vừa mang về từ trang dang-nhap/, lấy ra đúng một lần. Trả null nếu không phải lần bấm nút của chính máy này. */
    oauthTake: function () {
      var a = null, r = null;
      try { a = JSON.parse(localStorage.getItem('mxh-oauth')); r = JSON.parse(localStorage.getItem('mxh-oauth-r')); } catch (e) {}
      localStorage.removeItem('mxh-oauth'); localStorage.removeItem('mxh-oauth-r');
      if (!a || !r || a.state !== r.state || Date.now() - a.at > 9e5) return null;
      return { act: a.act, next: a.next, error: r.error || (r.token ? '' : 'empty'), id: { provider: a.p, token: r.token, nonce: a.nonce } };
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
  /* Báo máy chủ ngôn ngữ đang dùng, để thông báo và câu đố hằng ngày cùng thứ tiếng. Mỗi tài khoản chỉ gửi khi đổi. */
  function sayLang() {
    var u = A.user(); if (!window.NGU || !A.token() || !u) return;
    var v = u.id + ':' + NGU.get(); if (localStorage.getItem('mxh-lang') === v) return;
    A.post('/me/lang', { lang: NGU.get() }).then(function () { localStorage.setItem('mxh-lang', v); }, function () {});
  }
  A.on(sayLang); setTimeout(sayLang, 1500);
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
    if (b.dataset.oauth === 'google' && /FBAN|FBAV|Instagram|Zalo|Line\/|; wv\)/i.test(navigator.userAgent)) return say(T('Google không cho đăng nhập ngay trong Zalo, Facebook. Bạn bấm nút ⋯ ở góc rồi chọn mở bằng trình duyệt nhé.'));
    b.disabled = true;
    A.oauthGo(b.dataset.oauth, b.dataset.oact, b.dataset.next).catch(function () { b.disabled = false; say(T('Có lỗi, bạn thử lại nhé')); });
  });
  /* Bấm Quay lại từ trang Google: trang cũ hiện lại, mở khóa nút */
  addEventListener('pageshow', function (e) { if (e.persisted) document.querySelectorAll('[data-oauth]').forEach(function (b) { b.disabled = false; }); });
  window.MXHAPI = A;
})();
