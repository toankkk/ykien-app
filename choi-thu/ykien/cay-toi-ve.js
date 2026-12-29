/* Nét vẽ "Cây của tôi" (SVG), không đụng tới dữ liệu. Tán cây hình trái tim, đứng trên một góc trái đất; trời sáng dần theo độ tỏa sáng.
   Cố ý khác Cây Gia Đình (cay-ve.js: tán tròn, trước ngôi nhà đỏ, hoa hồng, quả cam) để không ai nhầm hai cây.
   k: bậc 0 hạt giống, 1 mầm, 2 cây non, 3 cây lớn, 4 ra hoa, 5 cổ thụ. s: tỏa sáng 0 ngủ, 1 ấm, 2 sáng, 3 rực rỡ. */
(function () {
  var uid = 0;
  function n(v) { return Math.round(v * 10) / 10; }
  function C(x, y, r, f, e) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + f + '"' + (e || '') + '/>'; }
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>'; }
  function S(d, s, w) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function rnd(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* Màu lá: sâu, giữa, sáng, lá lẻ; càng tỏa sáng càng ngả vàng */
  var LEAF = [['#2c5a5c', '#3b7472', '#54908a', '#6ba59b'], ['#17694f', '#259269', '#53bd84', '#8edba3'], ['#1a7d4c', '#35b061', '#84d974', '#c8f090'], ['#2f9444', '#6fcb50', '#c9ee6c', '#fff6a6']];
  var SKY = [['#1d2352', '#6a6aa6'], ['#4650a8', '#f4b393'], ['#4f86dc', '#ffdca3'], ['#49aef2', '#fff3b8']];
  var LAND = [['#2b4a57', '#365e66'], ['#2f7d5a', '#3f9a68'], ['#36914f', '#52b35c'], ['#3fa04c', '#6cc659']];

  /* Tán trái tim: tâm (0, y), cỡ r; số chỗ cho hoa và quả; cỡ hoa */
  var TOP = { 2: { y: -128, r: 44, m: 12, f: 8, w: 9 }, 3: { y: -178, r: 74, m: 26, f: 9, w: 20 }, 4: { y: -222, r: 102, m: 44, f: 10, w: 30 }, 5: { y: -272, r: 138, m: 70, f: 11, w: 48 } };
  function heart(t, r) { var a = Math.sin(t), q = r / 16; return [16 * a * a * a * q, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2) * q]; }
  function hpath(y, r) { var d = '', i, p; for (i = 0; i < 40; i++) { p = heart(i / 40 * 2 * Math.PI, r); d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(y + p[1]); } return d + 'z'; }
  /* Điểm có nằm trong trái tim cỡ r không */
  function inside(x, y, r) { var u = x / r * 1.18, v = -y / r * 1.18 + .12, a = u * u + v * v - 1; return a * a * a - u * u * v * v * v < 0; }
  var slotC = {};
  /* Chỗ mới là điểm xa các chỗ cũ nhất, thứ tự cố định: thêm một bông thì các bông cũ đứng yên. Cứ bốn chỗ có một chỗ cho quả */
  function slots(k) {
    if (slotC[k]) return slotC[k];
    var T = TOP[k], R = rnd(k * 131), pts = [], f = [], q = [];
    while (pts.length < T.m) {
      var best = null, bd = -1;
      for (var c = 0; c < 40;) {
        var x = (R() * 2 - 1) * T.r, y = (R() * 2 - 1.1) * T.r; if (!inside(x, y, T.r * .86)) continue; c++;
        var d = pts.length ? Math.min.apply(0, pts.map(function (a) { return Math.hypot(x - a[0], y - a[1]); })) : 1e3 - Math.hypot(x, y);
        if (d > bd) { bd = d; best = [x, y]; }
      }
      pts.push(best);
    }
    pts.forEach(function (a, i) { (i % 4 === 1 ? q : f).push([a[0], a[1] + T.y, i * 47 % 72]); });
    return slotC[k] = { f: f, q: q };
  }
  function flower(x, y, r, rot) {
    var o = '', i, a;
    for (i = 0; i < 5; i++) { a = rot + i * 72; o += '<ellipse cx="0" cy="' + n(-r * .62) + '" rx="' + n(r * .36) + '" ry="' + n(r * .5) + '" fill="#fff" transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + a + ')"/>'; }
    return C(x, y + r * .12, r * .95, '#c9a5f7', ' opacity=".55"') + o + C(x, y, r * .3, '#ffb020');
  }
  /* Quả là chiếc đèn nhỏ: mỗi món đã trao thắp thêm một đèn */
  function lamp(x, y, r) { return C(x, y, r * 2, '#ffe27a', ' opacity=".35"') + S('M' + n(x) + ' ' + n(y - r * 1.7) + 'V' + n(y - r), '#7a5a2a', n(r * .22)) + '<rect x="' + n(x - r * .8) + '" y="' + n(y - r) + '" width="' + n(r * 1.6) + '" height="' + n(r * 2) + '" rx="' + n(r * .75) + '" fill="#ff9f1c"/><rect x="' + n(x - r * .42) + '" y="' + n(y - r * .7) + '" width="' + n(r * .84) + '" height="' + n(r * 1.4) + '" rx="' + n(r * .42) + '" fill="#fff3b0"/>'; }
  function leaf(x, y, l, a, c) { return '<path transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(a) + ')" d="M0 0C' + n(l * .25) + ' ' + n(-l * .45) + ' ' + n(l * .75) + ' ' + n(-l * .4) + ' ' + n(l) + ' 0C' + n(l * .75) + ' ' + n(l * .4) + ' ' + n(l * .25) + ' ' + n(l * .4) + ' 0 0z" fill="' + c + '"/>'; }
  function trunk(k) {
    var T = TOP[k], w = T.w, y = T.y + T.r * .55, u = T.r * .5, a = '#6b4636', b = '#a5765a';
    var d = 'M' + n(-w * 1.05) + ' 4C' + n(-w * .45) + ' -4 ' + n(-w * .42) + ' ' + n(y * .5) + ' ' + n(-w * .3) + ' ' + n(y) + 'H' + n(w * .3) + 'C' + n(w * .42) + ' ' + n(y * .5) + ' ' + n(w * .45) + ' -4 ' + n(w * 1.05) + ' 4C' + n(w * .4) + ' 9 ' + n(-w * .4) + ' 9 ' + n(-w * 1.05) + ' 4z';
    return S('M0 ' + n(y + w * .4) + 'C' + n(-u * .3) + ' ' + n(y - u * .4) + ' ' + n(-u * .8) + ' ' + n(y - u * .7) + ' ' + n(-u) + ' ' + n(y - u * 1.5) + 'M0 ' + n(y + w * .4) + 'C' + n(u * .3) + ' ' + n(y - u * .4) + ' ' + n(u * .8) + ' ' + n(y - u * .7) + ' ' + n(u) + ' ' + n(y - u * 1.5), a, n(w * .34)) + P(d, a) +
      P('M' + n(-w * .85) + ' 3C' + n(-w * .35) + ' -4 ' + n(-w * .34) + ' ' + n(y * .5) + ' ' + n(-w * .22) + ' ' + n(y) + 'H' + n(w * .02) + 'C' + n(-w * .02) + ' ' + n(y * .5) + ' ' + n(-w * .12) + ' -2 ' + n(-w * .85) + ' 3z', b);
  }
  function crown(k, s, nf, nq) {
    var T = TOP[k], c = LEAF[s], R = rnd(k * 17), o = '', i, p, N = 12 + k * 3, br = T.r * 2.9 / N * 1.25, list = [];
    for (i = 0; i < N; i++) { p = heart((i + .5) / N * 2 * Math.PI, T.r); list.push([p[0] * (1 - br / T.r * .5), T.y + p[1] * (1 - br / T.r * .5), br * (.9 + R() * .22)]); }
    list.forEach(function (b) { o += C(b[0] + 2, b[1] + br * .18, b[2] * 1.04, c[0]); });
    o += P(hpath(T.y + 2, T.r * .9), c[0]);
    list.forEach(function (b) { o += C(b[0] - b[2] * .06, b[1] - b[2] * .08, b[2] * .9, c[1]); });
    o += P(hpath(T.y - T.r * .02, T.r * .84), c[1]);
    /* Ánh sáng từ phía trên bên trái: mảng sáng trên hai múi tim */
    list.forEach(function (b) { if (b[1] < T.y - T.r * .1) o += C(b[0] * .93 - b[2] * .2, b[1] - b[2] * .16 + T.r * .05, b[2] * .56, c[2]); });
    for (i = 0; i < 10 + k * 9;) { var x = (R() * 2 - 1) * T.r, y = (R() * 2 - 1.1) * T.r; if (!inside(x, y, T.r * .92)) continue; i++; o += leaf(x, T.y + y, 6 + k * 1.2, -80 + R() * 80, y < -T.r * .15 ? c[3] : R() < .5 ? c[2] : c[0]); }
    var q = slots(k); q.q.slice(0, nq).forEach(function (a) { o += lamp(a[0], a[1], T.f * .72); }); q.f.slice(0, Math.min(nf, Math.ceil(q.f.length * .65))).forEach(function (a) { o += flower(a[0], a[1], T.f, a[2]); });
    return o;
  }
  /* Quầng sáng sau cây */
  function halo(k, s) {
    if (!s) return ''; var i = 'cth' + ++uid, y = k < 2 ? -46 : TOP[k].y, r = (k < 2 ? 46 : TOP[k].r) * [0, 1.7, 2.1, 2.5][s], o = '', a;
    if (s === 3) { o = '<g class="ct-ray" style="transform-origin:0 ' + n(y) + 'px">'; for (a = 0; a < 12; a++) o += '<path transform="translate(0 ' + n(y) + ') rotate(' + a * 30 + ')" d="M0 0L' + n(-r * .1) + ' ' + n(-r * .98) + 'H' + n(r * .1) + 'z" fill="url(#' + i + 'r)"/>'; o += '</g>'; }
    return (s === 3 ? '<radialGradient id="' + i + 'r" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + n(r) + '"><stop offset=".3" stop-color="#fff8cf" stop-opacity=".6"/><stop offset="1" stop-color="#fff8cf" stop-opacity="0"/></radialGradient>' : '') + '<radialGradient id="' + i + '"><stop offset="0" stop-color="#fff7c2" stop-opacity="' + [0, .7, .9, 1][s] + '"/><stop offset=".55" stop-color="#ffe58a" stop-opacity="' + [0, .28, .42, .55][s] + '"/><stop offset="1" stop-color="#ffd968" stop-opacity="0"/></radialGradient>' + C(0, y, r, 'url(#' + i + ')') + o;
  }
  function motes(k, s) {
    if (s < 2) return ''; var R = rnd(7), o = '', r = k < 2 ? 50 : TOP[k].r, y = k < 2 ? -40 : TOP[k].y, i;
    for (i = 0; i < s * 4; i++) { var a = R() * 6.28, d = r * (1.12 + R() * .35), z = 3 + R() * 3; o += '<g class="ct-mote" style="animation-delay:-' + n(R() * 4) + 's">' + C(Math.cos(a) * d, y + Math.sin(a) * d * .85, z * 2, '#fff3a8', ' opacity=".4"') + C(Math.cos(a) * d, y + Math.sin(a) * d * .85, z * .8, '#fffbe0') + '</g>'; }
    return o;
  }
  function sprout(x, y, z, s) { var c = LEAF[s]; return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + S('M0 2C-2 -18 2 -30 0 -44', c[1], 5) + leaf(0, -42, 36, -34, c[2]) + '<g transform="scale(-1 1)">' + leaf(0, -36, 32, -30, c[1]) + '</g></g>'; }
  /* Riêng cái cây, gốc ở (0, 0) */
  function tree(k, s, o) {
    o = o || {}; var b = halo(k, s), c = LEAF[s], sw = '';
    if (k < 5) b += '<ellipse cx="0" cy="5" rx="' + [30, 34, 34, 56, 78][k] + '" ry="' + [7, 8, 7, 9, 11][k] + '" fill="#0d3b33" opacity=".28"/>'; else b += '<ellipse cx="0" cy="6" rx="104" ry="13" fill="#0d3b33" opacity=".28"/>';
    if (k === 0) b += P('M-30 6C-22 -12 22 -12 30 6z', '#7a5138') + '<g transform="rotate(14 0 -18)">' + P('M0 -40C17 -30 17 -6 0 0C-17 -6 -17 -30 0 -40z', '#f0a02c') + P('M-3 -35C-13 -27 -12 -10 -3 -4C0 -14 0 -25 -3 -35z', '#ffdc7a') + '</g>' + P('M-22 6C-14 -5 14 -5 22 6z', '#94664a');
    if (k === 1) { b += P('M-32 6C-22 -9 22 -9 32 6z', '#7a5138'); sw = S('M0 -2C-4 -26 4 -40 0 -62', c[1], 6) + leaf(0, -60, 46, -36, c[2]) + '<g transform="scale(-1 1)">' + leaf(0, -52, 42, -30, c[1]) + '</g>' + leaf(0, -62, 20, -92, c[3]); }
    if (k > 1) { b += trunk(k); sw = crown(k, s, o.nf || 0, o.nq || 0); }
    var KID = [[-140, 12, .8], [146, 14, .9], [-104, 34, .7], [100, 38, .75], [-184, 30, .65]];
    KID.slice(0, o.kids || 0).forEach(function (p) { b += sprout(p[0], p[1], p[2], s); });
    return b + '<g class="ct-sway">' + sw + '</g>' + motes(k, s);
  }
  /* o: {w, h, g (mặt đất), x, z (tỉ lệ cây), k, s, nf, nq, kids, grow 0-1, attr} */
  function scene(o) {
    var i = 'cts' + ++uid, w = o.w, h = o.h, g = o.g, s = o.s, m = w / 2 + (o.x || 0), R = rnd(23), b, j, r = o.r || w * .95, z = o.z * (.88 + .12 * (o.grow == null ? 1 : o.grow)), low = [1.5, 1.5, 1.25, 1, 1, 1][o.k];
    b = '<defs><linearGradient id="' + i + '" x2="0" y2="1"><stop offset="0" stop-color="' + SKY[s][0] + '"/><stop offset="1" stop-color="' + SKY[s][1] + '"/></linearGradient><clipPath id="' + i + 'c"><circle cx="' + m + '" cy="' + n(g + r - 6) + '" r="' + n(r) + '"/></clipPath></defs><rect width="' + w + '" height="' + h + '" fill="url(#' + i + ')"/>';
    if (s < 2) for (j = 0; j < 46; j++) b += C(R() * w, R() * g * .8, 1 + R() * 1.7, '#fff', ' opacity="' + n(.35 + R() * .6 - s * .25) + '"');
    /* Đồ trang trí người dùng mua (vuon-ve.js): lớp trên trời nằm sau quả đất, lớp sau và trước cây, lớp quấn quanh thân */
    var q = n(z * low * 100) / 100, D = o.deco && window.VUONVE ? VUONVE.layers(o.deco, { m: m, g: g, x: 0, z: o.z / .84 * .92 * (o.dz || 1), k: o.k, w: o.k > 1 ? TOP[o.k].w * .44 : 0, h: o.k > 1 ? TOP[o.k].y + TOP[o.k].r * .62 : 0, r: o.k > 1 ? TOP[o.k].r * .8 : 0, base: [46, 46, 42, 56, 68, 106][o.k], dy: function (x) { return r - Math.sqrt(r * r - x * x); }, air: [[-196, 118], [186, 92]], az: o.z / .84 * (o.dz || 1), wide: o.wide }) : { air: '', back: '', trunk: '', front: '' };
    b += D.air;
    /* Một góc trái đất: nền biển, vài mảng đất */
    b += C(m, g + r - 6, r + 9, '#fff', ' opacity=".28"') + C(m, g + r - 6, r, LAND[s][0]) + '<g clip-path="url(#' + i + 'c)">' + P('M' + n(m - w * .3) + ' ' + (g - 30) + 'H' + n(m + w * .26) + 'C' + n(m + w * .3) + ' ' + (g + 34) + ' ' + n(m + w * .1) + ' ' + (g + 40) + ' ' + n(m + w * .06) + ' ' + (g + 62) + 'C' + n(m - w * .06) + ' ' + (g + 78) + ' ' + n(m - w * .12) + ' ' + (g + 44) + ' ' + n(m - w * .22) + ' ' + (g + 40) + 'C' + n(m - w * .34) + ' ' + (g + 30) + ' ' + n(m - w * .33) + ' ' + g + ' ' + n(m - w * .3) + ' ' + (g - 30) + 'z', LAND[s][1]) + '</g>';
    b += D.back + '<g transform="translate(' + n(m) + ' ' + n(g + 4) + ') scale(' + q + ')">' + (o.pop ? '<g class="ct-pop">' : '<g>') + tree(o.k, s, o) + D.trunk + '</g></g>' + D.front;
    if (!s) b += '<text x="' + n(m + 34) + '" y="' + n(g - [60, 88, 182, 262, 330, 416][o.k] * z * low) + '" font-family="system-ui,sans-serif" font-weight="800" font-size="22" fill="#fff">z z Z</text>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMax slice" ' + (o.attr || 'aria-hidden="true"') + '>' + b + '</svg>';
  }
  /* Cây nhỏ nền trong suốt cho trái đất 3D: gốc ở giữa cạnh dưới, cây bậc nào cũng cùng một khung nên bậc cao thì to hơn */
  function mini(k, s) { return '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="-230 -450 460 460">' + tree(k, s, { nf: k > 3 ? 14 : 0, nq: k > 2 ? 4 : 0 }) + '</svg>'; }
  window.CAYTOIVE = { scene: scene, tree: tree, mini: mini };
})();
