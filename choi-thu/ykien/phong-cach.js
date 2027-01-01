/* Phong cách của tôi (người dùng yêu cầu 24/12/2026): trên web có ảnh đại diện, tên ở góc trái phía trên, tiện ích nằm dưới;
   mỗi người tự trang trí: ảnh bìa, màu chính, hình nền, khung ảnh đại diện. Người ghé trang cũng thấy phong cách đó.
   Lưu trên máy (localStorage yk-style) và máy chủ (PATCH /v1/social/me {style}, chỉ gửi mục vừa đổi). Máy chủ bản cũ chưa có style thì chỉ lưu trên máy.
   Thêm mẫu: thêm một dòng vào COVER, COLOR, BG hoặc FRAME; khóa là 2 đến 12 chữ thường không dấu. */
(function () {
  var A = window.MXHAPI, Y = window.YK, X = window.MXH;
  if (!A || !Y || !X) return;
  var esc = Y.esc, toast = Y.toast, K = 'yk-style', D = document.documentElement;
  var EN = {
    'Phong cách của tôi': 'My style', 'Trang trí': 'Decorate', 'Trang trí theo ý tôi': 'Decorate it my way', 'Khách': 'Guest', 'Đăng nhập': 'Log in', 'Xem trang của tôi': 'View my page', 'Tiện ích': 'Tools', 'Tài chính': 'Money',
    'Ảnh bìa': 'Cover', 'Màu chính': 'Main colour', 'Hình nền': 'Background', 'Khung ảnh đại diện': 'Avatar frame', 'Ảnh của tôi': 'My photo', 'Đổi ảnh đại diện': 'Change avatar', 'Về mặc định': 'Reset', 'Xong': 'Done', 'Không': 'None',
    'Chạm để thử, app đổi ngay. Ai ghé trang của bạn cũng thấy phong cách này.': 'Tap to try, the app changes at once. Anyone who visits your page sees this style.',
    'Đăng nhập để người ghé trang cũng thấy.': 'Log in so visitors can see it too.',
    'Đăng nhập để dùng ảnh của bạn làm ảnh bìa.': 'Log in to use your own photo as cover.', 'Máy chủ chưa nhận được ảnh bìa riêng, bạn thử lại sau nhé.': 'The server cannot store a cover photo yet, please try again later.', 'Có lỗi, bạn thử lại nhé': 'Something went wrong, please try again',
    'Bỏ hết trang trí và về giao diện ban đầu?': 'Remove all decoration and go back to the original look?', 'Đã đổi ảnh đại diện': 'Avatar changed', 'Phong cách của {x}': "{x}'s style",
    'Đồi sớm': 'Morning hills', 'Biển': 'Sea', 'Ruộng bậc thang': 'Rice terraces', 'Hoa đào': 'Peach blossom', 'Phố đèn lồng': 'Lantern street', 'Đêm sao': 'Starry night', 'Đầm sen': 'Lotus pond',
    'Tím': 'Violet', 'Biển xanh': 'Ocean', 'Lá': 'Leaf', 'Hồng': 'Pink', 'Đỏ': 'Red', 'Cam đất': 'Terracotta', 'Ngọc': 'Jade', 'Than chì': 'Graphite',
    'Chấm bi': 'Dots', 'Lá cây': 'Leaves', 'Hoa': 'Flowers', 'Sóng': 'Waves', 'Sao': 'Stars', 'Trái tim': 'Hearts', 'Theo ảnh bìa': 'Cover photo',
    'Vòng màu': 'Colour ring', 'Vòng lá': 'Leaf wreath', 'Nắng': 'Sunshine', 'Trăng sao': 'Moon and stars',
    'Công việc': 'Work', 'Chơi game': 'Play', 'Tin của tôi': 'My posts', 'Gia đình': 'Family', 'Họ hàng': 'Relatives', 'Trưa nay ăn gì?': "What's for lunch?", 'Người cùng suy nghĩ': 'Like-minded people', 'Gửi tương lai': 'Letters to the future', 'Khảo sát': 'Surveys', 'Dọn nhà cuối năm': 'Year-end clear-out', 'Tin tức': 'News'
  };
  function L(s, p) { var r = Y.S && Y.S.lang && Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function uri(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27') + '")'; }

  /* ------------------------------------------------------------ mẫu */
  function sc(a, b, body) { return uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><path fill="url(#g)" d="M0 0h800v360H0z"/>' + body + '</svg>'); }
  function pt(d, c, o) { return '<path d="' + d + '" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function ci(x, y, r, c, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function flower(x, y, s, c, m) { for (var i = 0, h = ''; i < 5; i++) h += '<ellipse cy="-10" rx="7.500" ry="10" fill="' + c + '" transform="rotate(' + i * 72 + ')"/>'; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + h + '<circle r="4.500" fill="' + (m || '#ffd34d') + '"/></g>'; }
  function lantern(x, y, s, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0-60v34" stroke="#ffe0a3" stroke-width="2"/><ellipse rx="24" ry="26" fill="' + c + '"/><ellipse rx="10" ry="26" fill="#fff" opacity=".22"/><path d="M-10-28h20v6h-20zM-10 22h20v6h-20z" fill="#7a2a12"/><path d="M0 28v20" stroke="' + c + '" stroke-width="4"/></g>'; }
  function star(x, y, r) { return '<path fill="#fff6cf" transform="translate(' + x + ' ' + y + ') scale(' + r + ')" d="M0-5 1.200-1.200 5 0 1.200 1.200 0 5-1.200 1.200-5 0-1.200-1.200z"/>'; }
  function lotus(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 8C-50 10-58-14-60-24-34-26-12-14 0 8zM0 8C50 10 58-14 60-24 34-26 12-14 0 8z" fill="#f58fb4"/><path d="M0 8C-34 0-38-30-34-46-14-38 0-18 0 8zM0 8C34 0 38-30 34-46 14-38 0-18 0 8z" fill="#fbb3cc"/><path d="M0 8C-18-10-18-40 0-58 18-40 18-10 0 8z" fill="#ffd9e6"/></g>'; }
  var COVER = {
    doi: ['Đồi sớm', sc('#ffb88a', '#ffe9c9', ci(560, 150, 90, '#fff', .25) + ci(560, 150, 58, '#fff3d1') + pt('M0 230Q180 130 380 210T800 170V360H0z', '#8fbf9a') + pt('M0 280Q220 190 460 260T800 230V360H0z', '#4f9a72') + pt('M0 325Q260 260 520 315T800 295V360H0z', '#2c6e54'))],
    bien: ['Biển', sc('#6cc3f7', '#e3f7ff', ci(150, 95, 42, '#fff6cf') + '<g fill="#fff" opacity=".85"><ellipse cx="560" cy="80" rx="70" ry="16"/><ellipse cx="600" cy="64" rx="44" ry="18"/><ellipse cx="330" cy="120" rx="50" ry="11"/></g>' + pt('M0 200H800V360H0z', '#2f94d0') + pt('M500 205V105L570 200zM492 205V125L445 200z', '#fff') + pt('M430 208H590L565 236H455z', '#d6533c') + pt('M0 262Q50 244 100 262T200 262 300 262 400 262 500 262 600 262 700 262 800 262V360H0z', '#1f7bb8') + pt('M0 312Q50 296 100 312T200 312 300 312 400 312 500 312 600 312 700 312 800 312V360H0z', '#155f95'))],
    ruong: ['Ruộng bậc thang', sc('#bfe6f2', '#fdf4d3', pt('M0 170 150 70 280 160 430 50 600 160 700 100 800 160V360H0z', '#8fb7b0') + ['#e4d06a', '#c8c94f', '#a3bd46', '#7dab40', '#58953c', '#3b7c38'].map(function (c, i) { var y = 165 + i * 32; return pt('M0 ' + (y + 20) + 'Q160 ' + (y - 34) + ' 330 ' + (y + 8) + 'T620 ' + y + ' 800 ' + (y - 16) + 'V360H0z', c); }).join('') + pt('M590 214h44v26h-44z', '#8a5a34') + pt('M580 216 612 190 644 216z', '#5f3a20'))],
    dao: ['Hoa đào', sc('#ffd5df', '#fff3ee', '<g fill="none" stroke="#6d4336" stroke-linecap="round"><path d="M820 20Q640 60 520 150T230 230" stroke-width="12"/><path d="M600 100Q560 40 470 30M480 178Q430 250 360 290M360 205Q320 150 250 140" stroke-width="7"/></g>' + [[470, 32, 1.8], [540, 62, 1.5], [600, 98, 2.3], [690, 60, 1.9], [760, 30, 1.6], [520, 150, 2.1], [440, 190, 1.8], [362, 288, 1.7], [400, 250, 1.4], [330, 212, 2], [250, 140, 1.9], [300, 160, 1.3], [232, 230, 1.6]].map(function (f, i) { return flower(f[0], f[1], f[2], i % 3 ? '#f77fa3' : '#ff9db8'); }).join('') + [[120, 90], [170, 280], [80, 220], [660, 250], [560, 300]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="6" fill="#f77fa3" opacity=".6" transform="rotate(30 ' + p[0] + ' ' + p[1] + ')"/>'; }).join(''))],
    phoden: ['Phố đèn lồng', sc('#3a2459', '#d9705a', [[0, 150, 130], [130, 120, 120], [250, 165, 140], [390, 130, 130], [520, 155, 140], [660, 115, 140]].map(function (h, i) { var x = h[0], y = h[1] + 60, w = h[2]; return pt('M' + x + ' ' + y + 'h' + w + 'V360H' + x + 'z', i % 2 ? '#e0a03c' : '#c98528') + pt('M' + (x - 8) + ' ' + y + 'l16-26h' + (w - 16) + 'l16 26z', '#5b2b22') + [0, 1].map(function (j) { return pt('M' + (x + 20 + j * (w / 2 - 4)) + ' ' + (y + 30) + 'h30v44h-30z', '#fff0b8') + pt('M' + (x + 20 + j * (w / 2 - 4)) + ' ' + (y + 100) + 'h30v60h-30z', '#6d3520'); }).join(''); }).join('') + '<path d="M0 40Q200 100 400 50T800 40" fill="none" stroke="#ffe0a3" stroke-width="2"/>' + lantern(110, 126, 1, '#e8432e') + lantern(250, 134, 1.2, '#f2a32c') + lantern(400, 116, 1, '#e8432e') + lantern(560, 90, 1.200, '#e25c8a') + lantern(700, 88, 1, '#f2a32c'))],
    demsao: ['Đêm sao', sc('#141a4a', '#5a4b9a', ci(620, 90, 44, '#ffeebb') + ci(640, 78, 38, '#252a63') + [[60, 60, 1.6], [140, 130, 1], [210, 50, 2.2], [300, 110, 1.2], [370, 40, 1.5], [450, 120, 2], [520, 50, 1.1], [710, 160, 1.700], [750, 50, 1.2], [90, 190, 1.2], [560, 180, 1.300]].map(function (s) { return star(s[0], s[1], s[2]); }).join('') + pt('M0 270 130 180 240 260 380 160 520 270 660 190 800 270V360H0z', '#2b2c66') + pt('M0 320Q200 250 400 310T800 290V360H0z', '#16183f'))],
    sen: ['Đầm sen', sc('#bfeadf', '#4fa79a', '<g fill="#2c7d6c"><ellipse cx="130" cy="290" rx="120" ry="30"/><ellipse cx="430" cy="320" rx="150" ry="32"/><ellipse cx="700" cy="270" rx="120" ry="28"/></g><g fill="#3f9a7f"><ellipse cx="300" cy="235" rx="90" ry="20"/><ellipse cx="560" cy="225" rx="80" ry="17"/></g>' + lotus(160, 255, 1.600) + lotus(450, 282, 2) + lotus(690, 240, 1.300) + lotus(330, 215, .9))]
  };
  /* [tên, màu trên nền sáng, màu trên nền tối, chữ trên nút ở nền tối] ; chữ trên nút ở nền sáng luôn trắng */
  var COLOR = {
    tim: ['Tím', '#5b3df5', '#a797ff', '#160a4d'], bien: ['Biển xanh', '#0b62bd', '#7cb8ff', '#04203f'], la: ['Lá', '#1b7443', '#7ad19b', '#04270f'], hong: ['Hồng', '#c2256f', '#ff8fc0', '#40051f'],
    do: ['Đỏ', '#c0301e', '#ff9d8c', '#420a03'], cam: ['Cam đất', '#a84600', '#ffb066', '#3a1a00'], ngoc: ['Ngọc', '#0d6f7b', '#6fd3dd', '#02282d'], than: ['Than chì', '#3b4252', '#c3cad8', '#151a24']
  };
  function tile(n, b) { return uri('<svg xmlns="http://www.w3.org/2000/svg" width="' + n + '" height="' + n + '" viewBox="0 0 ' + n + ' ' + n + '">' + b + '</svg>'); }
  var LEAF = 'M0 14C-12 6-10-10 0-16 10-10 12 6 0 14z', HEART = 'M0 10C-16-1-9-13 0-5 9-13 16-1 0 10z', STAR = 'M0-10 2.500-2.500 10 0 2.500 2.500 0 10-2.500 2.500-10 0-2.500-2.500z';
  function at(d, x, y, r, s) { return '<path d="' + d + '" transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + (s || 1) + ')"/>'; }
  var BG = {
    cham: ['Chấm bi', tile(44, '<circle cx="11" cy="11" r="4"/><circle cx="33" cy="33" r="4"/>')],
    la: ['Lá cây', tile(120, at(LEAF, 28, 30, 35) + at(LEAF, 88, 50, -40, .8) + at(LEAF, 48, 92, 100, .9))],
    hoa: ['Hoa', tile(120, flower(30, 32, 1.1, '#000', '#0000') + flower(88, 78, .8, '#000', '#0000') + '<circle cx="92" cy="22" r="4"/><circle cx="26" cy="92" r="4"/>')],
    song: ['Sóng', tile(80, '<path d="M0 20Q20 4 40 20T80 20M0 60Q20 44 40 60T80 60" fill="none" stroke="#000" stroke-width="4"/>')],
    sao: ['Sao', tile(120, at(STAR, 26, 30, 0, 1.2) + at(STAR, 86, 58, 0, .8) + at(STAR, 44, 96, 0, .6) + '<circle cx="96" cy="16" r="3"/><circle cx="70" cy="104" r="2.500"/>')],
    tim: ['Trái tim', tile(110, at(HEART, 28, 30, -14, 1.1) + at(HEART, 80, 76, 12, .9))]
  };
  function ring(n, f) { for (var i = 0, h = ''; i < n; i++) h += '<g transform="rotate(' + 360 / n * i + ' 60 60)">' + f(i) + '</g>'; return h; }
  function fr(b) { return uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' + b + '</svg>'); }
  function hoop(c, w) { return '<circle cx="60" cy="60" r="' + (51.5 + w / 2) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>'; }
  /* Khung vẽ trên ô 120 x 120, ảnh đại diện là hình tròn bán kính 50 ở giữa */
  var FRAME = {
    vong: ['Vòng màu', fr('<defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#ff7a59"/><stop offset=".5" stop-color="#e0409a"/><stop offset="1" stop-color="#5b3df5"/></linearGradient></defs>' + hoop('url(#a)', 6))],
    hoa: ['Hoa đào', fr(hoop('#f77fa3', 4) + flower(100, 96, 1.05, '#ff7fa6') + flower(80, 108, .75, '#ffb0c6') + flower(18, 24, .9, '#ff7fa6') + flower(34, 11, .6, '#ffb0c6'))],
    la: ['Vòng lá', fr(hoop('#2c8a57', 3) + ring(14, function (i) { return '<path d="M60 11C50 8 49 1 60-1 65 4 65 8 60 11z" transform="rotate(28 60 6)" fill="' + (i % 2 ? '#2c8a57' : '#6bbf6a') + '"/>'; }))],
    nang: ['Nắng', fr(hoop('#f5a400', 4) + ring(16, function (i) { return '<path d="M56 5h8L60 ' + (i % 2 ? -2 : -5) + 'z" transform="translate(0 2)" fill="' + (i % 2 ? '#ffcf4a' : '#f58a1f') + '"/>'; }))],
    demsao: ['Trăng sao', fr(hoop('#3b3f9e', 5) + '<circle cx="98" cy="22" r="14" fill="#3b3f9e"/><path d="M103 13a10 10 0 1 0 5 13 8 8 0 0 1-5-13z" fill="#ffe08a"/>' + at(STAR, 14, 88, 0, 1.100).replace('<path', '<path fill="#ffc93d"') + at(STAR, 28, 104, 0, .7).replace('<path', '<path fill="#ffe08a"'))]
  };
  var SETS = { cover: COVER, color: COLOR, bg: BG, frame: FRAME }, DEF = { cover: 'doi', color: 'tim' };
  function coverCss(v) {
    if (v && !COVER[v]) { var u = X.src(v); if (/^(https?:\/\/|data:image\/)/.test(u)) return 'url("' + u.replace(/["\\\n]/g, encodeURIComponent) + '")'; }
    return (COVER[v] || COVER[DEF.cover])[1];
  }
  function vars(k) { var c = COLOR[k] || COLOR[DEF.color], ld = 'light-dark(' + c[1] + ',' + c[2] + ')'; return { pri: ld, prit: 'light-dark(#fff,' + c[3] + ')', co: c[1], cot: ld, co2: 'light-dark(color-mix(in srgb,' + c[1] + ' 10%,#fff),color-mix(in srgb,' + c[1] + ' 26%,#0e0f14))' }; }
  function varCss(k) { var v = vars(k); return '--pri:' + v.pri + ';--prit:' + v.prit + ';--co:' + v.co + ';--cot:' + v.cot + ';--co2:' + v.co2; }

  /* ------------------------------------------------------------ dữ liệu của tôi */
  function uid() { var u = A.token() && A.user(); return u ? u.id : ''; }
  var my = { uid: '', s: {}, d: 0 }, bio = '';
  function read() { try { var o = JSON.parse(localStorage.getItem(K) || 'null'); if (o && o.s && (!o.uid || o.uid === uid())) return o; } catch (e) {} return { uid: uid(), s: {}, d: 0 }; }
  function keep() { try { localStorage.setItem(K, JSON.stringify(my)); } catch (e) {} }
  my = read();
  function user() { var u = A.token() && A.user(); return u ? Object.assign({}, u, { frame: my.s.frame }) : null; }
  function apply() {
    var st = $('#pcVars'); if (!st) { st = document.createElement('style'); st.id = 'pcVars'; document.head.appendChild(st); }
    /* Bốn vòng người thân giữ màu riêng, nên --co chỉ đổi ở các màn khác. Chưa chọn màu thì giữ nguyên bảng màu gốc. */
    var v = varCss(my.s.color), i = v.indexOf('--co:');
    st.textContent = !COLOR[my.s.color] ? '' : 'html:root:root{' + v.slice(0, i) + '}html:root:root:is([data-ring=h],[data-ring=cn],[data-ring=p],[data-ring=s],[data-ring=m],[data-ring=g]){' + v.slice(i) + '}';
    var b = $('#pcBg'), k = my.s.bg, on = k === 'bia' || !!BG[k];
    if (!b) { b = document.createElement('div'); b.id = 'pcBg'; b.setAttribute('aria-hidden', 'true'); document.body.prepend(b); }
    D.classList.toggle('pc-bg', on); D.classList.toggle('pc-anh', k === 'bia');
    b.style.cssText = k === 'bia' ? 'background-image:' + coverCss(my.s.cover) : on ? '-webkit-mask-image:' + BG[k][1] + ';mask-image:' + BG[k][1] : '';
    paintRail(); paintHero();
  }
  function mergeUser() { var u = A.token() && A.user(); if (u && u.frame !== my.s.frame) { if (my.s.frame) u.frame = my.s.frame; else delete u.frame; A.setUser(u); } }
  /* mxh.js gọi mỗi khi tải lại tài khoản. Máy chủ là bản đúng, trừ khi máy này còn thay đổi chưa gửi được. */
  function fromServer(me) {
    bio = me.bio || '';
    if (me.style) {
      if (my.uid && my.uid !== me.user.id) my = { uid: me.user.id, s: {}, d: 0 };
      if (my.d && (my.uid || !Object.keys(me.style).length)) { my.uid = me.user.id; keep(); push(); }
      else { my = { uid: me.user.id, s: me.style, d: 0 }; keep(); }
    }
    mergeUser(); apply();
  }
  var pushT = 0, chain = Promise.resolve();
  function push() { clearTimeout(pushT); pushT = setTimeout(function () { chain = chain.then(send); }, 500); }
  async function send() {
    if (!A.token() || !my.d) return;
    var s = my.s, body = {}, sent = JSON.stringify(s), who = uid();
    ['cover', 'color', 'bg', 'frame'].forEach(function (k) { if (k === 'cover' && s.cover && !COVER[s.cover]) return; body[k] = s[k] || ''; });
    try {
      var r = await A.patch('/me', { style: body });
      if (r.style && who === uid() && JSON.stringify(my.s) === sent) { my = { uid: who, s: r.style, d: 0 }; keep(); }
    } catch (e) { /* mất mạng: còn dấu d, lần sau gửi lại */ }
  }
  function set(k, v) {
    if (v) my.s[k] = v; else delete my.s[k];
    my.uid = uid(); my.d = 1; keep(); mergeUser(); apply(); push();
  }
  A.on(function () { if (my.uid && my.uid !== uid()) { my = { uid: uid(), s: {}, d: 0 }; try { localStorage.removeItem(K); } catch (e) {} } bio = uid() ? bio : ''; apply(); });

  /* ------------------------------------------------------------ cột trái trên web */
  /* Công việc đứng đầu, chỗ cũ của Chơi game; Chơi game nay ở đầu khung game cột phải (người dùng chốt 1/1/2027). Màn hẹp dưới 1240px không có khung đó nên nút vẫn ở đây. */
  var TOOLS = [['data-go="congviec"', 'work', 'Công việc'], ['data-dt-game class="pc-g"', 'game', 'Chơi game'], ['data-fhome', 'family', 'Gia đình'], ['data-clhome', 'clan', 'Họ hàng'], ['data-go="tien"', 'money', 'Tài chính'], ['data-cn-mine', 'mine', 'Tin của tôi'], ['data-sn="people"', 'mind', 'Người cùng suy nghĩ'], ['data-go="angi" data-arg="b"', 'food', 'Trưa nay ăn gì?'], ['data-ht="c:self"', 'letter', 'Gửi tương lai'], ['data-go="hoi"', 'ask', 'Khảo sát'], ['data-cn-bulk', 'bulk', 'Dọn nhà cuối năm']].concat(window.TINTUC ? [['data-go="tintuc"', 'news', 'Tin tức']] : []);
  function face(n) { var u = user(); return u ? X.av(u, n) : '<span class="pc-kh" style="width:' + n + 'px;height:' + n + 'px">' + YKICON('me') + '</span>'; }
  function label() { var u = user(); return u ? u.name : L('Khách'); }
  function edit() { return '<button class="pc-edit" data-pc-open>' + YKICON('palette') + '<span>' + L('Trang trí') + '</span></button>'; }
  function paintRail() {
    var n = $('#nav'); if (!n) return;
    n.querySelectorAll('.pc-card,.pc-tools').forEach(function (x) { x.remove(); });
    if (!D.classList.contains('ykwide') || D.classList.contains('tvm')) return;
    var u = user();
    n.insertAdjacentHTML('beforeend', '<div class="pc-card"><i class="pc-cover" style="background-image:' + esc(coverCss(my.s.cover)) + '"></i><button class="pc-who" data-mx="me">' + face(64) + '<b>' + esc(label()) + '</b><small>' + (u ? esc(bio) || L('Xem trang của tôi') : L('Đăng nhập')) + '</small></button>' + edit() + '</div>' +
      '<div class="pc-tools"><h2>' + L('Tiện ích') + '</h2>' + TOOLS.map(function (t) { return '<button ' + t[0] + '>' + YKICON(t[1]) + '<span>' + L(t[2]) + '</span>' + (t[1] === 'work' ? '<i data-cvn>' + X.badge(X.counts.w) + '</i>' : '') + '</button>'; }).join('') + '</div>');
  }
  /* Mỗi lần vẽ màn, app ghi lại cả #nav và #main: thêm lại phần của mình trước khi trình duyệt kịp hiện */
  var railY = 0;
  $('#nav').addEventListener('scroll', function () { if ($('.pc-card', this)) railY = this.scrollTop; }, { passive: true });
  new MutationObserver(function () { if (!$('#nav .pc-card') && D.classList.contains('ykwide')) { var y = railY; paintRail(); $('#nav').scrollTop = y; } }).observe($('#nav'), { childList: true });
  new MutationObserver(function () { var h = $('#pcHero'), m = $('#main'), r = h && $('.rband', m); if (h && (r ? r.nextElementSibling : m.firstElementChild) !== h) r ? r.after(h) : m.prepend(h); }).observe($('#main'), { childList: true });

  /* ------------------------------------------------------------ đầu trang Bản thân, nút trong Thêm và Tài khoản */
  function hero() { return '<section class="pc-hero" id="pcHero">' + heroIn() + '</section>'; }
  function heroIn() { return '<i class="pc-cover" style="background-image:' + esc(coverCss(my.s.cover)) + '"></i><div class="pc-hb"><button class="pc-hf" data-mx="me" aria-label="' + esc(L(user() ? 'Xem trang của tôi' : 'Đăng nhập')) + '">' + face(92) + '</button><div><b>' + esc(label()) + '</b>' + (bio && user() ? '<p>' + esc(bio) + '</p>' : '') + '</div>' + edit() + '</div>'; }
  function paintHero() { var h = $('#pcHero'); if (h) h.innerHTML = heroIn(); }
  var _s = Y.V.self; Y.V.self = function () { return hero() + _s(); };
  /* Tài khoản: ngay trên ô Màu nền; Thêm: trước nhóm đầu tiên */
  [['me', '<div class="nenc n3">'], ['more', '<h2>']].forEach(function (x) { var f = Y.V[x[0]]; Y.V[x[0]] = function () { return f().replace(x[1], '<button class="mx-btn ghost pc-mo" data-pc-open>' + YKICON('palette') + L('Trang trí theo ý tôi') + '</button>' + x[1]); }; });

  /* ------------------------------------------------------------ trang của một người (mxh.js gọi) */
  function band(u, st, size) { return '<div class="pc-band"><i class="pc-cover" style="background-image:' + esc(coverCss(st.cover)) + '"></i>' + X.av(u, size || 96) + '</div>'; }
  /* Tô màu, hình nền của chủ trang lên khung hồ sơ; khung đổi sang nội dung khác thì tự bỏ */
  function dress(b, st) {
    var o = document.createElement('div'); o.className = 'pc-of'; o.style.cssText = COLOR[st.color] ? varCss(st.color) : '';
    while (b.firstChild) o.appendChild(b.firstChild);
    if (BG[st.bg]) { var p = document.createElement('i'); p.className = 'pc-pt'; p.style.cssText = '-webkit-mask-image:' + BG[st.bg][1] + ';mask-image:' + BG[st.bg][1]; o.prepend(p); }
    b.appendChild(o);
  }

  /* ------------------------------------------------------------ bảng trang trí */
  function opts(k) {
    var set0 = SETS[k], cur = my.s[k] || DEF[k] || '', h = '';
    function bt(v, name, inner, cls) { var on = v === cur; return '<button class="pc-o ' + (cls || '') + '" data-pc="' + k + ':' + v + '" aria-pressed="' + on + '">' + inner + '<span>' + L(name) + '</span></button>'; }
    if (k === 'bg' || k === 'frame') h += bt('', 'Không', k === 'frame' ? '<i class="pc-s fr">' + X.av(Object.assign({ name: label() }, user(), { frame: '' }), 44) + '</i>' : '<i class="pc-s"></i>');
    if (k === 'cover' && my.s.cover && !COVER[my.s.cover]) h += bt(my.s.cover, 'Ảnh của tôi', '<i class="pc-s" style="background-image:' + esc(coverCss(my.s.cover)) + '"></i>');
    for (var v in set0) h += bt(v, set0[v][0], k === 'color' ? '<i class="pc-c" style="background:light-dark(' + set0[v][1] + ',' + set0[v][2] + ')"></i>' : k === 'frame' ? '<i class="pc-s fr">' + X.av(Object.assign({ name: label() }, user(), { frame: v }), 44) + '</i>'
      : k === 'bg' ? '<i class="pc-s"><i class="pc-pt" style="' + esc('-webkit-mask-image:' + set0[v][1] + ';mask-image:' + set0[v][1]) + '"></i></i>' : '<i class="pc-s" style="background-image:' + esc(set0[v][1]) + '"></i>', k === 'color' ? 'c' : '');
    if (k === 'bg') h += bt('bia', 'Theo ảnh bìa', '<i class="pc-s" style="background-image:' + esc(coverCss(my.s.cover)) + '"></i>');
    if (k === 'cover') h += '<label class="pc-o pc-up"><i class="pc-s">' + YKICON('camera') + '</i><span>' + L('Ảnh của tôi') + '</span><input type="file" accept="image/*" data-pc-file="cover"></label>';
    return h;
  }
  function openEdit(kp) {
    var b = X.sheet('<div id="pcEd"></div>', { title: L('Phong cách của tôi'), id: 'phongcach', keep: kp || X.sheetId() === 'phongcach' });
    drawEdit(b);
  }
  function drawEdit(b) {
    var e = $('#pcEd', b); if (!e) return;
    e.innerHTML = '<section class="pc-hero pc-xem">' + '<i class="pc-cover" style="background-image:' + esc(coverCss(my.s.cover)) + '"></i><div class="pc-hb"><span class="pc-hf">' + face(84) + '</span><div><b>' + esc(label()) + '</b></div>' + (user() ? '<label class="pc-edit pc-up">' + YKICON('camera') + '<span>' + L('Đổi ảnh đại diện') + '</span><input type="file" accept="image/*" data-pc-file="avatar"></label>' : '') + '</div></section>' +
      '<p class="mx-mut">' + L(user() ? 'Chạm để thử, app đổi ngay. Ai ghé trang của bạn cũng thấy phong cách này.' : 'Đăng nhập để người ghé trang cũng thấy.') + (user() ? '' : ' <button class="mx-lnk" data-mx="me">' + L('Đăng nhập') + '</button>') + '</p>' +
      [['cover', 'Ảnh bìa'], ['color', 'Màu chính'], ['bg', 'Hình nền'], ['frame', 'Khung ảnh đại diện']].map(function (x) { return '<h4 class="mx-h4">' + L(x[1]) + '</h4><div class="pc-os ' + x[0] + '" role="group" aria-label="' + esc(L(x[1])) + '">' + opts(x[0]) + '</div>'; }).join('') +
      '<div class="mx-row"><button class="mx-btn ghost" data-pc-reset>' + L('Về mặc định') + '</button><button class="mx-btn" data-mxclose>' + L('Xong') + '</button></div>';
  }
  function redraw(sel) { var b = $('#mxSheet .mx-body'); if (!b || X.sheetId() !== 'phongcach') return; var y = b.scrollTop; drawEdit(b); b.scrollTop = y; var f = sel && [].filter.call(b.querySelectorAll('[data-pc]'), function (x) { return x.dataset.pc === sel; })[0]; if (f) f.focus({ preventScroll: true }); }
  X.backTo.phongcach = function () { openEdit(true); };
  document.addEventListener('click', function (e) {
    var x = e.target.closest('[data-pc-open],[data-pc],[data-pc-reset]'); if (!x) return;
    if (x.dataset.pcOpen !== undefined) return openEdit();
    if (x.dataset.pcReset !== undefined) { if (confirm(L('Bỏ hết trang trí và về giao diện ban đầu?'))) { my.s = {}; set('color', ''); redraw(); } return; }
    var i = x.dataset.pc.indexOf(':'), k = x.dataset.pc.slice(0, i), v = x.dataset.pc.slice(i + 1);
    set(k, v === DEF[k] ? '' : v); redraw(x.dataset.pc);
  });
  document.addEventListener('change', async function (e) {
    var k = e.target.dataset && e.target.dataset.pcFile, f = k && e.target.files[0]; if (!f) return;
    e.target.value = '';
    if (!A.token()) return void X.needLogin(L('Đăng nhập để dùng ảnh của bạn làm ảnh bìa.'));
    var lb = e.target.closest('label'); lb.classList.add('pc-cho');
    try {
      if (k === 'avatar') { var r = await A.patch('/me', { avatar: await A.shrink(f, 256, 0.8) }); A.setUser(r.user); mergeUser(); apply(); X.refresh(); toast(L('Đã đổi ảnh đại diện')); }
      else {
        var c = await A.patch('/me', { style: { cover: await A.shrink(f, 1280, 0.72) } });
        if (!c.style || !c.style.cover) throw new Error(L('Máy chủ chưa nhận được ảnh bìa riêng, bạn thử lại sau nhé.'));
        my.s.cover = c.style.cover; my.uid = uid(); keep(); apply();
      }
    } catch (x) { toast((x && x.message) || L('Có lỗi, bạn thử lại nhé')); }
    lb.classList.remove('pc-cho'); redraw();
  });

  window.PHONGCACH = { fromServer: fromServer, open: openEdit, band: band, dress: dress, mine: function () { return my.s; }, frame: function (k) { return FRAME[k] ? FRAME[k][1] : ''; } };
  apply(); if (X.me && X.me.user.id === uid()) fromServer(X.me); /* /me có thể về trước khi file này nạp xong */
  Y.render();
})();
