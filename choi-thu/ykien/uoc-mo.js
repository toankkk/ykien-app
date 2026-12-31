/* Những ước mơ của gia đình (MH-103). Người dùng chốt 28/12/2026: thay ô "Gửi tương lai" ở Gia đình.
   Mở ra là thấy lời gợi ý, chỗ viết và danh sách ước mơ có ngày viết; không bắt lập nhóm trước (lúc gửi app tự lập, K.famHome). Cả nhà cùng đọc.
   Lưu ở families/{fid}/wm {to: mã người nhận, 'all' = cả nhà, '' = người chưa có tài khoản; toN: tên, x, n: tên người gửi, at}; ai gửi người đó xóa được.
   Video lời chúc: quay trong app tối đa 30 giây, gửi lên /fam/video, chỉ người trong nhóm tải được (v = mã video, s = số giây, p = ảnh nhỏ).
   Link gửi Zalo, Facebook, X (moi/uoc-mo.html?k=) không kèm nội dung; người mở phải xin vào nhóm (families/{fid}/ask), người nhà bấm nhận mới đọc được.
   Hẹn ngày mở (o = 0 giờ ngày đó, ms): trước ngày đó máy chủ chỉ trả nội dung cho người viết, người khác nhận lock = 1. Danh sách là bảng 6 cột, bấm vào dòng để đọc đủ.
   Thư hẹn ngày mở viết trước đây (hop-thu.js) vẫn riêng tư giữa người gửi và người nhận, không đưa vào đây. */
