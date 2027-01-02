/* Nút tiện ích của game: Cài đặt, Chụp màn hình, Hộp thư, Trò chuyện nhanh, âm thanh.
   index.html gọi NVDX.init({...}) để đưa các biến của game vào đây. Kịch bản NvD chỉ có hình nút, không tả chi tiết. */
(function () {
  var X = null, $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var read = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  var write = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- cài đặt, lưu trên máy ---------- */
  var CD = Object.assign({ am: 1, rung: 1, bot: 5 }, read('nvd-caidat', {}));
  var canVib = typeof navigator.vibrate === 'function';

  /* ---------- âm thanh: tự tạo bằng WebAudio, không cần tải tệp ---------- */
  var ac = null;
  function audio() {
    if (!CD.am) return null;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch (e) { return null; }
    return ac;
  }
  function note(f, at, len, type, vol) {
    var a = ac, t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type || 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + len + 0.03);
  }
  var SND = {
    tap: [[620, 0, 0.07, 'triangle', 0.07]],
    ask: [[523, 0, 0.12], [784, 0.1, 0.18]],
    tick: [[980, 0, 0.05, 'square', 0.04]],
    ok: [[659, 0, 0.12], [784, 0.1, 0.12], [1047, 0.2, 0.28]],
    no: [[262, 0, 0.18, 'sawtooth', 0.07], [196, 0.16, 0.32, 'sawtooth', 0.07]],
    end: [[523, 0, 0.14], [659, 0.13, 0.14], [784, 0.26, 0.14], [1047, 0.39, 0.4]],
    cam: [[1800, 0, 0.03, 'square', 0.05], [1200, 0.07, 0.04, 'square', 0.05]]
  };
  function sfx(k) {
    if (audio()) SND[k].forEach(function (n) { note.apply(null, n); });
    if (CD.rung && canVib && (k === 'ok' || k === 'no')) { try { navigator.vibrate(k === 'ok' ? 40 : [60, 50, 60]); } catch (e) {} }
  }

  /* ---------- CÀI ĐẶT ---------- */
  function sw(k, n, s) { return '<div class="cdr"><label id="cd-l-' + k + '">' + n + (s ? '<small>' + s + '</small>' : '') + '</label><button class="sw" role="switch" aria-checked="' + !!CD[k] + '" aria-labelledby="cd-l-' + k + '" data-cd="' + k + '"></button></div>'; }
  function line(n, s, k, btn) { return '<div class="cdr"><b>' + n + (s ? '<small>' + s + '</small>' : '') + '</b><button class="chip t" data-cd="' + k + '">' + btn + '</button></div>'; }
  function settings(keep) {
    var g = X.G(), u = window.MXHAPI && MXHAPI.token() && MXHAPI.user(), old = keep && $('ps-body').scrollTop;
    var bots = [[3, 'Dễ'], [5, 'Vừa'], [7, 'Giỏi'], [9, 'Rất giỏi']];
    var h = '<div class="cd">' + sw('am', 'Âm thanh', 'Tiếng bấm nút, đúng, sai, sắp hết giờ. iPhone đang gạt im lặng thì không kêu.') +
      (canVib ? sw('rung', 'Rung khi đúng, sai') : '') +
      (g && g.online ? '' : '<div class="cdr"><b>Độ giỏi của bot<small>' + (g ? 'Áp dụng từ phòng sau.' : 'Bot đúng khoảng ' + CD.bot * 10 + '% số câu.') + '</small></b><div class="hchips">' + bots.map(function (b) { return '<button class="chip t' + (CD.bot === b[0] ? ' on' : '') + '" data-cd="bot" data-v="' + b[0] + '">' + b[1] + '</button>'; }).join('') + '</div></div>') +
      (document.fullscreenEnabled ? line('Toàn màn hình', '', 'full', document.fullscreenElement ? 'Thu nhỏ' : 'Phóng to') : '') +
      '<div class="cdr"><b>Ngôn ngữ</b>' + NGU.pick('chip t ngu-pick') + '</div>' +
      line('Cách chơi', 'Luật của từng kiểu phòng, 50/50, Cứu mạng.', 'luat', 'Xem') +
      (g ? '' : line('Tên và ảnh của bạn', esc(X.W().name), 'hoso', 'Đổi') +
        line('Tài khoản Zoyume', u ? 'Đang dùng: ' + esc(u.name || u.username) : 'Đăng nhập để giữ Hạt khi đổi máy và chơi cùng người thân.', 'tk', u ? 'Mở' : 'Đăng nhập')) +
      '</div>';
    X.small('CÀI ĐẶT', h, g ? [['leave', 'g', 'RỜI PHÒNG'], ['close', 'y', 'CHƠI TIẾP']] : [['close', 'y', 'ĐÓNG']]);
    if (keep) $('ps-body').scrollTop = old;
  }
  function rules() {
    var L = [['Liên tiếp', 'Ai đúng nhiều câu liền nhau nhất. Sai một câu là bị loại và giữ một nửa số điểm. Rời phòng trước khi sai thì giữ đủ điểm và chuỗi được lên bảng Kỷ lục. Có 50/50 và Cứu mạng.'],
      ['Nâng cao', 'Chọn 1 đến 3 lĩnh vực mình giỏi. Câu càng khó càng nhiều điểm. Sai là bị loại. Chỉ có 50/50.'],
      ['Đấu đội', '3 đội, mỗi đội 2 người. Điểm của cả đội cộng lại rồi chia đôi. Đội còn người là còn chơi.'],
      ['Thách Hạt', 'Mỗi câu ai cũng góp Hạt, người đúng và nhanh nhất lấy hết. Không ai đúng thì trả lại. Hết Hạt thì dừng.'],
      ['Phòng riêng', 'Chọn 5, 10, 20 hoặc 30 câu. Trả lời sai không bị loại.'],
      ['50/50', 'Bỏ bớt 2 đáp án sai.'], ['Cứu mạng', 'Bật trước khi trả lời: câu đó sai vẫn được ở lại.']];
    X.small('CÁCH CHƠI', '<div class="cd">' + L.map(function (x) { return '<div class="cdr"><b>' + x[0] + '<small>' + x[1] + '</small></b></div>'; }).join('') + '</div>', [['x-set', 'y', 'QUAY LẠI']]);
  }

  /* ---------- HỘP THƯ ---------- */
  function letters() {
    var W = X.W(), out = [], today = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
    var c = window.MXHCOUNTS || {}, n = (c.n || 0) + (c.m || 0) + (c.i || 0);
    if (n) out.push({ id: 'yk' + today + n, t: 'Zoyume có ' + n + ' tin mới', s: 'Thông báo, tin nhắn hoặc lời mời từ người thân.', b: ['mx', 'Xem'] });
    if (W.gift !== today) out.push({ id: 'gift' + today, t: 'Quà hôm nay: 1 lượt 50/50', s: 'Nhận miễn phí mỗi ngày trong Cửa hàng.', b: ['qua', 'Nhận'] });
    [['nvd-holaquiz', 'HolaQuiz'], ['nvd-sukien', 'Sự kiện Sáng tạo']].forEach(function (k) {
      ((read(k[0], {}).mail) || []).slice(0, 20).forEach(function (m) { out.push({ id: k[0] + m.t + m.m, t: k[1], s: m.m, at: m.t }); });
    });
    out.push({ id: 'chao', t: 'Chào mừng bạn đến Nhanh và Đúng', s: 'Quà tân thủ đã vào ví: 100 Hạt, 1 lượt 50/50, 1 lượt Cứu mạng.' });
    return out;
  }
  function dot() { var d = document.querySelector('#s-lobby .dot'); if (!d || !X.W()) return; var r = read('nvd-thu', []); d.style.display = letters().some(function (l) { return r.indexOf(l.id) < 0; }) ? '' : 'none'; }
  function mail() {
    var r = read('nvd-thu', []), l = letters();
    X.small('HỘP THƯ', '<div class="cd">' + l.map(function (m) {
      return '<div class="cdr' + (r.indexOf(m.id) < 0 ? ' new' : '') + '"><b>' + esc(m.t) + '<small>' + esc(m.s) + (m.at ? ' · ' + new Date(m.at).toLocaleString(NGU.loc, { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '') + '</small></b>' + (m.b ? '<button class="chip on t" data-cd="' + m.b[0] + '">' + m.b[1] + '</button>' : '') + '</div>';
    }).join('') + '</div>', [['close', 'y', 'ĐÓNG']]);
    write('nvd-thu', l.map(function (m) { return m.id; })); dot();
  }

  /* ---------- TRÒ CHUYỆN NHANH: câu soạn sẵn, không cần kiểm duyệt khi chơi với người lạ ---------- */
  var SAY = ['Chào cả phòng!', 'Hay quá!', 'Câu này khó thật', 'Nhanh tay lên nào', 'Suýt nữa thì đúng', 'Chúc may mắn!', 'Đỉnh thật!', 'Chơi ván nữa nhé', 'Cảm ơn mọi người'];
  var EMO = ['😄', '👏', '😮', '🤔', '😭', '❤️', '🔥', '👍'];
  function chat() {
    X.small('TRÒ CHUYỆN', '<div class="chatg">' + SAY.map(function (s, i) { return '<button class="t" data-say="' + i + '">' + s + '</button>'; }).join('') + '</div><div class="chatg em">' + EMO.map(function (s, i) { return '<button data-say="e' + i + '" aria-label="Gửi ' + s + '">' + s + '</button>'; }).join('') + '</div>', [['close', 'y', 'ĐÓNG']]);
  }
  var txt = function (c) { c = String(c); return c[0] === 'e' ? EMO[+c.slice(1)] : SAY[+c]; };
  function bubble(pid, code) {
    var g = X.G(), i = g ? g.players.findIndex(function (p) { return p.id === pid; }) : -1, t = txt(code), s = i >= 0 && i < 6 && $('seat' + i);
    if (!s || !t) return;
    var b = document.createElement('div'); b.className = 'bub' + (String(code)[0] === 'e' ? ' e' : ''); b.textContent = t;
    // ghế vẽ lại liên tục nên giữ bong bóng trong vài giây và gắn lại khi mất
    var end = Date.now() + 4000, cur = g;
    s.querySelectorAll('.bub').forEach(function (o) { o.remove(); }); s.bubNow = b;
    (function keep() { if (Date.now() > end || X.G() !== cur || s.bubNow !== b) return b.remove(); if (b.parentNode !== s) s.appendChild(b); requestAnimationFrame(keep); })();
  }
  function say(code) {
    var g = X.G(); X.close(); if (!g) return;
    bubble(g.online ? g.meId : g.players[0].id, code);
    if (g.online) return X.send({ c: code });
    var bots = g.players.filter(function (p) { return p.isBot && !p.out; });
    if (bots.length && Math.random() < 0.6) { var p = bots[Math.floor(Math.random() * bots.length)]; setTimeout(function () { if (X.G() === g) bubble(p.id, Math.random() < 0.5 ? 'e' + Math.floor(Math.random() * EMO.length) : Math.floor(Math.random() * SAY.length)); }, 900 + Math.random() * 1200); }
  }

  /* ---------- CHỤP MÀN HÌNH ----------
     Trình duyệt trên iPhone không cho trang web chụp màn hình, nên vẽ lại đúng những gì đang hiện lên một tấm ảnh. */
  var imgs = {};
  function pic(url) {
    if (!imgs[url]) imgs[url] = new Promise(function (ok) {
      var i = new Image(); if (!/^(data|blob):/.test(url) && new URL(url, location.href).origin !== location.origin) i.crossOrigin = 'anonymous';
      i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = url; setTimeout(function () { ok(null); }, 4000);
    });
    return imgs[url];
  }
  var URLRE = /url\("?(.*?)"?\)/;
  function shown(cs) { return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0; }
  function svgUrl(el, win) {
    var c = el.cloneNode(true), a = [el].concat([].slice.call(el.querySelectorAll('*'))), b = [c].concat([].slice.call(c.querySelectorAll('*')));
    a.forEach(function (n, i) { var s = win.getComputedStyle(n); ['fill', 'stroke', 'stroke-width', 'font-size', 'font-weight', 'opacity', 'text-anchor', 'paint-order', 'stroke-linecap', 'stroke-linejoin'].forEach(function (k) { if (s.getPropertyValue(k)) b[i].style.setProperty(k, s.getPropertyValue(k)); }); if (n.tagName === 'text') b[i].style.fontFamily = 'system-ui,sans-serif'; });
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', el.clientWidth || 100); c.setAttribute('height', el.clientHeight || 100);
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c));
  }
  function gradient(ctx, bg, x, y, w, h) {
    var cols = [], re = /(rgba?\([^)]+\))(?:\s+([\d.]+)%)?/g, m; while ((m = re.exec(bg))) cols.push([m[1], m[2] == null ? null : m[2] / 100]);
    if (!cols.length) return null;
    var g, d = /linear-gradient\((-?[\d.]+)deg/.exec(bg), an = (d ? +d[1] : 180) * Math.PI / 180;
    if (/radial/.test(bg)) g = ctx.createRadialGradient(x + w / 2, y + h / 3, 0, x + w / 2, y + h / 3, Math.max(w, h) * 0.75);
    else { var dx = Math.sin(an), dy = -Math.cos(an), l = Math.abs(w * dx) + Math.abs(h * dy); g = ctx.createLinearGradient(x + w / 2 - dx * l / 2, y + h / 2 - dy * l / 2, x + w / 2 + dx * l / 2, y + h / 2 + dy * l / 2); }
    cols.forEach(function (c, i) { g.addColorStop(Math.min(1, Math.max(0, c[1] == null ? i / Math.max(1, cols.length - 1) : c[1])), c[0]); });
    return g;
  }
  function box(ctx, x, y, w, h, r) { ctx.beginPath(); r = Math.min(r || 0, w / 2, h / 2); if (r > 0 && ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function fitImg(ctx, i, x, y, w, h, mode) {
    var iw = i.naturalWidth || w, ih = i.naturalHeight || h; if (!w || !h) return;
    if (mode !== 'cover' && mode !== 'contain') return ctx.drawImage(i, x, y, w, h);
    var k = mode === 'cover' ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih), dw = iw * k, dh = ih * k;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.drawImage(i, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); ctx.restore();
  }
  /* Khung đang xoay 90 độ (chieu-man.js): đổi tọa độ về chiều đọc được để ảnh chụp nằm ngang */
  function upright(r, win) { return win === window && CHIEU.turned() ? { left: r.top, top: innerWidth - r.right, width: r.height, height: r.width } : r; }
  async function draw(ctx, el, win, k, ox, oy, ps) {
    var cs = win.getComputedStyle(el); if (!shown(cs)) return;
    var q = upright(el.getBoundingClientRect(), win), x = ox + q.left * k, y = oy + q.top * k, w = q.width * k, h = q.height * k;
    var tr = cs.transform !== 'none' && /matrix\(([^,]+),([^,]+)/.exec(cs.transform), rot = tr && Math.abs(+tr[2]) > 0.001;
    var s = rot ? ps : (tr ? ps * +tr[1] : ps), clip = cs.overflowX !== 'visible' || cs.overflowY !== 'visible', tag = el.tagName;
    ctx.save(); ctx.globalAlpha *= +cs.opacity;
    var br = /brightness\(([\d.]+)\)/.exec(cs.filter); if (br && +br[1] < 1) ctx.globalAlpha *= 0.45 + br[1] / 2;
    var rad = /%/.test(cs.borderTopLeftRadius) ? Math.min(w, h) * parseFloat(cs.borderTopLeftRadius) / 100 : parseFloat(cs.borderTopLeftRadius) * s;
    if (w && h) {
      if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') { box(ctx, x, y, w, h, rad); ctx.fillStyle = cs.backgroundColor; ctx.fill(); }
      if (cs.backgroundImage !== 'none' && el !== win.document.body) {
        var u = URLRE.exec(cs.backgroundImage), i;
        if (u) { i = await pic(u[1]); if (i) fitImg(ctx, i, x, y, w, h, cs.backgroundSize); }
        else { var g = gradient(ctx, cs.backgroundImage, x, y, w, h); if (g) { box(ctx, x, y, w, h, rad); ctx.fillStyle = g; ctx.fill(); } }
      }
      var bu = cs.borderImageSource && URLRE.exec(cs.borderImageSource), bw = parseFloat(cs.borderTopWidth) * s;
      if (bu) { // khung kéo dãn ngang: hai đầu giữ nguyên, giữa kéo dài
        var bi = await pic(bu[1]), sl = parseFloat(cs.borderLeftWidth), e = sl * s;
        if (bi && w > 2 * e) { var iw = bi.naturalWidth, ih = bi.naturalHeight, si = parseFloat((cs.borderImageSlice.match(/[1-9][\d.]*/) || [sl])[0]); ctx.drawImage(bi, 0, 0, si, ih, x, y, e, h); ctx.drawImage(bi, si, 0, iw - 2 * si, ih, x + e, y, w - 2 * e, h); ctx.drawImage(bi, iw - si, 0, si, ih, x + w - e, y, e, h); }
      } else if (bw > 0 && cs.borderTopStyle !== 'none') { box(ctx, x + bw / 2, y + bw / 2, w - bw, h - bw, Math.max(0, rad - bw / 2)); ctx.strokeStyle = cs.borderTopColor; ctx.lineWidth = bw; ctx.stroke(); }
      if (clip) { box(ctx, x, y, w, h, rad); ctx.clip(); }
    }
    if (tag === 'IMG') { var im = await pic(el.currentSrc || el.src); if (im) fitImg(ctx, im, x, y, w, h, cs.objectFit); ctx.restore(); return; }
    if (tag === 'svg' || tag === 'SVG') { var sv = await pic(svgUrl(el, win)); if (sv) ctx.drawImage(sv, x, y, w, h); ctx.restore(); return; }
    if (tag === 'CANVAS') { try { ctx.drawImage(el, x, y, w, h); } catch (z) {} ctx.restore(); return; }
    if (tag === 'IFRAME') {
      try { var fw = el.contentWindow, fd = fw.document, fk = w / fw.innerWidth; box(ctx, x, y, w, h, 0); ctx.clip(); await draw(ctx, fd.body, fw, fk, x, y, fk); } catch (z) {}
      ctx.restore(); return;
    }
    if (tag === 'INPUT' || tag === 'TEXTAREA') { word(ctx, cs, s, el.value || el.placeholder || '', x + parseFloat(cs.paddingLeft) * s, y + h / 2, true); ctx.restore(); return; }
    var kids = [].slice.call(el.childNodes).map(function (n, i) { return { n: n, i: i, z: n.nodeType === 1 ? parseInt(win.getComputedStyle(n).zIndex) || 0 : 0 }; }).sort(function (a, b) { return a.z - b.z || a.i - b.i; });
    for (var j = 0; j < kids.length; j++) {
      var n = kids[j].n;
      if (n.nodeType === 1) { if (!/^(SCRIPT|STYLE|TEMPLATE|LINK)$/.test(n.tagName)) await draw(ctx, n, win, k, ox, oy, s); }
      else if (n.nodeType === 3 && n.nodeValue.trim()) {
        var re = /\S+/g, m, r = win.document.createRange();
        while ((m = re.exec(n.nodeValue))) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); var c = r.getClientRects()[0]; if (c) c = upright(c, win); if (c && c.width) word(ctx, cs, s, m[0], ox + c.left * k, oy + c.top * k, false); }
      }
    }
    ctx.restore();
  }
  function word(ctx, cs, s, t, x, y, mid) {
    if (cs.textTransform === 'uppercase') t = t.toUpperCase();
    var fs = parseFloat(cs.fontSize) * s; ctx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + fs + 'px ' + cs.fontFamily;
    ctx.textAlign = 'left'; if ('letterSpacing' in ctx) ctx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : parseFloat(cs.letterSpacing) * s + 'px';
    var mt = ctx.measureText(t), b = mid ? y + fs * 0.33 : y + (mt.fontBoundingBoxAscent || fs * 0.95), st = parseFloat(cs.webkitTextStrokeWidth) * s;
    ctx.textBaseline = 'alphabetic';
    if (st > 0) { ctx.lineWidth = st; ctx.lineJoin = 'round'; ctx.strokeStyle = cs.webkitTextStrokeColor; ctx.strokeText(t, x, b); }
    else if (cs.textShadow !== 'none') { ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillText(t, x, b + 3 * s); }
    ctx.fillStyle = cs.color; ctx.fillText(t, x, b);
  }
  async function shoot() {
    var tn = CHIEU.turned(), W = tn ? innerHeight : innerWidth, H = tn ? innerWidth : innerHeight, k = Math.min(3, Math.max(1, 1500 / Math.max(W, H))), c = document.createElement('canvas');
    c.width = Math.round(W * k); c.height = Math.round(H * k);
    var ctx = c.getContext('2d'), cs = getComputedStyle(document.body);
    ctx.fillStyle = '#140c40'; ctx.fillRect(0, 0, c.width, c.height);
    var u = URLRE.exec(cs.backgroundImage), bg = u && await pic(u[1]); if (bg) fitImg(ctx, bg, 0, 0, c.width, c.height, 'cover');
    await draw(ctx, $('khung'), window, k, 0, 0, k);
    return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok({ blob: b, url: URL.createObjectURL(b), data: c.toDataURL('image/jpeg', 0.85) }) : no(new Error('trống')); }, 'image/png'); });
  }
  var shot = null, busy = false, th = 0;
  async function capture() {
    if (busy) return; busy = true;
    var old = $('cap-th'); if (old) old.remove();
    try {
      var s = await shoot(); if (shot) URL.revokeObjectURL(shot.url); shot = s; sfx('cam');
      var f = document.createElement('div'); f.id = 'cap-fl'; $('khung').appendChild(f); setTimeout(function () { f.remove(); }, 400);
      var g = X.G();
      if (g && g.phase !== 'end') { // đang chơi: không che câu hỏi, chỉ hiện ảnh nhỏ ở góc
        var b = document.createElement('button'); b.id = 'cap-th'; b.dataset.cd = 'anh'; b.innerHTML = '<img src="' + s.url + '" alt=""><span>Đã chụp · bấm để lưu</span>';
        $('stage').appendChild(b); clearTimeout(th); th = setTimeout(function () { b.remove(); }, 9000);
      } else preview();
    } catch (e) { console.warn('chup', e); X.toast('Chưa chụp được màn này. Bạn dùng nút chụp của điện thoại nhé.'); }
    busy = false;
  }
  var file = function () { return new File([shot.blob], 'nhanh-va-dung-' + Date.now() + '.png', { type: 'image/png' }); };
  var canShare = function () { try { return !!(navigator.canShare && navigator.canShare({ files: [file()] })); } catch (e) { return false; } };
  function preview() {
    var t = $('cap-th'); if (t) t.remove(); if (!shot) return;
    X.small('ẢNH VỪA CHỤP', '<img class="capimg" src="' + shot.url + '" alt="Ảnh chụp màn hình game"><div class="cdv">Nhấn giữ vào ảnh cũng lưu được.</div>', [['x-luu', 'g', canShare() ? 'LƯU, GỬI' : 'TẢI ẢNH'], ['x-dang', 'g', 'ĐĂNG'], ['close', 'y', 'ĐÓNG']]);
  }
  async function save() {
    if (canShare()) { try { await navigator.share({ files: [file()] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    var a = document.createElement('a'); a.href = shot.url; a.download = 'nhanh-va-dung-' + Date.now() + '.png'; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- bấm ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button'); if (!b || !X) return;
    if (!b.dataset.a) sfx('tap');
    var t = b.dataset.toast, a = b.dataset.act;
    if (t === 'cam') return capture(); if (t === 'mail') return mail(); if (t === 'chat') return chat();
    if (b.dataset.open === 'SETTINGS' || b.id === 'g-gear' || a === 'x-set') return settings();
    if (b.dataset.say != null) return say(b.dataset.say);
    if (a === 'x-luu') return save();
    if (a === 'x-dang') { X.close(); return X.mx('compose', { kind: 'photo', circle: 'family', text: '', image: shot.data }); }
    var k = b.dataset.cd; if (!k) return;
    if (k === 'am' || k === 'rung') { CD[k] = CD[k] ? 0 : 1; write('nvd-caidat', CD); settings(true); if (CD[k]) sfx('ok'); }
    else if (k === 'bot') { CD.bot = +b.dataset.v; X.bot(CD.bot); write('nvd-caidat', CD); settings(true); }
    else if (k === 'full') { var p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (p) p.then(function () { settings(true); }, function () {}); }
    else if (k === 'luat') rules();
    else if (k === 'hoso') X.prof();
    else if (k === 'tk') { X.close(); X.mx('me'); }
    else if (k === 'mx') { X.close(); var c = window.MXHCOUNTS || {}; X.mx(c.m ? 'msgs' : c.n ? 'notifs' : 'people'); }
    else if (k === 'qua') X.shop();
    else if (k === 'anh') preview();
  });
  addEventListener('mxh-counts', function () { setTimeout(function () { if (X) dot(); }, 0); });

  window.NVDX = { init: function (o) { X = o; o.bot(CD.bot); }, sfx: sfx, dot: function () { if (X) dot(); }, bubble: bubble };
})();
