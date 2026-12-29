/* Trang chủ kiểu dòng tin (người dùng chọn 24/12/2026): ai cho gì, ai cần gì hiện thành dòng, mọi người cảm ơn người cho,
   trò chuyện công khai dưới món, dùng xong thì cho tiếp. Bảng tin người thân cũ nằm ở mục "Người thân".
   Máy chủ: /v1/social/give?feed=1, give/<id>/thank, give/<id>/talk (give-talk.service.ts). Máy chủ bản cũ chưa trả thanksN thì ẩn hai nút này. */
(function () {
  var A = window.MXHAPI, Y = window.YK, X = window.MXH, C = window.CHONHAN;
  if (!A || !Y || !X || !C) return;
  var esc = Y.esc, toast = Y.toast;
  var EN = {
    'Bạn tới đây để làm gì?': 'What brings you here?', 'Cho và nhận đồ': 'Give and get things', 'Chăm gia đình': 'Care for family', 'Đổi lựa chọn': 'Change my choice',
    'Gia đình': 'Family', 'Nhật ký': 'Diary', 'Ước mơ': 'Dreams',
    'Đang cho': 'Giving', 'Đang cần': 'Needed', 'Cùng suy nghĩ': 'Like minds', 'Người thân': 'My people', 'Cho đi là còn mãi': 'What you give lives on', 'Tôi muốn cho': 'I want to give', 'Tôi cần': 'I need',
    'Thứ bạn không dùng nữa, có người đang cần.': 'What you no longer use, someone needs.', 'Tìm món gần bạn': 'Search things near you',
    'Đang tải…': 'Loading…', 'Máy chủ đang thức dậy, chờ khoảng 1 phút nhé…': 'The server is waking up, about 1 minute…', 'Chưa tải được dòng tin.': 'Could not load the feed.', 'Thử lại': 'Retry',
    'Chưa có món nào ở đây. Món đầu tiên có thể là của bạn.': 'Nothing here yet. The first one could be yours.', 'Cho món đầu tiên': 'Give the first thing', 'Chưa có ai đăng điều mình cần.': 'Nobody has posted a need yet.', 'Đăng điều tôi cần': 'Post what I need',
    'Bạn': 'You', 'Một người cho': 'Someone giving', 'Một người cần': 'Someone in need', 'Người đăng ẩn tên': 'Name hidden', 'Tôi giúp được': 'I can help', 'Xem người nhắn ({n})': 'See who wrote ({n})', 'Đã nhắn': 'You wrote',
    'Trò chuyện': 'Talk', 'Cảm ơn': 'Thank', 'Đã cảm ơn': 'Thanked', 'Chia sẻ': 'Share', '{x} đã cảm ơn': '{x} said thanks', '{x} và {n} người khác đã cảm ơn': '{x} and {n} others said thanks', '{n} người đã cảm ơn': '{n} people said thanks', 'Bạn ': 'You', ' và ': ' and ',
    'Đã qua {n} nhà, xem hành trình': 'Lived in {n} homes, see its journey', 'Món này đang ở nhà bạn. Dùng xong thì cho người khác nhé.': 'This is at your home now. When you are done with it, pass it on.', 'Dùng xong, cho tiếp': 'Done, pass it on',
    'Đăng nhập để cảm ơn người cho. Chỉ mất một phút.': 'Log in to thank the giver. It takes a minute.', 'Đăng nhập để đọc và trò chuyện. Chỉ mất một phút.': 'Log in to read and talk. It takes a minute.', 'Đã gửi lời cảm ơn tới người cho': 'The giver will see your thanks',
    'Trò chuyện dưới món này': 'Talk about this', 'Chưa có ai nói gì. Bạn hỏi thăm hoặc cảm ơn một câu nhé.': 'No one has written yet. Ask or say something kind.', 'Ai cũng đọc được. Đừng ghi số điện thoại, số nhà.': 'Everyone can read this. Do not write phone or house numbers.', 'Viết một lời…': 'Write something…', 'Gửi': 'Send',
    'Người cho': 'Giver', 'Người cần': 'Asker', 'Xóa': 'Delete', 'Báo cáo': 'Report', 'Xóa lời này?': 'Delete this?', 'Báo cáo lời này là không phù hợp?': 'Report this as inappropriate?', 'Đã báo cáo, bạn sẽ không thấy lời này nữa': 'Reported. You will not see it again',
    'Đăng nhập': 'Log in', '{n} lời trò chuyện': '{n} messages', 'Người cùng suy nghĩ': 'Like-minded people', 'Trả lời vài câu, gặp người nghĩ giống bạn ở bất cứ đâu.': 'Answer a few questions and meet people who think like you, anywhere.', 'Xem ai nghĩ giống tôi': 'See who thinks like me',
    'Nhanh và Đúng': 'Fast & Right', 'Đố vui nhanh cùng bạn bè, người thân.': 'Quick quizzes with friends and family.', 'Chơi game': 'Play', 'Hỏi ý kiến mọi người': 'Ask for opinions', 'Đang phân vân chuyện gì, hỏi thử xem người khác nghĩ sao.': 'Torn about something? See what others think.', 'Đặt câu hỏi': 'Ask', 'Có lỗi, bạn thử lại nhé': 'Something went wrong, please try again',
    'Cảm ơn một người cho': 'Thank someone who gives', 'Những người này đang cho đi thứ họ có. Một lời cảm ơn làm họ vui cả ngày.': 'These people are giving what they have. A thank-you makes their day.', 'Bạn đã cảm ơn hết mọi người rồi. Khi có món mới, bạn quay lại nhé.': 'You have thanked everyone. Come back when there are new gifts.'
  };
  function L(s, p) { var r = Y.S && Y.S.lang && Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function err(e) { toast((e && e.message) || L('Có lỗi, bạn thử lại nhé')); }
  var ic = function (d) { return '<svg class="l" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; };
  var LN = {
    talk: ic('<path d="M12 4c5 0 9 3.2 9 7.500S17 19 12 19c-1 0-2-.1-3-.4L4 21l1.300-3.900C3.900 15.700 3 13.700 3 11.500 3 7.200 7 4 12 4z"/>'),
    heart: ic('<path d="M12 20s-8-4.700-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.300 12 20 12 20z"/>'),
    share: ic('<path d="M12 15V4M8 7.500 12 3.500l4 4M5 12v7h14v-7"/>'), find: ic('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>')
  };

  /* ------------------------------------------------------------ dữ liệu */
  var tab = 'give', D = { give: null, need: null }, at = { give: 0, need: 0 }, st = { give: 'load', need: 'load' }, seq = { give: 0, need: 0 }, posOf = {};
  function onHome() { return !!$('#dtBody') && (tab === 'give' || tab === 'need'); }
  async function load(side, force) {
    var pos = C.at ? C.at() || '' : '';
    if (!force && Date.now() - at[side] < 60000 && posOf[side] === pos) return;
    posOf[side] = pos;
    var me = ++seq[side]; at[side] = Date.now(); if (!D[side]) st[side] = 'load';
    var slow = setTimeout(function () { if (me === seq[side] && !D[side]) { st[side] = 'slow'; paint(); } }, 3500);
    try {
      var r = await A.get('/give' + (A.token() ? '' : '/open') + '?feed=1&side=' + side + '&kind=&area=&q=' + pos);
      if (me === seq[side]) { D[side] = r.items; st[side] = 'ok'; }
    } catch (e) { if (me === seq[side]) { st[side] = 'err'; at[side] = 0; } }
    clearTimeout(slow); if (me === seq[side]) paint();
  }
  function stale() { at.give = at.need = 0; if (onHome()) load(tab); }
  /* Đăng, sửa, xóa, nhận món ở bất cứ màn nào thì dòng tin tải lại */
  ['post', 'patch', 'del'].forEach(function (m) {
    var f = A[m]; if (!f) return;
    A[m] = async function (p) { var r = await f.apply(A, arguments); if (/^\/(give|block)/.test(p) && !/\/(thank|talk)|\/talk\//.test(p)) setTimeout(stale, 0);
      /* Vừa đăng bài cho người thân thì đưa tới bảng tin có bài đó */
      if (m === 'post' && p === '/posts' && Y.view === 'home') { tab = 'nha'; setTimeout(Y.render, 0); }
      return r; };
  });
  var tk = A.token();
  A.on(function () { if (tk === A.token()) return; tk = A.token(); D.give = D.need = null; at.give = at.need = 0; seq.give++; seq.need++; st.give = st.need = 'load'; if (Y.view === 'home') Y.render(); });
  /* Một món vừa đổi (cảm ơn, nói thêm): cập nhật đúng dòng đó, không vẽ lại cả trang */
  function put(p) {
    p = Object.assign({}, p); if (typeof p.km !== 'number') delete p.km; /* câu trả lời không kèm vị trí thì giữ khoảng cách cũ */
    ['give', 'need'].forEach(function (s) { if (D[s]) D[s] = D[s].map(function (x) { return x.id === p.id ? Object.assign({}, x, p) : x; }); });
    var el = $('.dt-r[data-id="' + p.id + '"]'), now = (D[tab] || []).filter(function (x) { return x.id === p.id; })[0];
    if (el && now) el.outerHTML = row(now);
    document.querySelectorAll('.dt-in[data-id="' + p.id + '"]').forEach(function (b) { b.outerHTML = bar(p); });
  }

  /* ------------------------------------------------------------ một dòng */
  function thanks(p) {
    if (!p.thanksN) return '';
    var names = (p.thanked ? [L('Bạn')] : []).concat((p.thanksBy || []).slice(0, p.thanked ? 1 : 2).map(esc)), n = p.thanksN - names.length;
    return !names.length ? L('{n} người đã cảm ơn', { n: p.thanksN }) : n > 0 ? L('{x} và {n} người khác đã cảm ơn', { x: names.join(', '), n: n }) : L('{x} đã cảm ơn', { x: names.join(L(' và ')) });
  }
  function acts(p) {
    if (p.thanksN === undefined) return '';
    return '<button data-dt-talk="' + p.id + '" aria-label="' + esc(L('Trò chuyện') + (p.talkN ? ', ' + L('{n} lời trò chuyện', { n: p.talkN }) : '')) + '">' + LN.talk + (p.talkN || '<span class="tx">' + L('Trò chuyện') + '</span>') + '</button>' +
      (p.side !== 'give' ? '' : p.mine ? (p.thanksN ? '<button class="on" data-cho="' + p.id + '" aria-label="' + esc(L('{n} người đã cảm ơn', { n: p.thanksN })) + '">' + LN.heart + p.thanksN + '</button>' : '')
        : '<button class="' + (p.thanked ? 'on' : '') + '" data-dt-thank="' + p.id + '" aria-pressed="' + !!p.thanked + '" aria-label="' + esc(L(p.thanked ? 'Đã cảm ơn' : 'Cảm ơn') + (p.thanksN ? ', ' + p.thanksN : '')) + '">' + LN.heart + L('Cảm ơn') + (p.thanksN ? ' ' + p.thanksN : '') + '</button>');
  }
  function where(p) { return (C.where ? C.where(p) : esc([p.spot, p.area].filter(Boolean).join(', ')) || C.L('Qua mạng, ở đâu cũng được')).replace(/^(📍|🌐)\s*/u, ''); }
  function mainBtn(p) {
    if (p.mine) { var n = (p.asks || []).filter(function (a) { return a.status !== 'no'; }).length; return n && p.status !== 'done' ? '<button class="go" data-cho="' + p.id + '">' + L('Xem người nhắn ({n})', { n: n }) + '</button>' : ''; }
    if (p.status === 'done' || p.homed) return '';
    if (p.my) return '<button data-cho="' + p.id + '">✓ ' + L('Đã nhắn') + '</button>';
    return p.status === 'held' ? '' : '<button class="go' + (p.side === 'give' ? ' can' : '') + '" data-cho="' + p.id + '">' + L(p.side === 'give' ? 'Tôi cần' : 'Tôi giúp được') + '</button>';
  }
  function row(p) {
    var u = p.user, who = p.mine ? L('Bạn') : u ? esc(u.name) : L(A.token() ? 'Người đăng ẩn tên' : p.side === 'give' ? 'Một người cho' : 'Một người cần');
    var got = p.my && p.my.status === 'done' && p.my.stop && !p.my.next;
    return '<article class="dt-r" data-id="' + p.id + '"><div' + (u && !p.mine ? ' data-mxu="' + u.id + '"' : '') + '>' + (u ? X.av(u, 44) : '<span class="dt-an">' + YKICON(p.side === 'give' ? 'gift' : 'need') + '</span>') + '</div><div>' +
      '<div class="dt-h"><b' + (u && !p.mine ? ' data-mxu="' + u.id + '"' : '') + '>' + who + '</b><small>' + where(p) + ' · ' + X.ago(p.createdAt) + '</small>' + (C.stat ? C.stat(p) : '') + '</div>' +
      '<h3><button class="dt-t" data-cho="' + p.id + '">' + esc(p.title) + '</button></h3>' + (p.note ? '<p class="mx-txt">' + esc(p.note) + '</p>' : '') + (C.gio ? C.gio(p) : '') +
      (p.image ? '<img class="dt-img" src="' + esc(X.src(p.image)) + '" alt="' + esc(p.title) + '" loading="lazy">' : '') +
      (p.homes > 1 ? '<button class="dt-jr" data-cn-jr="' + p.id + '">🧭 ' + L('Đã qua {n} nhà, xem hành trình', { n: p.homes }) + '</button>' : '') +
      (got ? '<div class="dt-pass"><span>' + L('Món này đang ở nhà bạn. Dùng xong thì cho người khác nhé.') + '</span><button class="mx-btn sm" data-dt-pass="' + p.id + '">' + L('Dùng xong, cho tiếp') + '</button></div>' : '') +
      (p.thanksN ? '<p class="dt-by">' + thanks(p) + '</p>' : '') +
      '<div class="dt-act">' + mainBtn(p) + acts(p) + (p.status === 'done' || p.homed ? '' : '<button class="sh" data-dt-share="' + p.id + '" aria-label="' + esc(L('Chia sẻ')) + '">' + LN.share + '</button>') + '</div></div></article>';
  }
  function bar(p) { return p.thanksN === undefined ? '' : '<div class="dt-in" data-id="' + p.id + '">' + (p.thanksN ? '<p class="dt-by">' + thanks(p) + '</p>' : '') + '<div class="dt-act">' + acts(p) + '</div></div>'; }

  /* ------------------------------------------------------------ trang chủ */
  function empty(t, b) { return '<div class="mx-empty">' + L(t) + (b || '') + '</div>'; }
  function listHtml() {
    var l = D[tab];
    if (l && l.length) { var g = C.split && C.split(l.filter(function (p) { return !p.mine; })), all = function (a) { return a.map(row).join(''); }; return g ? all(l.filter(function (p) { return p.mine; })) + C.parts(g, tab, all) : all(l); }
    if (l) return tab === 'give' ? empty('Chưa có món nào ở đây. Món đầu tiên có thể là của bạn.', '<br><button class="mx-btn sm" data-cn-new="give:item">' + L('Cho món đầu tiên') + '</button>')
      : empty('Chưa có ai đăng điều mình cần.', '<br><button class="mx-btn sm" data-cn-new="need:item">' + L('Đăng điều tôi cần') + '</button>');
    return st[tab] === 'err' ? empty('Chưa tải được dòng tin.', '<br><button class="mx-btn sm" data-dt-re>' + L('Thử lại') + '</button>') : empty(st[tab] === 'slow' ? 'Máy chủ đang thức dậy, chờ khoảng 1 phút nhé…' : 'Đang tải…');
  }
  /* Người mới chọn một lần: tới đây để làm gì. Mục đã chọn nằm đầu trang chủ, các mục khác vẫn ở chỗ cũ (người dùng chốt 29/12/2026). Nhớ trên máy: yk-vi = give | fam | game */
  function why() { try { return localStorage.getItem('yk-vi') || ''; } catch (e) { return ''; } }
  function whyHtml() {
    var v = why(), redo = '<button class="dt-re" data-dt-why="" aria-label="' + esc(L('Đổi lựa chọn')) + '" title="' + esc(L('Đổi lựa chọn')) + '">⋯</button>';
    if (!v && (asking || Y.isNew && Y.isNew())) return '<section class="dt-why" aria-labelledby="dtWhy"><h2 id="dtWhy">' + L('Bạn tới đây để làm gì?') + '</h2><div>' +
      [['give', '🎁', 'Cho và nhận đồ'], ['fam', '🏡', 'Chăm gia đình']].concat(framed() ? [['game', '🎮', 'Chơi game']] : []).map(function (x) { return '<button data-dt-why="' + x[0] + '"><i>' + x[1] + '</i>' + L(x[2]) + '</button>'; }).join('') + '</div></section>';
    if (v === 'fam') return '<div class="dt-first" role="group"><button data-fhome>🏡 ' + L('Gia đình') + '</button><button data-go="jr" data-arg="f">💌 ' + L('Nhật ký') + '</button><button data-go="uocmo">✨ ' + L('Ước mơ') + '</button>' + redo + '</div>';
    if (v === 'game' && framed()) return '<div class="dt-first" role="group"><button data-dt-game>🎮 ' + L('Chơi game') + '</button>' + redo + '</div>';
    return '';
  }
  var asking = false;
  function pick(v) {
    try { if (v) localStorage.setItem('yk-vi', v); else localStorage.removeItem('yk-vi'); } catch (e) { /* bỏ qua */ }
    asking = !v; Y.render();
    if (v === 'fam') { var b = $('.dt-first [data-fhome]'); if (b) b.click(); } else if (v === 'game') { var g = $('.dt-first [data-dt-game]'); if (g) g.click(); }
  }
  function paint() { var b = $('#dtBody'); if (b && onHome()) b.innerHTML = listHtml(); }
  function box(t, s, b) { return '<section class="dt-box"><h3>' + L(t) + '</h3><p>' + L(s) + '</p>' + b + '</section>'; }
  function mindBox() { return window.SUYNGHI ? box('Người cùng suy nghĩ', 'Trả lời vài câu, gặp người nghĩ giống bạn ở bất cứ đâu.', '<button class="mx-btn ghost" data-sn="people">' + L('Xem ai nghĩ giống tôi') + '</button>') : ''; }
  function find() { var b = window.TINTUC ? TINTUC.btn() : ''; return (b ? '<div class="dt-fr">' : '') + '<button class="dt-find" data-dt-find>' + LN.find.replace('class="l"', 'class="l" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"') + '<span>' + L('Tìm món gần bạn') + '</span>' + '</button>' + (b ? b + '</div>' : ''); }
  function framed() { try { return window.parent !== window && !!window.parent.document.querySelector('#yk-full [data-ykclose]'); } catch (e) { return false; } }
  var _home = Y.V.home;
  Y.V.home = function () {
    /* Trang chủ cũ: bỏ khối hai nút ở đầu (đã vẽ lại dưới đây), phần còn lại vào mục Người thân; người mới thì là "3 bước" */
    var h = _home(), rest = h.slice(h.indexOf('</section>') + 10), nw = document.documentElement.classList.contains('cn-new');
    if (nw && tab === 'nha') tab = 'give';
    var T = [['give', 'Đang cho'], ['need', 'Đang cần'], ['nghi', 'Cùng suy nghĩ']].concat(nw ? [] : [['nha', 'Người thân']]);
    setTimeout(function () { if (tab === 'give' || tab === 'need') load(tab); else if (tab === 'nghi' && window.SUYNGHI && SUYNGHI.card) SUYNGHI.card(); }, 0);
    return '<div class="dt"><div class="dt-mid">' +
      /* Màn hẹp: thanh của khung ngoài không đủ chỗ cho tên app nên hiện ở đây (giao-dien.css) */
      (window.parent !== window ? '<p class="dt-ten"><img src="../app-icon/logo.svg" alt="">Zoyume</p>' : '') +
      whyHtml() +
      /* Khung nổi viền vàng ấm, tách hẳn với ô cây ở dưới (người dùng muốn 29/12/2026) */
      '<section class="cn-top dt-top" aria-label="' + esc(L('Cho đi là còn mãi')) + '"><h2>' + L('Cho đi là còn mãi') + '</h2>' + (nw ? '<p class="cn-lead">' + L('Thứ bạn không dùng nữa, có người đang cần.') + '</p>' + CHONHAN.langLink() : '') +
      '<div class="cn-two"><button class="give" data-cn="give"><i>🎁</i><b>' + L('Tôi muốn cho') + '</b></button><button class="need" data-cn="need"><i>🙋</i><b>' + L('Tôi cần') + '</b></button></div></section>' + (window.CAYTOI ? CAYTOI.card() : '') + (window.HOMNAY ? HOMNAY.card() : '') + find() +
      '<div class="dt-tabs" role="tablist">' + T.map(function (t) { return '<button role="tab" data-dt-tab="' + t[0] + '" aria-selected="' + (tab === t[0]) + '">' + L(t[1]) + '</button>'; }).join('') + '</div>' +
      '<div id="dtBody">' + (tab === 'nha' ? rest : tab === 'nghi' ? '<section class="sfbox sn-card" id="snCard" style="margin-top:14px"></section>' + box('Hỏi ý kiến mọi người', 'Đang phân vân chuyện gì, hỏi thử xem người khác nghĩ sao.', '<button class="mx-btn ghost" data-go="hoi">' + L('Đặt câu hỏi') + '</button>') : listHtml()) + '</div>' + (nw && tab !== 'nghi' ? rest : '') +
      '</div><aside class="dt-side">' + find() + (tab === 'nghi' ? '' : mindBox()) + (framed() ? box('Nhanh và Đúng', 'Đố vui nhanh cùng bạn bè, người thân.', '<button class="mx-btn" data-dt-game>' + L('Chơi game') + '</button>') : '') + '</aside></div>';
  };

  /* ------------------------------------------------------------ cảm ơn, trò chuyện */
  function of(id) { return (D.give || []).concat(D.need || []).filter(function (p) { return p.id === id; })[0]; }
  async function thank(id, b) {
    if (!A.token()) return void X.needLogin(L('Đăng nhập để cảm ơn người cho. Chỉ mất một phút.'));
    if (b.disabled) return; b.disabled = true;
    try { var p = await A.post('/give/' + id + '/thank', {}); put(p); if (p.thanked) toast(L('Đã gửi lời cảm ơn tới người cho')); } catch (e) { err(e); b.disabled = false; }
  }
  async function openTalk(id, keep) {
    if (!A.token()) return void X.needLogin(L('Đăng nhập để đọc và trò chuyện. Chỉ mất một phút.'));
    var key = 'dt:' + id, b = X.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Trò chuyện dưới món này'), id: key, keep: keep || X.sheetId() === key });
    try {
      var r = await Promise.all([A.get('/give/' + id + (C.at && C.at() ? '?' + C.at().slice(1) : '')), A.get('/give/' + id + '/talk')]);
      if (X.sheetId() === key) talk(b, r[0], r[1].items);
    } catch (e) { if (X.sheetId() === key) b.innerHTML = '<div class="mx-empty">' + esc(e.message) + '</div>'; }
  }
  function lines(p, items) {
    return items.length ? items.map(function (c) {
      return '<div class="mx-cm">' + (c.user ? X.av(c.user, 34) : '<span class="cn-an">🙂</span>') + '<div><b' + (c.user && !c.mine ? ' data-mxu="' + c.user.id + '"' : '') + '>' + (c.mine ? L('Bạn') : c.user ? esc(c.user.name) : L('Người đăng ẩn tên')) + '</b> ' + (c.owner ? '<span class="dt-own">' + L(p.side === 'give' ? 'Người cho' : 'Người cần') + '</span> ' : '') +
        '<span class="mx-mut mx-small">' + X.ago(c.createdAt) + '</span><p>' + esc(c.text) + '</p></div>' + (c.canDelete ? '<button class="mx-more" data-dt-del="' + c.id + '" aria-label="' + esc(L('Xóa')) + '">✕</button>' : '<button class="mx-more" data-dt-rep="' + c.id + '" aria-label="' + esc(L('Báo cáo')) + '">🚩</button>') + '</div>';
    }).join('') : '<div class="mx-empty">' + L('Chưa có ai nói gì. Bạn hỏi thăm hoặc cảm ơn một câu nhé.') + '</div>';
  }
  function talk(b, p, items) {
    b.innerHTML = '<button class="dt-cap" data-cho="' + p.id + '">' + (p.image ? '<img src="' + esc(X.src(p.image)) + '" alt="">' : '<span class="dt-an">' + YKICON(p.side === 'give' ? 'gift' : 'need') + '</span>') + '<span><b>' + esc(p.title) + '</b><small>' + where(p) + '</small></span></button>' +
      '<div class="dt-ls">' + lines(p, items) + '</div><form class="dt-say mx-send"><input name="t" maxlength="500" placeholder="' + esc(L('Viết một lời…')) + '" aria-label="' + esc(L('Viết một lời…')) + '" autocomplete="off"><button class="mx-btn sm">' + L('Gửi') + '</button></form><p class="mx-mut mx-small">' + L('Ai cũng đọc được. Đừng ghi số điện thoại, số nhà.') + '</p>';
    var ls = $('.dt-ls', b), f = $('form', b);
    function done(r) { ls.innerHTML = lines(p, r.items); put({ id: p.id, talkN: r.items.length }); }
    f.onsubmit = async function (e) {
      e.preventDefault(); var v = f.t.value.trim(), bt = $('button', f); if (!v) return f.t.focus();
      X.busy(bt, true);
      try { done(await A.post('/give/' + p.id + '/talk', { text: v })); f.t.value = ''; if (ls.lastChild) ls.lastChild.scrollIntoView({ block: 'nearest' }); } catch (x) { err(x); }
      X.busy(bt, false);
    };
    ls.onclick = async function (e) {
      var x = e.target.closest('[data-dt-del],[data-dt-rep]'); if (!x) return;
      var del = x.dataset.dtDel;
      if (!confirm(L(del ? 'Xóa lời này?' : 'Báo cáo lời này là không phù hợp?'))) return;
      try { done(del ? await A.del('/give/talk/' + del) : await A.post('/give/talk/' + x.dataset.dtRep + '/report', {})); if (!del) toast(L('Đã báo cáo, bạn sẽ không thấy lời này nữa')); } catch (y) { err(y); }
    };
  }
  /* Cửa sổ khi bấm việc "Cảm ơn một người cho" từ Cây của tôi: các món mình chưa cảm ơn */
  async function thankList(keep) {
    var b = X.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Cảm ơn một người cho'), id: 'dtcamon', keep: keep }), slow = setTimeout(function () { if (X.sheetId() === 'dtcamon') b.innerHTML = '<p class="mx-mut">⏳ ' + L('Máy chủ đang thức dậy, chờ khoảng 1 phút nhé…') + '</p>'; }, 3500);
    try {
      var l = (await A.get('/give?feed=1&side=give&kind=&area=&q=' + (C.at ? C.at() || '' : ''))).items.filter(function (p) { return !p.mine && !p.thanked && p.thanksN !== undefined; }).slice(0, 20);
      if (X.sheetId() !== 'dtcamon') return clearTimeout(slow);
      b.innerHTML = l.length ? '<p>' + L('Những người này đang cho đi thứ họ có. Một lời cảm ơn làm họ vui cả ngày.') + '</p>' + l.map(function (p) {
        return '<div class="dt-cam">' + (p.image ? '<img src="' + esc(X.src(p.image)) + '" alt="" loading="lazy">' : '<span class="dt-an">' + YKICON('gift') + '</span>') + '<span><b>' + esc(p.title) + '</b><small>' + (p.user ? esc(p.user.name) : L('Người đăng ẩn tên')) + '</small></span><button class="mx-btn sm" data-cam="' + p.id + '" aria-label="' + esc(L('Cảm ơn') + ': ' + p.title) + '">💜 ' + L('Cảm ơn') + '</button></div>';
      }).join('') : '<div class="mx-empty">' + L('Bạn đã cảm ơn hết mọi người rồi. Khi có món mới, bạn quay lại nhé.') + '</div>';
      b.querySelectorAll('[data-cam]').forEach(function (x) { x.onclick = async function () {
        X.busy(x, true);
        try { put(await A.post('/give/' + x.dataset.cam + '/thank', {})); if (X.sheetId() === 'dtcamon') VIEC.wait(); } catch (e) { err(e); X.busy(x, false); }
      }; });
    } catch (e) { if (X.sheetId() === 'dtcamon') { b.innerHTML = '<div class="mx-empty">' + esc(e.message) + '<br><button class="mx-btn sm">' + L('Thử lại') + '</button></div>'; $('button', b).onclick = function () { thankList(true); }; } }
    clearTimeout(slow);
  }
  document.head.insertAdjacentHTML('beforeend', '<style>.dt-cam{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}.dt-cam img,.dt-cam .dt-an{flex:none;width:56px;height:56px;border-radius:12px;object-fit:cover}.dt-cam>span:not(.dt-an){flex:1;min-width:0}.dt-cam b,.dt-cam small{display:block;overflow-wrap:anywhere}.dt-cam b{font-size:16px;line-height:1.3}.dt-cam small{font-size:14px;color:var(--mut)}.dt-cam .mx-btn{flex:none;margin:0;min-height:44px}</style>');
  X.backTo.dt = function (id) { openTalk(id, true); };

  document.addEventListener('click', function (e) {
    var x = e.target.closest('[data-dt-tab],[data-dt-thank],[data-dt-talk],[data-dt-share],[data-dt-pass],[data-dt-find],[data-dt-re],[data-dt-game],[data-dt-why]');
    if (x) {
      var d = x.dataset;
      if (d.dtWhy !== undefined) return void pick(d.dtWhy);
      if (d.dtTab) { if (tab === d.dtTab) load(tab, true); tab = d.dtTab; Y.render(); var n = $('[data-dt-tab="' + tab + '"]'); if (n) n.focus({ preventScroll: true }); return; }
      if (d.dtThank) return void thank(d.dtThank, x);
      if (d.dtTalk) return void openTalk(d.dtTalk);
      if (d.dtShare) return void (C.share && of(d.dtShare) && C.share(of(d.dtShare)));
      if (d.dtPass) return void (C.pass ? C.pass(of(d.dtPass)) : C.item(d.dtPass));
      if (d.dtFind !== undefined) return void (C.find ? C.find() : C.open('need'));
      if (d.dtRe !== undefined) { st[tab] = 'load'; paint(); return void load(tab, true); }
      return void window.parent.document.querySelector('#yk-full [data-ykclose]').click();
    }
    /* Bấm chỗ trống trong dòng thì mở món đó */
    var r = e.target.closest('.dt-r');
    if (r && !e.target.closest('button,a,[data-mxu]') && !String(window.getSelection())) C.item(r.dataset.id);
  });
  /* Màn một món (cho-nhan.js gọi): thêm lời cảm ơn, trò chuyện dưới phần người đăng */
  window.DONGTIN = {
    thankList: thankList,
    attach: function (b, p) { var w = $('.cn-who', b); if (w) w.insertAdjacentHTML('afterend', bar(p)); put(p); },
    tab: function (t) { tab = t; if (Y.view === 'home') Y.render(); }
  };
  if (Y.view === 'home') Y.render();
})();
