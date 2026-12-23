/* "Tôi muốn cho" và "Tôi cần": nơi cho đi điều mình có (đồ dùng, thời gian, kinh nghiệm sống) và nơi người cần tìm tới nhận.
   Máy chủ: /v1/social/give (give.service.ts). Người chưa đăng nhập vẫn xem được tin (give/open), không thấy ai đăng.
   Số điện thoại không nằm trong danh sách: người đăng bấm "Cho xem số" với từng người. Trò chuyện là nhóm chat hai người (tag give:<id>).
   Link chia sẻ trỏ vào máy chủ (give/share/<id>) để Facebook, Zalo hiện ảnh và tiêu đề, rồi chuyển về ?cho=<id>. */
(function () {
  var A = window.MXHAPI, Y = window.YK, X = window.MXH, M = window.MONAN;
  if (!A || !Y || !X || !M) return;
  var esc = Y.esc, toast = Y.toast, sheet = X.sheet;
  var EN = {
    'Tôi muốn cho': 'I want to give', 'Tôi cần': 'I need', 'Đồ dùng': 'Things', 'Thời gian': 'Time', 'Kinh nghiệm sống': 'Life experience', 'Tất cả': 'All',
    'Thứ bạn không dùng nữa, có người đang cần.': 'What you no longer use, someone needs.', 'Cho đi để không lãng phí, và bớt một món thành rác.': 'Giving it away saves waste and keeps one more thing out of the bin.', 'Vì sao bạn cần món này?': 'Why do you need it?', 'Ví dụ: Con mình sắp vào lớp 1 mà chưa có xe. Chiều thứ Bảy mình qua lấy được.': 'e.g. My child starts school soon and has no bike. I can pick it up on Saturday afternoon.', '🌱 Lại thêm một món không thành rác.': '🌱 One more thing kept out of the bin.', 'Bạn viết vài lời để người cho hiểu nhé': 'Write a few words so the giver understands',
    'Cần gì cứ nói, có người đang muốn cho.': 'Just ask. Someone is glad to give.', 'Mọi thứ ở đây đều miễn phí.': 'Everything here is free.',
    'Quần áo, sách vở, đồ em bé, xe đạp…': 'Clothes, books, baby gear, a bike…', 'Trò chuyện với người già, trông giúp một buổi…': 'Chat with an elderly person, help out for a morning…', 'Điều bạn từng trải qua, ai cần thì hỏi': 'What you have lived through, for anyone who asks',
    'Bạn cho được gì hôm nay?': 'What can you give today?', '🙋 Có người đang cần': '🙋 People who need something', '🎁 Đang có người cho': '🎁 Being given away', '✍️ Đăng điều tôi cần': '✍️ Post what I need', '📋 Tin của tôi': '📋 My posts',
    'Tìm món bạn cần…': 'Search…', 'Mọi nơi': 'Everywhere', '📍 Vị trí của tôi': '📍 Use my location', 'Gần': 'Near', 'Máy chưa cho dùng vị trí, bạn chọn trong danh sách nhé': 'Location is blocked, please pick from the list',
    'Đang tải…': 'Loading…', 'Máy chủ đang thức dậy, chờ khoảng 30 giây nhé…': 'The server is waking up, about 30 seconds…', 'Thử lại': 'Retry',
    'Chưa có ai cần gì ở mục này. Bạn cứ đăng món muốn cho, có người cần là app báo.': 'Nobody needs anything here yet. Post what you can give and we will tell you when someone needs it.', 'Chưa có món nào ở mục này. Bạn đăng điều mình cần, có người cho là app báo.': 'Nothing here yet. Post what you need and we will tell you when someone gives it.',
    'Qua mạng, ở đâu cũng được': 'Online, anywhere', 'Đang giữ cho một người': 'Reserved', 'Đã xong': 'Done', 'Đang mở': 'Open', 'Người đăng ẩn tên': 'Name hidden', 'Đăng nhập để biết ai đăng': 'Log in to see who posted', 'Bạn': 'You',
    'Tôi cho đồ dùng': 'I give a thing', 'Tôi cho thời gian': 'I give my time', 'Tôi cho kinh nghiệm sống': 'I share life experience', 'Tôi cần đồ dùng': 'I need a thing', 'Tôi cần người giúp': 'I need a hand', 'Tôi cần lời khuyên': 'I need advice',
    'Bạn cho món gì?': 'What are you giving?', 'Bạn giúp được việc gì?': 'How can you help?', 'Bạn có kinh nghiệm về điều gì?': 'What do you have experience with?', 'Bạn cần món gì?': 'What do you need?', 'Bạn cần giúp việc gì?': 'What help do you need?', 'Bạn muốn hỏi về điều gì?': 'What would you like to ask about?',
    'Ví dụ: Xe đạp trẻ em 5 đến 8 tuổi': 'e.g. Kids bike, age 5 to 8', 'Ví dụ: Trò chuyện với người già chiều Chủ nhật': 'e.g. Chat with an elderly person on Sundays', 'Ví dụ: Từng thất nghiệp 1 năm rồi đứng dậy': 'e.g. Got back up after a year without work',
    'Ví dụ: Bàn học cho cháu lớp 1': 'e.g. A desk for a first grader', 'Ví dụ: Nhờ trông mẹ tôi một buổi sáng': 'e.g. Someone to sit with my mother one morning', 'Ví dụ: Làm sao nói chuyện với con tuổi dậy thì': 'e.g. How to talk with a teenager',
    'Kể thêm một chút': 'Tell a little more', 'Còn tốt không, kích cỡ, khi nào qua lấy được…': 'Condition, size, when to pick up…', 'Khi nào rảnh, giúp được bao lâu…': 'When you are free, for how long…', 'Viết vài dòng để người cần biết có nên hỏi bạn không…': 'A few lines so people know whether to ask you…', 'Hoàn cảnh, khi nào cần…': 'Your situation, when you need it…',
    '📷 Chụp hoặc chọn ảnh': '📷 Take or choose a photo', 'Đổi ảnh': 'Change photo', 'Có ảnh thì người ta dễ nhận hơn.': 'A photo helps people decide.', 'Bỏ ảnh': 'Remove photo', 'Ở đâu?': 'Where?', 'Chọn tỉnh, thành': 'Choose a city or province',
    'Phường, khu vực': 'Area', 'Chỉ ghi phường hoặc khu, đừng ghi số nhà': 'Neighbourhood only, not your street number', 'Số điện thoại (không bắt buộc)': 'Phone (optional)', '🔒 Không ai thấy số này cho tới khi bạn bấm "Cho xem số" với đúng người đó.': '🔒 Nobody sees it until you tap "Share number" for that person.',
    'Ẩn tên tôi cho tới khi tôi trả lời': 'Hide my name until I reply', 'Đăng để cho': 'Post it', 'Đăng điều tôi cần': 'Post my need', 'Lưu': 'Save', 'Bạn ghi ngắn gọn đó là gì nhé': 'Say briefly what it is', 'Bạn chọn tỉnh, thành để người ở gần tìm thấy nhé': 'Choose a place so people nearby can find it',
    'Đăng nhập để cho hoặc nhận. Chỉ mất một phút.': 'Log in to give or receive. It takes a minute.', '💚 Đã đăng rồi!': '💚 Posted!', 'Cảm ơn bạn. Tin cứ nằm đó tới khi có người cần tìm tới. Chia sẻ thì họ thấy nhanh hơn.': 'Thank you. Your post stays up until someone who needs it finds it. Sharing gets it there faster.', 'Giờ chia sẻ để người có thể giúp nhìn thấy nhé.': 'Now share it so someone who can help sees it.',
    'Có người đang cần đúng thứ này': 'People who need exactly this', 'Có người đang cho đúng thứ này': 'People giving exactly this', 'Xem tin của tôi': 'See my post', 'Chia sẻ Facebook': 'Share on Facebook', 'Gửi Zalo, tin nhắn': 'Send by message', 'Đã chép link, bạn dán vào Zalo nhé': 'Link copied, paste it anywhere', 'Chép link này': 'Copy this link',
    'Tôi muốn nhận': 'I would like it', 'Tôi cần bạn giúp': 'Please help me', 'Tôi muốn hỏi': 'I want to ask', 'Tôi giúp được': 'I can help', 'Viết vài lời cho người đăng': 'Write a few words', 'Gửi lời nhắn': 'Send',
    'Chào bạn, mình cần bạn giúp một việc.': 'Hi, I could use your help.', 'Chào bạn, mình muốn hỏi bạn một chuyện.': 'Hi, I would like to ask you something.', 'Chào bạn, mình giúp được việc này.': 'Hi, I can help with this.',
    '🛡️ Hẹn ở nơi đông người, lần đầu nên có người nhà đi cùng. Không chuyển tiền, không đặt cọc cho ai.': '🛡️ Meet in a public place, and bring someone the first time. Never send money or a deposit.',
    'Đã gửi. Người đăng sẽ thấy ngay.': 'Sent. They will see it right away.', '⏳ Đã gửi, chờ người đăng trả lời.': '⏳ Sent, waiting for a reply.', '💬 Trò chuyện': '💬 Chat', 'Rút lại': 'Withdraw', 'Rút lại lời nhắn này? Cuộc trò chuyện cũng mất.': 'Withdraw? The chat is deleted too.', '🤝 Người đăng đã chọn bạn!': '🤝 You were chosen!', 'Người đăng đã chọn người khác.': 'They chose someone else.',
    '📞 Gọi {x}': '📞 Call {x}', '🙏 Gửi lời cảm ơn': '🙏 Say thank you', 'Viết lời cảm ơn, chỉ người đó đọc được': 'Write your thanks, only they can read it', 'Gửi lời cảm ơn': 'Send thanks', 'Đã gửi lời cảm ơn 💚': 'Thanks sent 💚', 'Bạn cũng cho tiếp một điều nhé?': 'Would you pass something on too?',
    'Người muốn nhận': 'People who asked', 'Người muốn giúp': 'People offering help', 'Chưa có ai nhắn. Chia sẻ tin để nhiều người thấy hơn nhé.': 'No one yet. Share it so more people see it.', '📞 Cho xem số': '📞 Share number', 'Thôi cho xem số': 'Hide number', '✅ Chọn người này': '✅ Choose', 'Bỏ chọn': 'Undo', '🤝 Đã trao xong': '🤝 Handed over', '🤝 Đã nhận xong': '🤝 Received', 'Từ chối': 'Decline',
    'Cho {x} xem số điện thoại của bạn?': 'Share your phone number with {x}?', 'Đã từ chối': 'Declined', 'Đã xong 💚': 'Done 💚', 'Sửa': 'Edit', 'Xóa tin': 'Delete', 'Khép tin lại': 'Close', 'Mở lại': 'Reopen', 'Xóa tin này?': 'Delete this post?', '🚩 Báo cáo': '🚩 Report', 'Báo cáo tin này là lừa đảo hoặc không phù hợp?': 'Report this as a scam or inappropriate?', 'Đã báo cáo, bạn sẽ không thấy tin này nữa': 'Reported. You will not see it again',
    'Tôi đang cho': 'I am giving', 'Tôi đang cần': 'I need', 'Tôi đã nhắn': 'I asked about', '💚 Những điều tôi đã cho': '💚 What I have given', 'Chưa có gì ở đây. Bắt đầu bằng một món bạn không dùng nữa nhé.': 'Nothing yet. Start with one thing you no longer use.', '{n} người nhắn': '{n} asked', 'Có lỗi, bạn thử lại nhé': 'Something went wrong, please try again',
    'Tin cho nhận': 'Giving', 'Sửa tin': 'Edit post', 'Đã lưu': 'Saved', '📋 Xem tin này': '📋 See the post'
  };
  function lang() { return Y.S && Y.S.lang && Y.S.lang !== 'vi' ? 'en' : 'vi'; }
  function L(s, p) { var r = lang() === 'en' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function err(e) { toast((e && e.message) || L('Có lỗi, bạn thử lại nhé')); }

  var KIND = {
    item: { ic: '📦', n: 'Đồ dùng', s: 'Quần áo, sách vở, đồ em bé, xe đạp…' },
    time: { ic: '⏰', n: 'Thời gian', s: 'Trò chuyện với người già, trông giúp một buổi…' },
    exp: { ic: '🌱', n: 'Kinh nghiệm sống', s: 'Điều bạn từng trải qua, ai cần thì hỏi' }
  };
  var FORM = {
    give: {
      item: ['Tôi cho đồ dùng', 'Bạn cho món gì?', 'Ví dụ: Xe đạp trẻ em 5 đến 8 tuổi', 'Còn tốt không, kích cỡ, khi nào qua lấy được…'],
      time: ['Tôi cho thời gian', 'Bạn giúp được việc gì?', 'Ví dụ: Trò chuyện với người già chiều Chủ nhật', 'Khi nào rảnh, giúp được bao lâu…'],
      exp: ['Tôi cho kinh nghiệm sống', 'Bạn có kinh nghiệm về điều gì?', 'Ví dụ: Từng thất nghiệp 1 năm rồi đứng dậy', 'Viết vài dòng để người cần biết có nên hỏi bạn không…']
    },
    need: {
      item: ['Tôi cần đồ dùng', 'Bạn cần món gì?', 'Ví dụ: Bàn học cho cháu lớp 1', 'Hoàn cảnh, khi nào cần…'],
      time: ['Tôi cần người giúp', 'Bạn cần giúp việc gì?', 'Ví dụ: Nhờ trông mẹ tôi một buổi sáng', 'Hoàn cảnh, khi nào cần…'],
      exp: ['Tôi cần lời khuyên', 'Bạn muốn hỏi về điều gì?', 'Ví dụ: Làm sao nói chuyện với con tuổi dậy thì', 'Hoàn cảnh, khi nào cần…']
    }
  };
  /* Nút trả lời một tin và lời nhắn soạn sẵn */
  function reply(p) {
    if (p.side === 'need') return ['Tôi giúp được', 'Chào bạn, mình giúp được việc này.'];
    return { item: ['Tôi muốn nhận', ''], time: ['Tôi cần bạn giúp', 'Chào bạn, mình cần bạn giúp một việc.'], exp: ['Tôi muốn hỏi', 'Chào bạn, mình muốn hỏi bạn một chuyện.'] }[p.kind];
  }
  var SAFE = '🛡️ Hẹn ở nơi đông người, lần đầu nên có người nhà đi cùng. Không chuyển tiền, không đặt cọc cho ai.';

  /* ------------------------------------------------------------ nơi ở (dùng chung với "Ăn gì hôm nay") */
  function place() { var n = localStorage.getItem('ag-loc'); return M.places.some(function (p) { return p.n === n; }) ? n : ''; }
  function placeOpts(sel, first) {
    return '<option value="">' + esc(L(first)) + '</option>' + M.places.map(function (p) { return '<option' + (p.n === sel ? ' selected' : '') + '>' + esc(p.n) + '</option>'; }).join('');
  }
  function locate(done) {
    if (!navigator.geolocation) return toast(L('Máy chưa cho dùng vị trí, bạn chọn trong danh sách nhé'));
    navigator.geolocation.getCurrentPosition(function (g) {
      var la = g.coords.latitude, k = Math.cos(la * Math.PI / 180), best = null, bd = 1e9;
      M.places.forEach(function (p) { var d = Math.pow(p.la - la, 2) + Math.pow((p.lo - g.coords.longitude) * k, 2); if (d < bd) { bd = d; best = p.n; } });
      localStorage.setItem('ag-loc', best); done(best);
    }, function () { toast(L('Máy chưa cho dùng vị trí, bạn chọn trong danh sách nhé')); }, { timeout: 10000, maximumAge: 36e5 });
  }

  /* ------------------------------------------------------------ thẻ một tin */
  function where(p) { return p.area || p.spot ? '📍 ' + esc([p.spot, p.area].filter(Boolean).join(', ')) : '🌐 ' + L('Qua mạng, ở đâu cũng được'); }
  function stat(p) { return p.status === 'done' ? '<em class="cn-st done">' + L('Đã xong') + '</em>' : p.status === 'held' ? '<em class="cn-st">' + L('Đang giữ cho một người') + '</em>' : ''; }
  function card(p) {
    var n = p.asks ? p.asks.filter(function (a) { return a.status !== 'no'; }).length : 0;
    return '<button class="cn-card" data-cho="' + p.id + '">' + (p.image ? '<img src="' + esc(X.src(p.image)) + '" alt="" loading="lazy">' : '<span class="cn-ph">' + KIND[p.kind].ic + '</span>') +
      '<span class="cn-ct"><b>' + esc(p.title) + '</b><small>' + where(p) + '</small><small>' + KIND[p.kind].ic + ' ' + L(KIND[p.kind].n) + ' · ' + X.ago(p.createdAt) + (n ? ' · <u>' + L('{n} người nhắn', { n: n }) + '</u>' : '') + '</small>' + stat(p) + '</span></button>';
  }
  function cards(list) { return '<div class="cn-list">' + list.map(card).join('') + '</div>'; }
  function hero(a, b) { return '<div class="cn-hero"><b>' + L(a) + '</b><span>' + L(b) + '</span></div>'; }

  /* ------------------------------------------------------------ hai màn chính */
  var F = { give: { kind: '' }, need: { kind: '', q: '' } }, seq = 0;
  /* side = nút người dùng bấm. "Tôi muốn cho" xem tin cần, "Tôi cần" xem tin cho. */
  function openSide(side, keep) {
    var f = F[side], giving = side === 'give';
    var tiles = Object.keys(KIND).map(function (k) { return '<button class="cn-tile" data-cn-new="' + side + ':' + k + '"><i>' + KIND[k].ic + '</i><span><b>' + L(KIND[k].n) + '</b><small>' + L(KIND[k].s) + '</small></span></button>'; }).join('');
    var b = sheet((giving
      ? hero('Thứ bạn không dùng nữa, có người đang cần.', 'Cho đi để không lãng phí, và bớt một món thành rác.') + '<h4 class="mx-h4">' + L('Bạn cho được gì hôm nay?') + '</h4><div class="cn-tiles">' + tiles + '</div>'
      : hero('Cần gì cứ nói, có người đang muốn cho.', 'Mọi thứ ở đây đều miễn phí.') + '<button class="mx-btn cn-wide" data-cn-pick>' + L('✍️ Đăng điều tôi cần') + '</button>') +
      (A.token() ? '<button class="mx-lnk" data-cn-mine>' + L('📋 Tin của tôi') + '</button>' : '') +
      '<h4 class="mx-h4">' + L(giving ? '🙋 Có người đang cần' : '🎁 Đang có người cho') + '</h4>' +
      '<div class="cn-loc"><select id="cnLoc" aria-label="' + esc(L('Ở đâu?')) + '">' + placeOpts(place(), 'Mọi nơi') + '</select><button class="mx-btn sm ghost" id="cnGeo">' + L('📍 Vị trí của tôi') + '</button></div>' +
      (giving ? '' : '<input id="cnQ" class="cn-q" type="search" maxlength="60" placeholder="' + esc(L('Tìm món bạn cần…')) + '" value="' + esc(f.q) + '">') +
      '<div class="mx-filt">' + [''].concat(Object.keys(KIND)).map(function (k) { return '<button data-cn-k="' + k + '" class="' + (f.kind === k ? 'on' : '') + '">' + (k ? KIND[k].ic + ' ' + L(KIND[k].n) : L('Tất cả')) + '</button>'; }).join('') + '</div>' +
      '<div id="cnList"></div>', { title: L(giving ? 'Tôi muốn cho' : 'Tôi cần'), id: 'cn' + side, keep: keep });
    function load() { loadList(b, side); }
    $('#cnLoc', b).onchange = function () { if (this.value) localStorage.setItem('ag-loc', this.value); else localStorage.removeItem('ag-loc'); load(); };
    $('#cnGeo', b).onclick = function () { locate(function (n) { if ($('#cnLoc', b)) { $('#cnLoc', b).value = n; load(); } }); };
    b.querySelectorAll('[data-cn-k]').forEach(function (x) { x.onclick = function () { f.kind = x.dataset.cnK; b.querySelectorAll('[data-cn-k]').forEach(function (y) { y.classList.toggle('on', y === x); }); load(); }; });
    var q = $('#cnQ', b), qt = 0; if (q) q.oninput = function () { f.q = q.value.trim(); clearTimeout(qt); qt = setTimeout(load, 350); };
    var pk = $('[data-cn-pick]', b); if (pk) pk.onclick = function () { openPick(); };
    load();
  }
  async function loadList(b, side) {
    var el = $('#cnList', b), f = F[side], my = ++seq;
    el.innerHTML = '<p class="mx-mut">' + L('Đang tải…') + '</p>';
    var slow = setTimeout(function () { if (my === seq && el.isConnected) el.innerHTML = '<p class="mx-mut">⏳ ' + L('Máy chủ đang thức dậy, chờ khoảng 30 giây nhé…') + '</p>'; }, 3500);
    try {
      var r = await A.get('/give' + (A.token() ? '' : '/open') + '?side=' + (side === 'give' ? 'need' : 'give') + '&kind=' + f.kind + '&area=' + encodeURIComponent(place()) + '&q=' + encodeURIComponent(f.q || ''));
      var list = r.items.filter(function (p) { return !p.mine; });
      if (my === seq && el.isConnected) el.innerHTML = list.length ? cards(list) : '<div class="mx-empty">' + L(side === 'give' ? 'Chưa có ai cần gì ở mục này. Bạn cứ đăng món muốn cho, có người cần là app báo.' : 'Chưa có món nào ở mục này. Bạn đăng điều mình cần, có người cho là app báo.') + '</div>';
    } catch (x) {
      if (my === seq && el.isConnected) { el.innerHTML = '<div class="mx-empty">😕 ' + esc(x.message) + '<br><button class="mx-btn sm">' + L('Thử lại') + '</button></div>'; $('button', el).onclick = function () { loadList(b, side); }; }
    }
    clearTimeout(slow);
  }
  function openPick() {
    sheet('<div class="cn-tiles">' + Object.keys(KIND).map(function (k) { return '<button class="cn-tile" data-cn-new="need:' + k + '"><i>' + KIND[k].ic + '</i><span><b>' + L(FORM.need[k][0]) + '</b><small>' + L(FORM.need[k][2]) + '</small></span></button>'; }).join('') + '</div>', { title: L('Đăng điều tôi cần'), id: 'cnpick', keep: X.sheetId() === 'cnpick' });
  }

  /* ------------------------------------------------------------ đăng tin, sửa tin */
  var drafts = {}, pend = null;
  /* Chưa đăng nhập: mở khung đăng nhập, xong thì quay lại đúng chỗ đang làm */
  function login(then) {
    if (A.token()) return false;
    pend = then; X.needLogin(L('Đăng nhập để cho hoặc nhận. Chỉ mất một phút.'));
    return true;
  }
  A.on(function () {
    if (!A.token() || !pend) return;
    var go = pend, n = 0; pend = null;
    var t = setInterval(function () { if (n++ > 600) return clearInterval(t); if (n < 3 || X.sheetId()) return; clearInterval(t); go(); }, 400);
  });
  function openForm(side, kind, old) {
    var key = side + ':' + kind;
    if (login(function () { openForm(side, kind, old); })) return;
    var d = old ? Object.assign({}, old) : drafts[key] = drafts[key] || { anon: side === 'need' }, T = FORM[side][kind], item = kind === 'item';
    if (d.area === undefined) d.area = place();
    var b = sheet('<form class="mx-form" id="cnForm">' +
      (item || d.image || d.img ? '<div id="cnPic"></div><label class="mx-btn ghost mx-file"><span id="cnPicT"></span><input type="file" accept="image/*" id="cnFile" hidden></label>' + (side === 'give' ? '<p class="mx-mut mx-small">' + L('Có ảnh thì người ta dễ nhận hơn.') + '</p>' : '') : '') +
      '<label>' + L(T[1]) + '<input name="title" maxlength="120" placeholder="' + esc(L(T[2])) + '" value="' + esc(d.title || '') + '" autocomplete="off"></label>' +
      '<label>' + L('Kể thêm một chút') + '<textarea name="note" rows="3" maxlength="1000" placeholder="' + esc(L(T[3])) + '">' + esc(d.note || '') + '</textarea></label>' +
      '<label>' + L('Ở đâu?') + '<select name="area">' + placeOpts(d.area, item ? 'Chọn tỉnh, thành' : 'Qua mạng, ở đâu cũng được') + '</select></label><button type="button" class="mx-lnk" id="cnGeo2">' + L('📍 Vị trí của tôi') + '</button>' +
      '<label>' + L('Phường, khu vực') + '<input name="spot" maxlength="80" placeholder="' + esc(L('Chỉ ghi phường hoặc khu, đừng ghi số nhà')) + '" value="' + esc(d.spot || '') + '"></label>' +
      '<label>' + L('Số điện thoại (không bắt buộc)') + '<input name="phone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" value="' + esc(d.phone || '') + '"></label><p class="mx-mut mx-small">' + L('🔒 Không ai thấy số này cho tới khi bạn bấm "Cho xem số" với đúng người đó.') + '</p>' +
      '<label class="cn-chk"><input type="checkbox" name="anon"' + (d.anon ? ' checked' : '') + '><span>' + L('Ẩn tên tôi cho tới khi tôi trả lời') + '</span></label>' +
      '<button class="mx-btn" type="submit">' + L(old ? 'Lưu' : side === 'give' ? 'Đăng để cho' : 'Đăng điều tôi cần') + '</button></form>', { title: L(old ? 'Sửa tin' : T[0]), id: old ? 'cnedit:' + old.id : 'cnform:' + side + '-' + kind, keep: /^cn(form|edit)/.test(X.sheetId()) });
    var f = $('#cnForm', b);
    function grab() { ['title', 'note', 'area', 'spot', 'phone'].forEach(function (k) { d[k] = f[k].value.trim(); }); d.anon = f.anon.checked; }
    f.oninput = f.onchange = grab;
    function pic() {
      var el = $('#cnPic', b); if (!el) return;
      var u = d.img || (d.image && X.src(d.image));
      el.innerHTML = u ? '<div class="mx-prev"><img src="' + esc(u) + '" alt="">' + (d.img ? '<button type="button" aria-label="' + esc(L('Bỏ ảnh')) + '">✕</button>' : '') + '</div>' : '';
      $('#cnPicT', b).textContent = L(u ? 'Đổi ảnh' : '📷 Chụp hoặc chọn ảnh');
      var x = $('button', el); if (x) x.onclick = function () { d.img = null; pic(); };
    }
    pic();
    var fi = $('#cnFile', b); if (fi) fi.onchange = async function () { var file = this.files[0]; this.value = ''; if (!file) return; try { d.img = await A.shrink(file, 1280, 0.78); pic(); } catch (x) { err(x); } };
    $('#cnGeo2', b).onclick = function () { locate(function (n) { if (f.isConnected) { f.area.value = n; grab(); } }); };
    f.onsubmit = async function (e) {
      e.preventDefault(); grab();
      if (d.title.length < 2) { f.title.focus(); return toast(L('Bạn ghi ngắn gọn đó là gì nhé')); }
      if (item && !d.area) { f.area.focus(); return toast(L('Bạn chọn tỉnh, thành để người ở gần tìm thấy nhé')); }
      var bt = $('[type=submit]', f); X.busy(bt, true);
      var body = { side: side, kind: kind, title: d.title, note: d.note, area: d.area, spot: d.spot, phone: d.phone, anon: d.anon, image: d.img || undefined };
      try {
        if (old) { await A.patch('/give/' + old.id, body); toast(L('Đã lưu')); X.back(); return; }
        var r = await A.post('/give', body); delete drafts[key];
        if (d.area) localStorage.setItem('ag-loc', d.area);
        openPosted(r);
      } catch (x) { err(x); X.busy(bt, false); }
    };
  }
  /* ------------------------------------------------------------ chia sẻ */
  function shareUrl(p) { return A.srv + '/give/share/' + p.id; }
  function shareBar(p) { SHARE[p.id] = p; return '<div class="mx-row"><button class="mx-btn cn-fb" data-cn-fb="' + p.id + '">' + L('Chia sẻ Facebook') + '</button><button class="mx-btn ghost" data-cn-sh="' + p.id + '">' + L('Gửi Zalo, tin nhắn') + '</button></div>'; }
  var SHARE = {}, wrote = {};
  async function shareAny(p) {
    var url = shareUrl(p), text = (p.side === 'give' ? '🎁 ' : '🙋 ') + p.title;
    if (navigator.share) { try { await navigator.share({ title: 'Ýkiến', text: text, url: url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text + ' ' + url); toast(L('Đã chép link, bạn dán vào Zalo nhé')); } catch (e) { prompt(L('Chép link này'), url); }
  }
  function openPosted(r) {
    var p = r.item;
    sheet('<div class="mx-center"><h2>' + L('💚 Đã đăng rồi!') + '</h2><p>' + L(p.side === 'give' ? 'Cảm ơn bạn. Tin cứ nằm đó tới khi có người cần tìm tới. Chia sẻ thì họ thấy nhanh hơn.' : 'Giờ chia sẻ để người có thể giúp nhìn thấy nhé.') + '</p></div>' + card(p) + shareBar(p) +
      (r.matches.length ? '<h4 class="mx-h4">' + L(p.side === 'give' ? 'Có người đang cần đúng thứ này' : 'Có người đang cho đúng thứ này') + '</h4>' + cards(r.matches) : ''), { title: L('Tin cho nhận'), id: 'cnok:' + p.id, keep: true });
  }

  /* ------------------------------------------------------------ xem một tin */
  async function openItem(id, keep) {
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Tin cho nhận'), id: 'cn1:' + id, keep: keep || X.sheetId() === 'cn1:' + id });
    try { paint(b, await A.get(A.token() ? '/give/' + id : '/give/open/' + id)); } catch (x) { b.innerHTML = '<div class="mx-empty">' + esc(x.message) + '</div>'; }
  }
  function paint(b, p) {
    if (X.sheetId() !== 'cn1:' + p.id) return;
    var u = p.user, who = p.mine ? L('Bạn') : u ? esc(u.name) : L(A.token() ? 'Người đăng ẩn tên' : 'Đăng nhập để biết ai đăng');
    var h = (p.image ? '<img class="cn-big" src="' + esc(X.src(p.image)) + '" alt="' + esc(p.title) + '">' : '') +
      '<p class="cn-tag">' + (p.side === 'give' ? '🎁 ' : '🙋 ') + L(FORM[p.side][p.kind][0]).replace(/^Tôi (cho|cần) /, function (_, w) { return w === 'cho' ? 'Cho ' : 'Cần '; }) + ' ' + stat(p) + '</p><h2 class="cn-h">' + esc(p.title) + '</h2>' +
      (p.note ? '<p class="mx-txt">' + esc(p.note) + '</p>' : '') + '<p>' + where(p) + '</p><p class="cn-who"' + (u && !p.mine ? ' data-mxu="' + u.id + '"' : '') + '>' + (u ? X.av(u, 34) : '<span class="cn-an">🙂</span>') + ' <b>' + who + '</b> <span class="mx-mut">· ' + X.ago(p.createdAt) + '</span></p>';
    b.innerHTML = h + (p.mine ? ownerHtml(p) : guestHtml(p)) + '<h4 class="mx-h4"></h4>' + shareBar(p) +
      (p.mine ? '<div class="cn-own"><button class="mx-lnk" data-o="edit">' + L('Sửa') + '</button><button class="mx-lnk" data-o="' + (p.status === 'done' ? 'open' : 'done') + '">' + L(p.status === 'done' ? 'Mở lại' : 'Khép tin lại') + '</button><button class="mx-lnk danger" data-o="del">' + L('Xóa tin') + '</button></div>'
        : A.token() ? '<button class="mx-lnk danger" data-o="report">' + L('🚩 Báo cáo') + '</button>' : '');
    b.querySelectorAll('[data-o]').forEach(function (x) { x.onclick = function () { own(b, p, x); }; });
    b.querySelectorAll('[data-ask]').forEach(function (x) { x.onclick = function () { act(b, p, x); }; });
    var g = $('#cnAsk', b);
    if (g) g.onsubmit = async function (e) {
      e.preventDefault(); wrote[p.id] = g.t.value; if (login(function () { openItem(p.id); })) return;
      if (!g.t.value.trim()) { g.t.focus(); return toast(L('Bạn viết vài lời để người cho hiểu nhé')); }
      var bt = $('button', g); X.busy(bt, true);
      try { var r = await A.post('/give/' + p.id + '/ask', { text: g.t.value }); toast(L('Đã gửi. Người đăng sẽ thấy ngay.')); if (r.my && r.my.groupId) { paint(b, r); X.openGroup(r.my.groupId); } else paint(b, r); } catch (x) { err(x); X.busy(bt, false); }
    };
    var th = $('#cnThank', b);
    if (th) th.onsubmit = async function (e) {
      e.preventDefault(); var bt = $('button', th); X.busy(bt, true);
      try { var r = await A.post('/give/ask/' + th.dataset.id, { op: 'thanks', text: th.t.value }); toast(L('Đã gửi lời cảm ơn 💚')); paint(b, r); } catch (x) { err(x); X.busy(bt, false); }
    };
  }
  function thankHtml(id, done) {
    return done ? '<div class="mx-note">🙏 ' + esc(done) + '</div><p>' + L('Bạn cũng cho tiếp một điều nhé?') + '</p><button class="mx-btn" data-cn="give">🎁 ' + L('Tôi muốn cho') + '</button>'
      : '<form class="mx-form" id="cnThank" data-id="' + id + '"><label>' + L('🙏 Gửi lời cảm ơn') + '<textarea name="t" rows="2" maxlength="500" required placeholder="' + esc(L('Viết lời cảm ơn, chỉ người đó đọc được')) + '"></textarea></label><button class="mx-btn">' + L('Gửi lời cảm ơn') + '</button></form>';
  }
  function guestHtml(p) {
    var m = p.my, R = reply(p), safe = '<p class="cn-safe">' + L(SAFE) + '</p>';
    if (!m) return p.status === 'done' ? '' : '<form class="mx-form" id="cnAsk"><label>' + L(R[1] ? 'Viết vài lời cho người đăng' : 'Vì sao bạn cần món này?') + '<textarea name="t" rows="3" maxlength="500"' + (R[1] ? '' : ' placeholder="' + esc(L('Ví dụ: Con mình sắp vào lớp 1 mà chưa có xe. Chiều thứ Bảy mình qua lấy được.')) + '"') + '>' + esc(wrote[p.id] || (R[1] && L(R[1]))) + '</textarea></label><button class="mx-btn">' + L(R[0]) + '</button></form>' + safe;
    var chat = m.groupId && m.status !== 'no' ? '<button class="mx-btn" data-cn-chat="' + m.groupId + '">' + L('💬 Trò chuyện') + '</button>' : '';
    var call = p.phone ? '<a class="mx-btn" href="tel:' + esc(p.phone) + '">' + L('📞 Gọi {x}', { x: esc(p.phone) }) + '</a>' : '';
    if (m.status === 'done') return (p.kind === 'item' ? '<p><b>' + L('🌱 Lại thêm một món không thành rác.') + '</b></p>' : '') + '<div class="mx-row">' + chat + '</div>' + (p.side === 'give' ? thankHtml(m.id, m.thanks) : '<div class="mx-note">' + L('Đã xong 💚') + (m.thanks ? '<br>🙏 ' + esc(m.thanks) : '') + '</div>');
    return (m.status === 'pick' ? '<div class="mx-note"><b>' + L('🤝 Người đăng đã chọn bạn!') + '</b></div>' : p.status === 'held' || p.status === 'done' || m.status === 'no' ? '<div class="mx-note">' + L('Người đăng đã chọn người khác.') + '</div>' : m.groupId ? '' : '<div class="mx-note">' + L('⏳ Đã gửi, chờ người đăng trả lời.') + '</div>') +
      '<div class="mx-row">' + chat + call + '</div>' + safe + (m.status === 'new' || m.status === 'chat' ? '<button class="mx-lnk" data-ask="' + m.id + ':cancel">' + L('Rút lại') + '</button>' : '');
  }
  function ownerHtml(p) {
    var as = p.asks || [];
    return '<h4 class="mx-h4">' + L(p.side === 'give' ? 'Người muốn nhận' : 'Người muốn giúp') + '</h4>' + (as.length ? as.map(function (a) {
      var bt = function (op, t, c) { return '<button class="mx-btn sm ' + (c || 'ghost') + '" data-ask="' + a.id + ':' + op + '">' + L(t) + '</button>'; }, acts = '';
      if (a.status !== 'done' && a.status !== 'no') {
        acts = (a.status === 'pick' ? bt('done', p.side === 'give' ? '🤝 Đã trao xong' : '🤝 Đã nhận xong', 'go') : '') + bt('chat', '💬 Trò chuyện', a.status === 'pick' ? '' : 'go') + (p.phone ? bt(a.phoneOk ? 'unphone' : 'phone', a.phoneOk ? 'Thôi cho xem số' : '📞 Cho xem số') : '') +
          (a.status === 'pick' ? bt('unpick', 'Bỏ chọn') : (p.status === 'open' ? bt('pick', '✅ Chọn người này') : '') + bt('no', 'Từ chối'));
      }
      return '<div class="cn-ask' + (a.status === 'pick' ? ' on' : '') + '"><p data-mxu="' + a.user.id + '">' + X.av(a.user, 34) + ' <b>' + esc(a.user.name) + '</b> <span class="mx-mut mx-small">' + X.ago(a.createdAt) + '</span></p><p>' + esc(a.text) + '</p>' +
        (a.status === 'done' ? '<p><b>' + L('Đã xong 💚') + '</b>' + (p.kind === 'item' ? ' ' + L('🌱 Lại thêm một món không thành rác.') : '') + '</p>' + (p.side === 'need' ? thankHtml(a.id, a.thanks) : a.thanks ? '<div class="mx-note">🙏 ' + esc(a.thanks) + '</div>' : '') : a.status === 'no' ? '<p class="mx-mut">' + L('Đã từ chối') + '</p>' + bt('chat', '💬 Trò chuyện') : '<div class="cn-acts">' + acts + '</div>') + '</div>';
    }).join('') + '<p class="cn-safe">' + L(SAFE) + '</p>' : '<p class="mx-mut">' + L('Chưa có ai nhắn. Chia sẻ tin để nhiều người thấy hơn nhé.') + '</p>');
  }
  async function act(b, p, x) {
    var i = x.dataset.ask.split(':'), op = i[1], a = (p.asks || []).filter(function (y) { return y.id === i[0]; })[0];
    if (op === 'chat' && a.groupId && a.status !== 'no') return X.openGroup(a.groupId);
    if (op === 'phone' && !confirm(L('Cho {x} xem số điện thoại của bạn?', { x: a.user.name }))) return;
    if (op === 'cancel' && !confirm(L('Rút lại lời nhắn này? Cuộc trò chuyện cũng mất.'))) return;
    X.busy(x, true);
    try {
      var r = await A.post('/give/ask/' + i[0], { op: op }); paint(b, r);
      if (op === 'chat') X.openGroup(r.asks.filter(function (y) { return y.id === i[0]; })[0].groupId);
    } catch (e) { err(e); X.busy(x, false); }
  }
  async function own(b, p, x) {
    var o = x.dataset.o;
    try {
      if (o === 'edit') return openForm(p.side, p.kind, p);
      if (o === 'del') { if (!confirm(L('Xóa tin này?'))) return; await A.del('/give/' + p.id); return X.back(); }
      if (o === 'report') { if (!confirm(L('Báo cáo tin này là lừa đảo hoặc không phù hợp?'))) return; await A.post('/give/' + p.id + '/report', {}); toast(L('Đã báo cáo, bạn sẽ không thấy tin này nữa')); return X.back(); }
      paint(b, await A.patch('/give/' + p.id, { status: o }));
    } catch (e) { err(e); }
  }

  /* ------------------------------------------------------------ tin của tôi */
  async function openMine(keep) {
    if (login(function () { openMine(); })) return;
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('📋 Tin của tôi'), id: 'cnmine', keep: keep });
    try {
      var r = await A.get('/give/mine'); if (X.sheetId() !== 'cnmine') return;
      var gave = r.posts.filter(function (p) { return p.side === 'give' && p.asks.some(function (a) { return a.status === 'done'; }); }).concat(r.joined.filter(function (p) { return p.side === 'need' && p.my.status === 'done'; }));
      var sec = function (t, l) { return l.length ? '<h4 class="mx-h4">' + L(t) + '</h4>' + cards(l) : ''; };
      var live = function (s) { return r.posts.filter(function (p) { return p.side === s && gave.indexOf(p) < 0; }); };
      b.innerHTML = (sec('Tôi đang cho', live('give')) + sec('Tôi đang cần', live('need')) + sec('Tôi đã nhắn', r.joined.filter(function (p) { return gave.indexOf(p) < 0; })) +
        (gave.length ? '<h4 class="mx-h4">' + L('💚 Những điều tôi đã cho') + '</h4>' + gave.map(function (p) {
          var th = (p.asks ? p.asks.map(function (a) { return a.thanks; }) : [p.my.thanks]).filter(Boolean);
          return card(p) + th.map(function (t) { return '<div class="cn-th">🙏 ' + esc(t) + '</div>'; }).join('');
        }).join('') : '')) || '<div class="mx-empty">' + L('Chưa có gì ở đây. Bắt đầu bằng một món bạn không dùng nữa nhé.') + '<br><button class="mx-btn sm" data-cn="give">🎁 ' + L('Tôi muốn cho') + '</button></div>';
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }

  X.backTo.cngive = function () { openSide('give', true); };
  X.backTo.cnneed = function () { openSide('need', true); };
  X.backTo.cnpick = openPick;
  X.backTo.cnform = function (x) { var k = x.split('-'); sheet('', { id: 'cnform:' + x, keep: true }); openForm(k[0], k[1]); };
  X.backTo.cnok = X.backTo.cn1 = function (id) { openItem(id, true); };
  X.backTo.cnmine = function () { openMine(true); };
  document.addEventListener('click', function (e) {
    var x = e.target.closest('[data-cho],[data-cn],[data-cn-new],[data-cn-mine],[data-cn-chat],[data-cn-fb],[data-cn-sh]'); if (!x) return;
    var d = x.dataset;
    if (d.cho) return openItem(d.cho);
    if (d.cn) return openSide(d.cn);
    if (d.cnNew) { var k = d.cnNew.split(':'); return openForm(k[0], k[1]); }
    if (d.cnChat) return X.openGroup(d.cnChat);
    if (d.cnFb) return void window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl(SHARE[d.cnFb])), '_blank', 'noopener');
    if (d.cnSh) return void shareAny(SHARE[d.cnSh]);
    openMine();
  });
  window.CHONHAN = { L: L, open: openSide, item: openItem, mine: openMine };

  /* Link ?cho=<id> từ Facebook, Zalo: trang ngoài (index.html) đọc rồi gọi MXH.open('cho', id). Mở thẳng trang Ýkiến thì tự đọc. */
  if (window.top === window) {
    var id = new URLSearchParams(location.search).get('cho');
    if (id && /^[0-9a-f-]{36}$/i.test(id)) setTimeout(function () { openItem(id); }, 300);
  }
})();
