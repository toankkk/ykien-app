/* Mạng xã hội trong Ýkiến (đề xuất 20/12/2026):
   tài khoản, đăng bài theo vòng, bảng tin có giới hạn, cảm xúc tích cực + bình luận,
   hồ sơ + kết nối người thân, thông báo + tin nhắn.
   Nguyên tắc: xem hết là dừng, không đếm lượt thích công khai, không xếp hạng, không chuỗi. */
(function () {
  var Y = window.YK, A = window.MXHAPI;
  if (!Y || !A) return;
  var esc = Y.esc, toast = Y.toast;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var CIR = A.CIRCLES, CM = {};
  CIR.forEach(function (c) { CM[c.k] = c; });
  var RING2C = { s: 'self', f: 'family', c: 'clan', b: 'friends', w: 'colleagues', g: 'world' };
  var RX = [['thanks', '🙏', 'Cảm ơn'], ['love', '❤️', 'Thương'], ['clap', '👏', 'Vỗ tay']];
  var KIND = { moment: ['✨', 'Khoảnh khắc đẹp', 'Hôm nay có điều gì làm bạn vui?'], thanks: ['🙏', 'Lời cảm ơn', 'Bạn muốn cảm ơn ai, vì điều gì?'], photo: ['📷', 'Ảnh', 'Viết vài dòng cho bức ảnh…'], game: ['🎮', 'Kết quả game', ''] };

  var me = null, counts = { n: 0, m: 0, i: 0 }, feedF = 'all', cache = {}, cacheAt = {}, links = null, pollT = 0;
  var inGame = (function () { try { return window.parent !== window && !!window.parent.document; } catch (e) { return false; } })();

  /* ------------------------------------------------------------ tiện ích */
  function ago(d) {
    var s = (Date.now() - new Date(d).getTime()) / 1000;
    if (s < 60) return 'vừa xong';
    if (s < 3600) return Math.floor(s / 60) + ' phút trước';
    if (s < 86400) return Math.floor(s / 3600) + ' giờ trước';
    if (s < 172800) return 'hôm qua';
    var x = new Date(d); return x.getDate() + '/' + (x.getMonth() + 1);
  }
  var PAL = ['#ff7a59', '#2f7a4a', '#b23a2c', '#8a5a12', '#2563a6', '#7b4bd1', '#0f7b8a', '#c2410c'];
  function col(u) { var s = (u && u.id) || 'x', h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return PAL[Math.abs(h) % PAL.length]; }
  function av(u, size) {
    size = size || 40;
    var st = 'width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size * 0.42) + 'px';
    if (u && u.avatar) return '<img class="mx-av" src="' + esc(u.avatar) + '" style="' + st + '" alt="">';
    return '<span class="mx-av" style="' + st + ';background:' + col(u) + '">' + esc(((u && u.name) || '?').trim().slice(0, 1).toUpperCase()) + '</span>';
  }
  function ctag(k) { var c = CM[k] || CM.family; return '<span class="mx-ctag" style="--cc:' + c.c + '">' + c.ic + ' ' + esc(c.n) + '</span>'; }
  function circleChips(name, sel, opts) {
    opts = opts || {};
    return '<div class="mx-cps" role="radiogroup">' + CIR.filter(function (c) { return !(opts.noSelf && c.k === 'self') && !(opts.noWorld && c.k === 'world'); }).map(function (c) {
      return '<label class="mx-cp" style="--cc:' + c.c + '"><input type="radio" name="' + name + '" value="' + c.k + '"' + (c.k === sel ? ' checked' : '') + '><span>' + c.ic + ' ' + esc(c.n) + (opts.sub ? '<small>' + esc(c.s) + '</small>' : '') + '</span></label>';
    }).join('') + '</div>';
  }
  function picked(root, name) { var x = $('input[name="' + name + '"]:checked', root); return x ? x.value : null; }
  function busy(btn, on) { if (!btn) return; btn.disabled = on; btn.classList.toggle('mx-busy', on); }
  function err(e) { toast((e && e.message) || 'Có lỗi, bạn thử lại nhé'); }
  function curCircle() { var r = document.documentElement.dataset.ring; return RING2C[r] && r !== 's' ? RING2C[r] : 'family'; }
  function topWin() { try { return window.top.location.href ? window.top : window; } catch (e) { return window; } }

  /* ------------------------------------------------------------ khung trượt (sheet) */
  var stack = [];
  function sheet(html, opt) {
    opt = opt || {};
    var o = $('#mxSheet');
    if (!o) {
      o = document.createElement('div'); o.id = 'mxSheet'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
      o.innerHTML = '<div class="mx-in"><div class="mx-sh"><button class="mx-x" data-mxback aria-label="Quay lại">‹</button><b class="mx-ttl"></b><button class="mx-x" data-mxclose aria-label="Đóng">✕</button></div><div class="mx-body"></div></div>';
      document.body.appendChild(o);
      o.addEventListener('click', function (e) { if (e.target === o) close(); });
    }
    if (opt.keep && stack.length) stack[stack.length - 1] = opt.id || ''; else stack.push(opt.id || '');
    $('.mx-ttl', o).textContent = opt.title || '';
    $('[data-mxback]', o).style.visibility = stack.length > 1 ? 'visible' : 'hidden';
    var b = $('.mx-body', o); b.innerHTML = html; o.classList.add('on'); o.dataset.id = opt.id || '';
    if (!opt.keepScroll) b.scrollTop = 0;
    if (opt.focus) setTimeout(function () { var f = $(opt.focus, o); f && f.focus(); }, 60);
    return b;
  }
  function sheetId() { var o = $('#mxSheet'); return o && o.classList.contains('on') ? o.dataset.id : ''; }
  function close() { var o = $('#mxSheet'); if (o) o.classList.remove('on'); stack = []; clearInterval(threadT); }
  var backTo = {};
  function back() {
    clearInterval(threadT); stack.pop();
    var prev = stack[stack.length - 1], p = (prev || '').split(':');
    if (prev !== undefined && backTo[p[0]]) backTo[p[0]](p[1]); else close();
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-mxclose]')) close();
    else if (e.target.closest('[data-mxback]')) back();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheetId() !== '') { e.stopPropagation(); close(); } }, true);

  /* ------------------------------------------------------------ đăng nhập */
  function needLogin(why) { if (A.token()) return false; openLogin(why); return true; }
  function openLogin(why, tab) {
    tab = tab || (localStorage.getItem('mxh-had') ? 'in' : 'up');
    var inv = pendingInvite;
    var b = sheet(
      (inv ? '<div class="mx-note">💌 <b>' + esc(inv.user.name) + '</b> mời bạn vào vòng ' + ctag(inv.circle) + ' trên Ýkiến. Đăng nhập hoặc tạo tài khoản để nhận lời mời.</div>' : '') +
      (why ? '<p class="mx-mut">' + esc(why) + '</p>' : '<p class="mx-mut">Một tài khoản dùng cho cả game Nhanh và Đúng lẫn Ýkiến. Người thân thấy bài của bạn, bạn thấy bài của người thân.</p>') +
      '<div class="mx-tabs"><button data-mxtab="up" class="' + (tab === 'up' ? 'on' : '') + '">Tạo tài khoản</button><button data-mxtab="in" class="' + (tab === 'in' ? 'on' : '') + '">Đăng nhập</button></div>' +
      '<form class="mx-form" id="mxLogin">' +
      (tab === 'up' ? '<label>Tên hiển thị<input name="name" maxlength="40" autocomplete="name" placeholder="Ví dụ: Mẹ Lan, Toàn" required></label>' : '') +
      '<label>Số điện thoại hoặc tên đăng nhập<input name="username" maxlength="30" autocomplete="username" inputmode="text" placeholder="0901234567" required></label>' +
      '<label>Mật khẩu<input name="password" type="password" minlength="6" autocomplete="' + (tab === 'up' ? 'new-password' : 'current-password') + '" placeholder="Ít nhất 6 ký tự" required></label>' +
      '<button class="mx-btn" type="submit">' + (tab === 'up' ? 'Tạo tài khoản' : 'Đăng nhập') + '</button></form>' +
      '<p class="mx-mut mx-small">Số điện thoại chỉ dùng làm tên đăng nhập để người thân tìm thấy bạn. Ýkiến không gửi tin nhắn quảng cáo.</p>',
      { title: tab === 'up' ? 'Tham gia Ýkiến' : 'Đăng nhập', id: 'login', keep: sheetId() === 'login', focus: 'input' });
    $('#mxLogin', b).onsubmit = async function (e) {
      e.preventDefault();
      var f = e.target, bt = $('button', f); busy(bt, true);
      try {
        var body = { username: f.username.value.trim(), password: f.password.value };
        if (tab === 'up') body.name = f.name.value.trim();
        var r = await A.post(tab === 'up' ? '/register' : '/login', body);
        A.setAuth(r); localStorage.setItem('mxh-had', '1');
        toast(tab === 'up' ? 'Chào mừng ' + r.user.name + ' tới Ýkiến!' : 'Chào ' + r.user.name + '!');
        close(); await afterLogin();
      } catch (x) { err(x); busy(bt, false); }
    };
    b.querySelectorAll('[data-mxtab]').forEach(function (x) { x.onclick = function () { openLogin(why, x.dataset.mxtab); }; });
  }
  async function afterLogin() {
    await refreshMe();
    if (pendingInvite) openJoin();
    rerenderFeed(true);
  }

  /* ------------------------------------------------------------ link mời */
  var pendingInvite = null;
  async function readInvite() {
    var code = null, w = topWin();
    try { code = new URL(w.location.href).searchParams.get('moi'); } catch (e) {}
    if (!code) code = localStorage.getItem('mxh-moi');
    if (!code) return;
    localStorage.setItem('mxh-moi', code);
    try { var u = new URL(w.location.href); if (u.searchParams.has('moi')) { u.searchParams.delete('moi'); w.history.replaceState(w.history.state, '', u.href); } } catch (e) {}
    try { pendingInvite = await A.get('/invite/' + encodeURIComponent(code)); pendingInvite.code = code; }
    catch (x) { localStorage.removeItem('mxh-moi'); toast(x.message); return; }
    if (A.token()) { if (me && pendingInvite.user.id === me.user.id) { localStorage.removeItem('mxh-moi'); pendingInvite = null; return; } openJoin(); }
    else openLogin();
  }
  function openJoin() {
    var inv = pendingInvite; if (!inv) return;
    var b = sheet('<div class="mx-center">' + av(inv.user, 72) + '<h3>' + esc(inv.user.name) + '</h3><p>mời bạn vào vòng ' + ctag(inv.circle) + ' của họ.</p></div>' +
      '<p class="mx-lbl">Bạn xếp ' + esc(inv.user.name) + ' vào vòng nào của mình?</p>' + circleChips('jc', inv.circle, { noSelf: true, noWorld: true }) +
      '<div class="mx-row"><button class="mx-btn" id="mxJoinOk">Đồng ý kết nối</button><button class="mx-btn ghost" id="mxJoinNo">Để sau</button></div>', { title: 'Lời mời', id: 'join' });
    $('#mxJoinOk', b).onclick = async function () {
      busy(this, true);
      try { await A.post('/links/join', { code: inv.code, circle: picked(b, 'jc') }); toast('Đã kết nối với ' + inv.user.name); localStorage.removeItem('mxh-moi'); pendingInvite = null; links = null; close(); rerenderFeed(true); }
      catch (x) { err(x); busy(this, false); }
    };
    $('#mxJoinNo', b).onclick = function () { localStorage.removeItem('mxh-moi'); pendingInvite = null; close(); };
  }
  function inviteUrl(code) {
    var w = topWin(), u;
    try { u = new URL(w.location.href); } catch (e) { u = new URL(location.href); }
    u.search = ''; u.hash = ''; u.searchParams.set('moi', code); return u.href;
  }
  async function shareInvite(circle, btn) {
    busy(btn, true);
    try {
      var r = await A.get('/links/code?circle=' + circle), url = inviteUrl(r.code), c = CM[circle];
      var text = r.user.name + ' mời bạn vào vòng ' + c.n + ' trên Ýkiến, nơi cả nhà chia sẻ điều tốt và chơi đố vui cùng nhau: ';
      if (navigator.share) { try { await navigator.share({ title: 'Lời mời Ýkiến', text: text, url: url }); busy(btn, false); return; } catch (e) { if (e && e.name === 'AbortError') { busy(btn, false); return; } } }
      try { await navigator.clipboard.writeText(text + url); toast('Đã chép link mời. Bạn dán vào Zalo gửi người thân nhé.'); }
      catch (e) { prompt('Chép link này gửi qua Zalo:', url); }
    } catch (x) { err(x); }
    busy(btn, false);
  }

  /* ------------------------------------------------------------ tài khoản của tôi */
  async function refreshMe() {
    if (!A.token()) { me = null; counts = { n: 0, m: 0, i: 0 }; paintBadges(); return; }
    try {
      me = await A.get('/me'); A.setUser(me.user);
      counts = { n: me.unreadNotifs, m: me.unreadMessages, i: me.pendingInvites };
      /* Lời chào ở trang chủ dùng tên thật thay cho tên mẫu */
      var su = Y.S && Y.S.user;
      if (su && (!su.name || su.name === 'Alex') && su.name !== me.user.name) { su.name = me.user.name; if (Y.view === 'home') Y.render(); }
    } catch (e) { /* mất mạng: giữ nguyên */ }
    paintBadges();
  }
  function poll() {
    clearTimeout(pollT);
    pollT = setTimeout(async function () { if (document.visibilityState === 'visible' && A.token()) await refreshMe(); poll(); }, 45000);
  }

  /* ------------------------------------------------------------ đầu trang: avatar, chuông, tin nhắn */
  function badge(n) { return n ? '<i class="mx-bd">' + (n > 9 ? '9+' : n) + '</i>' : ''; }
  function hdrHtml() {
    var u = A.user();
    return '<button class="mx-hb" data-mx="people" aria-label="Người thân">👥' + badge(counts.i) + '</button>' +
      '<button class="mx-hb" data-mx="notifs" aria-label="Thông báo">🔔' + badge(counts.n) + '</button>' +
      '<button class="mx-hb" data-mx="msgs" aria-label="Tin nhắn">💬' + badge(counts.m) + '</button>' +
      '<button class="mx-hb mx-me" data-mx="me" aria-label="' + (u ? 'Hồ sơ của tôi' : 'Đăng nhập') + '">' + (u ? av(u, 30) : 'Đăng nhập') + '</button>';
  }
  function paintBadges() {
    var h = $('#hdr');
    if (h) { var g = $('.mx-hd', h); if (!g) { g = document.createElement('span'); g.className = 'mx-hd'; h.prepend(g); } g.innerHTML = hdrHtml(); }
    var fab = $('#mxFab'); if (!fab) { fab = document.createElement('button'); fab.id = 'mxFab'; fab.setAttribute('data-mx', 'compose'); fab.setAttribute('aria-label', 'Đăng bài'); fab.innerHTML = '<b>＋</b><span>Đăng</span>'; document.body.appendChild(fab); }
    var c = { n: counts.n, m: counts.m, i: counts.i, user: A.user() };
    window.MXH.counts = c;
    try { window.parent !== window && window.parent.dispatchEvent(new CustomEvent('mxh-counts', { detail: c })); } catch (e) {}
  }
  new MutationObserver(function () { var h = $('#hdr'); if (h && !$('.mx-hd', h)) paintBadges(); }).observe(document.body, { childList: true, subtree: true });

  /* ------------------------------------------------------------ bảng tin ở trang chủ */
  function feedShell() {
    var u = A.user();
    return '<section class="mx-feed" aria-label="Bảng tin">' +
      '<div class="mx-fh"><h2>📰 Bảng tin người thân</h2><button class="mx-lnk" data-mx="people">👥 Người thân' + badge(counts.i) + '</button></div>' +
      '<button class="mx-comp" data-mx="compose">' + (u ? av(u, 38) : '<span class="mx-av" style="width:38px;height:38px;background:#ccc">🙂</span>') + '<span>Chia sẻ một điều tốt hôm nay…</span><i>📷</i></button>' +
      '<div class="mx-filt">' + [['all', '✨ Tất cả']].concat(CIR.map(function (c) { return [c.k, c.ic + ' ' + (c.k === 'self' ? 'Của tôi' : c.n)]; })).map(function (x) {
        return '<button data-mxf="' + x[0] + '" class="' + (feedF === x[0] ? 'on' : '') + '">' + esc(x[1]) + '</button>';
      }).join('') + '</div>' +
      '<div id="mxPosts">' + (cache[feedF] || '<p class="mx-mut">Đang tải bảng tin…</p>') + '</div></section>';
  }
  var _home = Y.V.home;
  Y.V.home = function () {
    var h = _home(), i = h.indexOf('</section>');
    return i < 0 ? feedShell() + h : h.slice(0, i + 10) + feedShell() + h.slice(i + 10);
  };
  var loadingF = {};
  async function loadFeed(force) {
    var f = feedF, el = $('#mxPosts');
    if (!el) return;
    if (!A.token()) { cache[f] = demoFeed(); el.innerHTML = cache[f]; return; }
    if (!force && cacheAt[f] && Date.now() - cacheAt[f] < 30000) { if (el.innerHTML !== cache[f]) el.innerHTML = cache[f]; return; }
    if (loadingF[f]) return; loadingF[f] = 1;
    try {
      var q = f === 'all' ? '' : '?circle=' + f;
      var r = await A.get('/feed' + q);
      if (f === 'self') r.posts = r.posts.filter(function (p) { return p.isAuthor; });
      if (!links) { try { links = await A.get('/links'); } catch (e) {} }
      cache[f] = postsHtml(r.posts, f, r.days); cacheAt[f] = Date.now();
    } catch (x) {
      cache[f] = '<div class="mx-empty">😕 ' + esc(x.message) + '<br><button class="mx-btn sm" data-mxreload>Thử lại</button></div>'; cacheAt[f] = 0;
    }
    loadingF[f] = 0;
    var el2 = $('#mxPosts'); if (el2 && feedF === f) el2.innerHTML = cache[f];
  }
  function rerenderFeed(force) { if (force) { cache = {}; cacheAt = {}; } var el = $('#mxPosts'); if (el) { if (force) el.innerHTML = '<p class="mx-mut">Đang tải bảng tin…</p>'; loadFeed(force); } }
  new MutationObserver(function () { var el = $('#mxPosts'); if (el && !el.dataset.mx) { el.dataset.mx = '1'; loadFeed(false); } }).observe(document.body, { childList: true, subtree: true });

  function postsHtml(posts, f, days) {
    var noLinks = links && !links.members.some(function (m) { return m.status === 'accepted'; });
    var head = '';
    if (noLinks && f !== 'world' && f !== 'self') head = '<div class="mx-empty">👨‍👩‍👧 Bạn chưa kết nối với ai. Mời người thân vào vòng để thấy bài của nhau.<br><button class="mx-btn sm" data-mx="people">Mời người thân</button></div>';
    if (!posts.length) return head + (noLinks ? '' : '<div class="mx-empty">🌿 Chưa có bài mới trong ' + (days || 14) + ' ngày qua. Bạn mở lời trước nhé!<br><button class="mx-btn sm" data-mx="compose">Chia sẻ điều tốt</button></div>');
    return head + posts.map(postHtml).join('') + '<div class="mx-end">🌿 Bạn đã xem hết bài mới ' + (days || 14) + ' ngày qua. Nghỉ tay, gọi điện hỏi thăm ai đó nhé.</div>';
  }
  var POSTS = {};
  function postHtml(p) {
    POSTS[p.id] = p;
    var k = KIND[p.kind] || KIND.moment;
    var who = p.kind === 'thanks' && p.toUser ? ' <span class="mx-mut">cảm ơn</span> <b data-mxu="' + p.toUser.id + '">' + esc(p.toUser.name) + '</b>' : '';
    var rx = RX.map(function (r) { return '<button class="mx-rx' + (p.myReaction === r[0] ? ' on' : '') + '" data-mxr="' + r[0] + '" data-id="' + p.id + '" aria-pressed="' + (p.myReaction === r[0]) + '">' + r[1] + ' ' + r[2] + '</button>'; }).join('');
    var by = p.isAuthor && p.reactedBy && p.reactedBy.length ? '<div class="mx-by">💌 ' + esc(p.reactedBy.map(function (x) { return x.name; }).slice(0, 4).join(', ')) + (p.reactedBy.length > 4 ? ' và vài người nữa' : '') + ' đã gửi cảm xúc cho bạn</div>' : '';
    return '<article class="mx-post" data-post="' + p.id + '"><header><button class="mx-pu" data-mxu="' + p.author.id + '">' + av(p.author, 42) + '</button><div><b data-mxu="' + p.author.id + '">' + esc(p.author.name) + '</b>' + who +
      '<div class="mx-meta">' + k[0] + ' ' + ago(p.createdAt) + ' · ' + ctag(p.circle) + '</div></div>' + (p.isAuthor ? '<button class="mx-more" data-mxdel="' + p.id + '" aria-label="Xóa bài">🗑</button>' : '') + '</header>' +
      (p.text ? '<p class="mx-txt' + (p.text.length < 90 && !p.image ? ' big' : '') + '">' + esc(p.text) + '</p>' : '') +
      (p.image ? '<img class="mx-img" src="' + esc(p.image) + '" alt="Ảnh của ' + esc(p.author.name) + '" loading="lazy">' : '') + by +
      '<footer>' + rx + '<button class="mx-rx" data-mxc="' + p.id + '">💬 ' + (p.comments ? p.comments + ' ' : '') + 'Bình luận</button></footer></article>';
  }
  function demoFeed() {
    var d = [
      { id: 'd1', author: { id: 'demo1', name: 'Mẹ (bài mẫu)' }, circle: 'family', kind: 'moment', text: 'Hôm nay mẹ nấu canh chua, nhớ mấy đứa nhỏ quá. Cuối tuần về ăn cơm nhé! 🍲', createdAt: new Date(Date.now() - 3600e3).toISOString(), comments: 2 },
      { id: 'd2', author: { id: 'demo2', name: 'Lan (bài mẫu)' }, circle: 'friends', kind: 'thanks', toUser: { id: 'demo3', name: 'Mai' }, text: 'Cảm ơn Mai đã chở mình đi khám hôm qua. Có bạn thân thật tốt 💛', createdAt: new Date(Date.now() - 86400e3).toISOString(), comments: 0 }
    ];
    return '<div class="mx-note">👋 Đây là bài mẫu. <b>Tạo tài khoản miễn phí</b> để thấy bài thật của người thân và đăng điều tốt của bạn.<br><button class="mx-btn sm" data-mx="login">Tạo tài khoản / Đăng nhập</button></div>' +
      d.map(function (p) { return postHtml(p).replace(/data-mx(r|c|u|del)="[^"]*"/g, 'data-mx="login"'); }).join('');
  }

  /* ------------------------------------------------------------ đăng bài */
  var draft = { kind: 'moment', img: null };
  function openCompose(opt) {
    if (needLogin('Đăng nhập để chia sẻ điều tốt với người thân.')) return;
    opt = opt || {};
    if (opt.kind) draft.kind = opt.kind;
    var circle = opt.circle || localStorage.getItem('mxh-lastc') || curCircle();
    var k = KIND[draft.kind];
    var acc = (links && links.members || []).filter(function (m) { return m.status === 'accepted'; });
    var b = sheet(
      '<div class="mx-kinds">' + ['moment', 'thanks', 'photo'].map(function (x) { return '<button data-mxk="' + x + '" class="' + (draft.kind === x ? 'on' : '') + '">' + KIND[x][0] + ' ' + KIND[x][1] + '</button>'; }).join('') + '</div>' +
      (draft.kind === 'thanks' ? '<label class="mx-lbl">Gửi lời cảm ơn tới<select id="mxTo"><option value="">(Không chọn ai cụ thể)</option>' + acc.map(function (m) { return '<option value="' + m.user.id + '">' + esc(m.user.name) + '</option>'; }).join('') + '</select></label>' : '') +
      '<textarea id="mxText" maxlength="2000" rows="4" placeholder="' + esc(k[2]) + '">' + esc(opt.text || draft.text || '') + '</textarea>' +
      '<div id="mxPrev">' + (draft.img ? '<div class="mx-prev"><img src="' + draft.img + '" alt=""><button data-mximgx aria-label="Bỏ ảnh">✕</button></div>' : '') + '</div>' +
      '<label class="mx-btn ghost mx-file">📷 ' + (draft.img ? 'Đổi ảnh' : 'Thêm ảnh') + '<input type="file" accept="image/*" id="mxFile" hidden></label>' +
      '<p class="mx-lbl">Ai được xem?</p>' + circleChips('pc', circle, { sub: true }) +
      '<button class="mx-btn" id="mxPost">Đăng</button>' +
      '<p class="mx-mut mx-small">Ở Ýkiến không ai đếm lượt thích công khai. Người thân chỉ gửi lời cảm ơn, thương, vỗ tay.</p>',
      { title: 'Chia sẻ điều tốt', id: 'compose', focus: '#mxText', keep: sheetId() === 'compose' });
    $('#mxText', b).oninput = function () { draft.text = this.value; };
    b.querySelectorAll('[data-mxk]').forEach(function (x) { x.onclick = function () { draft.kind = x.dataset.mxk; openCompose({ circle: picked(b, 'pc') }); }; });
    $('#mxFile', b).onchange = async function () {
      var f = this.files[0]; if (!f) return;
      try { draft.img = await A.shrink(f, 1280, 0.78); if (draft.kind === 'moment') draft.kind = 'photo'; openCompose({ circle: picked(b, 'pc') }); } catch (x) { err(x); }
    };
    var ix = $('[data-mximgx]', b); if (ix) ix.onclick = function () { draft.img = null; openCompose({ circle: picked(b, 'pc') }); };
    $('#mxPost', b).onclick = async function () {
      var text = $('#mxText', b).value.trim(), c = picked(b, 'pc');
      if (!text && !draft.img) return toast('Bạn viết vài dòng hoặc thêm ảnh nhé');
      busy(this, true);
      try {
        await A.post('/posts', { circle: c, kind: draft.kind, text: text, image: draft.img, toUserId: ($('#mxTo', b) || {}).value || undefined });
        localStorage.setItem('mxh-lastc', c); draft = { kind: 'moment', img: null }; close();
        toast('Đã đăng cho vòng ' + CM[c].n); feedF = 'all';
        if (Y.view !== 'home') Y.go('home'); else Y.render();
        rerenderFeed(true);
      } catch (x) { err(x); busy(this, false); }
    };
  }

  /* ------------------------------------------------------------ cảm xúc, bình luận, xóa */
  document.addEventListener('click', async function (e) {
    var r = e.target.closest('[data-mxr]');
    if (r) {
      if (needLogin()) return;
      var id = r.dataset.id, p = POSTS[id], type = p && p.myReaction === r.dataset.mxr ? null : r.dataset.mxr;
      try {
        var res = await A.post('/posts/' + id + '/react', { type: type });
        if (p) p.myReaction = res.myReaction;
        var art = r.closest('.mx-post');
        art.querySelectorAll('[data-mxr]').forEach(function (x) { var on = x.dataset.mxr === res.myReaction; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        if (res.myReaction) { r.classList.add('pop'); setTimeout(function () { r.classList.remove('pop'); }, 400); }
        cacheAt = {};
      } catch (x) { err(x); }
      return;
    }
    var c = e.target.closest('[data-mxc]'); if (c) { if (!needLogin()) openComments(c.dataset.mxc); return; }
    var d = e.target.closest('[data-mxdel]');
    if (d) {
      if (!confirm('Xóa bài này? Bình luận và cảm xúc của bài cũng mất.')) return;
      try { await A.del('/posts/' + d.dataset.mxdel); toast('Đã xóa bài'); rerenderFeed(true); if (sheetId().indexOf('prof') === 0) openProfile(sheetId().split(':')[1], true); } catch (x) { err(x); }
      return;
    }
    var u = e.target.closest('[data-mxu]'); if (u) { if (!needLogin()) openProfile(u.dataset.mxu); return; }
    var f = e.target.closest('[data-mxf]');
    if (f) { feedF = f.dataset.mxf; document.querySelectorAll('[data-mxf]').forEach(function (x) { x.classList.toggle('on', x === f); }); var el = $('#mxPosts'); if (el) { el.innerHTML = cache[feedF] || '<p class="mx-mut">Đang tải…</p>'; loadFeed(false); } return; }
    if (e.target.closest('[data-mxreload]')) { rerenderFeed(true); return; }
    var m = e.target.closest('[data-mx]'); if (m) { e.preventDefault(); open(m.dataset.mx); }
  });

  async function openComments(id, keep) {
    backTo.cm = function (x) { openComments(x, true); };
    var b = sheet('<p class="mx-mut">Đang tải…</p>', { title: 'Bình luận', id: 'cm:' + id, keep: keep });
    try {
      var list = await A.get('/posts/' + id + '/comments'), p = POSTS[id];
      b.innerHTML = (p ? '<div class="mx-qpost"><b>' + esc(p.author.name) + '</b>: ' + esc((p.text || '📷 Ảnh').slice(0, 140)) + '</div>' : '') +
        (list.length ? list.map(function (c) {
          return '<div class="mx-cm">' + av(c.user, 34) + '<div><b data-mxu="' + c.user.id + '">' + esc(c.user.name) + '</b> <span class="mx-mut mx-small">' + ago(c.createdAt) + '</span><p>' + esc(c.text) + '</p></div>' + (c.mine || (p && p.isAuthor) ? '<button class="mx-more" data-mxcdel="' + c.id + '" aria-label="Xóa">✕</button>' : '') + '</div>';
        }).join('') : '<p class="mx-mut">Chưa có bình luận. Bạn nói vài lời ấm áp nhé.</p>') +
        '<form class="mx-send" id="mxCm"><input name="t" maxlength="1000" placeholder="Viết bình luận…" autocomplete="off"><button class="mx-btn sm">Gửi</button></form>';
      $('#mxCm', b).onsubmit = async function (e) {
        e.preventDefault(); var v = this.t.value.trim(); if (!v) return; var bt = $('button', this); busy(bt, true);
        try { await A.post('/posts/' + id + '/comments', { text: v }); if (p) p.comments++; cacheAt = {}; openComments(id, true); var cb = document.querySelector('[data-mxc="' + id + '"]'); if (cb && p) cb.textContent = '💬 ' + p.comments + ' Bình luận'; }
        catch (x) { err(x); busy(bt, false); }
      };
      b.querySelectorAll('[data-mxcdel]').forEach(function (x) { x.onclick = async function () { try { await A.del('/comments/' + x.dataset.mxcdel); if (p) p.comments--; cacheAt = {}; openComments(id, true); } catch (y) { err(y); } }; });
      var inp = $('#mxCm input', b); setTimeout(function () { inp && inp.focus(); }, 50);
      b.scrollTop = b.scrollHeight;
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }

  /* ------------------------------------------------------------ hồ sơ */
  async function openProfile(uid, keep) {
    backTo.prof = function (x) { openProfile(x, true); };
    if (me && uid === me.user.id) return openMe(keep);
    var b = sheet('<p class="mx-mut">Đang tải…</p>', { title: 'Hồ sơ', id: 'prof:' + uid, keep: keep });
    try {
      var r = await A.get('/people/' + uid), rel = r.relation;
      var acts = '';
      if (rel && rel.status === 'accepted') {
        acts = '<div class="mx-row"><button class="mx-btn" data-mxmsg="' + uid + '">💬 Nhắn tin</button><button class="mx-btn ghost" data-mxthank>🙏 Gửi lời cảm ơn</button></div>' +
          '<p class="mx-lbl">Trong vòng của bạn</p>' + circleChips('mv', rel.circle, { noSelf: true, noWorld: true }) + '<button class="mx-lnk danger" data-mxunlink>Bỏ kết nối</button>';
      } else if (rel && rel.direction === 'incoming') {
        acts = '<p class="mx-lbl">' + esc(r.user.name) + ' muốn kết nối với bạn. Xếp vào vòng nào?</p>' + circleChips('ac', 'family', { noSelf: true, noWorld: true }) + '<button class="mx-btn" data-mxacc>Đồng ý</button>';
      } else if (rel && rel.direction === 'outgoing') {
        acts = '<div class="mx-note">⏳ Đã gửi lời mời, chờ ' + esc(r.user.name) + ' đồng ý.</div>';
      } else {
        acts = '<p class="mx-lbl">Kết nối và xếp vào vòng</p>' + circleChips('iv', 'family', { noSelf: true, noWorld: true }) + '<button class="mx-btn" data-mxinv>Gửi lời mời kết nối</button>';
      }
      b.innerHTML = '<div class="mx-center">' + av(r.user, 84) + '<h3>' + esc(r.user.name) + '</h3>' + (rel && rel.circle ? ctag(rel.circle) : '') + (r.bio ? '<p>' + esc(r.bio) + '</p>' : '') + '</div>' + acts +
        '<h4 class="mx-h4">Bài bạn được xem</h4>' + (r.posts.length ? r.posts.map(postHtml).join('') : '<p class="mx-mut">Chưa có bài nào bạn được xem.</p>');
      var q = function (s) { return $(s, b); };
      if (q('[data-mxmsg]')) q('[data-mxmsg]').onclick = function () { openThread(uid); };
      if (q('[data-mxthank]')) q('[data-mxthank]').onclick = function () { draft.kind = 'thanks'; openCompose({ circle: rel.circle }); setTimeout(function () { var s = $('#mxTo'); if (s) s.value = uid; }, 30); };
      b.querySelectorAll('input[name="mv"]').forEach(function (x) { x.onchange = async function () { try { await A.post('/links/move', { userId: uid, circle: x.value }); links = null; toast('Đã chuyển sang vòng ' + CM[x.value].n); } catch (y) { err(y); } }; });
      if (q('[data-mxunlink]')) q('[data-mxunlink]').onclick = async function () { if (!confirm('Bỏ kết nối với ' + r.user.name + '? Hai bạn sẽ không thấy bài trong vòng của nhau nữa.')) return; try { await A.post('/links/remove', { userId: uid }); links = null; rerenderFeed(true); openProfile(uid, true); } catch (y) { err(y); } };
      if (q('[data-mxacc]')) q('[data-mxacc]').onclick = async function () { try { await A.post('/links/accept', { userId: uid, circle: picked(b, 'ac') }); links = null; refreshMe(); rerenderFeed(true); openProfile(uid, true); } catch (y) { err(y); } };
      if (q('[data-mxinv]')) q('[data-mxinv]').onclick = async function () { busy(this, true); try { await A.post('/links/invite', { userId: uid, circle: picked(b, 'iv') }); links = null; openProfile(uid, true); } catch (y) { err(y); busy(this, false); } };
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  async function openMe(keep) {
    if (needLogin()) return;
    backTo.me = function () { openMe(true); };
    var b = sheet('<p class="mx-mut">Đang tải…</p>', { title: 'Hồ sơ của tôi', id: 'me', keep: keep });
    try {
      await refreshMe();
      var r = await A.get('/people/' + me.user.id);
      b.innerHTML = '<div class="mx-center"><label class="mx-avedit">' + av(me.user, 96) + '<span>📷 Đổi ảnh</span><input type="file" accept="image/*" id="mxAv" hidden></label>' +
        '<p class="mx-mut mx-small">Tên đăng nhập: ' + esc(me.user.username || '') + '</p></div>' +
        '<form class="mx-form" id="mxMe"><label>Tên hiển thị<input name="name" maxlength="40" value="' + esc(me.user.name) + '"></label>' +
        '<label>Đôi dòng về bạn<textarea name="bio" maxlength="300" rows="2" placeholder="Ví dụ: Thích nấu ăn, mê đố vui">' + esc(me.bio) + '</textarea></label><button class="mx-btn">Lưu</button></form>' +
        '<div class="mx-row"><button class="mx-btn ghost" data-mx="people">👥 Người thân của tôi</button><button class="mx-btn ghost" data-mx="notifs">🔔 Thông báo</button></div>' +
        '<h4 class="mx-h4">Bài của tôi (gần nhất)</h4>' + (r.posts.length ? r.posts.map(postHtml).join('') : '<p class="mx-mut">Bạn chưa đăng bài nào.</p>') +
        '<button class="mx-lnk danger" id="mxOut">Đăng xuất</button>';
      $('#mxMe', b).onsubmit = async function (e) { e.preventDefault(); var bt = $('button', this); busy(bt, true); try { me = await A.patch('/me', { name: this.name.value, bio: this.bio.value }); A.setUser(me.user); toast('Đã lưu'); paintBadges(); cache = {}; } catch (x) { err(x); } busy(bt, false); };
      $('#mxAv', b).onchange = async function () { var f = this.files[0]; if (!f) return; try { var d = await A.shrink(f, 256, 0.8); me = await A.patch('/me', { avatar: d }); A.setUser(me.user); paintBadges(); cache = {}; openMe(true); toast('Đã đổi ảnh đại diện'); } catch (x) { err(x); } };
      $('#mxOut', b).onclick = function () { if (!confirm('Đăng xuất khỏi Ýkiến trên máy này?')) return; A.logout(); me = null; links = null; close(); refreshMe(); rerenderFeed(true); Y.render(); };
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }

  /* ------------------------------------------------------------ người thân: lời mời, tìm, danh sách theo vòng */
  async function openPeople(keep) {
    if (needLogin('Đăng nhập để kết nối với người thân.')) return;
    backTo.people = function () { openPeople(true); };
    var b = sheet('<p class="mx-mut">Đang tải…</p>', { title: 'Người thân của tôi', id: 'people', keep: keep });
    try {
      links = await A.get('/links');
      var inc = links.incoming, mem = links.members;
      var html = '';
      if (inc.length) html += '<h4 class="mx-h4">💌 Lời mời kết nối</h4>' + inc.map(function (x) {
        return '<div class="mx-inv" data-uid="' + x.user.id + '"><div class="mx-pl">' + av(x.user, 40) + '<div><b>' + esc(x.user.name) + '</b><div class="mx-mut mx-small">muốn kết nối · ' + ago(x.at) + '</div></div></div>' +
          '<p class="mx-lbl">Xếp vào vòng</p>' + circleChips('ic' + x.user.id.slice(0, 8), x.theirCircle === 'world' ? 'friends' : x.theirCircle, { noSelf: true, noWorld: true }) +
          '<div class="mx-row"><button class="mx-btn sm" data-acc>Đồng ý</button><button class="mx-btn sm ghost" data-dec>Để sau</button></div></div>';
      }).join('');
      html += '<h4 class="mx-h4">🔗 Mời qua Zalo</h4><p class="mx-mut">Gửi link cho người thân. Họ mở link, tạo tài khoản là hai người nối với nhau luôn.</p>' +
        '<div class="mx-invbtns">' + CIR.filter(function (c) { return c.k !== 'self' && c.k !== 'world'; }).map(function (c) { return '<button class="mx-btn ghost sm" data-share="' + c.k + '" style="--cc:' + c.c + '">' + c.ic + ' Mời vào ' + esc(c.n) + '</button>'; }).join('') + '</div>' +
        '<h4 class="mx-h4">🔎 Tìm theo số điện thoại hoặc tên</h4><form class="mx-send" id="mxFind"><input name="q" placeholder="0901234567 hoặc tên" autocomplete="off"><button class="mx-btn sm">Tìm</button></form><div id="mxFound"></div>';
      CIR.filter(function (c) { return c.k !== 'self'; }).forEach(function (c) {
        var ms = mem.filter(function (m) { return m.circle === c.k; });
        if (!ms.length) return;
        html += '<h4 class="mx-h4">' + c.ic + ' ' + esc(c.n) + ' <span class="mx-mut">(' + ms.length + ')</span></h4><div class="mx-plist">' + ms.map(function (m) {
          return '<button class="mx-pl" data-mxu="' + m.user.id + '">' + av(m.user, 40) + '<div><b>' + esc(m.user.name) + '</b>' + (m.status === 'pending' ? '<div class="mx-mut mx-small">⏳ chờ đồng ý</div>' : '') + '</div></button>';
        }).join('') + '</div>';
      });
      if (!mem.length && !inc.length) html += '<p class="mx-mut">Chưa có ai trong vòng của bạn.</p>';
      b.innerHTML = html;
      b.querySelectorAll('.mx-inv').forEach(function (el) {
        var uid = el.dataset.uid;
        $('[data-acc]', el).onclick = async function () { busy(this, true); try { await A.post('/links/accept', { userId: uid, circle: picked(el, 'ic' + uid.slice(0, 8)) }); toast('Đã kết nối'); refreshMe(); rerenderFeed(true); openPeople(true); } catch (x) { err(x); busy(this, false); } };
        $('[data-dec]', el).onclick = async function () { try { await A.post('/links/decline', { userId: uid }); refreshMe(); openPeople(true); } catch (x) { err(x); } };
      });
      b.querySelectorAll('[data-share]').forEach(function (x) { x.onclick = function () { shareInvite(x.dataset.share, x); }; });
      $('#mxFind', b).onsubmit = async function (e) {
        e.preventDefault(); var v = this.q.value.trim(), out = $('#mxFound', b);
        if (v.length < 2) return toast('Bạn nhập ít nhất 2 ký tự');
        out.innerHTML = '<p class="mx-mut">Đang tìm…</p>';
        try {
          var rs = await A.get('/people?q=' + encodeURIComponent(v));
          out.innerHTML = rs.length ? '<div class="mx-plist">' + rs.map(function (u) { return '<button class="mx-pl" data-mxu="' + u.id + '">' + av(u, 40) + '<div><b>' + esc(u.name) + '</b><div class="mx-mut mx-small">' + (u.relation ? (u.relation.status === 'accepted' ? 'Đã kết nối' : 'Đang chờ') : 'Bấm để kết nối') + '</div></div></button>'; }).join('') + '</div>'
            : '<p class="mx-mut">Không thấy ai. Bạn gửi link mời qua Zalo ở trên nhé.</p>';
        } catch (x) { out.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
      };
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }

  /* ------------------------------------------------------------ thông báo */
  var NIC = { reaction: '💌', comment: '💬', invite: '👋', accepted: '🤝', thanks: '🙏', message: '✉️' };
  async function openNotifs(keep) {
    if (needLogin()) return;
    backTo.notifs = function () { openNotifs(true); };
    var b = sheet('<p class="mx-mut">Đang tải…</p>', { title: 'Thông báo', id: 'notifs', keep: keep === true });
    try {
      var list = await A.get('/notifications');
      var pushOk = 'PushManager' in window && 'serviceWorker' in navigator && 'Notification' in window;
      var granted = pushOk && Notification.permission === 'granted' && localStorage.getItem('mxh-push') === '1';
      b.innerHTML = (pushOk && !granted ? '<div class="mx-note">🔔 Bật thông báo để biết ngay khi người thân cảm ơn, nhắn tin cho bạn.<br><button class="mx-btn sm" id="mxPush">Bật thông báo</button></div>'
        : !pushOk ? '<p class="mx-mut mx-small">Trên iPhone: thêm app vào Màn hình chính (Safari > Chia sẻ > Thêm vào MH chính) rồi mở từ đó để bật thông báo.</p>' : '') +
        (list.length ? list.map(function (n) {
          return '<button class="mx-nt' + (n.read ? '' : ' new') + '" ' + (n.postId ? 'data-mxc="' + n.postId + '"' : n.type === 'invite' ? 'data-mx="people"' : n.actor ? 'data-mxu="' + n.actor.id + '"' : '') + '>' + (n.actor ? av(n.actor, 38) : '') + '<span><span class="mx-ni">' + (NIC[n.type] || '🔔') + '</span> ' + esc(n.text) + '<small>' + ago(n.createdAt) + '</small></span></button>';
        }).join('') : '<p class="mx-mut">Chưa có thông báo nào.</p>');
      var pb = $('#mxPush', b); if (pb) pb.onclick = function () { enablePush(pb); };
      if (list.some(function (n) { return !n.read; })) { await A.post('/notifications/read'); counts.n = 0; paintBadges(); }
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  function b64u(s) { var p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')), a = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  async function enablePush(btn) {
    busy(btn, true);
    try {
      var perm = await Notification.requestPermission();
      if (perm !== 'granted') throw new Error('Bạn chưa cho phép thông báo. Có thể bật lại trong Cài đặt của máy.');
      var scope = new URL('../', location.href).href;
      var reg = await navigator.serviceWorker.getRegistration(scope) || await navigator.serviceWorker.register('../sw.js', { scope: scope });
      if (!reg.active) await navigator.serviceWorker.ready;
      var k = await A.get('/push/key');
      var sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(k.publicKey) });
      await A.post('/push/subscribe', sub.toJSON());
      localStorage.setItem('mxh-push', '1'); toast('Đã bật thông báo'); openNotifs(true);
    } catch (x) { err(x); busy(btn, false); }
  }

  /* ------------------------------------------------------------ tin nhắn */
  var threadT = 0;
  async function openMsgs(keep) {
    if (needLogin()) return;
    backTo.msgs = function () { openMsgs(true); };
    var b = sheet('<p class="mx-mut">Đang tải…</p>', { title: 'Tin nhắn', id: 'msgs', keep: keep === true });
    try {
      var cv = await A.get('/messages');
      if (!links) links = await A.get('/links');
      var acc = links.members.filter(function (m) { return m.status === 'accepted'; });
      b.innerHTML = (acc.length ? '<label class="mx-lbl">Nhắn cho<select id="mxNew"><option value="">Chọn người thân…</option>' + acc.map(function (m) { return '<option value="' + m.user.id + '">' + CM[m.circle].ic + ' ' + esc(m.user.name) + '</option>'; }).join('') + '</select></label>'
        : '<div class="mx-note">Kết nối với người thân trước, rồi hai người nhắn tin cho nhau ở đây.<br><button class="mx-btn sm" data-mx="people">Mời người thân</button></div>') +
        (cv.length ? cv.map(function (c) { return '<button class="mx-nt' + (c.unread ? ' new' : '') + '" data-mxmsg="' + c.user.id + '">' + av(c.user, 42) + '<span><b>' + esc(c.user.name) + '</b>' + (c.unread ? ' ' + badge(c.unread) : '') + '<br>' + esc(c.last.slice(0, 80)) + '<small>' + ago(c.lastAt) + '</small></span></button>'; }).join('') : '<p class="mx-mut">Chưa có cuộc trò chuyện nào.</p>');
      var s = $('#mxNew', b); if (s) s.onchange = function () { if (s.value) openThread(s.value); };
      b.querySelectorAll('[data-mxmsg]').forEach(function (x) { x.onclick = function () { openThread(x.dataset.mxmsg); }; });
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  document.addEventListener('click', function (e) { var x = e.target.closest('[data-mxmsg]'); if (x && !x.onclick) openThread(x.dataset.mxmsg); });
  async function openThread(uid, keep) {
    backTo.th = function (x) { openThread(x, true); };
    clearInterval(threadT);
    var b = sheet('<p class="mx-mut">Đang tải…</p>', { title: 'Tin nhắn', id: 'th:' + uid, keep: keep });
    var last = '';
    async function load() {
      try {
        var r = await A.get('/messages/' + uid);
        var key = r.messages.length + ':' + (r.messages.length ? r.messages[r.messages.length - 1].id : '');
        if (key === last) return; last = key;
        $('.mx-ttl').textContent = r.user.name;
        var box = $('#mxTh', b);
        var html = r.messages.length ? r.messages.map(function (m) { return '<div class="mx-bub' + (m.mine ? ' me' : '') + '">' + esc(m.text) + '<small>' + ago(m.createdAt) + '</small></div>'; }).join('') : '<p class="mx-mut">Gửi lời hỏi thăm đầu tiên nhé 👋</p>';
        if (!box) {
          b.innerHTML = '<div id="mxTh" class="mx-th">' + html + '</div><form class="mx-send sticky" id="mxSend"><input name="t" maxlength="2000" placeholder="Nhắn tin…" autocomplete="off"><button class="mx-btn sm">Gửi</button></form>';
          $('#mxSend', b).onsubmit = async function (e) {
            e.preventDefault(); var v = this.t.value.trim(); if (!v) return; var f = this, bt = $('button', f); busy(bt, true);
            try { await A.post('/messages/' + uid, { text: v }); f.t.value = ''; last = ''; await load(); } catch (x) { err(x); }
            busy(bt, false); f.t.focus();
          };
          setTimeout(function () { var i = $('#mxSend input', b); i && i.focus(); }, 50);
        } else box.innerHTML = html;
        b.scrollTop = b.scrollHeight;
        refreshMe();
      } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; clearInterval(threadT); }
    }
    await load();
    threadT = setInterval(function () { if (sheetId() === 'th:' + uid && document.visibilityState === 'visible') load(); else if (sheetId() !== 'th:' + uid) clearInterval(threadT); }, 6000);
  }

  /* ------------------------------------------------------------ mở theo tên (dùng cho cả game ở trang ngoài) */
  function open(k, arg) {
    if (k === 'compose') return openCompose(arg || {});
    if (k === 'people') return openPeople(sheetId() === 'people');
    if (k === 'notifs') return openNotifs();
    if (k === 'msgs') return openMsgs();
    if (k === 'me') return A.token() ? openMe() : openLogin();
    if (k === 'login') return openLogin();
    if (k === 'feed') { if (Y.view !== 'home') Y.go('home'); setTimeout(function () { var f = $('.mx-feed'); f && f.scrollIntoView({ behavior: 'smooth' }); }, 60); }
  }
  window.MXH = { open: open, counts: counts, refresh: function () { refreshMe(); rerenderFeed(true); } };

  /* ------------------------------------------------------------ CSS */
  var css = document.createElement('style');
  css.textContent = [
    '.mx-hd{display:flex;gap:4px;align-items:center;margin-right:4px}',
    '.mx-hb{position:relative;border:0;background:rgba(255,255,255,.2);color:#fff;border-radius:99px;min-width:36px;min-height:36px;font-size:16px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0 8px;font-weight:700}',
    '.mx-hb.mx-me{padding:0 3px;font-size:13px}.mx-hb.mx-me .mx-av{border:2px solid #fff}',
    '.mx-bd{position:absolute;top:-3px;right:-3px;background:#e8384f;color:#fff;border-radius:99px;font:800 10px/16px system-ui;min-width:16px;height:16px;padding:0 4px;font-style:normal}',
    '.mx-lnk .mx-bd,.mx-nt .mx-bd{position:static;display:inline-block;vertical-align:middle}',
    '.mx-av{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;color:#fff;font-weight:800;object-fit:cover;flex:none}',
    '#mxFab{position:fixed;left:max(16px,calc(50% - 224px));bottom:calc(148px + env(safe-area-inset-bottom));z-index:7;border:0;border-radius:99px;background:var(--co);color:#fff;font:800 15px system-ui;min-height:48px;padding:0 18px 0 14px;display:flex;align-items:center;gap:6px;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer}',
    '#mxFab b{font-size:22px;line-height:1}',
    'html.ykwide #mxFab{left:auto;right:24px;bottom:24px}',
    'html.tvm #mxFab,html.tvm .mx-hd{display:none!important}',
    '.mx-feed{margin:18px 0 8px}.mx-fh{display:flex;align-items:center;justify-content:space-between;gap:8px}.mx-fh h2{margin:0}',
    '.mx-lnk{border:0;background:none;color:var(--co);font-weight:700;font-size:14px;cursor:pointer;padding:8px 4px;min-height:40px}.mx-lnk.danger{color:#d6336c;display:block;margin:16px auto 0}',
    '.mx-comp{display:flex;align-items:center;gap:10px;width:100%;margin:10px 0;padding:10px 14px;border:1px solid var(--line);border-radius:16px;background:var(--bg);color:var(--mut);font:inherit;font-size:15px;cursor:pointer;text-align:left;min-height:56px}',
    '.mx-comp>span:not(.mx-av){flex:1}.mx-comp i{font-style:normal;font-size:20px}',
    '.mx-filt{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.mx-filt::-webkit-scrollbar{display:none}',
    '.mx-filt button{flex:none;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:6px 12px;font:600 13px inherit;cursor:pointer;min-height:36px}',
    '.mx-filt button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}',
    '.mx-post{background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:12px 14px;margin:10px 0;max-width:680px}',
    '.mx-post header{display:flex;gap:10px;align-items:flex-start;position:static;background:none;padding:0;color:var(--ink)}.mx-post header>div{flex:1;min-width:0}',
    '.mx-post header b{cursor:pointer}.mx-pu{border:0;background:none;padding:0;cursor:pointer}',
    '.mx-meta{font-size:12.5px;color:var(--mut);margin-top:2px;display:flex;gap:4px;align-items:center;flex-wrap:wrap}',
    '.mx-ctag{display:inline-block;border-radius:99px;padding:1px 8px;font-size:11.5px;font-weight:700;color:var(--cc);background:color-mix(in srgb,var(--cc) 12%,transparent)}',
    '.mx-txt{margin:10px 0 6px;white-space:pre-wrap;word-wrap:break-word;line-height:1.5}.mx-txt.big{font-size:19px;font-weight:600}',
    '.mx-img{display:block;width:100%;max-height:560px;object-fit:cover;border-radius:12px;margin:8px 0}',
    '.mx-post footer{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;border-top:1px solid var(--line);padding-top:8px}',
    '.mx-rx{border:1px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:99px;padding:6px 11px;font:600 13px inherit;cursor:pointer;min-height:38px;transition:transform .15s}',
    '.mx-rx.on{background:color-mix(in srgb,var(--co) 16%,var(--bg));border-color:var(--co);color:var(--co)}.mx-rx.pop{transform:scale(1.15)}',
    '.mx-by{font-size:13px;color:var(--mut);margin-top:6px}',
    '.mx-more{border:0;background:none;cursor:pointer;font-size:16px;opacity:.6;min-width:36px;min-height:36px;color:var(--ink)}',
    '.mx-end,.mx-empty,.mx-note{text-align:center;color:var(--mut);padding:16px;border:1px dashed var(--line);border-radius:16px;margin:12px 0;line-height:1.5}',
    '.mx-note{text-align:left;border-style:solid;background:var(--bg2);color:var(--ink)}',
    '.mx-mut{color:var(--mut)}.mx-small{font-size:12.5px}',
    '.mx-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:99px;background:var(--co);color:#fff;font:800 15px inherit;padding:0 20px;min-height:46px;cursor:pointer;margin-top:10px}',
    '.mx-btn.sm{min-height:38px;font-size:14px;padding:0 14px}.mx-btn.ghost{background:var(--bg2);color:var(--ink);border:1px solid var(--line)}',
    '.mx-btn:disabled{opacity:.6;cursor:wait}',
    '#mxSheet{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45);display:none;align-items:flex-end;justify-content:center}#mxSheet.on{display:flex}',
    '#mxSheet .mx-in{background:var(--bg);color:var(--ink);width:100%;max-width:560px;max-height:92%;border-radius:22px 22px 0 0;display:flex;flex-direction:column;animation:mxup .18s ease-out}',
    'html.ykwide #mxSheet{align-items:center}html.ykwide #mxSheet .mx-in{border-radius:22px;max-height:94%;max-width:620px}',
    '@keyframes mxup{from{transform:translateY(30px);opacity:.5}}@media (prefers-reduced-motion:reduce){#mxSheet .mx-in{animation:none}}',
    '.mx-sh{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--line)}.mx-sh b{flex:1;text-align:center;font-size:17px}',
    '.mx-x{border:0;background:var(--bg2);color:var(--ink);border-radius:50%;width:40px;height:40px;font-size:18px;cursor:pointer}',
    '.mx-body{overflow-y:auto;padding:14px 16px calc(18px + env(safe-area-inset-bottom));flex:1}',
    '.mx-form label,.mx-lbl{display:block;font-weight:700;font-size:14px;margin:12px 0 4px}',
    '.mx-form input,.mx-form textarea,.mx-body textarea,.mx-body select,.mx-send input{display:block;width:100%;box-sizing:border-box;margin-top:4px;border:1px solid var(--line);border-radius:12px;padding:11px 12px;font:inherit;font-size:16px;background:var(--bg2);color:var(--ink)}',
    '.mx-form .mx-btn{width:100%}',
    '.mx-tabs{display:flex;gap:6px;background:var(--bg2);padding:4px;border-radius:99px;margin:10px 0}.mx-tabs button{flex:1;border:0;background:none;border-radius:99px;min-height:40px;font:700 14px inherit;color:var(--ink);cursor:pointer}.mx-tabs button.on{background:var(--bg);box-shadow:0 1px 4px rgba(0,0,0,.12)}',
    '.mx-kinds{display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap}.mx-kinds button{border:1px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:99px;padding:7px 12px;font:700 13.5px inherit;cursor:pointer;min-height:38px}.mx-kinds button.on{background:var(--ink);color:var(--bg)}',
    '.mx-cps{display:flex;flex-wrap:wrap;gap:6px}.mx-cp input{position:absolute;opacity:0;pointer-events:none}',
    '.mx-cp span{display:block;border:2px solid var(--line);border-radius:14px;padding:7px 12px;cursor:pointer;font-weight:700;font-size:14px}.mx-cp small{display:block;font-weight:500;color:var(--mut);font-size:11.5px}',
    '.mx-cp input:checked+span{border-color:var(--cc);background:color-mix(in srgb,var(--cc) 12%,transparent);color:var(--cc)}.mx-cp input:focus-visible+span{outline:3px solid var(--cc);outline-offset:2px}',
    '#mxPost{width:100%;margin-top:16px}',
    '.mx-file{margin-top:8px}.mx-prev{position:relative;margin-top:8px}.mx-prev img{width:100%;max-height:260px;object-fit:cover;border-radius:12px}.mx-prev button{position:absolute;top:6px;right:6px;border:0;border-radius:50%;width:34px;height:34px;background:rgba(0,0,0,.6);color:#fff;cursor:pointer}',
    '.mx-center{text-align:center}.mx-center h3{margin:8px 0 4px}.mx-center .mx-av{margin:0 auto}',
    '.mx-row{display:flex;gap:8px;flex-wrap:wrap}.mx-row .mx-btn{flex:1}',
    '.mx-h4{margin:20px 0 8px;font-size:15px}',
    '.mx-plist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}',
    '.mx-pl{display:flex;gap:10px;align-items:center;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:14px;padding:8px 10px;text-align:left;font:inherit;cursor:pointer;min-height:56px}',
    '.mx-inv{border:1px solid var(--line);border-radius:16px;padding:10px 12px;margin:8px 0}.mx-inv .mx-pl{border:0;padding:0}',
    '.mx-invbtns{display:flex;flex-wrap:wrap;gap:6px}.mx-invbtns .mx-btn{margin-top:4px}',
    '.mx-send{display:flex;gap:6px;align-items:center;margin-top:10px}.mx-send input{margin:0}.mx-send .mx-btn{margin:0;flex:none}',
    '.mx-send.sticky{position:sticky;bottom:-18px;background:var(--bg);padding:8px 0}',
    '.mx-cm{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line)}.mx-cm>div{flex:1}.mx-cm p{margin:2px 0 0;white-space:pre-wrap}',
    '.mx-qpost{background:var(--bg2);border-radius:12px;padding:8px 12px;margin-bottom:8px;font-size:14px}',
    '.mx-nt{display:flex;gap:10px;align-items:center;width:100%;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);text-align:left;font:inherit;padding:10px 4px;cursor:pointer;min-height:56px}',
    '.mx-nt.new{background:color-mix(in srgb,var(--co) 8%,transparent)}.mx-nt small{display:block;color:var(--mut);font-size:12px;margin-top:2px}',
    '.mx-th{display:flex;flex-direction:column;gap:6px;min-height:200px}',
    '.mx-bub{align-self:flex-start;max-width:78%;background:var(--bg2);border-radius:16px 16px 16px 4px;padding:8px 12px;white-space:pre-wrap;word-wrap:break-word}',
    '.mx-bub.me{align-self:flex-end;background:var(--co);color:#fff;border-radius:16px 16px 4px 16px}.mx-bub small{display:block;font-size:10.5px;opacity:.7;margin-top:2px}',
    '.mx-avedit{display:inline-block;cursor:pointer}.mx-avedit span{display:block;font-size:13px;color:var(--co);font-weight:700;margin-top:4px}',
    '.mx-busy{position:relative;color:transparent!important}.mx-busy::after{content:"…";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff}.mx-btn.ghost.mx-busy::after{color:var(--ink)}'
  ].join('\n');
  document.head.appendChild(css);

  /* ------------------------------------------------------------ khởi động */
  A.on(function () { refreshMe(); });
  paintBadges();
  refreshMe().then(function () { readInvite(); var f = $('#mxPosts'); if (f) loadFeed(true); });
  poll();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && A.token()) { refreshMe(); if ($('#mxPosts')) loadFeed(false); } });
  Y.render();
})();
