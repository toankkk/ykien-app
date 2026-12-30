/* Cây Gia Đình (MH-104). Người dùng chốt 28/12/2026: ô cây ở bên trái, ngang hàng với thẻ Game gia đình; mở tab Gia đình là thấy cây lớn dần, quanh cây có lời nhắc cách chăm.
   Cây lớn bằng việc cả nhà làm cho nhau, KHÔNG mua được bằng Hạt, bỏ lâu thì ngủ chứ không chết.
   Máy chủ giữ số giọt ở families/{fid}/cay/main (fam-tree.service.ts), app chỉ gieo hạt và đặt tên. Mỗi ước mơ trong nhà (families/{fid}/wm) là một bông hoa.
   Cây này khác Cây gia phả bên Họ hàng: không có tên hay ảnh người trên cành. Nét vẽ nằm ở cay-ve.js. */
(function () {
  var Y = window.YK, K = window.YKC, V = window.CAYVE, A = window.MXHAPI; if (!Y || !K || !V) return;
  var esc = Y.esc, DAY = 864e5, NAP = 7 * DAY, HOME = { famstart: 1, famp: 1, famc: 1 };
  var STEP = [1, 15, 60, 180, 700], NAME = ['Hạt giống', 'Mầm', 'Cây non', 'Cây lớn', 'Ra hoa rộ', 'Cổ thụ']; /* giống TREE_STEPS ở máy chủ */
  var EN = {
    'Làm xong, cây được 1 giọt nước.': 'When done, the tree gets 1 drop of water.', 'Cả gia đình cùng đố vui với gia đình khác, khoảng 4 phút một trận.': 'Quiz against other families, about 4 minutes a game.', 'Chơi ngay': 'Play now',
    'Hạt giống': 'Seed', 'Mầm': 'Sprout', 'Cây non': 'Sapling', 'Cây lớn': 'Big tree', 'Ra hoa rộ': 'In full bloom', 'Cổ thụ': 'Ancient tree',
    'Cây Gia Đình': 'Our Family Garden', 'Gia đình mình': 'Our house', 'Gieo hạt': 'Plant the seed', 'Gieo hạt để cả gia đình cùng chăm cây.': 'Plant a seed for the family to care for.', 'Đang gieo…': 'Planting…',
    'Cây khát rồi. Kể chuyện vui nhé!': 'The tree is thirsty. Tell a happy story!', 'Viết một ước mơ, cây nở một bông hoa.': 'Write a dream and a flower opens.', 'Đồ không dùng? Cho đi là có quả.': 'Unused things? Give one away, get a fruit.', 'Cây cần nắng. Báo bình an nhé!': 'It needs sun. Say you are well!', 'Đố vui không? Đom đóm đang chờ.': 'Quiz time? The fireflies are waiting.', 'Cây ngủ rồi. Báo bình an để gọi cây.': 'The tree is asleep. Say hello to wake it.', 'Hôm nay bạn đã chăm cây. Cảm ơn bạn!': 'You cared for the tree today. Thank you!', 'Hôm nay cả gia đình đã chăm đủ rồi!': 'Everyone cared today!',
    '{x} vừa kể chuyện': '{x} told a story', '{x} vừa ước': '{x} made a wish', '{x} vừa cho đồ': '{x} gave something', '{x} vừa báo bình an': '{x} is doing well', '{x} vừa thắng câu đố': '{x} did well in the quiz',
    'Cả gia đình chăm {n} ngày': 'Cared for on {n} days', 'Vừa gieo hạt': 'Just planted', 'Khoe cây': 'Show it off', 'Đặt tên cho cây': 'Name your tree', 'Đổi tên': 'Rename', 'Tên cây': 'Tree name', 'Ví dụ: Cây Sum Vầy': 'For example: Happy Home Tree', 'Lưu tên': 'Save name', 'Để sau': 'Later', 'Bạn ghi tên cây trước nhé': 'Please write a name first',
    '{n} hoa': '{n} flowers', '{n} quả': '{n} fruits', '{n} đom đóm': '{n} fireflies', 'Bấm vào một bông hoa để đọc ước mơ.': 'Tap a flower to read a dream.',
    'Còn {x} nữa là đủ!': 'Only {x} to go!', 'Cần thêm {n} người nữa là đủ!': '{n} more people to go!', 'Cả gia đình cùng chăm hôm nay, cây nở hoa bảy màu.': 'If everyone cares today, a rainbow flower opens.', 'Cây vừa nở một bông hoa bảy màu.': 'A rainbow flower just opened.', 'Có thêm người trong gia đình cùng chăm, cây mới nở được hoa bảy màu.': 'Rainbow flowers need at least two family members.', 'Mời gia đình': 'Invite family', 'đã chăm hôm nay': 'cared today', 'chưa chăm hôm nay': 'not yet today',
    'Làm gì để cây lớn?': 'What makes the tree grow?', 'Mỗi người góp 1 giọt nước một ngày, cả gia đình nhiều nhất 4 giọt. Bấm vào một việc để làm ngay.': 'Each person adds 1 drop of water a day, up to 4 for the family. Tap a deed to do it now.', 'Mỗi ngày, mỗi người làm một việc trong danh sách này là góp 1 giọt nước cho cây.': 'Anyone who does one of these adds 1 drop of water for that day.',
    'Hôm nay bạn chưa góp giọt nào. Làm một việc bất kỳ là cây có thêm 1 giọt.': 'You have not added a drop today. Any one deed adds 1.', 'Hôm nay bạn đã góp 1 giọt. Làm thêm việc khác, cây có thêm hoa, quả, nắng.': 'You added 1 drop today. More deeds bring flowers, fruit and sun.', 'Hôm nay cả gia đình đã góp đủ 4 giọt. Việc bạn làm vẫn cho cây thêm hoa, quả, nắng.': 'Your family reached 4 drops today. Your deeds still bring flowers, fruit and sun.',
    'Cây này lớn nhờ cả gia đình cùng chăm.': 'This tree grows when the whole family cares for it.', 'Cây của tôi': 'My tree', 'Cần có người thân trong Gia đình': 'Needs someone in your Family circle', 'Kể một chuyện cho cả gia đình': 'Tell your family a story', 'Cây được tưới nước': 'The tree gets water', 'Viết một ước mơ': 'Write a dream', 'Nở thêm 1 bông hoa': '1 more flower opens', 'Báo cả gia đình: tôi bình an': 'Tell everyone you are well', 'Cây có thêm nắng': 'The tree gets sunshine', 'Cho đi một món đồ': 'Give something away', 'Người nhận lấy rồi thì cây ra 1 quả': '1 fruit grows once it is picked up', 'Chơi Game gia đình': 'Play the Family game', 'Đúng 5 câu một trận là có 1 đom đóm': '5 right in one game brings 1 firefly', 'Đã làm': 'Done', '+1 giọt': '+1 drop',
    'Bạn vừa kể một chuyện cho cả gia đình': 'You told your family a story', 'Bạn vừa viết một bài riêng': 'You wrote a private story', 'Cây vừa được tưới nước.': 'The tree just got some water.', 'Bạn vừa viết một ước mơ': 'You wrote a dream', 'Cây vừa nở thêm bông hoa thứ {n}.': 'Flower number {n} just opened.', 'Bạn vừa báo cả gia đình bạn bình an': 'You told everyone you are well', 'Cây vừa có thêm nắng.': 'The tree just got some sunshine.', 'Bạn vừa đăng cho một món đồ': 'You offered something to give', 'Khi người nhận lấy rồi, bạn bấm “Đã trao xong”, cây sẽ ra 1 quả và có giọt nước.': 'Once it is picked up, tap “Handed over” and the tree gets 1 fruit and a drop of water.', 'Bạn vừa thắp thêm một con đom đóm': 'You brought one more firefly', 'Đúng từ 5 câu trong một trận, giỏi quá!': '5 or more right in one game. Well done!', 'Lần này cây chưa có thêm đom đóm': 'No new firefly this time', 'Cần đúng 5 câu trong một trận. Cả gia đình thử lại nhé!': 'You need 5 right answers in one game. Try again together!',
    'Bài chỉ mình bạn xem nên không tính cho cây.': 'Private stories do not count for the tree.', '+1 giọt nước từ bạn.': '+1 drop of water from you.', 'Giọt nước hôm nay của bạn đã góp rồi, mai góp tiếp nhé.': 'You already added today’s drop. Come back tomorrow for the next one.', 'Còn {n} giọt nữa thành {x}': 'Drops to go until {x}: {n}', '+{n} Hạt cho bạn': '+{n} Seeds for you', 'Gửi cho người thân': 'Send to family', 'Đọc bông hoa mới': 'Read the new flower', 'Chia sẻ, xem ai đang cần': 'Share, see who needs it', 'Đóng': 'Close', 'Đã có {n} giọt nước': 'Drops of water so far: {n}',
    'Cây đã thành cổ thụ. Cả gia đình giữ gìn nhé!': 'Your tree is ancient now. Look after it together!',
    'Không mua được giọt nước bằng Hạt. Gia đình bận lâu thì cây ngủ, hoa quả vẫn còn, một việc nhỏ là cây thức dậy.': 'Drops of water cannot be bought with Seeds. If the family is away the tree sleeps, keeps its flowers and fruit, and one small deed wakes it.', '{n} giọt': '{n} drops', '1 giọt': '1 drop', 'cây ra hoa rộ': 'full bloom',
    'Đã gieo hạt. Cả gia đình cùng chăm nhé 🌱': 'Seed planted. Care for it together 🌱', 'Đã gieo. Việc tốt gia đình mình từng làm đã được tính cho cây 🌱': 'Planted. The good things your family already did now count 🌱', 'Chưa làm được: {x}': 'That did not work: {x}',
    'Một ước mơ': 'A dream', 'Bông hoa thứ {i} trong {n}': 'Flower {i} of {n}', '{x} gửi {y}': 'From {x} to {y}', 'cả gia đình': 'the whole family', 'bản thân': 'themselves', 'Nở ngày {x}': 'Opened on {x}', 'Còn là nụ, mở ngày {x}. Đến ngày đó cả gia đình sẽ đọc được.': 'Still a bud until {x}. Your family can read it then.', 'Có video lời chúc, xem ở mục Ước mơ.': 'It has a video wish. Watch it in Dreams.', 'Bông trước': 'Previous', 'Bông sau': 'Next', 'Mở mục Ước mơ': 'Open Dreams', 'Chỉ người trong nhóm gia đình đọc được.': 'Only people in your family group can read this.',
    'Ảnh chỉ có tên gia đình, số ngày và số bông hoa. Không ai đọc được ước mơ hay nhật ký của gia đình bạn.': 'The picture only shows your family name, days and flowers. Nobody can read your dreams or journal.', 'Hiện tên gia đình trên ảnh': 'Show our family name', 'Gửi ảnh: Zalo, Facebook, X…': 'Share the picture…', 'Lưu ảnh về máy': 'Save the picture', 'Đang vẽ ảnh…': 'Drawing…', 'Đã lưu ảnh. Bạn mở Facebook, Zalo hay X rồi chọn ảnh này để đăng nhé.': 'Picture saved. Open any app and choose it to post.', 'Chưa vẽ được ảnh trên máy này. Bạn chụp màn hình giúp nhé.': 'This device could not draw the picture. Please take a screenshot.',
    'Cây n{x}': '{x} tree', 'Cây của {x}': 'The {x} tree', 'Cây gia đình': 'Our tree', '{a} ngày, {b} bông hoa': '{a} days, {b} flowers', 'Cả gia đình cùng trồng một cái cây': 'A family growing a tree together', 'Gia đình mình đang cùng trồng một cái cây trên Zoyume 🌳': 'Our family is growing a tree together on Zoyume 🌳'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }

  /* ------------------------------------------------------------ dữ liệu */
  var T = null, W = [], fidT = null, known = false, busy = false, spots = [], at = 0;
  function key() { return 'cy-' + fidT; }
  function mine() { return K.CLOUD.uid; }
  /* Bản đã lưu lần trước: mở tab là thấy cây ngay, không chờ máy chủ thức dậy */
  function load() {
    var F = K.FM(), f = A && A.token() && F && F.fid && !F.demo ? F.fid : '';
    if (f !== fidT) { fidT = f; T = null; W = []; known = !f; if (f) try { var o = JSON.parse(localStorage.getItem(key()) || 'null'); if (o) { T = o.t; W = o.w; known = true; } } catch (e) {} }
    if (!f || !K.CLOUD.on || F.cl !== 2) { if (f && F.cl !== 2) known = true; return; }
    var C = K.CLOUD, k = 'cy' + f; if (C.w[k]) return;
    var a = C.be.watch('families/' + f + '/cay', function (l) { if (f !== fidT) return; T = l.filter(function (x) { return x._id === 'main'; })[0] || null; known = true; fresh(); });
    var b = C.be.watch('families/' + f + '/wm', function (l) { if (f !== fidT) return; W = l.filter(function (x) { return (x.x || x.v || x.lock) && (x.to || x.toN); }); fresh(); }, { order: ['at', 'asc'] });
    C.w[k] = function () { a(); b(); };
  }
  function fresh() {
    try { localStorage.setItem(key(), JSON.stringify({ t: T, w: W.map(function () { return 0; }) })); } catch (e) {} /* chỉ nhớ số bông, không nhớ nội dung */
    paint(); if (Y.view === 'cay') Y.render();
  }
  function today() { return new Date(Date.now() + 252e5).toISOString().slice(0, 10); } /* ngày theo giờ VN như máy chủ */
  function lv() { return T ? STEP.filter(function (x) { return T.g >= x; }).length : 0; }
  function cared() { return T && T.d === today() ? T.w || [] : []; }
  function people() { return K.FM().members.filter(function (m) { return String(m.n).indexOf('📺') !== 0 && m.id !== 'me'; }); }
  function who(id) { var m = people().filter(function (x) { return x.id === id; })[0]; return m ? m.n : ''; }
  function sleeps() { return !!T && Date.now() - ((T.l && T.l.at) || T.t) > NAP; }
  function outer() { return !!(window.NDN && window.NDN.on()); }
  function brief() { var s = String(K.FM().name || '').trim().replace(/^gia đình\s+(?!mình$)/i, '').replace(/^nhà mình$/i, 'Gia đình mình').replace(/(\S)\s+family$/i, '$1'); return s ? s.charAt(0).toUpperCase() + s.slice(1) : L('Gia đình mình'); }

  /* ------------------------------------------------------------ vẽ */
  function pic(o, spot) {
    var k = lv(), a = k ? STEP[k - 1] : 0, b = STEP[k] || a + 1;
    return V.scene(Object.assign({ w: 900, k: k, grow: k > 4 || !T ? 1 : (T.g - a) / (b - a), nf: W.length, nq: T ? T.q : 0, nd: T ? Math.min(12, T.f) : 0, rb: T ? T.rb : 0, sleep: sleeps(), house: brief(), name: T && T.n, deco: T && window.VUON && fidT ? VUON.of(fidT) : null }, o), spot);
  }
  var SZ = [1, 1, .78, .62, .55, .45];
  /* Vườn rộng có đồ cả nhà mua (vuon.js) */
  var POS = { xa: [[-190, 62], [196, 64], [-116, 128], [136, 128]], con: [[34, 122], [-28, 148]] }, POS2 = { xa: [[-150, 40], [150, 44], [-96, 66], [84, 68]], con: [[18, 58], [-22, 76]] };
  function wide(d, spot, o) { var w = VUONVE.wide(d); return pic(Object.assign({ w: w ? 1400 : 900, h: 500, g: 330, tree: [-74, [1.1, 1.1, .94, .82, .72, .57][lv()]], drop: 30, home: [98, .78], sun: [176, 96, 18], clouds: [[-40, 110, .6], [-260, 60, .9], [250, 70, .8]], sign: [36, 20], deco: d, pos: POS, air: [[-206, 170], [96, 96]], wide: w }, o), spot); }
  function tilePic(pop) { var d = T && window.VUON && fidT && VUON.of(fidT); return pic({ dz: .52, pos: POS2, air: [[-170, 116], [40, 84]], h: 300, g: d ? 200 : T ? 232 : 206, tree: [-38, SZ[lv()]], drop: 14, home: [54, .5], sun: [84, 96, 13], clouds: [[-150, 40, .6], [150, 60, .7]], pop: pop }); }
  /* Mỗi việc: tên, cây được gì, nút mở đúng chỗ làm việc đó, màu nền hình */
  var KIND = { jr: ['Kể một chuyện cho cả gia đình', 'Cây được tưới nước', 'data-cyv="jr"', '#e3efff'], wm: ['Viết một ước mơ', 'Nở thêm 1 bông hoa', 'data-cyv="wm"', '#ffe6ee'], ok: ['Báo cả gia đình: tôi bình an', 'Cây có thêm nắng', 'data-cyv="ok"', '#fff5cf'], nha: ['Chơi Game gia đình', 'Đúng 5 câu một trận là có 1 đom đóm', 'data-cyv="nha"', '#efeaff'], give: ['Cho đi một món đồ', 'Người nhận lấy rồi thì cây ra 1 quả', 'data-cyv="give"', '#ffeadb'] };
  var ASK = { jr: 'Cây khát rồi. Kể chuyện vui nhé!', wm: 'Viết một ước mơ, cây nở một bông hoa.', give: 'Đồ không dùng? Cho đi là có quả.', ok: 'Cây cần nắng. Báo bình an nhé!', nha: 'Đố vui không? Đom đóm đang chờ.' };
  /* Lời nhắc: việc nào lâu nhất chưa ai làm thì nhắc việc đó; mình chăm rồi thì cảm ơn */
  function tip() {
    if (!T) return { i: 'seed', t: 'Gieo hạt để cả gia đình cùng chăm cây.', a: 'data-cysow' };
    if (sleeps() && !VIEC.alone()) return { i: 'ok', t: 'Cây ngủ rồi. Báo bình an để gọi cây.', a: KIND.ok[2] };
    if (cared().indexOf(mine()) >= 0) return { i: 'rain', t: full() ? 'Hôm nay cả gia đình đã chăm đủ rồi!' : 'Hôm nay bạn đã chăm cây. Cảm ơn bạn!', a: 'data-go="cay"' };
    var k = ['jr', 'wm', 'ok', 'nha', 'give'].filter(function (x) { return x === 'ok' ? !VIEC.alone() : x !== 'nha' || outer(); }).sort(function (a, b) { return ((T.k || {})[a] || 0) - ((T.k || {})[b] || 0); })[0];
    return { i: k, t: ASK[k], a: KIND[k][2], n: cared().length < 4 };
  }
  function need() { return Math.min(4, people().length); }
  function full() { var p = people().map(function (m) { return m.id; }); return need() > 1 && cared().filter(function (x) { return p.indexOf(x) >= 0; }).length >= need(); }
  /* Còn bao nhiêu giọt tới bậc sau */
  function left() { var k = lv(), b = STEP[k]; return b ? L('Còn {n} giọt nữa thành {x}', { n: b - T.g, x: k === 3 ? L('cây ra hoa rộ') : L(NAME[k + 1]).toLowerCase() }) : L('Cây đã thành cổ thụ. Cả gia đình giữ gìn nhé!'); }
  function bar() { var k = lv(), a = k ? STEP[k - 1] : 0, b = STEP[k]; return b ? '<i class="cy-bar"><u style="width:' + Math.max(4, Math.round((T.g - a) / (b - a) * 100)) + '%"></u></i>' : ''; }
  function plus(p) { return p.n ? '<em>' + L('+1 giọt') + '</em>' : ''; }
  function news() {
    var l = T && T.l, n = l && Date.now() - l.at < DAY && l.by !== mine() ? who(l.by) : ''; if (!n) return '';
    return L({ jr: '{x} vừa kể chuyện', wm: '{x} vừa ước', give: '{x} vừa cho đồ', ok: '{x} vừa báo bình an', nha: '{x} vừa thắng câu đố' }[l.k] || '', { x: n });
  }
  function title() { return T && T.n ? T.n === 'Gia đình mình' || T.n === 'Nhà mình' || T.n === 'Our home' ? Y.t('fm_home_def') : T.n : L('Cây Gia Đình'); }

  /* ------------------------------------------------------------ ô cây ở đầu tab Gia đình, nằm cùng hàng với thẻ game (nha-dau-nha.js) */
  var row = null, tile = null, seen = '', gAt = null;
  function tileHtml(pop) {
    if (!known) return '<div class="cy-pic">' + V.scene({ w: 900, h: 300, g: 206, k: 0, tree: [-38, 1], drop: 14, home: [54, .5], sun: [84, 96, 13], house: brief() }) + '</div><span class="cy-wait"></span>';
    var p = tip(), nw = news();
    return '<button class="cy-pic" ' + (T ? 'data-go="cay"' : 'data-cysow') + ' aria-label="' + esc(title()) + '">' + tilePic(pop) + (window.VUON && fidT ? VUON.frame(fidT, 16) : '') + '</button><div class="cy-up"><button class="cy-say" ' + p.a + '>' + V.icon(p.i, 30) + '<span>' + L(p.t) + plus(p) + '</span></button>' + (nw ? '<span class="cy-news" translate="no">' + esc(nw) + '</span>' : '') + '</div>' +
      (T ? '<button class="cy-foot" data-go="cay"><b translate="no">' + esc(title()) + '</b><small>' + left() + '</small>' + bar() + '</button>' : '<button class="cy-foot sow" data-cysow' + (busy ? ' disabled' : '') + '>' + L(busy ? 'Đang gieo…' : 'Gieo hạt') + '</button>');
  }
  function sig() { return [fidT, known, busy, Y.S.lang, brief(), W.length, T && JSON.stringify(T), today(), outer(), sleeps(), people().length, mine(), window.VUON && fidT ? VUON.sig(fidT) : ''].join('|'); }
  function paint() {
    if (!tile) return; var s = sig(); if (s === seen) return; seen = s;
    /* Cây có thêm giọt từ lần mở trước thì nảy lên một cái cho dễ thấy */
    var g = T ? T.g : 0, k = key() + ':g', old = +localStorage.getItem(k) || 0; if (T) localStorage.setItem(k, g);
    tile.innerHTML = tileHtml(T && g > old);
  }
  /* Hàng hai ô: tạo khi cần, vẽ lại màn thì gắn lại đúng phần tử cũ */
  function put() {
    var m = document.getElementById('main'); if (!m) return null;
    /* Đang mở lời mời vào nhà người khác: chưa mời gieo cây, kẻo thành lập nhầm một nhà mới */
    var inv = !!m.querySelector('[data-fjoinp],[data-fjoink]');
    if (last && Y.view !== 'cay') last = null;
    if (!HOME[Y.view]) { if (row && row.isConnected) row.remove(); return null; }
    if (!row) { row = document.createElement('div'); row.id = 'cyr'; tile = document.createElement('section'); tile.id = 'cyt'; row.append(tile); }
    var band = m.querySelector('.rband') || m.querySelector('.rsw');
    if (band ? band.nextElementSibling !== row : m.firstElementChild !== row) { if (band) band.after(row); else m.prepend(row); }
    if (tile.hidden !== inv) tile.hidden = inv;
    var one = inv || !outer(); if (row.classList.contains('one') !== one) row.classList.toggle('one', one);
    load(); if (T && fidT && window.VUON && gAt !== fidT) { gAt = fidT; VUON.load(fidT); } paint(); return row;
  }
  new MutationObserver(put).observe(document.body, { childList: true, subtree: true });

  /* ------------------------------------------------------------ màn Cây Gia Đình */
  function team() {
    var p = people(), c = cared(), n = need(), miss = p.filter(function (m) { return c.indexOf(m.id) < 0; }), left = n - (p.length - miss.length), t, s;
    if (p.length < 2) { t = ''; s = 'Có thêm người trong gia đình cùng chăm, cây mới nở được hoa bảy màu.'; }
    else if (full()) { t = L('Hôm nay cả gia đình đã chăm đủ rồi!'); s = 'Cây vừa nở một bông hoa bảy màu.'; }
    else { t = left === miss.length && left < 4 ? L('Còn {x} nữa là đủ!', { x: miss.map(function (m) { return m.n; }).join(', ') }) : L('Cần thêm {n} người nữa là đủ!', { n: left }); s = 'Cả gia đình cùng chăm hôm nay, cây nở hoa bảy màu.'; }
    return '<div class="cy-team">' + V.icon('rain', 44) + '<div><p>' + (t ? '<b>' + esc(t) + '</b> ' : '') + L(s) + '</p><div class="cy-av">' + p.slice(0, 8).map(function (m) { var ok = c.indexOf(m.id) >= 0; return '<span class="' + (ok ? 'ok' : '') + '" translate="no">' + K.pfAv(m.n, 1) + '<i>' + esc(m.n) + '</i><em role="img" aria-label="' + L(ok ? 'đã chăm hôm nay' : 'chưa chăm hôm nay') + '">' + (ok ? '✓' : '') + '</em></span>'; }).join('') + (p.length < 2 ? '<button class="btn sm" data-finv>' + L('Mời gia đình') + '</button>' : '') + '</div></div></div>';
  }
  /* Danh sách việc làm cho cây lớn: luôn hiện, bấm là tới chỗ làm */
  function todo() {
    var me = cared().indexOf(mine()) >= 0, max = cared().length >= 4, d = did();
    return '<section class="cy-do"><h2>' + L('Làm gì để cây lớn?') + '</h2>' + (T ? '<p class="cy-me' + (me ? ' ok' : '') + '">' + (me ? '<b aria-hidden="true">✓</b> ' : '') + L(me ? 'Hôm nay bạn đã góp 1 giọt. Làm thêm việc khác, cây có thêm hoa, quả, nắng.' : max ? 'Hôm nay cả gia đình đã góp đủ 4 giọt. Việc bạn làm vẫn cho cây thêm hoa, quả, nắng.' : 'Hôm nay bạn chưa góp giọt nào. Làm một việc bất kỳ là cây có thêm 1 giọt.') + '</p>' : '') +
      '<ul>' + Object.keys(KIND).filter(function (k) { return k !== 'nha' || outer(); }).map(function (k) {
        var x = KIND[k], tag = T ? 'button' : 'div', ok = d.indexOf(k) >= 0;
        return '<li><' + tag + (T ? ' ' + x[2] : '') + '><i style="background:' + x[3] + '">' + V.icon(k, 32) + '</i><span><b>' + L(x[0]) + '</b><small>' + L(T && k === 'ok' && !ok && VIEC.alone() ? 'Cần có người thân trong Gia đình' : x[1]) + '</small></span>' + (ok ? '<em class="ok">✓ ' + L('Đã làm') + '</em>' : !me && !max ? '<em>' + L('+1 giọt') + '</em>' : T ? '<s aria-hidden="true">›</s>' : '') + '</' + tag + '></li>';
      }).join('') + '</ul><p class="cy-m">' + L(T ? 'Mỗi người góp 1 giọt nước một ngày, cả gia đình nhiều nhất 4 giọt. Bấm vào một việc để làm ngay.' : 'Mỗi ngày, mỗi người làm một việc trong danh sách này là góp 1 giọt nước cho cây.') + '</p></section>';
  }
  function steps() {
    var k = lv();
    return '<ol class="cy-st">' + STEP.map(function (n, i) { return '<li class="' + (T && k === i + 1 ? 'on' : T && k > i ? 'ok' : '') + '"' + (T && k === i + 1 ? ' aria-current="step"' : '') + '><b>' + L(NAME[i + 1]) + '</b><small>' + L(n === 1 ? '1 giọt' : '{n} giọt', { n: n }) + '</small></li>'; }).join('') + '</ol>';
  }
  function note() { return '<p class="cy-m">' + L('Không mua được giọt nước bằng Hạt. Gia đình bận lâu thì cây ngủ, hoa quả vẫn còn, một việc nhỏ là cây thức dậy.') + '</p>'; }

  /* ------------------------------------------------------------ vừa làm xong một việc: về lại cây, nói rõ cây được gì.
     Người dùng góp ý 28/12/2026: gửi ước mơ xong phải về màn cây và thấy việc vừa làm, không đứng lại ở mục Ước mơ. */
  var before = null, last = null;
  function mark() { before = T && { me: cared().indexOf(mine()) >= 0, f: T.f, rb: T.rb, k: Object.assign({}, T.k), at: Date.now() }; }
  /* Bấm vào một việc: mở cửa sổ của việc đó, góc trái có nút về cây (nhiem-vu.js) */
  var OPEN = {
    jr: function () { K.jrWrite(); }, wm: function () { UOCMO.write(); }, ok: function () { VIEC.peace('data-cyok'); }, give: function () { CHONHAN.open('give'); },
    nha: function () { VIEC.ask({ ic: '🎮', h: L('Chơi Game gia đình'), p: L('Cả gia đình cùng đố vui với gia đình khác, khoảng 4 phút một trận.'), b: '▶ ' + L('Chơi ngay'), a: 'data-cynha', id: 'viecnha' }); }
  };
  function work(k) {
    var me = cared().indexOf(mine()) >= 0, drop = !me && cared().length < 4 && k !== 'give' && k !== 'nha';
    mark(); if (k === 'ok' && VIEC.alone()) { VIEC.start('f', k); return OPEN.ok(); } VIEC.start('f', k, (drop ? L('Làm xong, cây được 1 giọt nước.') + ' ' : '') + L(KIND[k][1]) + '.'); OPEN[k]();
  }
  function did() {
    var o = null; try { o = JSON.parse(localStorage.getItem('cy-did') || 'null'); } catch (e) {}
    return o && o.k === [fidT, mine(), today()].join() ? o.l : [];
  }
  function tick(k) { var l = did(); if (l.indexOf(k) < 0) localStorage.setItem('cy-did', JSON.stringify({ k: [fidT, mine(), today()].join(), l: l.concat(k) })); }
  /* k: loại việc. o.priv: bài chỉ mình xem. o.hat: Hạt vừa được tặng. o.share: mở bảng chia sẻ. Trả về false thì nơi gọi làm như cũ */
  function done(k, o) {
    o = o || {};
    /* Việc này mở từ Cây của tôi: chúc mừng và về cây đó (cay-toi.js) */
    if (VIEC.is('u') && (k === 'jr' || k === 'wm')) { if (T && !o.priv) tick(k); VIEC.got = o; VIEC.wait(); return true; }
    if (!T || !before || (k === 'give' && !VIEC.is('f')) || (k === 'jr' && Y.view === 'jr')) { if (T && k === 'jr' && !o.priv) tick(k); return false; }
    var r = Object.assign({ k: k, b: before }, o), f = fidT, t0 = Date.now(); before = null;
    if (!o.priv && k !== 'give' && k !== 'nha') tick(k);
    if (!VIEC.is('f')) VIEC.start('f', k); /* làm thẳng ở mục Ước mơ hay thẻ game, không qua cây */
    if (o.priv || k === 'give') { settle(r); return true; }
    /* Máy chủ cộng giọt sau khi đã trả lời, nên hỏi lại tới khi cây ghi nhận việc này */
    var my = VIEC.wait();
    (function look() {
      if (!VIEC.mine(my) || f !== fidT) return;
      if (k === 'nha' ? T.f > r.b.f : ((T.k || {})[k] || 0) !== (r.b.k[k] || 0)) return settle(r);
      if (Date.now() - t0 > (k === 'nha' ? 3000 : 9000)) return k === 'nha' ? settle(r) : VIEC.slow();
      YKFAM.sync(f); setTimeout(look, 500);
    })();
    return true;
  }
  /* Cây được gì từ việc vừa làm. n: số giọt nước của bạn (0 hoặc 1), h: bạn vừa làm gì, s: cây được gì, why: vì sao không có giọt */
  function result(r) {
    var k = r.k, fly = k === 'nha' && T.f > r.b.f, me = cared().indexOf(mine()), h, s, x = { n: 0, why: '', gift: !r.priv && k !== 'give' && (k !== 'nha' || fly) };
    if (k === 'nha') { h = fly ? 'Bạn vừa thắp thêm một con đom đóm' : 'Lần này cây chưa có thêm đom đóm'; s = L(fly ? 'Đúng từ 5 câu trong một trận, giỏi quá!' : 'Cần đúng 5 câu trong một trận. Cả gia đình thử lại nhé!'); if (fly) tick(k); }
    else if (k === 'give') { h = 'Bạn vừa đăng cho một món đồ'; s = L('Khi người nhận lấy rồi, bạn bấm “Đã trao xong”, cây sẽ ra 1 quả và có giọt nước.'); }
    else if (k === 'wm') { h = 'Bạn vừa viết một ước mơ'; s = L('Cây vừa nở thêm bông hoa thứ {n}.', { n: W.length }); }
    else if (k === 'ok') { h = 'Bạn vừa báo cả gia đình bạn bình an'; s = L('Cây vừa có thêm nắng.'); }
    else { h = r.priv ? 'Bạn vừa viết một bài riêng' : 'Bạn vừa kể một chuyện cho cả gia đình'; s = L(r.priv ? 'Bài chỉ mình bạn xem nên không tính cho cây.' : 'Cây vừa được tưới nước.'); }
    if (x.gift && me >= 0) { if (r.b.me) x.why = L('Giọt nước hôm nay của bạn đã góp rồi, mai góp tiếp nhé.'); else if (me < 4) x.n = 1; else x.why = L('Hôm nay cả gia đình đã góp đủ 4 giọt. Việc bạn làm vẫn cho cây thêm hoa, quả, nắng.'); }
    x.h = L(h); x.s = s; return x;
  }
  function settle(r) {
    var x = result(r), sh = r.share && { t: L(r.k === 'give' ? 'Chia sẻ, xem ai đang cần' : 'Gửi cho người thân'), fn: r.share };
    VIEC.win({ n: x.n, t: x.h, gift: x.gift, hat: r.hat, share: sh, p: [x.n ? x.h + '. ' + x.s : x.s, x.n ? left() + '.' : x.why, T.rb > r.b.rb ? '🌈 ' + L('Cây vừa nở một bông hoa bảy màu.') : ''], go: function () { home(r); } });
  }
  /* Về màn cây: đưa cái cây vào giữa màn, cây nảy lên một cái; thẻ việc vừa làm nằm ngay trên */
  function home(r) {
    last = r; if (Y.view === 'uocmo') Y.goBack('cay'); else Y.go('cay'); /* nút quay lại từ cây về tab Gia đình, không vòng lại mục Ước mơ */
    var c = document.querySelector('.cy-big'); if (c) c.scrollIntoView({ block: 'center' });
  }
  function card() {
    if (!last) return '';
    var k = last.k, x = result(last), d = x.n ? '<b>' + L('+1 giọt nước từ bạn.') + '</b> ' + left() + '.' : x.why;
    return '<div class="cy-ok" role="status">' + V.icon(k, 44) + '<div><h2>' + x.h + '</h2><p>' + x.s + (d ? ' ' + d : '') + '</p>' + (last.hat ? '<p><b>🌱 ' + L('+{n} Hạt cho bạn', { n: last.hat }) + '</b></p>' : '') +
      (last.share || k === 'wm' ? '<div class="b">' + (k === 'wm' ? '<button data-cyfl="' + (W.length - 1) + '">' + L('Đọc bông hoa mới') + '</button>' : '') + (last.share ? '<button data-cyshare>' + L(k === 'give' ? 'Chia sẻ, xem ai đang cần' : 'Gửi cho người thân') + '</button>' : '') + '</div>' : '') + '</div><button class="x" data-cyx aria-label="' + L('Đóng') + '">✕</button></div>';
  }
  /* Giọt vừa góp: cây nảy lên một lần, dù máy chủ báo về muộn hơn màn hình */
  function bounce() { var me = last && !last.pop && !last.priv && cared().indexOf(mine()); if (!last || last.pop || (last.k === 'nha' ? T.f <= last.b.f : last.k === 'give' || last.priv || me < 0)) return false; return last.pop = true; }

  Y.V.cay = function () {
    load(); spots = [];
    var gd = T && window.VUON && fidT ? VUON.of(fidT) : null, k = lv(), p = tip(), big = [1.1, 1.1, .96, .84, .72, .57][k], c = T ? card() : '', pop = T && bounce(), scene = gd ? wide(gd, spots, { pop: pop }) : pic({ h: 390, g: 306, tree: [-52, big], drop: 30, home: [78, .72], sun: [140, 104, 18], clouds: [[-40, 110, .6], [-260, 60, .9], [250, 70, .8]], sign: [54, 22], pop: pop }, spots);
    /* Khoanh sáng bông hoa vừa nở */
    var w = c && last.k === 'wm' && spots[W.length - 1]; if (w) scene = scene.replace('</svg>', '<circle class="cy-new" cx="' + w[0] + '" cy="' + w[1] + '" r="15"/></svg>');
    var h = '<div class="cy-top"><div><h1' + (T && T.n ? ' translate="no"' : '') + '>' + esc(title()) + '</h1><p>' + (T ? L(T.dc ? 'Cả gia đình chăm {n} ngày' : 'Vừa gieo hạt', { n: T.dc }) + ' <button class="lnk" data-cyname>' + L(T.n ? 'Đổi tên' : 'Đặt tên cho cây') + '</button>' : '') + '</p></div>' + (T ? '<button class="btn sm" data-cykhoe>📷 ' + L('Khoe cây') + '</button>' : '') + '</div><div class="ct-vs"><p>' + L('Cây này lớn nhờ cả gia đình cùng chăm.') + '</p><button data-go="caytoi">🌱 ' + L('Cây của tôi') + ' ›</button></div>';
    h += c + '<div class="cy-big' + (c ? ' lo' : '') + (gd ? ' vg-on' : '') + '"><div class="cy-pic" data-cyscene>' + (gd ? VUON.stage(fidT, scene, gd) : scene) + '</div>' + (c ? '' : '<button class="cy-say" ' + p.a + '>' + V.icon(p.i, 34) + '<span>' + L(p.t) + '</span>' + plus(p) + '</button>') + (gd ? '</div>' : '') +
      (T ? '<div class="cy-num"><button data-cyfl="0"' + (W.length ? '' : ' disabled') + '>' + V.icon('wm', 24) + L('{n} hoa', { n: W.length }) + '</button><span>' + V.icon('give', 24) + L('{n} quả', { n: T.q }) + '</span><span>' + V.icon('nha', 24) + L('{n} đom đóm', { n: T.f }) + '</span></div>' : '') + (gd ? '' : '</div>') + (T && window.VUON && fidT ? VUON.bar(fidT) : '');
    if (!T) return h + (known ? '<button class="btn" data-cysow' + (busy ? ' disabled' : '') + '>🌱 ' + L(busy ? 'Đang gieo…' : 'Gieo hạt') + '</button>' : '') + todo() + steps() + note();
    h += '<div class="cy-prog"><b>' + left() + '</b>' + bar() + '<span>' + L('Đã có {n} giọt nước', { n: T.g }) + '</span></div>';
    return h + todo() + team() + steps() + (W.length ? '<p class="cy-m">' + L('Bấm vào một bông hoa để đọc ước mơ.') + '</p>' : '') + note();
  };

  /* ------------------------------------------------------------ gieo hạt, đặt tên */
  function err(e) { Y.toast(L('Chưa làm được: {x}', { x: (e && e.message) || '?' })); }
  function redraw() { paint(); if (Y.view === 'cay') Y.render(); }
  async function sow() {
    if (busy || T) return; busy = true; redraw();
    try {
      if (await K.famHome()) {
        var f = K.FM().fid; load(); await A.post('/fam/tree/sow', { fid: f });
        var d = (await A.post('/fam/get', { p: 'families/' + f + '/cay/main' })).d; if (d) { T = d; known = true; } YKFAM.sync(f);
        busy = false; Y.toast(L(T && T.g ? 'Đã gieo. Việc tốt gia đình mình từng làm đã được tính cho cây 🌱' : 'Đã gieo hạt. Cả gia đình cùng chăm nhé 🌱')); Y.go('cay'); if (T && !T.n) naming();
      }
    } catch (e) { err(e); }
    busy = false; redraw();
  }
  function naming() {
    var b = MXH.sheet('<form class="cy-nm"><label for="cyn">' + L('Tên cây') + '</label><input id="cyn" maxlength="20" autocomplete="off" placeholder="' + esc(L('Ví dụ: Cây Sum Vầy')) + '" value="' + esc((T && T.n) || '') + '"><button class="btn">' + L('Lưu tên') + '</button><button type="button" class="lnk" data-mxclose>' + L('Để sau') + '</button></form>', { title: L('Đặt tên cho cây'), id: 'cayten', focus: '#cyn' });
    b.querySelector('form').onsubmit = async function (e) {
      e.preventDefault(); var n = b.querySelector('#cyn').value.trim(), bt = b.querySelector('.btn'); if (!n) return Y.toast(L('Bạn ghi tên cây trước nhé'));
      bt.disabled = true;
      try { await A.post('/fam/tree/name', { fid: fidT, n: n }); T = Object.assign({}, T, { n: n }); YKFAM.sync(fidT); MXH.close(); redraw(); } catch (x) { err(x); bt.disabled = false; }
    };
  }

  /* ------------------------------------------------------------ bấm vào bông hoa */
  function day(ms) { return new Date(ms).toLocaleDateString(Y.S.lang === 'vi' ? 'vi-VN' : NGU.l('en-GB'), { day: '2-digit', month: '2-digit', year: 'numeric' }); }
  function read(i, keep) {
    var n = W.length, d = W[at = (i + n) % n]; if (!d) return;
    var from = who(d.by) || d.n || '?', to = d.to === 'all' ? L('cả gia đình') : d.to && d.to === d.by ? L('bản thân') : who(d.to) || d.toN || '?';
    MXH.sheet('<div class="cy-rd"><div>' + V.big(64) + '<p><b>' + esc(L('{x} gửi {y}', { x: from, y: to })) + '</b><small>' + (d.lock ? '' : L('Nở ngày {x}', { x: day(+d.at || 0) })) + '</small></p></div>' + (d.lock ? '<p class="t">🔒 ' + L('Còn là nụ, mở ngày {x}. Đến ngày đó cả gia đình sẽ đọc được.', { x: day(+d.o) }) + '</p>' : (d.x ? '<p class="t" translate="no">' + esc(d.x) + '</p>' : '') + (d.v ? '<p>🎥 ' + L('Có video lời chúc, xem ở mục Ước mơ.') + '</p>' : '')) +
      (n > 1 ? '<div class="b"><button class="btn sec" data-cyfl="' + (at - 1) + '">' + L('Bông trước') + '</button><button class="btn sec" data-cyfl="' + (at + 1) + '">' + L('Bông sau') + '</button></div>' : '') + '<button class="lnk" data-mxclose data-go="uocmo">' + L('Mở mục Ước mơ') + '</button><small>🔒 ' + L('Chỉ người trong nhóm gia đình đọc được.') + '</small></div>', { title: L('Bông hoa thứ {i} trong {n}', { i: at + 1, n: n }), id: 'cayhoa', keep: keep });
  }
  function touch(e, box) {
    var s = box.querySelector('svg'), m = s.getScreenCTM(); if (!m || !W.length) return;
    var p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()), r = 30 / m.a, best = -1, bd = r;
    spots.forEach(function (q, i) { var d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) read(best);
  }

  /* ------------------------------------------------------------ khoe cây: ảnh vuông 1080, không kèm ước mơ hay nhật ký */
  function photo(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
  async function draw(named) {
    var hn = named ? brief() : L('Gia đình mình'), g = 806, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 1080;
    var s = pic({ dz: 1.5, pos: { xa: [[-300, 26], [290, 28], [-210, 44], [90, 44]], con: [[30, 38], [-95, 46]] }, air: [[-290, 330], [60, 310]], w: 1080, h: 1080, g: g, tree: [-200, [2.6, 2.6, 2.3, 2, 1.72, 1.36][lv()]], drop: 24, home: [256, 1.6], sun: [400, 150, 58], clouds: [[-420, 330, 1.7], [240, 320, 1.3]], house: hn, attr: 'width="1080" height="1080"' });
    x.drawImage(await photo('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s)), 0, 0, 1080, 1080);
    x.fillStyle = '#23683a'; x.beginPath(); x.moveTo(0, 890); x.bezierCurveTo(320, 868, 760, 872, 1080, 894); x.lineTo(1080, 1080); x.lineTo(0, 1080); x.fill();
    var head = !named ? L('Cây gia đình') : Y.S.lang === 'vi' && /^Nhà /.test(hn) ? L('Cây n{x}', { x: hn.slice(1) }) : L('Cây của {x}', { x: hn });
    var text = function (t, px, py, z, w, max) { do { x.font = w + ' ' + z + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; z -= 4; } while (x.measureText(t).width > max && z > 24); x.fillText(t, px, py); };
    x.fillStyle = sleeps() ? '#fff' : '#0b2f4a'; text(head, 64, 134, 92, 800, 952); text(L('{a} ngày, {b} bông hoa', { a: T.dc, b: W.length }), 64, 204, 46, 700, 800);
    try { x.save(); x.beginPath(); if (x.roundRect) { x.roundRect(64, 938, 100, 100, 22); x.clip(); } x.drawImage(await photo('../app-icon/logo.svg'), 64, 938, 100, 100); x.restore(); } catch (e) { x.restore(); }
    x.fillStyle = '#fff'; text('Zoyume', 188, 984, 46, 800, 800); text(L('Cả gia đình cùng trồng một cái cây'), 188, 1028, 34, 500, 830);
    return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(new Error('toBlob')); }, 'image/png'); });
  }
  function boast() {
    if (!T) return;
    var named = true, file = null, url = '', turn = 0, b = MXH.sheet('<div class="cy-kh"><div class="im"><span>' + L('Đang vẽ ảnh…') + '</span></div><p class="mx-note">🔒 ' + L('Ảnh chỉ có tên gia đình, số ngày và số bông hoa. Không ai đọc được ước mơ hay nhật ký của gia đình bạn.') + '</p><label><input type="checkbox" checked> ' + L('Hiện tên gia đình trên ảnh') + '</label><button class="btn" data-k="send" hidden>' + L('Gửi ảnh: Zalo, Facebook, X…') + '</button><button class="btn sec" data-k="save" disabled>' + L('Lưu ảnh về máy') + '</button></div>', { title: L('Khoe cây'), id: 'caykhoe' });
    var send = b.querySelector('[data-k=send]'), save = b.querySelector('[data-k=save]'), im = b.querySelector('.im');
    async function make() {
      var my = ++turn; send.disabled = save.disabled = true;
      try { var o = await draw(named); if (my !== turn) return; file = new File([o], 'cay-gia-dinh.png', { type: 'image/png' }); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(o); im.innerHTML = '<img src="' + url + '" alt="' + esc(title()) + '">'; } catch (e) { console.warn('cay', e); if (my === turn) im.innerHTML = '<span>' + L('Chưa vẽ được ảnh trên máy này. Bạn chụp màn hình giúp nhé.') + '</span>'; return; }
      send.hidden = !(navigator.canShare && navigator.canShare({ files: [file] })); send.disabled = save.disabled = false;
    }
    b.querySelector('input').onchange = function () { named = this.checked; make(); };
    send.onclick = async function () { try { await navigator.share({ files: [file], text: L('Gia đình mình đang cùng trồng một cái cây trên Zoyume 🌳') + ' ' + A.gt(MXH.publicUrl().href, 'cay') }); } catch (e) { if (!e || e.name !== 'AbortError') down(); } };
    function down() { var a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); Y.toast(L('Đã lưu ảnh. Bạn mở Facebook, Zalo hay X rồi chọn ảnh này để đăng nhé.')); }
    save.onclick = down; make();
  }

  /* Ghi lại tình trạng cây ngay trước lúc gửi, để xong việc thì nói đúng cây được thêm gì */
  document.addEventListener('click', function (e) {
    var q = function (x) { return e.target.closest && e.target.closest(x); };
    if (q('[data-umgo],[data-jwgo],[data-jwforce],[data-cyok],[data-cynha],#ndn')) mark();
  }, true);
  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-cyv],[data-cysow],[data-cyname],[data-cykhoe],[data-cyfl],[data-cyok],[data-cynha],[data-cyscene],[data-cyshare],[data-cyx]'); if (!b) return; var s = b.dataset;
    if (s.cyv) return work(s.cyv);
    if ('cysow' in s) return sow();
    if ('cyname' in s) return naming();
    if ('cykhoe' in s) return boast();
    if ('cyfl' in s) return read(+s.cyfl, MXH.sheetId() === 'cayhoa');
    if ('cynha' in s) { MXH.close(); return window.NDN.play(); }
    if ('cyshare' in s) return last && last.share && last.share();
    if ('cyx' in s) { last = null; return Y.render(); }
    if ('cyscene' in s) return touch(e, b);
    if (b.disabled) return; MXH.busy(b, true);
    try { await A.post('/peace'); if (MXH.sheetId() === 'viecok') done('ok'); } catch (x) { err(x); MXH.busy(b, false); }
  });
  window.CAY = { put: put, done: done, paint: redraw, view: function (d) { return wide(d); }, fid: function () { load(); return T ? fidT : ''; }, on: function () { return !!T; } };
  document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="cay.css">'); put(); if (Y.view === 'cay') Y.render();
})();
