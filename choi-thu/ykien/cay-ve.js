/* Nét vẽ Cây Gia Đình (SVG), không đụng tới dữ liệu. cay.js gọi CAYVE.scene để vẽ ô ở tab Gia đình, màn cây và ảnh khoe.
   Chỗ của từng bông hoa, quả, đom đóm là cố định theo bậc cây (số ngẫu nhiên có hạt giống): thêm một bông thì các bông cũ đứng yên. */
(function () {
  var uid = 0;
  function n(v) { return Math.round(v * 10) / 10; }
  function C(x, y, r, f, e) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + f + '"' + (e || '') + '/>'; }
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>'; }
  function S(d, s, w) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function E(x, y, rx, ry, f, e) { return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + f + '"' + (e || '') + '/>'; }
  function at(x, y, s, b, c) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + s + ')">' + (c ? '<g class="' + c + '">' + b + '</g>' : b) + '</g>'; }
  /* Số ngẫu nhiên có hạt giống (mulberry32) */
  function rnd(a) {
    var f = function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    f.u = function (x, y) { return x + (y - x) * f(); };
    return f;
  }
  var RAIN = ['#ff5b6e', '#ff9d3b', '#ffd23f', '#54c46a', '#4a9dff'], RAIN2 = ['#ff9aa6', '#ffc68a', '#ffe894', '#9ce3a9', '#9fccff'];
  function flower(x, y, r, rot, rain) {
    var o = '', i, a;
    for (i = 0; i < 5; i++) { a = (rot + i * 72) * Math.PI / 180; o += C(x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .52, rain ? RAIN[i] : '#ff7fa8'); }
    for (i = 0; i < 5; i++) { a = (rot + i * 72) * Math.PI / 180; o += C(x + Math.cos(a) * r * .6 - r * .1, y + Math.sin(a) * r * .6 - r * .12, r * .32, rain ? RAIN2[i] : '#ffb3cb'); }
    return o + C(x, y, r * .34, rain ? '#fff' : '#ffc42e');
  }
  function fruit(x, y, r) { return S('M' + n(x) + ' ' + n(y - r) + 'q' + n(r * .1) + ' ' + n(-r * .5) + ' ' + n(r * .5) + ' ' + n(-r * .7), '#5b3719', n(r * .25)) + C(x, y, r, '#ff7a2f') + C(x - r * .25, y - r * .28, r * .55, '#ffa247') + C(x - r * .4, y - r * .42, r * .18, '#fff0d6'); }
  function leaf(x, y, l, a, c, half) { return '<path transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(a) + ')" d="M0 0C' + n(l * .25) + ' ' + n(-l * .42) + ' ' + n(l * .75) + ' ' + n(-l * .42) + ' ' + n(l) + ' 0' + (half ? '' : 'C' + n(l * .75) + ' ' + n(l * .36) + ' ' + n(l * .25) + ' ' + n(l * .36) + ' 0 0') + 'z" fill="' + c + '"/>'; }
  function leaf2(x, y, l, a) { return leaf(x, y, l, a, '#2f9e4a') + leaf(x, y, l, a, '#63c764', 1); }
  function fly(x, y, r, i) {
    return '<g class="cy-fly" style="animation-delay:' + (i % 5) * -.7 + 's">' + C(x, y, r * 2.6, '#fff27a', ' opacity=".45"') + E(0, 0, r * .9, r * .5, '#fff', ' transform="translate(' + n(x - r * .7) + ' ' + n(y - r * .9) + ') rotate(35)"') + E(0, 0, r * .9, r * .5, '#fff', ' transform="translate(' + n(x + r * .7) + ' ' + n(y - r * .9) + ') rotate(-35)"') + E(x, y - r * .35, r * .6, r * .75, '#4a3420') + C(x, y + r * .55, r * .72, '#ffd21f') + '</g>';
  }
  function mound(w, h) { return E(w * .12, 3, w * 1.12, h * .5, '#1c5e2f', ' opacity=".45"') + P('M' + -w + ' 3C' + n(-w * .7) + ' ' + -h + ' ' + n(w * .7) + ' ' + -h + ' ' + w + ' 3z', '#7a4a24') + P('M' + n(-w * .86) + ' -2C' + n(-w * .6) + ' ' + n(-h * .95) + ' ' + n(w * .2) + ' ' + n(-h * .95) + ' ' + n(w * .35) + ' ' + n(-h * .55) + 'C0 ' + n(-h * .62) + ' ' + n(-w * .4) + ' ' + n(-h * .5) + ' ' + n(-w * .86) + ' -2z', '#9a6335'); }
  function shade(w, h) { return E(w * .18, 2, w, h, '#1c5e2f', ' opacity=".5"'); }
  function trunk(w, h, lean, roots) {
    var r = w * 1.1 * roots;
    return P('M' + n(-w / 2 - r) + ' 5C' + n(-w / 2 - r * .3) + ' 2 ' + n(-w * .5) + ' ' + n(-h * .12) + ' ' + n(-w * .42) + ' ' + n(-h * .4) + 'C' + n(-w * .38) + ' ' + n(-h * .7) + ' ' + n(lean - w * .3) + ' ' + n(-h * .85) + ' ' + n(lean - w * .28) + ' ' + -h + 'L' + n(lean + w * .28) + ' ' + -h + 'C' + n(lean + w * .3) + ' ' + n(-h * .8) + ' ' + n(w * .4) + ' ' + n(-h * .65) + ' ' + n(w * .44) + ' ' + n(-h * .4) + 'C' + n(w * .5) + ' ' + n(-h * .12) + ' ' + n(w / 2 + r * .3) + ' 2 ' + n(w / 2 + r) + ' 6C' + n(w * .5) + ' 10 ' + n(w * .2) + ' 4 0 9C' + n(-w * .3) + ' 4 ' + n(-w * .6) + ' 11 ' + n(-w / 2 - r) + ' 5z', '#6e4322') +
      P('M' + n(-w / 2 - r * .8) + ' 4C' + n(-w / 2 - r * .2) + ' 1 ' + n(-w * .47) + ' ' + n(-h * .12) + ' ' + n(-w * .38) + ' ' + n(-h * .4) + 'C' + n(-w * .34) + ' ' + n(-h * .7) + ' ' + n(lean - w * .26) + ' ' + n(-h * .85) + ' ' + n(lean - w * .24) + ' ' + -h + 'L' + n(lean - w * .02) + ' ' + -h + 'C' + n(lean - w * .05) + ' ' + n(-h * .8) + ' ' + n(-w * .14) + ' ' + n(-h * .6) + ' ' + n(-w * .12) + ' ' + n(-h * .35) + 'C' + n(-w * .12) + ' ' + n(-h * .1) + ' ' + n(-w * .5) + ' 3 ' + n(-w / 2 - r * .8) + ' 4z', '#96602f');
  }
  /* Vòm lá của bốn bậc có tán (3 cây non, 4 cây lớn, 5 ra hoa rộ, 6 cổ thụ): các cụm lá [x, y, bán kính], số chỗ cho hoa và quả, cỡ hoa, cỡ quả */
  var TOP = {
    3: { p: [[-26, -112, 25], [28, -116, 26], [-15, -142, 27], [17, -146, 26], [1, -168, 24], [0, -124, 28]], s: 3, m: 16, f: 11, q: 8 },
    4: { p: [[-58, -132, 38], [58, -136, 40], [-30, -172, 42], [34, -178, 42], [2, -206, 38], [0, -140, 42]], s: 5, m: 32, f: 11, q: 9 },
    5: { p: [[-88, -164, 46], [88, -170, 46], [-58, -214, 48], [60, -220, 48], [0, -250, 52], [-32, -168, 46], [34, -172, 46], [0, -206, 48]], s: 8, m: 60, f: 11.5, q: 9.5 },
    6: { p: [[-142, -184, 52], [142, -190, 52], [-112, -244, 56], [114, -250, 56], [-56, -292, 58], [58, -296, 58], [0, -316, 56], [-78, -190, 50], [80, -196, 50], [0, -206, 54], [-40, -240, 54], [44, -244, 54]], s: 11, m: 96, f: 12, q: 10 }
  };
  var slotC = {};
  /* Chỗ cho hoa (3/4) và quả (1/4, nghiêng về phía dưới tán), mỗi chỗ mới là điểm xa các chỗ cũ nhất nên rải đều */
  function slots(k) {
    if (slotC[k]) return slotC[k];
    var T = TOP[k], R = rnd(T.s * 97), p = T.p, xs = p.map(function (a) { return a[0] - a[2]; }).concat(p.map(function (a) { return a[0] + a[2]; })), ys = p.map(function (a) { return a[1] - a[2]; }).concat(p.map(function (a) { return a[1] + a[2]; }));
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), pts = [];
    while (pts.length < T.m) {
      var best = null, bd = -1;
      for (var c = 0; c < 50;) {
        var x = R.u(x0, x1), y = R.u(y0, y1);
        if (!p.some(function (a) { return Math.hypot(x - a[0], y - a[1]) < a[2] - T.f * 1.05; })) continue;
        c++;
        var d = pts.length ? Math.min.apply(0, pts.map(function (a) { return Math.hypot(x - a[0], y - a[1]); })) : 1e3 - Math.abs(x) - Math.abs(y - (y0 + y1) / 2);
        if (d > bd) { bd = d; best = [x, y]; }
      }
      pts.push(best);
    }
    var mid = (y0 + y1) / 2 - 8, q = [], f = [], want = Math.round(T.m / 4);
    pts.forEach(function (a, i) { (q.length < want && a[1] > mid && i % 2 ? q : f).push([a[0], a[1], R.u(.88, 1.12), R.u(0, 72)]); });
    return slotC[k] = { f: f, q: q };
  }
  function canopy(k, nf, nq, out) {
    var T = TOP[k], R = rnd(T.s), o = '', s = slots(k);
    T.p.forEach(function (p) { o += C(p[0] + p[2] * .06, p[1] + p[2] * .08, p[2], '#1f7a3d'); });
    T.p.slice().sort(function (a, b) { return a[1] - b[1]; }).forEach(function (p) {
      var x = p[0], y = p[1], r = p[2], i, a, d;
      o += C(x + r * .05, y + r * .06, r * .97, '#247f41') + C(x - r * .05, y - r * .06, r * .88, '#36a24e') + C(x - r * .2, y - r * .24, r * .6, '#58ba5b');
      for (i = 0; i < Math.max(4, r / 6 | 0); i++) { a = R.u(0, 6.28); d = r * R.u(.15, .8); o += leaf(x + Math.cos(a) * d, y + Math.sin(a) * d, Math.max(6, Math.min(12, r * .2)), R.u(-70, 10), ['#8fd96f', '#79cc66', '#2c9048'][R() * 3 | 0]); }
    });
    s.q.slice(0, nq).forEach(function (p) { o += fruit(p[0], p[1], T.q); });
    s.f.slice(0, nf).forEach(function (p) { o += flower(p[0], p[1], T.f * p[2], p[3]); out.push([p[0], p[1]]); });
    return o;
  }
  /* Chỗ hoa mọc dưới đất: ước mơ khi cây chưa có tán, và hoa bảy màu */
  var GROUND = [[-78, 12], [74, 16], [-108, -2], [104, 0], [-52, 24], [48, 26]], GRAIN = [[-34, 18], [30, 22], [-92, 22], [88, 26], [0, 30], [-62, 36], [62, 38]];
  function bloom(x, y, r, rain) { return S('M' + x + ' ' + (y + 2) + 'v' + -(r + 8), '#2f8a43', 2.6) + flower(x, y - r - 8, r, x * 7 % 72, rain); }
  var FLY = [[-150, -150], [120, -262], [-128, -232], [148, -196], [-20, -70], [48, -316], [-112, -96], [-84, -282], [112, -300], [-60, -84], [-40, -306], [-108, -44]], FLYK = [.45, .4, .45, .6, .78, 1, 1.18];
  /* k: 0 hạt giống, 1 mầm, 2 cây non, 3 cây lớn, 4 ra hoa rộ, 5 cổ thụ. spot: nhận chỗ từng bông hoa để bấm vào đọc ước mơ */
  function tree(k, o, spot) {
    var b = '', sway = '', low = k < 2;
    if (k === 0) b = mound(46, 30) + C(0, -30, 34, '#fff3b0', ' opacity=".45"') + '<g transform="rotate(-18 0 -26)">' + P('M0 -48C15 -44 17 -20 0 -8C-17 -20 -15 -44 0 -48z', '#d98a12') + P('M-2 -45C-14 -40 -14 -22 -3 -12C2 -22 3 -36 -2 -45z', '#ffcf45') + '</g>' + P('M-22 -8C-10 -18 12 -18 24 -7C10 -2 -10 -2 -22 -8z', '#8a552b');
    if (k === 1) { b = mound(48, 28); sway = S('M0 -14C-3 -34 4 -46 1 -62', '#4aa84b', 6) + leaf2(1, -60, 46, -28) + '<g transform="translate(1 -58) scale(-1 1)">' + leaf2(0, 0, 40, -38) + '</g>' + leaf(1, -60, 17, -86, '#a5e07e'); }
    if (k === 2) b = mound(50, 24) + S('M20 -8L20 -112', '#c99a5b', 5) + S('M0 -10C-3 -50 5 -90 0 -138', '#7b4d27', 8) + S('M0 -72C-14 -84 -24 -88 -34 -92M1 -88C16 -98 24 -104 34 -112', '#7b4d27', 5) + S('M-4 -76L22 -80', '#fff', 4);
    if (k === 3) b = shade(80, 10) + trunk(24, 120, 4, .7) + S('M3 -84C-14 -104 -30 -112 -44 -122M4 -92C22 -108 36 -118 48 -124', '#6e4322', 10);
    if (k === 4) b = shade(110, 12) + trunk(34, 150, -4, .8) + S('M-4 -104C-28 -128 -48 -138 -68 -146M-2 -112C24 -134 48 -146 70 -152', '#6e4322', 14);
    if (k === 5) b = shade(160, 15) + trunk(66, 170, 0, .95) + S('M-10 -118C-44 -150 -84 -166 -116 -172M8 -124C48 -154 86 -168 120 -176M0 -140C-6 -170 -4 -190 0 -210', '#6e4322', 24) + S('M-16 -118C-46 -148 -84 -164 -112 -170', '#96602f', 7) + P('M4 -62C16 -74 24 -56 18 -42C12 -30 -2 -36 -2 -48C-2 -54 0 -58 4 -62z', '#452711') + S('M8 -100C2 -86 4 -78 0 -70M-12 -40C-8 -28 -14 -20 -16 -10M22 -30C22 -20 26 -12 30 -6', '#533015', 3) + S('M80 -150L80 -34M126 -150L126 -34', '#fff3d0', 4.5) + '<rect x="70" y="-38" width="66" height="11" rx="4" fill="#8f3b1c"/><rect x="70" y="-38" width="66" height="5" rx="2.5" fill="#d9683c"/>';
    if (k > 1) sway = canopy(k + 1, o.nf || 0, o.nq || 0, spot);
    b += '<g class="cy-sway">' + sway + '</g>';
    GRAIN.slice(0, o.rb || 0).forEach(function (p) { b += bloom(p[0], p[1], 9, 1); });
    if (low) GROUND.slice(0, o.nf || 0).forEach(function (p) { b += bloom(p[0], p[1], 9); spot.push([p[0], p[1] - 17]); });
    FLY.slice(0, o.nd || 0).forEach(function (p, i) { b += fly(p[0] * FLYK[k], p[1] * FLYK[k], 6, i); });
    return b;
  }
  /* Số bông, số quả vẽ được ở mỗi bậc; nhiều hơn thì chỉ đếm bằng chữ */
  function room(k) { return k < 2 ? GROUND.length : slots(k + 1).f.length; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function fit(s, max, size) { s = String(s || ''); if (s.length > 18) s = s.slice(0, 17).trim() + '…'; return { t: esc(s), z: n(Math.min(size, size * max / Math.max(1, s.length))) }; }
  /* Gốc: giữa chân nhà. Rộng 230 */
  function house(name) {
    var i = 'cyn' + ++uid, t = fit(name, 9, 21), o = '<defs><pattern id="' + i + '" width="16" height="11" patternUnits="userSpaceOnUse"><rect width="16" height="11" fill="#9c2f16"/><circle cx="8" cy="1" r="8.6" fill="#e2603c"/><circle cx="6" cy="0" r="5" fill="#ee7a55"/></pattern></defs>';
    o += E(14, 3, 128, 10, '#1c5e2f', ' opacity=".45"') + '<rect x="52" y="-184" width="22" height="60" fill="#8a2820"/><rect x="48" y="-190" width="30" height="9" rx="2" fill="#c44a3d"/>' +
      P('M-100 -106H100V-6a8 8 0 0 1-8 8H-92a8 8 0 0 1-8-8z', '#a5342c') + P('M-100 -106H100V-92H-100z', '#7d231c') + P('M76 -92H100V-6a8 8 0 0 1-8 8H76z', '#8f2b24') +
      P('M0 -190L122 -104H-122z', 'url(#' + i + ')') + P('M0 -190L122 -104H96L-4 -187z', '#7d1f0c', ' opacity=".35"') + S('M-122 -104H122', '#ffd84a', 5) +
      P('M-20 2V-44a20 20 0 0 1 40 0V2z', '#5b2f17') + P('M-15 2V-43a15 15 0 0 1 30 0V2z', '#8a5227') + C(9, -22, 2.5, '#ffd84a');
    [-78, 46].forEach(function (x) { o += '<rect x="' + x + '" y="-52" width="32" height="30" rx="5" fill="#fff"/><rect x="' + (x + 3) + '" y="-49" width="26" height="24" rx="3" fill="#ffd23f"/><path d="M' + (x + 16) + ' -49V-25M' + (x + 3) + ' -37H' + (x + 29) + '" stroke="#fff" stroke-width="2.5"/>'; });
    o += '<text x="0" y="-70" text-anchor="middle" translate="no" font-family="system-ui,sans-serif" font-weight="800" font-size="' + t.z + '" fill="#fff">' + t.t + '</text>';
    [-104, 104].forEach(function (x) { o += '<g transform="translate(' + x + ' -102)"><path d="M0 0v7M-4 32v8M0 32v10M4 32v8" stroke="#ffd84a" stroke-width="2"/><ellipse cx="0" cy="20" rx="13" ry="11" fill="#e8283c"/><path d="M0 9v22M-7 11q-4 9 0 18M7 11q4 9 0 18" fill="none" stroke="#a3121f" stroke-width="1.3"/><rect x="-6" y="6" width="12" height="4" rx="1" fill="#ffd84a"/><rect x="-6" y="30" width="12" height="4" rx="1" fill="#ffd84a"/></g>'; });
    return o;
  }
  function sign(name) { var t = fit(name, 13, 15); return '<rect x="-4" y="14" width="8" height="34" fill="#8a5a2b"/><rect x="-60" y="-12" width="120" height="30" rx="7" fill="#7a4a24"/><rect x="-60" y="-14" width="120" height="28" rx="7" fill="#f3cf8e"/><text x="0" y="5.5" text-anchor="middle" translate="no" font-family="system-ui,sans-serif" font-weight="800" font-size="' + t.z + '" fill="#4a2a10">' + t.t + '</text>'; }
  function cloud(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#fff" opacity=".88"><circle cx="0" cy="0" r="16"/><circle cx="20" cy="-9" r="20"/><circle cx="44" cy="-1" r="15"/><rect x="-14" y="0" width="72" height="16" rx="8"/></g>'; }
  function tuft(x, y) { return S('M' + x + ' ' + y + 'q-1 -7 -5 -10M' + x + ' ' + y + 'v-12M' + x + ' ' + y + 'q1 -7 5 -10', '#2f8a43', 2.4); }
  /* Đồi vẽ quanh trục giữa, đường đất ở y = g. Khung rộng hẹp thế nào cũng chỉ cắt bớt hai bên */
  function sky(w, h, g, sleep) {
    var i = 'cys' + ++uid;
    return '<defs><linearGradient id="' + i + '" x2="0" y2="1"><stop offset="0" stop-color="' + (sleep ? '#5468a8' : '#5db4ee') + '"/><stop offset="1" stop-color="' + (sleep ? '#d9c6e6' : '#cdeeff') + '"/></linearGradient></defs><rect width="' + w + '" height="' + h + '" fill="url(#' + i + ')"/>' +
      P('M0 ' + (g - 46) + 'C' + w * .18 + ' ' + (g - 92) + ' ' + w * .34 + ' ' + (g - 70) + ' ' + w * .5 + ' ' + (g - 48) + 'C' + w * .7 + ' ' + (g - 88) + ' ' + w * .86 + ' ' + (g - 84) + ' ' + w + ' ' + (g - 52) + 'V' + h + 'H0z', sleep ? '#8fb59a' : '#a9d9a0') +
      P('M0 ' + (g - 16) + 'C' + w * .25 + ' ' + (g - 44) + ' ' + w * .45 + ' ' + (g - 14) + ' ' + w * .62 + ' ' + (g - 26) + 'C' + w * .8 + ' ' + (g - 38) + ' ' + w * .9 + ' ' + (g - 26) + ' ' + w + ' ' + (g - 20) + 'V' + h + 'H0z', sleep ? '#6b9d74' : '#7cc276') +
      P('M0 ' + (g - 4) + 'C' + w * .3 + ' ' + (g - 14) + ' ' + w * .7 + ' ' + (g - 14) + ' ' + w + ' ' + (g - 2) + 'V' + h + 'H0z', sleep ? '#3f8049' : '#4aa653');
  }
  /* o: {w, h, g, k (bậc 0-5), grow (0-1 trong bậc), nf, nq, nd, rb, sleep, house, name, tree: [x, tỉ lệ], home: [x, tỉ lệ], sun: [x, y, r], clouds, sign: [x, y]} tính từ giữa khung. spot nhận chỗ bấm từng bông theo toạ độ khung */
  function scene(o, spot) {
    var m = o.w / 2, sp = [], s = o.tree[1] * (.86 + .14 * (o.grow == null ? 1 : o.grow)), tx = m + o.tree[0], ty = o.g + (o.drop == null ? 28 : o.drop), b = sky(o.w, o.h, o.g, o.sleep);
    if (o.sleep && o.deco && o.deco.on.indexOf('trang') >= 0) b += ''; /* đã mua trăng thì chỉ vẽ một mặt trăng */
    else if (o.sleep) b += '<g transform="translate(' + (m + o.sun[0]) + ' ' + o.sun[1] + ') scale(' + o.sun[2] / 20 + ')">' + P('M-6 -19A20 20 0 1 1 -17 11A17 17 0 0 0 -6 -19z', '#fff6c9') + '</g>';
    else b += C(m + o.sun[0], o.sun[1], o.sun[2] * 1.6, '#fffbe6', ' opacity=".4"') + C(m + o.sun[0], o.sun[1], o.sun[2], '#ffd84a');
    (o.clouds || []).forEach(function (c) { b += cloud(m + c[0], c[1], c[2]); });
    /* Đồ trang trí cả nhà mua (vuon-ve.js) */
    var W = [0, 0, 5, 11, 15, 29][o.k], D = o.deco && window.VUONVE ? VUONVE.layers(o.deco, { m: m, g: ty - 8, x: o.tree[0], z: o.dz || .9, k: o.k, w: W, h: -[0, 0, 100, 92, 112, 128][o.k], r: [0, 0, 44, 74, 100, 150][o.k], base: [50, 50, 54, 52, 62, 112][o.k], nha: -1, pos: o.pos, air: o.air, wide: o.wide }) : { air: '', back: '', trunk: '', front: '' };
    b += D.air + D.back + at(m + o.home[0], o.g + 2, o.home[1], house(o.house));
    [-300, -168, 40, 170, 290].forEach(function (x, i) { b += tuft(m + x, o.g + 24 + i % 2 * 8); });
    b += at(tx, ty, n(s * 100) / 100, tree(o.k, o, sp) + D.trunk, o.pop ? 'cy-pop' : 'cy-tree' + (o.sleep ? ' cy-ngu' : ''));
    if (o.sign && o.name) b += '<g transform="translate(' + n(m + o.sign[0]) + ' ' + n(o.g + o.sign[1]) + ')">' + sign(o.name) + '</g>';
    if (o.sleep) b += '<text x="' + n(tx + 20) + '" y="' + n(ty - [70, 100, 195, 246, 304, 376][o.k] * s) + '" font-family="system-ui,sans-serif" font-weight="800" font-size="' + n(26 * o.tree[1]) + '" fill="#fff">z z Z</text>';
    b += D.front;
    if (spot) sp.forEach(function (p) { spot.push([tx + p[0] * s, ty + p[1] * s]); });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + o.w + ' ' + o.h + '" preserveAspectRatio="xMidYMax slice" ' + (o.attr || 'aria-hidden="true"') + '>' + b + '</svg>';
  }
  function ico(b, z) { return '<svg class="cy-i" aria-hidden="true" viewBox="0 0 48 48" style="width:' + z + 'px;height:' + z + 'px">' + b + '</svg>'; }
  var sun = ''; for (var a = 0; a < 360; a += 45) sun += '<path transform="rotate(' + a + ' 24 24)" d="M24 3v6" stroke="#ffb01f" stroke-width="4" stroke-linecap="round"/>';
  var IC = {
    jr: '<path d="M30 17q12-6 12 6t-11 11" fill="none" stroke="#1c62d6" stroke-width="3.6" stroke-linecap="round"/><path d="M15 27L5 17" stroke="#2c7bff" stroke-width="5" stroke-linecap="round"/><path d="M1 18L9 12" stroke="#1c62d6" stroke-width="4" stroke-linecap="round"/><path d="M13 18H33L35 39a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z" fill="#2c7bff"/><path d="M13 18H20L18 42H15a3 3 0 0 1-3-3z" fill="#7db0ff"/><ellipse cx="23" cy="18" rx="10" ry="3" fill="#1c62d6"/><path d="M4 23v4M8 26v4M1 29v3" stroke="#6cc4ff" stroke-width="2.6" stroke-linecap="round"/>',
    wm: leaf(24, 30, 20, 40, '#36a24e') + leaf(22, 30, 20, 150, '#58ba5b') + flower(24, 21, 17, -18),
    give: leaf(25, 12, 17, -20, '#36a24e') + fruit(24, 28, 15),
    ok: sun + C(24, 24, 11, '#ffc42e') + C(21, 21, 6, '#ffe27a'),
    nha: C(24, 30, 17, '#ffe45c') + '<ellipse cx="13" cy="15" rx="12" ry="6.5" transform="rotate(32 13 15)" fill="#a9d4ff"/><ellipse cx="35" cy="15" rx="12" ry="6.5" transform="rotate(-32 35 15)" fill="#a9d4ff"/><path d="M20 7q-1 -5 -5 -5M28 7q1 -5 5 -5" stroke="#4a3420" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="24" cy="10" r="6" fill="#4a3420"/><rect x="17" y="14" width="14" height="13" rx="6" fill="#7a5530"/><path d="M17 25h14v6a7 7 0 0 1-14 0z" fill="#fff9c9"/>',
    seed: P('M24 5C39 10 41 32 24 43C7 32 9 10 24 5z', '#d98a12') + P('M22 8C11 14 11 30 21 38C26 28 27 16 22 8z', '#ffcf45'),
    rain: flower(24, 24, 18, -18, 1)
  };
  window.CAYVE = { scene: scene, room: room, icon: function (k, z) { return ico(IC[k], z); }, big: function (z) { return ico(flower(24, 24, 20, -18), z); } };
})();