(function () {
  var Y = window.YK, K = window.YKC; if (!Y || !K) return;
  var esc = Y.esc, D = [], fidD = '', draft = '', to = 'all', other = null, flt = '', lastArg = null, delQ = '', busy = false, asks = [], vid = null, sentId = '', when = '', opened = {}, asking = {}, got = 0;
  var EN = {
    'Viết một ước mơ': 'Write a dream',
    'Những ước mơ của gia đình': 'Our family’s dreams', 'Bạn hãy gửi ước mơ của bạn đối với gia đình, với các thành viên gia đình…': 'Send your dreams for your family and for each person in it…',
    'Mong con 18 tuổi sẽ đỗ trường học con muốn…': 'I hope that at 18 you get into the school you want…', 'Mong ông sống trăm tuổi…': 'I hope Grandpa lives to be a hundred…',
    'Ước mơ này dành cho ai?': 'Who is this dream for?', 'Cả gia đình': 'Whole family', 'Bố': 'Dad', 'Mẹ': 'Mum', 'Ông': 'Grandpa', 'Bà': 'Grandma', 'Con': 'My child', 'Người khác': 'Someone else', 'Tên người đó': 'Their name', 'tôi': 'me',
    'Viết ước mơ của bạn': 'Write your dream', 'Mong…': 'I hope…', 'Gửi ước mơ': 'Send dream', 'Đang gửi…': 'Sending…', 'Đã gửi ước mơ ✨': 'Dream sent ✨', 'Viết ước mơ của bạn trước nhé': 'Write your dream first', 'Bạn ghi tên người nhận nhé': 'Please enter a name', 'Chưa gửi được: {x}': 'Could not send: {x}',
    'Chỉ người trong nhóm gia đình đọc được': 'Only people in your family group can read this', 'Ước mơ đã viết': 'Dreams written so far', 'Tất cả': 'All', 'Cho {x}': 'For {x}', 'Chưa có ước mơ nào. Bạn viết ước mơ đầu tiên nhé.': 'No dreams yet. Write the first one.', 'gửi': 'to', 'cho chính mình': 'to themselves', 'Viết ngày {x}': 'Written on {x}',
    'Xóa': 'Delete', 'Bấm lần nữa để xóa': 'Tap again to delete', 'Biết ngay khi có người gửi ước mơ cho bạn.': 'Know right away when someone sends you a dream.',
    'Bản thân': 'Myself', 'bản thân': 'myself', 'Tạo ước mơ sẽ tặng Hạt': 'Share a dream, get Seeds', 'Ước mơ đầu tiên mỗi ngày được tặng Hạt': 'Your first dream each day earns Seeds', 'Bạn được tặng {n} Hạt vì đã gửi ước mơ': 'You got {n} Seeds for sharing a dream',
    'Khi nào được đọc?': 'When can it be read?', 'Đọc ngay': 'Right away', 'Hẹn ngày mở': 'Open on a date', 'Ngày mở': 'Opening date', 'Bạn chọn ngày mở từ ngày mai trở đi nhé': 'Please choose a date from tomorrow on', 'Trước ngày mở, cả gia đình chỉ thấy có một ước mơ đang chờ. Chỉ bạn đọc được nội dung.': 'Until that date your family only sees that a dream is waiting. Only you can read it.',
    'STT': 'No.', 'Ngày viết': 'Written on', 'Người viết': 'From', 'Người nhận': 'To', 'Nội dung': 'Dream', 'Thời gian mở': 'Opens', 'Mở ngày {x}': 'Opens on {x}', 'Đã mở {x}': 'Opened {x}', 'Vuốt ngang để xem đủ các cột, bấm vào một dòng để đọc hết.': 'Swipe sideways to see every column, tap a row to read it all.', 'Ước mơ này chưa tới ngày mở. Đến ngày đó cả gia đình sẽ đọc được.': 'This dream is not open yet. Your family can read it on that date.', 'Một ước mơ': 'A dream',
    '🎥 Quay video lời chúc': '🎥 Record a video wish', 'Chọn video có sẵn': 'Choose a video', 'Video lời chúc, {n} giây': 'Video wish, {n} seconds', 'Video lời chúc': 'Video wish', 'Bỏ video': 'Remove video', 'Xem video': 'Watch video', 'Đang gửi video…': 'Sending video…',
    'Bắt đầu quay': 'Start recording', 'Dừng': 'Stop', 'Quay lại từ đầu': 'Record again', 'Dùng video này': 'Use this video', 'Đổi camera': 'Switch camera', 'Đóng': 'Close', 'Tối đa {n} giây': 'Up to {n} seconds', 'Còn {n} giây': '{n} seconds left', 'Đang mở camera…': 'Opening the camera…',
    'Máy này chưa quay được trong app. Bạn chọn video có sẵn nhé.': 'This device cannot record in the app. Please choose a video instead.', 'Chưa mở được camera. Bạn cho phép dùng camera và micro nhé.': 'Could not open the camera. Please allow camera and microphone.', 'Video này nặng {x} MB, tối đa 5 MB. Bạn quay ngay trong app nhé, video sẽ nhẹ hơn.': 'This video is {x} MB, the limit is 5 MB. Record it in the app instead, it will be smaller.',
    'Đang tải video…': 'Loading video…', 'Lưu hoặc gửi video': 'Save or send video', 'Chưa tải được video': 'Could not load the video', 'Tệp video gửi ra ngoài thì ai nhận cũng xem được.': 'Anyone who receives the video file can watch it.',
    'Gửi link': 'Send link', 'Báo tin cho người thân': 'Let your family know', 'Người mở link không thấy nội dung. Ai muốn đọc phải xin vào nhóm gia đình, bạn đồng ý thì mới vào được.': 'People who open the link cannot see the dream. To read it they must ask to join your family group, and you decide who gets in.',
    'Zalo, tin nhắn': 'Messages, other apps', 'Chép link': 'Copy link', 'Đã chép link. Bạn dán vào Zalo hay tin nhắn đều được.': 'Link copied. Paste it into any message.', 'Chép link này:': 'Copy this link:', 'Để sau': 'Later',
    '{x} vừa gửi một ước mơ cho {y} trên Zoyume. Bạn mở xem nhé:': '{x} just sent a dream to {y} on Zoyume. Open it here:', 'cả gia đình': 'the whole family', 'Mình vừa viết một ước mơ gửi người thân ❤️ Bạn mong điều gì cho gia đình mình?': 'I just wrote a dream for someone I love ❤️ What do you wish for your family?',
    'Một ước mơ của gia đình': 'A family dream', 'Có người gửi một ước mơ cho người thân trong gia đình. Đăng nhập để xem nếu bạn là người trong gia đình nhé.': 'Someone sent a dream to their family. Log in to read it if you are part of that family.', 'Đăng nhập': 'Log in', 'Viết ước mơ cho gia đình mình': 'Write a dream for my family',
    '{x} vừa gửi một ước mơ trong nhóm gia đình.': '{x} sent a dream in their family group.', 'Chỉ người trong gia đình đọc được. Bạn là ai trong gia đình?': 'Only family can read it. Who are you in this family?', 'Tên cả gia đình gọi bạn': 'What your family calls you', 'Xin vào nhóm gia đình': 'Ask to join the family group',
    'Đã xin vào nhóm. Khi {x} đồng ý, bạn sẽ nhận được thông báo và đọc được ước mơ.': 'Request sent. When {x} accepts, you will be notified and can read the dream.', 'Nhóm gia đình này chưa nhận lời xin vào của bạn.': 'This family group has not accepted your request.', 'Bạn ghi tên để người trong gia đình nhận ra nhé': 'Please write your name so they recognize you',
    'Vào nhóm này thì máy bạn chuyển sang nhóm mới, thay cho nhóm {x}.': 'If you join, this device switches to the new group instead of {x}.', 'Bạn đã vào nhóm gia đình 🏡': 'You are in the family group 🏡',
    '{x} xin vào nhóm gia đình': '{x} asks to join your family group', 'Tài khoản: {x}': 'Account: {x}', 'Nhận vào nhóm': 'Let in', 'Không phải người trong gia đình': 'Not family', 'Chỉ nhận người bạn biết: vào nhóm rồi sẽ đọc được mọi ước mơ, nhật ký và sổ chi tiêu chung.': 'Only let in people you know: they will see all dreams, the journal and the shared spending book.',
    '💌 Thư hẹn ngày mở (riêng tư)': '💌 Letters that open on a set day (private)', '✨ Ước mơ chung ghi trước đây trên máy này': '✨ Shared dreams saved earlier on this device'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function meId() { return K.CLOUD.uid; }
  function ready() { var F = K.FM(); return K.CLOUD.on && F.fid && F.cl === 2; }
  function watch(fid) {
    if (fid !== fidD) { fidD = fid; D = []; asks = []; }
    var k = 'wm' + fid, C = K.CLOUD; if (C.w[k]) return;
    C.w[k] = C.be.watch('families/' + fid + '/wm', function (l) {
      D = l.filter(function (x) { return (x.x || x.v || x.lock) && (x.to || x.toN); }); if (Y.view === 'uocmo') redraw();
      if (window.MXH && MXH.sheetId() === 'umone') openOne(cur);
    }, { order: ['at', 'desc'] });
    C.be.watch('families/' + fid + '/ask', function (l) {
      if (fid !== fidD) return; asks = l.filter(function (x) { return x.st === 'wait'; }); if (Y.view === 'uocmo') redraw();
    });
  }
  /* Có tin mới thì vẽ lại mà không mất chữ đang gõ */
  function redraw() {
    var a = document.activeElement, id = a && /^um[xn]$/.test(a.id) ? a.id : '', p = id ? a.selectionStart : 0; Y.render();
    var n = id && document.getElementById(id); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(p, p); }
  }
  /* Người nhận: người trong nhóm, tên đã ghi sẵn, tên từng được gửi; chưa đủ thì thêm Bố, Mẹ, Ông, Bà, Con */
  function people() {
    var F = K.FM(), out = F.fid ? F.members.map(function (m) { return { k: m.id, id: m.id, n: m.n }; }) : [], mi = out.findIndex(function (p) { return p.id === meId() || p.id === 'me'; }), me = mi < 0 ? { n: '' } : out.splice(mi, 1)[0];
    out.unshift({ k: 'me', id: meId() || 'me', n: me.n, me: true }); /* "Bản thân" luôn đứng đầu, kể cả khi chưa đăng nhập, chưa có nhóm */
    function add(n) { if (n && !out.some(function (p) { return p.n.toLowerCase() === n.toLowerCase(); })) out.push({ k: 'n~' + n, id: '', n: n }); }
    if (F.fid) (F.extra || []).forEach(add);
    D.forEach(function (d) { if (!d.to) add(d.toN); });
    ['Bố', 'Mẹ', 'Ông', 'Bà', 'Con'].forEach(function (n) { add(L(n)); });
    return out;
  }
  /* Ước mơ gửi cho tên chưa có tài khoản sẽ tự về đúng người khi người cùng tên vào nhóm */
  function of(p, d) { return d.to ? d.to === p.id : String(d.toN).toLowerCase() === p.n.toLowerCase(); }
  function label(p) { return p.me ? L('Bản thân') : p.n; }
  function toOf(d) { return d.to && d.to === d.by ? L('Bản thân') : nameOf(d.to, d.toN); }
  function nameOf(id, n) { if (id === 'all') return L('Cả gia đình'); var m = K.FM().members.filter(function (x) { return x.id === id; })[0]; return m ? m.n : n || '?'; }
  function day(ms) { return new Date(ms).toLocaleDateString(Y.S.lang === 'vi' ? 'vi-VN' : NGU.l('en-GB'), { day: '2-digit', month: '2-digit', year: 'numeric' }); }
  /* Tới ngày mở mà máy chủ chưa kịp báo thì tự hỏi lại nội dung */
  function fresh(d) {
    if (!d.lock) return d; if (opened[d._id]) return opened[d._id];
    if (+d.o <= Date.now() && !asking[d._id]) {
      asking[d._id] = 1;
      MXHAPI.post('/fam/get', { p: 'families/' + fidD + '/wm/' + d._id }).then(function (r) { if (r.d && !r.d.lock) { opened[d._id] = Object.assign({ _id: d._id }, r.d); if (Y.view === 'uocmo') redraw(); } }, function () { delete asking[d._id]; });
    }
    return d;
  }
  function opens(d) { return !d.o ? L('Đọc ngay') : +d.o > Date.now() ? '🔒 ' + L('Mở ngày {x}', { x: day(+d.o) }) : L('Đã mở {x}', { x: day(+d.o) }); }
  function row(d0, i) {
    var d = fresh(d0), txt = d.lock ? '🔒 ' + L('Mở ngày {x}', { x: day(+d.o) }) : (d.v ? '🎥 ' : '') + (d.x || L('Video lời chúc'));
    return '<tr data-um1="' + esc(d._id) + '"><td>' + (i + 1) + '</td><td>' + day(+d.at || 0) + '</td><td>' + esc(nameOf(d.by, d.n)) + '</td><td>' + esc(toOf(d)) + '</td><td><button class="um-t">' + esc(txt) + '</button></td><td>' + opens(d) + '</td></tr>';
  }
  function table(l) {
    return '<p class="um-hint">' + L('Vuốt ngang để xem đủ các cột, bấm vào một dòng để đọc hết.') + '</p><div class="um-tb" tabindex="0" role="region" aria-label="' + L('Ước mơ đã viết') + '"><table><thead><tr>' + ['STT', 'Ngày viết', 'Người viết', 'Người nhận', 'Nội dung', 'Thời gian mở'].map(function (h) { return '<th scope="col">' + L(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + l.map(row).join('') + '</tbody></table></div>';
  }
  /* Đọc đủ một ước mơ, xem video; người viết gửi link hoặc xóa */
  var cur = '';
  function openOne(id) {
    var d = D.filter(function (x) { return x._id === id; })[0], keep = MXH.sheetId() === 'umone'; if (!d) return keep && MXH.close(); d = fresh(d);
    if (cur !== id) delQ = ''; cur = id;
    var from = nameOf(d.by, d.n);
    MXH.sheet('<article class="um-d">' + K.pfAv(from, 1) + '<div><p class="um-h"><b>' + esc(from) + '</b> ' + L('gửi') + ' <b>' + esc(toOf(d)) + '</b>' + '</p>' + (d.lock ? '<p class="um-x">🔒 ' + L('Ước mơ này chưa tới ngày mở. Đến ngày đó cả gia đình sẽ đọc được.') + '</p>' : '') + (d.x ? '<p class="um-x">' + esc(d.x) + '</p>' : '') +
      (d.v ? '<button class="um-v" data-umv="' + esc(d._id) + '" aria-label="' + L('Xem video') + '">' + pic(d.p) + '<i>▶</i><span>' + (+d.s ? L('Video lời chúc, {n} giây', { n: Math.round(+d.s) }) : L('Video lời chúc')) + '</span></button>' : '') + '<p class="um-h"><time>📅 ' + L('Viết ngày {x}', { x: day(+d.at || 0) }) + '</time>' + (d.o ? '<span>' + opens(d) + '</span>' : '') + '</p>' +
      (d.by === meId() ? '<p class="um-h um-ac"><button class="lnk" data-umsh="' + esc(d._id) + '">🔗 ' + L('Gửi link') + '</button><button class="lnk" data-umdel="' + esc(d._id) + '">' + L(delQ === d._id ? 'Bấm lần nữa để xóa' : 'Xóa') + '</button></p>' : '') + '</div></article>', { title: L('Một ước mơ'), id: 'umone', keep: keep });
  }
  function morrow() { var t = new Date(Date.now() + 864e5); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }
  function pic(p) { return /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p || '') ? '<img src="' + p + '" alt="">' : ''; }
  function askCard(a) {
    return '<div class="um-a"><b>🏡 ' + esc(L('{x} xin vào nhóm gia đình', { x: String(a.n) })) + '</b><p>' + esc(L('Tài khoản: {x}', { x: String(a.acc) })) + '</p><p>' + L('Chỉ nhận người bạn biết: vào nhóm rồi sẽ đọc được mọi ước mơ, nhật ký và sổ chi tiêu chung.') + '</p><div><button class="btn" data-umok="' + esc(a._id) + '">' + L('Nhận vào nhóm') + '</button><button class="btn sec" data-umno="' + esc(a._id) + '">' + L('Không phải người trong gia đình') + '</button></div></div>';
  }
  function chip(attr, k, on, label) { return '<button ' + attr + '="' + esc(k) + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + !!on + '">' + esc(label) + '</button>'; }
  /* Phần viết ước mơ: dùng ở màn Ước mơ và ở cửa sổ mở từ cây (write) */
  function form(P) {
    return '<div class="um-w"><p>' + L('Ước mơ này dành cho ai?') + '</p><div class="um-c">' + chip('data-umto', 'all', to === 'all', L('Cả gia đình')) + P.map(function (p) { return chip('data-umto', p.k, to === p.k, label(p)); }).join('') + chip('data-umto', '+', to === '+', '＋ ' + L('Người khác')) + '</div>' +
      (to === '+' ? '<input id="umn" maxlength="30" value="' + esc(other || '') + '" placeholder="' + esc(L('Tên người đó')) + '" aria-label="' + esc(L('Tên người đó')) + '">' : '') +
      '<label for="umx">' + L('Viết ước mơ của bạn') + '</label><textarea id="umx" rows="3" maxlength="500" placeholder="' + esc(L('Mong…')) + '">' + esc(draft) + '</textarea>' + (vid ? '<div class="um-p">' + pic(vid.p) + '<span>🎥 ' + (vid.s ? L('Video lời chúc, {n} giây', { n: Math.round(vid.s) }) : L('Video lời chúc')) + '</span><button class="lnk" data-umvx>' + L('Bỏ video') + '</button></div>' : '<div class="um-r"><button class="btn sec" data-umrec>' + L('🎥 Quay video lời chúc') + '</button><label class="lnk">' + L('Chọn video có sẵn') + '<input type="file" id="umf" accept="video/*"></label></div>') +
      '<p>' + L('Khi nào được đọc?') + '</p><div class="um-c">' + chip('data-umw', '', !when, L('Đọc ngay')) + chip('data-umw', '1', !!when, '📅 ' + L('Hẹn ngày mở')) + '</div>' + (when ? '<input type="date" id="umd" min="' + morrow() + '" value="' + (when === '1' ? '' : esc(when)) + '" aria-label="' + L('Ngày mở') + '"><p class="um-l">' + L('Trước ngày mở, cả gia đình chỉ thấy có một ước mơ đang chờ. Chỉ bạn đọc được nội dung.') + '</p>' : '') + '<button class="btn" data-umgo' + (busy ? ' disabled' : '') + '>' + L(busy ? (vid ? 'Đang gửi video…' : 'Đang gửi…') : 'Gửi ước mơ') + '</button>' + (hatLeft() ? '<p class="um-l um-hl">🌱 ' + L('Ước mơ đầu tiên mỗi ngày được tặng Hạt') + '</p>' : '') + '<p class="um-l">🔒 ' + L('Chỉ người trong nhóm gia đình đọc được') + '</p></div>';
  }
  /* Cửa sổ khi bấm việc "Viết một ước mơ" từ cây (cay.js, cay-toi.js) */
  function write(keep) { if (ready()) watch(K.FM().fid); MXH.sheet(form(people()), { title: L('Viết một ước mơ'), id: 'umviet', keep: keep, keepScroll: keep }); }
  function paint() { if (MXH.sheetId() === 'umviet') write(true); else if (Y.view === 'uocmo') Y.render(); }
  Y.V.uocmo = function () {
    var ok = ready(); if (ok) watch(K.FM().fid); else { D = []; asks = []; fidD = ''; }
    if (Y.arg !== lastArg) { lastArg = Y.arg; flt = Y.arg && Y.arg === meId() ? 'me' : Y.arg || ''; }
    var P = people(), has = P.filter(function (p) { return D.some(function (d) { return of(p, d); }); }), f = has.filter(function (p) { return p.k === flt; })[0], l = f ? D.filter(function (d) { return of(f, d); }) : D;
    return '<h1 class="jrfam">✨ ' + L('Những ước mơ của gia đình') + '</h1><div class="jrnote"><b>' + L('Bạn hãy gửi ước mơ của bạn đối với gia đình, với các thành viên gia đình…') + '</b><br>' + L('Mong con 18 tuổi sẽ đỗ trường học con muốn…') + '<br>' + L('Mong ông sống trăm tuổi…') + '</div>' +
      asks.map(askCard).join('') + form(P) +
      '<h2>' + L('Ước mơ đã viết') + '</h2>' + (has.length ? '<div class="um-c">' + chip('data-umf', '', !f, L('Tất cả') + ' ' + D.length) + has.map(function (p) { return chip('data-umf', p.k, f === p, L('Cho {x}', { x: label(p) }) + ' ' + D.filter(function (d) { return of(p, d); }).length); }).join('') + '</div>' : '') +
      (l.length ? table(l) : '<p class="mut">' + L('Chưa có ước mơ nào. Bạn viết ước mơ đầu tiên nhé.') + '</p>') + (ok ? K.famSee() + (window.MXH && K.FM().members.length > 1 ? MXH.pushNote(L('Biết ngay khi có người gửi ước mơ cho bạn.')) : '') : '') +
      '<p class="um-f"><button class="lnk" data-ht="c:family">' + L('💌 Thư hẹn ngày mở (riêng tư)') + '</button>' + (K.oldDreams() ? '<button class="lnk" data-go="dream" data-arg="f">' + L('✨ Ước mơ chung ghi trước đây trên máy này') + '</button>' : '') + '</p>';
  };
  document.addEventListener('input', function (e) { if (e.target.id === 'umx') draft = e.target.value; if (e.target.id === 'umn') other = e.target.value; if (e.target.id === 'umd') when = e.target.value || '1'; });
  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-umgo],[data-umdel],[data-umto],[data-umf],[data-umw],[data-um1]'); if (!b) return;
    var s = b.dataset;
    if ('umto' in s) { to = s.umto; paint(); if (to === '+') { var n = document.getElementById('umn'); if (n) n.focus(); } return; }
    if ('umw' in s) { when = s.umw && (when || '1'); return paint(); }
    if (s.um1) return openOne(s.um1);
    if ('umf' in s) { flt = s.umf; return Y.render(); }
    if (s.umdel) {
      if (delQ !== s.umdel) { delQ = s.umdel; return openOne(s.umdel); }
      delQ = ''; try { await K.CLOUD.be.del('families/' + K.FM().fid + '/wm/' + s.umdel); } catch (x) { Y.toast(x.message); return; } if (MXH.sheetId() === 'umone') MXH.close(); return Y.render();
    }
    if (busy) return;
    var x = draft.trim(), nm = (other || '').trim(), p = to === '+' ? { id: '', n: nm } : people().filter(function (q) { return q.k === to; })[0], all = to === 'all' || !p;
    if (!x && !vid) { Y.toast(L('Viết ước mơ của bạn trước nhé')); return; }
    if (!all && !p.me && !p.n) { Y.toast(L('Bạn ghi tên người nhận nhé')); return; }
    var o = when ? new Date((when === '1' ? '' : when) + 'T00:00').getTime() : 0;
    if (when && !(o > Date.now())) { Y.toast(L('Bạn chọn ngày mở từ ngày mai trở đi nhé')); return; }
    if (to === '+') p = people().filter(function (q) { return q.n.toLowerCase() === nm.toLowerCase(); })[0] || p;
    busy = true; got = 0; paint();
    try {
      if (await K.famHome()) {
        var F = K.FM(); watch(F.fid);
        var v = vid && (vid.id || (vid.id = await upload(F.fid, vid.blob)));
        sentId = await K.CLOUD.be.add('families/' + F.fid + '/wm', Object.assign(o ? { o: o } : {}, v ? { v: v, s: Math.round(vid.s || 0), p: vid.p || '' } : {}, { to: all ? 'all' : p.id === 'me' ? meId() : p.id, toN: all ? '' : p.n, x: x.slice(0, 500), n: F.me || '', at: Date.now() }));
        draft = ''; vid = null; other = null; when = ''; to = 'all'; flt = ''; Y.toast(L('Đã gửi ước mơ ✨'));
      }
    } catch (er) { Y.toast(L('Chưa gửi được: {x}', { x: er.message || '?' })); }
    busy = false; paint();
    if (sentId) { var si = sentId; sentId = ''; var whom = all ? L('cả gia đình') : p.me ? L('bản thân') : p.n, open = function (hat) { shareSheet(si, whom, hat); };
      /* Nhà đã có cây thì về màn cây xem bông hoa vừa nở, gửi link là nút ở đó (cay.js) */
      if (!(window.CAY && CAY.done('wm', { hat: got, share: function () { open(0); } }))) open(got); }
  });
  /* ------------------------------------------------------------ tặng Hạt: ước mơ đầu tiên mỗi ngày, mức ở WISH_HAT (wallet.data.ts) */
  function hatKey() { return (meId() || '') + ':' + new Date(Date.now() + 252e5).toISOString().slice(0, 10); } /* ngày theo giờ VN như máy chủ */
  function hatLeft() { return localStorage.getItem('um-hat') !== hatKey(); }
  addEventListener('ykhat', function (e) {
    got = e.detail; localStorage.setItem('um-hat', hatKey());
    if (got) try { MXH.topWin().nvdWallet(); } catch (x) {}
  });
  /* Ô Ước mơ ở tab Gia đình nhấp nháy vàng khi hôm nay còn Hạt để nhận (rtStrip trong index.html gọi) */
  function glow(b) { if (Y.view === 'uocmo' || !hatLeft()) return; b.classList.add('um-glow'); b.insertAdjacentHTML('beforeend', '<em>' + L('Tạo ước mơ sẽ tặng Hạt') + '</em>'); }

  /* ------------------------------------------------------------ video lời chúc */
  var MAX_S = 30, MAX_B = 5 * 1024 * 1024;
  async function api(path, opt) {
    var A = window.MXHAPI, r;
    try { r = await fetch(A.srv + path, Object.assign({}, opt, { headers: Object.assign({ Authorization: 'Bearer ' + A.token() }, (opt || {}).headers) })); }
    catch (e) { throw new Error(Y.t('jrf_wait')); }
    if (!r.ok) { var d = null; try { d = await r.json(); } catch (e) {} throw new Error(window.NGU ? NGU.tr((d && d.message) || String(r.status)) : (d && d.message) || String(r.status)); }
    return r;
  }
  async function upload(fid, blob) { return (await (await api('/fam/video?fid=' + encodeURIComponent(fid), { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: blob })).json()).id; }
  function snap(v) {
    try { var k = 200 / Math.max(v.videoWidth, v.videoHeight), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); var u = c.toDataURL('image/jpeg', 0.6); return pic(u) ? u : ''; } catch (e) { return ''; }
  }
  function wait(el, ev, ms) { return new Promise(function (ok) { var t = setTimeout(ok, ms); el.addEventListener(ev, function () { clearTimeout(t); ok(); }, { once: true }); }); }
  async function pick(f) {
    if (f.size > MAX_B) return Y.toast(L('Video này nặng {x} MB, tối đa 5 MB. Bạn quay ngay trong app nhé, video sẽ nhẹ hơn.', { x: Math.ceil(f.size / 1048576) }));
    var v = document.createElement('video'), u = URL.createObjectURL(f); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = u;
    await wait(v, 'loadeddata', 4000); if (v.videoWidth) { v.currentTime = Math.min(0.5, (v.duration || 1) / 2); await wait(v, 'seeked', 2000); }
    vid = { blob: f, s: isFinite(v.duration) ? v.duration : 0, p: v.videoWidth ? snap(v) : '' }; URL.revokeObjectURL(u); paint();
  }
  function box(html) {
    var o = document.createElement('div'); o.id = 'umcam'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.innerHTML = html; document.body.appendChild(o); return o;
  }
  function recorder() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) return Y.toast(L('Máy này chưa quay được trong app. Bạn chọn video có sẵn nhé.'));
    var o = box('<button class="um-cx" data-c="x" aria-label="' + L('Đóng') + '">✕</button><video playsinline muted autoplay></video><p role="status"></p><div class="um-cb"></div>');
    var v = o.querySelector('video'), msg = o.querySelector('p'), bar = o.querySelector('.um-cb'), st = null, mr = null, face = 'user', tm = 0, url = '', got = null, dead = false, turn = 0;
    function btns(l) { bar.innerHTML = l.map(function (b) { return '<button class="btn' + (b[2] ? ' sec' : '') + '" data-c="' + b[0] + '">' + L(b[1]) + '</button>'; }).join(''); }
    function off() { if (st) st.getTracks().forEach(function (t) { t.stop(); }); st = null; }
    async function live() {
      var my = ++turn; got = null; off(); if (url) URL.revokeObjectURL(url); url = ''; bar.innerHTML = ''; msg.textContent = L('Đang mở camera…');
      v.removeAttribute('src'); v.controls = false; v.muted = true; v.className = face === 'user' ? 'me' : '';
      try {
        var s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true }, video: { facingMode: face, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 30 } } });
        if (dead || my !== turn) return s.getTracks().forEach(function (t) { t.stop(); });
        st = s; v.srcObject = s; v.play().catch(function () {}); msg.textContent = L('Tối đa {n} giây', { n: MAX_S }); btns([['go', 'Bắt đầu quay'], ['flip', 'Đổi camera', 1]]);
      } catch (e) { if (!dead) { msg.textContent = L('Chưa mở được camera. Bạn cho phép dùng camera và micro nhé.'); btns([['x', 'Đóng', 1]]); } }
    }
    function start() {
      var type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm'].filter(function (x) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x); })[0];
      var opt = { videoBitsPerSecond: 600000, audioBitsPerSecond: 48000 }, parts = [], t0, p = ''; if (type) opt.mimeType = type;
      try { mr = new MediaRecorder(st, opt); } catch (e) { mr = new MediaRecorder(st); }
      mr.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      mr.onstop = function () {
        clearInterval(tm); off(); if (dead) return;
        got = { blob: new Blob(parts, { type: (mr.mimeType || type || 'video/mp4').split(';')[0] }), s: Math.min(MAX_S, (Date.now() - t0) / 1000), p: p };
        v.srcObject = null; v.className = ''; url = URL.createObjectURL(got.blob); v.src = url; v.muted = false; v.controls = true; msg.textContent = L('Video lời chúc, {n} giây', { n: Math.round(got.s) });
        btns([['use', 'Dùng video này'], ['again', 'Quay lại từ đầu', 1]]);
      };
      mr.start(1000); t0 = Date.now(); btns([['stop', 'Dừng']]);
      var tick = function () { var s = (Date.now() - t0) / 1000; if (!p && s > 0.6) p = snap(v); msg.textContent = '🔴 ' + L('Còn {n} giây', { n: Math.max(0, Math.ceil(MAX_S - s)) }); if (s >= MAX_S && mr.state !== 'inactive') mr.stop(); };
      tick(); tm = setInterval(tick, 250);
    }
    function end() { dead = true; clearInterval(tm); if (mr && mr.state !== 'inactive') mr.stop(); off(); if (url) URL.revokeObjectURL(url); o.remove(); }
    o.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return; var c = b.dataset.c;
      if (c === 'x') end(); if (c === 'go') start(); if (c === 'stop' && mr.state !== 'inactive') mr.stop(); if (c === 'again') live();
      if (c === 'flip') { face = face === 'user' ? 'environment' : 'user'; live(); }
      if (c === 'use') { if (got.blob.size > MAX_B) return Y.toast(L('Video này nặng {x} MB, tối đa 5 MB. Bạn quay ngay trong app nhé, video sẽ nhẹ hơn.', { x: Math.ceil(got.blob.size / 1048576) })); vid = got; end(); paint(); }
    });
    live();
  }
  async function watchVideo(id) {
    var d = D.filter(function (x) { return x._id === id; })[0]; if (!d) return;
    var o = box('<button class="um-cx" data-c="x" aria-label="' + L('Đóng') + '">✕</button><video playsinline controls></video><p role="status">' + L('Đang tải video…') + '</p><div class="um-cb"></div>'), msg = o.querySelector('p'), v = o.querySelector('video'), url = '', b = null;
    o.addEventListener('click', async function (e) {
      var c = e.target.closest('[data-c]'); if (!c) return;
      if (c.dataset.c === 'x') { v.pause(); o.remove(); if (url) URL.revokeObjectURL(url); return; }
      var f = new File([b], 'zoyume-loi-chuc.' + (/webm/.test(b.type) ? 'webm' : 'mp4'), { type: b.type });
      try { if (navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f] }); } catch (x) { if (x && x.name === 'AbortError') return; }
      var a = document.createElement('a'); a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
    });
    try {
      b = await (await api('/fam/video/' + encodeURIComponent(d.v))).blob(); if (!o.isConnected) return;
      url = URL.createObjectURL(b); v.src = url; v.play().catch(function () {}); msg.textContent = L('Tệp video gửi ra ngoài thì ai nhận cũng xem được.');
      o.querySelector('.um-cb').innerHTML = '<button class="btn sec" data-c="save">' + L('Lưu hoặc gửi video') + '</button>';
    } catch (x) { msg.textContent = L('Chưa tải được video') + ': ' + x.message; }
  }

  /* ------------------------------------------------------------ link gửi Zalo, Facebook, X */
  async function shareSheet(id, toN, hat) {
    var A = window.MXHAPI, M = window.MXH; if (!M || !A.token()) return;
    var b = M.sheet((hat ? '<p class="um-got">🌱 ' + L('Bạn được tặng {n} Hạt vì đã gửi ước mơ', { n: hat }) + '</p>' : '') + '<div class="mx-note">🔒 ' + L('Người mở link không thấy nội dung. Ai muốn đọc phải xin vào nhóm gia đình, bạn đồng ý thì mới vào được.') + '</div><div class="mx-row"><button class="mx-btn" data-us="zalo" style="background:#0068ff" disabled>' + L('Zalo, tin nhắn') + '</button><button class="mx-btn" data-us="fb" style="background:#1877f2" disabled>Facebook</button><button class="mx-btn" data-us="x" style="background:#000;color:#fff" disabled>X</button></div>' +
      '<button class="mx-btn ghost" data-us="link" style="width:100%" disabled>🔗 ' + L('Chép link') + '</button><p class="mx-center"><button class="mx-lnk" data-mxclose>' + L('Để sau') + '</button></p>', { title: L('Báo tin cho người thân'), id: 'umsh' });
    var F = K.FM(), k, text = L('{x} vừa gửi một ước mơ cho {y} trên Zoyume. Bạn mở xem nhé:', { x: F.me || (A.user() || {}).name || '', y: toN });
    try { k = (await A.post('/fam/wish/link', { fid: F.fid, id: id })).k; } catch (e) { if (M.sheetId() === 'umsh') b.innerHTML = '<p class="mx-mut">' + esc(e.message) + '</p>'; return; }
    if (M.sheetId() !== 'umsh') return;
    var url = function (via) { var u = M.publicUrl(); u.pathname = u.pathname.replace(/(ykien\/)?(moi\/en\/)?[^/]*$/, '') + (Y.S.lang === 'vi' ? 'moi/' : 'moi/en/') + 'uoc-mo.html'; u.searchParams.set('k', k); return A.gt(u.href, via); };
    b.querySelectorAll('[data-us]').forEach(function (x) {
      x.disabled = false;
      x.onclick = async function () {
        var via = x.dataset.us, u = url('uocmo');
        if (via === 'fb') return void window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u), '_blank', 'noopener');
        if (via === 'x') return void window.open('https://x.com/intent/post?text=' + encodeURIComponent(L('Mình vừa viết một ước mơ gửi người thân ❤️ Bạn mong điều gì cho gia đình mình?')) + '&url=' + encodeURIComponent(u), '_blank', 'noopener');
        if (via === 'zalo' && navigator.share) { try { return await navigator.share({ title: 'Zoyume', text: text, url: u }); } catch (e) { if (e && e.name === 'AbortError') return; } }
        try { await navigator.clipboard.writeText(text + ' ' + u); Y.toast(L('Đã chép link. Bạn dán vào Zalo hay tin nhắn đều được.')); } catch (e) { prompt(L('Chép link này:'), u); }
      };
    });
  }

  /* Người nhận mở link: nhớ mã tới khi vào được nhóm */
  var KEY = 'um-moi', parent = '';
  function link(k) { if (typeof k !== 'string' || !/^[\w.-]{40,400}$/.test(k)) return; localStorage.setItem(KEY, k); openLink(); }
  async function enter(fid) {
    if (!K.CLOUD.on) await K.CLOUD.p;
    await K.famRestore(fid); localStorage.removeItem(KEY); if (window.MXH) MXH.close(); lastArg = null; Y.toast(L('Bạn đã vào nhóm gia đình 🏡')); Y.go('uocmo');
  }
  async function openLink() {
    var A = window.MXHAPI, M = window.MXH, k = localStorage.getItem(KEY); if (!k || !M) return;
    var head = '<div class="mx-center"><div style="font-size:56px">✨</div>', mine = '<button class="mx-btn ghost" id="umMine" style="width:100%">' + L('Viết ước mơ cho gia đình mình') + '</button>';
    var own = function (b) { var m = b.querySelector('#umMine'); if (m) m.onclick = function () { localStorage.removeItem(KEY); M.close(); Y.go('uocmo'); }; };
    if (!A.token()) {
      var g = M.sheet(head + '<p>' + L('Có người gửi một ước mơ cho người thân trong gia đình. Đăng nhập để xem nếu bạn là người trong gia đình nhé.') + '</p></div><button class="mx-btn" id="umIn" style="width:100%">' + L('Đăng nhập') + '</button><br><br>' + mine, { title: L('Một ước mơ của gia đình'), id: 'umlink' });
      g.querySelector('#umIn').onclick = function () { M.needLogin(Y.t('jrf_login')); }; return own(g);
    }
    var b = M.sheet('<p class="mx-mut">…</p>', { title: L('Một ước mơ của gia đình'), id: 'umlink' }), r;
    try { r = await A.post('/fam/wish/open', { k: k }); } catch (e) { if (!e.net) localStorage.removeItem(KEY); b.innerHTML = '<p>' + esc(e.message) + '</p>' + mine; return own(b); }
    if (r.member) return enter(r.fid);
    var F = K.FM(), waitMsg = function () { b.innerHTML = head + '<p>' + esc(L('Đã xin vào nhóm. Khi {x} đồng ý, bạn sẽ nhận được thông báo và đọc được ước mơ.', { x: r.from })) + '</p></div>' + (M.pushNote ? M.pushNote(L('Biết ngay khi có người gửi ước mơ cho bạn.')) : '') + mine.replace('id="umMine"', 'data-mxclose data-go="uocmo"'); };
    if (r.st === 'wait') return waitMsg();
    if (r.st === 'no') { localStorage.removeItem(KEY); b.innerHTML = '<p>' + L('Nhóm gia đình này chưa nhận lời xin vào của bạn.') + '</p>' + mine; return own(b); }
    b.innerHTML = head + '<h3>' + esc(L('{x} vừa gửi một ước mơ trong nhóm gia đình.', { x: r.from })) + '</h3><p>' + L('Chỉ người trong gia đình đọc được. Bạn là ai trong gia đình?') + '</p></div><div class="um-c">' + ['Bố', 'Mẹ', 'Ông', 'Bà'].map(function (n) { return '<button data-umwho="' + L(n) + '">' + L(n) + '</button>'; }).join('') + '</div>' +
      '<input id="umName" class="mx-inp" maxlength="30" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:16px" value="' + esc((A.user() || {}).name || '') + '" aria-label="' + L('Tên cả gia đình gọi bạn') + '" placeholder="' + L('Tên cả gia đình gọi bạn') + '">' +
      (F.fid && F.members.length > 1 ? '<p class="mx-mut mx-small">' + esc(L('Vào nhóm này thì máy bạn chuyển sang nhóm mới, thay cho nhóm {x}.', { x: F.name || '' })) + '</p>' : '') + '<br><br><button class="mx-btn" id="umAsk" style="width:100%">' + L('Xin vào nhóm gia đình') + '</button><br><br>' + mine;
    own(b); parent = ''; var inp = b.querySelector('#umName');
    b.querySelectorAll('[data-umwho]').forEach(function (x) { x.onclick = function () { inp.value = parent = x.dataset.umwho; b.querySelectorAll('[data-umwho]').forEach(function (y) { y.classList.toggle('on', y === x); }); }; });
    b.querySelector('#umAsk').onclick = async function () {
      var n = inp.value.trim(); if (!n) return Y.toast(L('Bạn ghi tên để người trong gia đình nhận ra nhé'));
      this.disabled = true;
      try { var a = await A.post('/fam/wish/ask', { k: k, n: n, role: parent && parent === n ? 'parent' : 'child' }); if (a.member) return enter(a.fid); waitMsg(); } catch (e) { Y.toast(e.message); this.disabled = false; }
    };
  }
  /* Đang chờ được nhận: hỏi lại lặng lẽ khi mở app hoặc khi máy chủ báo nhóm có thay đổi */
  async function check() {
    var A = window.MXHAPI, k = localStorage.getItem(KEY); if (!k || !A.token()) return;
    try { var r = await A.post('/fam/wish/open', { k: k }); if (r.member) await enter(r.fid); } catch (e) { /* lần sau hỏi lại */ }
  }
  /* Bấm thông báo "đã nhận bạn vào nhóm", có thể ở máy khác máy đã xin */
  async function joined() {
    if (localStorage.getItem(KEY)) return check();
    var F = K.FM(), l = (await window.MXHAPI.get('/fam/mine')).list.filter(function (x) { return x.owner !== meId() && x.fid !== F.fid; });
    if (l.length && (!F.fid || F.members.length < 2)) return enter(l[l.length - 1].fid); if (window.MXH) MXH.close(); Y.go('uocmo');
  }
  window.UOCMO = { glow: glow, link: link, joined: joined };
  window.addEventListener('ykfam', function (e) { if (localStorage.getItem(KEY) && (e.detail || {}).fid !== K.FM().fid) setTimeout(check, 500); });
  if (window.MXHAPI) MXHAPI.on(function () { if (MXHAPI.token() && localStorage.getItem(KEY)) setTimeout(openLink, 600); });
  setTimeout(function () {
    var k = window.top === window && new URLSearchParams(location.search).get('uocmo');
    if (k) { history.replaceState(history.state, '', location.pathname + location.hash); link(k); } else check();
  }, 700);
  document.addEventListener('change', function (e) { if (e.target.id === 'umf' && e.target.files[0]) pick(e.target.files[0]); });
  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-umrec],[data-umvx],[data-umv],[data-umsh],[data-umok],[data-umno],[data-umin]'); if (!b) return; var s = b.dataset;
    if ('umrec' in s) return recorder();
    if ('umvx' in s) { vid = null; return paint(); }
    if (s.umv) return watchVideo(s.umv);
    if ('umin' in s) return joined().catch(function (x) { Y.toast(x.message); });
    if (s.umsh) { var d = D.filter(function (x) { return x._id === s.umsh; })[0]; return d && shareSheet(d._id, d.to === 'all' ? L('cả gia đình') : d.to === d.by ? L('bản thân') : nameOf(d.to, d.toN)); }
    var who = s.umok || s.umno; b.disabled = true;
    try { await MXHAPI.post('/fam/wish/answer', { fid: K.FM().fid, user: who, ok: !!s.umok }); asks = asks.filter(function (a) { return a._id !== who; }); } catch (x) { Y.toast(x.message); }
    Y.render();
  });
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.um-c{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px}.um-c button{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;min-height:42px;padding:6px 14px;font:inherit;font-size:15px;cursor:pointer}.um-c button.on{background:#c2255c;border-color:#c2255c;color:#fff}' +
    '.um-w{background:var(--bg2);border-radius:18px;padding:12px 14px;margin:10px 0 18px}.um-w p,.um-w label{font-weight:700;display:block;margin:0 0 6px}.um-w .um-l{font-weight:400;font-size:14px;color:var(--mut);text-align:center;margin:8px 0 0}.um-w input[type=date]{min-height:48px;-webkit-appearance:none;appearance:none}.um-w textarea,.um-w input{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:16px;margin-bottom:10px}' +
    '.um-d{display:flex;gap:10px;padding:6px 0}.um-ac{border-top:1px solid var(--line);margin-top:10px!important;padding-top:6px}.um-ac .lnk{font-size:15px!important;min-height:44px;margin:0 16px 0 0!important}.um-hint{font-size:14px;color:var(--mut);margin:0 0 8px}.um-tb{overflow-x:auto;border:1px solid var(--line);border-radius:12px;-webkit-overflow-scrolling:touch}.um-tb table{border-collapse:collapse;min-width:600px;width:100%;font-size:14px}.um-tb th,.um-tb td{border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:9px 7px;text-align:left;vertical-align:top;white-space:nowrap}.um-tb tr:last-child td{border-bottom:0}.um-tb th:last-child,.um-tb td:last-child{border-right:0}.um-tb th{background:var(--bg2);font-size:13px;white-space:normal}.um-tb td:first-child,.um-tb th:first-child{text-align:center;width:34px}.um-tb td:nth-child(5){white-space:normal;min-width:200px}.um-tb tbody tr{cursor:pointer}.um-t{all:unset;cursor:pointer;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;line-height:1.4}.um-t:focus-visible{outline:2px solid #c2255c}.um-d>div{flex:1;min-width:0}.um-h{margin:0;font-size:14px;color:var(--mut);display:flex;flex-wrap:wrap;gap:0 5px}.um-h b{color:var(--ink)}.um-x{margin:4px 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:17px;line-height:1.5}.um-d .lnk{font-size:13px;padding:0;margin-left:auto}.um-f{display:grid;gap:8px;justify-items:start;margin-top:18px}' +
    '.rtstrip button.um-glow{width:128px;border-color:#e0a100;background:#fff3c4;color:#5c3d00;animation:umglow 1.6s ease-in-out infinite}.um-glow em{font-style:normal;font-size:12px;line-height:1.25;font-weight:800;background:#ffc933;color:#4a2f00;border-radius:9px;padding:4px 6px;margin-top:2px}@keyframes umglow{0%,100%{background:#fff3c4;box-shadow:0 0 0 0 rgba(255,193,7,0)}50%{background:#ffd95a;box-shadow:0 0 12px 3px rgba(255,193,7,.75)}}@media (prefers-reduced-motion:reduce){.rtstrip button.um-glow{animation:none;background:#ffe28a}}' +
    '.um-got{background:#ffc933;color:#4a2f00;font-weight:800;border-radius:14px;padding:12px 14px;margin:0 0 10px;text-align:center}.um-w .um-hl{color:light-dark(#7a5200,#ffd766);font-weight:700}' +
    '.um-r{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-bottom:12px}.um-r .btn{width:auto;flex:1 1 200px}.um-w .um-r label{font-weight:600;margin:0;cursor:pointer;padding:10px 0;position:relative}.um-w .um-r input{position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;padding:0;cursor:pointer}' +
    '.um-p{display:flex;align-items:center;gap:10px;margin-bottom:12px}.um-p img{width:64px;height:48px;object-fit:cover;border-radius:10px}.um-p span{flex:1;min-width:0}' +
    '.um-v{position:relative;display:block;width:200px;max-width:100%;border:0;border-radius:14px;overflow:hidden;background:#33131f;color:#fff;font:inherit;font-size:14px;padding:0;margin:6px 0;cursor:pointer;text-align:left}.um-v img{display:block;width:100%;height:140px;object-fit:cover}.um-v i{position:absolute;left:50%;top:70px;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%;background:rgba(0,0,0,.6);display:grid;place-items:center;font-style:normal;font-size:20px}.um-v span{display:block;padding:7px 10px}.um-v i:first-child{position:static;transform:none;margin:14px auto 6px}' +
    '.um-a{border:2px solid #c2255c;border-radius:18px;padding:12px 14px;margin:10px 0}.um-a p{margin:4px 0;font-size:14px;color:var(--mut)}.um-a>div{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.um-a .btn{width:auto;flex:1 1 140px}' +
    '#umcam{position:fixed;inset:0;z-index:100000;background:#120910;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:calc(56px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box}#umcam video{width:100%;max-width:560px;flex:0 1 auto;min-height:0;max-height:calc(100% - 130px);border-radius:18px;background:#000;object-fit:contain}#umcam video.me{transform:scaleX(-1)}#umcam p{margin:0;font-size:16px;text-align:center}.um-cb{display:flex;flex-wrap:wrap;gap:10px;width:100%;max-width:560px}.um-cb .btn{flex:1 1 150px;width:auto}.um-cx{position:absolute;right:14px;top:calc(8px + env(safe-area-inset-top));width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:20px;cursor:pointer}' +
    '</style>');
  window.UOCMO = { write: function () { write(false); } };
})();
