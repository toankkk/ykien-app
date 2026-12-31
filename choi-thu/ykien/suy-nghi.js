/* "Bản đồ suy nghĩ của tôi" và "Người cùng suy nghĩ" (đầu mục Bản thân).
   Máy chủ: /v1/social/think (think.service.ts), bộ câu ở think.data.ts. Trả lời khảo sát của Nhanh và Đúng cũng vào bản đồ này.
   Không chờ máy chủ: câu hỏi có sẵn trong suy-nghi-cau.js, câu trả lời ghi ở máy trước rồi mới gửi, bản đồ tính ngay trên máy.
   Chưa đăng nhập thì câu trả lời ở khóa sn-thu, đăng nhập xong chuyển vào tài khoản. Đã đăng nhập thì câu chưa gửi được nằm ở sn-cho.
   Gợi ý người chỉ có mã của cặp, không có tên hay id: tên chỉ hiện khi hai bên cùng đồng ý. */
(function () {
  var A = window.MXHAPI, Y = window.YK, X = window.MXH;
  if (!A || !Y || !X || !window.SUYNGHI_CAU) return;
  var esc = Y.esc, toast = Y.toast, sheet = X.sheet, TK = 'sn-thu';
  var EN = {
    'Bản đồ suy nghĩ của tôi': 'My mind map', 'Người cùng suy nghĩ': 'People who think like me', 'Trả lời vài câu, gặp người nghĩ giống bạn ở bất cứ đâu.': 'Answer a few questions and meet people who think like you, anywhere.', 'Bình yên': 'Peace', 'Gắn bó': 'Closeness', 'Tự do': 'Freedom', 'Khám phá': 'Discovery', 'Bền bỉ': 'Grit', 'Tử tế': 'Kindness',
    'Bạn cần những khoảng lặng, ở đó mọi thứ tự về đúng chỗ.': 'You need quiet moments, where things fall back into place.',
    'Khi vui hay buồn, bạn tìm về những người thân thiết trước tiên.': 'In joy or sorrow, you turn to the people close to you first.',
    'Bạn muốn được là mình và tự chọn cách sống.': 'You want to be yourself and choose your own way.',
    'Điều mới mẻ làm bạn thấy mình đang sống.': 'New things make you feel alive.',
    'Bạn tin vào lời hứa và vào việc làm tới cùng.': 'You believe in promises and in seeing things through.',
    'Bạn thấy vui khi người khác được nhẹ lòng.': 'You are happy when someone else feels lighter.',
    'Trả lời vài câu về cách sống để thấy mình đang nghiêng về đâu, và bao nhiêu người nghĩ giống bạn.': 'Answer a few questions about life to see where you lean, and how many people think like you.',
    'Bạn nghiêng về {a} và {b}': 'You lean towards {a} and {b}', 'Vẽ từ {n}/{t} câu bạn đã trả lời. Góc nào xa tâm hơn là bạn chọn nhiều hơn.': 'Drawn from {n}/{t} answers. The further from the centre, the more often you chose it.',
    'Còn {n} câu nữa là có bản đồ': '{n} more answers to draw your map', 'Trả lời câu đầu tiên': 'Answer the first question', 'Trả lời tiếp': 'Keep answering', 'Bạn đã trả lời hết {t} câu': 'You have answered all {t} questions', 'Xem bản đồ': 'See my map', 'Câu tiếp theo': 'Next question', 'Bỏ qua câu này': 'Skip this one',
    'Bạn là người đầu tiên trả lời câu này': 'You are the first to answer this', '{a} trong {n} người nghĩ giống bạn': '{a} of {n} people think like you', 'Chưa có ai khác chọn giống bạn, trong {n} người trả lời': 'No one else chose the same yet, out of {n} people', 'bạn chọn': 'your choice',
    'Câu trả lời của tôi ({n})': 'My answers ({n})', 'Bấm vào một câu để đổi ý.': 'Tap a question to change your mind.', 'Bạn đổi ý lúc nào cũng được.': 'You can change your mind any time.',
    '🔒 Câu trả lời lưu trong tài khoản của bạn. Bản đồ chỉ mình bạn xem.': '🔒 Answers are kept in your account. Only you can see the map.', 'Xóa hết câu trả lời': 'Delete all my answers', 'Xóa hết câu trả lời và bản đồ? Gợi ý người cùng suy nghĩ cũng tắt.': 'Delete all answers and the map? Suggestions are turned off too.', 'Đã xóa': 'Deleted',
    'Đăng nhập để lưu câu trả lời và xem bản đồ của bạn.': 'Log in to keep your answers and see your map.', 'Đăng nhập để lưu và xem bản đồ': 'Log in to save and see my map', 'Bạn đã trả lời thử {n} câu.': 'You have tried {n} questions.',
    '⏳ Máy chủ đang thức dậy, chờ khoảng 1 phút. Xong là danh sách tự hiện, bạn cứ để màn này mở.': '⏳ The server is waking up, about 1 minute. The list appears by itself, just keep this open.', 'Đang xem có bao nhiêu người nghĩ giống bạn…': 'Checking how many people think like you…', 'Đã lưu. Khi máy chủ thức dậy, số người nghĩ giống bạn sẽ hiện ở đây.': 'Saved. When the server wakes up, you will see here how many think like you.',
    'Còn {n} câu nữa là tìm được người nghĩ giống bạn': '{n} more answers to find people who think like you', 'Xem người nghĩ giống bạn': 'See people who think like you',
    '{n} câu': '{n} questions', 'Khảo sát đang mở': 'Open surveys',
    'Thông tin của tôi': 'My details',
    'Loại khảo sát': 'Type of survey',
    'Tất cả': 'All',
    'STT': 'No.',
    'Loại': 'Type',
    'Khu vực': 'Area',
    'Tuổi': 'Age',
    'Nghề nghiệp': 'Job',
    'Mọi nơi': 'Anywhere',
    'Mọi tuổi': 'Any age',
    'Mọi nghề': 'Any job',
    '✓ hợp với bạn, ✕ không hợp. Ô chưa có dấu: bấm vào để xác nhận.': '✓ fits you, ✕ does not fit. No mark yet: tap to confirm.',
    'Chưa có khảo sát loại này.': 'No surveys of this type yet.',
    'Bạn đã trả lời hết khảo sát đang mở. Bạn tạo một khảo sát nhé.': 'You have answered every open survey. Why not create one?',
    'Đang tải…': 'Loading…', 'Thử lại': 'Retry', 'Có lỗi, bạn thử lại nhé': 'Something went wrong, please try again',
    'Trả lời thêm {n} câu nữa để tìm được người nghĩ giống bạn.': 'Answer {n} more to find people who think like you.',
    'Gặp người có cách sống giống bạn, ở bất cứ đâu': 'Meet people who see life the way you do, anywhere', 'Bật lên thì bạn và người nghĩ giống bạn được giới thiệu cho nhau, chưa hiện tên.': 'Turn this on and you are introduced to each other, without names.',
    'Người được giới thiệu thấy: số câu giống nhau, vài câu trả lời của bạn (cả câu khảo sát của Nhanh và Đúng), và lời giới thiệu bạn viết.': 'They see: how many answers match, a few of your answers (including Nhanh và Đúng polls), and the line you write.',
    'Họ không thấy tên, ảnh, số điện thoại của bạn.': 'They do not see your name, photo or phone number.', 'Hai bên cùng đồng ý thì mới hiện tên và mở trò chuyện.': 'Names and chat open only when you both agree.', 'Tắt lúc nào cũng được.': 'You can turn it off any time.',
    'Một câu về bạn (không bắt buộc)': 'One line about you (optional)', 'Ví dụ: Thích đi bộ sáng sớm và nói chuyện chậm': 'e.g. I like early walks and slow talks', 'Tôi từ 18 tuổi trở lên': 'I am 18 or older', 'Bật và tìm người': 'Turn on and look', 'Bạn xác nhận từ 18 tuổi trước nhé': 'Please confirm you are 18 or older',
    'Đang ngỏ lời với bạn': 'Would like to talk with you', 'Đang trò chuyện': 'Talking with', 'Nghĩ giống bạn': 'Thinks like you', 'Đã ngỏ lời, đang chờ': 'Asked, waiting',
    'Chưa có ai đủ giống bạn. Khi có người hợp, app báo bạn ngay.': 'No close match yet. We will tell you as soon as there is one.', 'Trả lời thêm câu để dễ tìm thấy nhau hơn.': 'More answers make it easier to find each other.', 'Rủ bạn bè cùng trả lời': 'Invite friends to answer',
    'Giống bạn {a}/{n} câu': '{a} of {n} answers match', 'nghiêng về {a} và {b}': 'leans towards {a} and {b}', 'Cùng chọn': 'You both chose', 'Nghĩ khác bạn': 'Sees it differently', 'người ấy chọn “{x}”': 'they chose “{x}”',
    'Ngỏ lời trò chuyện': 'Ask to talk', 'Bỏ qua': 'Skip', 'Đồng ý trò chuyện': 'Agree to talk', 'Từ chối': 'Decline', 'Báo cáo': 'Report', '💬 Vào trò chuyện': '💬 Open chat', 'Gửi lời ngỏ': 'Send', 'Thôi': 'Cancel', 'Viết một câu chào': 'Write a greeting',
    'Chào bạn, mình cũng chọn “{x}” ở câu “{q}”. Bạn kể thêm được không?': 'Hi, I also chose “{x}” for “{q}”. Would you tell me more?', 'Đã gửi. Người ấy đồng ý thì app báo bạn.': 'Sent. We will tell you if they agree.', 'Đồng ý thì hai bên thấy tên nhau.': 'If you agree, you will see each other’s names.', 'Báo cáo người này? Hai bạn sẽ không thấy nhau nữa.': 'Report this person? You will not see each other again.', 'Đã báo cáo': 'Reported',
    '🛡️ Đừng gửi tiền hay giấy tờ cho người mới quen. Nếu hẹn gặp, chọn nơi đông người và nói cho người trong gia đình biết.': '🛡️ Never send money or documents to someone you just met. If you meet, choose a public place and tell your family.',
    'Lời giới thiệu và cài đặt': 'My line and settings', 'Lưu': 'Save', 'Đã lưu': 'Saved', 'Tắt, đừng giới thiệu tôi nữa': 'Turn off, stop introducing me', 'Đã tắt. Không ai được giới thiệu với bạn nữa.': 'Turned off. No one will be introduced to you.', 'Mục này đang tạm khóa vì nhiều người đã báo cáo.': 'This is locked because several people reported you.',
    '{n} người muốn trò chuyện': '{n} want to talk', 'Đang chờ ý kiến của bạn': 'Waiting for your opinion', '{n} người đã trả lời': '{n} people answered', 'Chưa ai trả lời': 'No answers yet', 'Mọi người nghĩ gì?': 'What do people think?', 'Câu hỏi thật, người thật trả lời. Xem bao nhiêu người nghĩ giống bạn': 'Real questions, real people. See how many think like you',
    'Mình đang vẽ bản đồ suy nghĩ trên Zoyume. Bạn trả lời thử xem hai đứa mình nghĩ giống nhau tới đâu nhé:': 'I am drawing my mind map on Zoyume. Try it and see how alike we think:', 'Đã chép link, bạn dán vào Zalo nhé': 'Link copied, paste it anywhere'
  };
  var AX = {
    y: ['Bình yên', 'Bạn cần những khoảng lặng, ở đó mọi thứ tự về đúng chỗ.'], g: ['Gắn bó', 'Khi vui hay buồn, bạn tìm về những người thân thiết trước tiên.'], t: ['Tử tế', 'Bạn thấy vui khi người khác được nhẹ lòng.'],
    k: ['Khám phá', 'Điều mới mẻ làm bạn thấy mình đang sống.'], d: ['Tự do', 'Bạn muốn được là mình và tự chọn cách sống.'], b: ['Bền bỉ', 'Bạn tin vào lời hứa và vào việc làm tới cùng.']
  };
  var ORDER = ['y', 'g', 't', 'k', 'd', 'b'], DRAW = 5;
  function lang() { return Y.S && Y.S.lang && Y.S.lang !== 'vi' ? 'en' : 'vi'; }
  function L(s, p) { var r = lang() === 'en' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function err(e) { toast((e && e.message) || L('Có lỗi, bạn thử lại nhé')); }
  function tq(q) { return lang() === 'en' ? NGU.x(q.en[0]) : q.q; }
  function to(q, i) { return lang() === 'en' ? NGU.x(q.en[1][i - 1]) : q.opts[i - 1]; }
  function qOf(id) { return D.qs.filter(function (q) { return q.id === id; })[0]; }

  /* ------------------------------------------------------------ dữ liệu */
  var QS = window.SUYNGHI_CAU, WK = 'sn-cho', CK = 'mxh-c:sn', NEED = 10; /* khóa mxh-c: tự xóa khi đăng xuất */
  var D, at = 0, gen = 0, known = false, syncing = null, sending = null, retry = 0, retryT = 0, goal = false, view = null;
  var recent = {}; /* câu trả lời trong lúc đang tải, để bản tải về (cũ hơn) không ghi đè */
  function guest() { return !A.token(); }
  function uid() { var u = A.user(); return A.token() && u ? u.id : ''; }
  function read(k) { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  /* Câu chưa gửi được, chỉ của đúng tài khoản này */
  function waits() { var w = read(WK); return w.u === uid() && w.p ? w.p : {}; }
  function setWaits(p) { if (Object.keys(p).length) write(WK, { u: uid(), p: p }); else localStorage.removeItem(WK); }
  function scores() {
    var got = {}, could = {}, out = {};
    D.qs.forEach(function (q) { if (!q.pick || !q.axis) return; ORDER.forEach(function (a) { if (q.axis.indexOf(a) >= 0) could[a] = (could[a] || 0) + 1; }); var a = q.axis[q.pick - 1]; got[a] = (got[a] || 0) + 1; });
    ORDER.forEach(function (a) { out[a] = could[a] ? Math.round((got[a] || 0) / could[a] * 100) : 0; });
    return out;
  }
  function count() { D.answered = D.qs.filter(function (q) { return q.pick; }).length; D.axes = scores(); }
  /* Ghép: bộ câu trong app, thêm dữ liệu máy chủ (hoặc bản lưu lần trước), thêm câu trả lời còn ở máy này */
  function build(d) {
    var by = {}; ((d && d.qs) || []).forEach(function (q) { by[q.id] = q; });
    var ax = {}; QS.forEach(function (q) { ax[q.id] = q.axis; });
    var src = d && d.qs && d.qs.length > QS.length ? d.qs : QS, t = read(TK), w = guest() ? {} : Object.assign({}, recent, waits()), was = {};
    if (D) D.qs.forEach(function (q) { was[q.id] = q; });
    D = { need: (d && d.need) || NEED, open: !!(d && d.open), banned: !!(d && d.banned), waiting: (d && d.waiting) || 0 };
    D.qs = src.map(function (q) {
      var o = by[q.id] || {}, pick = w[q.id] || o.pick || t[q.id] || 0;
      return { id: q.id, q: q.q, opts: q.opts, en: q.en, axis: ax[q.id], pick: pick, counts: guest() || pick === o.pick ? o.counts : w[q.id] && was[q.id] && was[q.id].pick === pick ? was[q.id].counts : undefined };
    });
    count();
  }
  function fromCache() { var c = guest() ? {} : read(CK); known = !guest() && c.u === uid(); build(known ? c.d : null); at = 0; }
  function keepCache() { if (known && !guest()) write(CK, { u: uid(), d: { need: D.need, open: D.open, banned: D.banned, waiting: D.waiting, qs: D.qs.map(function (q) { return { id: q.id, pick: q.pick, counts: q.counts }; }) } }); }
  /* Số người chọn từng phương án, tính cả mình. Chưa hỏi được máy chủ thì chưa có */
  function tally(q) { return q.counts && (guest() ? q.counts.map(function (c, i) { return c + (q.pick === i + 1 ? 1 : 0); }) : q.counts); }

  /* Gửi lần lượt các câu còn ở máy. Bị từ chối hẳn thì bỏ câu đó, máy chủ chưa dậy thì để lần sau */
  function send() {
    if (sending) return sending;
    var g = gen, p = sending = (async function () {
      for (var id; g === gen && !guest() && (id = Object.keys(waits())[0]);) {
        var pick = waits()[id], r = null;
        try { r = await A.post('/think/answer', { id: id, pick: pick }); } catch (e) { if (!(e.status >= 400 && e.status < 500 && e.status !== 429)) throw e; }
        if (g !== gen) return;
        var w = waits(), q = qOf(id); if (w[id] === pick) { delete w[id]; setWaits(w); }
        if (r && q && q.pick === pick) q.counts = r.counts;
      }
      keepCache();
    })().finally(function () { if (sending === p) sending = null; });
    return p;
  }
  function sync(force) {
    if (!force && at && Date.now() - at < 60000 && (guest() || !Object.keys(waits()).length)) return Promise.resolve();
    if (syncing) return syncing;
    var g = gen, p = syncing = (async function () {
      var d;
      if (guest()) d = await A.get('/think/open');
      else {
        var t = read(TK), ks = Object.keys(t);
        if (ks.length) { await A.post('/think/merge', { picks: ks.map(function (k) { return { id: k, pick: t[k] }; }) }); if (g !== gen) return; localStorage.removeItem(TK); }
        await send(); if (g !== gen) return;
        recent = {}; d = await A.get('/think');
      }
      if (g !== gen) return;
      known = true; build(d); at = Date.now(); retry = 0; keepCache(); fresh();
    })().finally(function () { if (syncing === p) syncing = null; });
    return p;
  }
  /* Tải ngầm, máy chủ đang ngủ thì tự thử lại, thưa dần */
  function quiet(force) {
    sync(force).catch(function () { if (retry < 10) { clearTimeout(retryT); retryT = setTimeout(quiet, 4000 * ++retry); } });
  }
  addEventListener('online', function () { retry = 0; quiet(); });
  /* Màn đang mở tự vẽ lại phần đổi khi có dữ liệu mới */
  function fresh() { drawCard(); if (view && view.id === X.sheetId() && view.fresh) view.fresh(); }
  function later(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  A.on(function () { gen++; syncing = sending = null; retry = 0; P = null; view = null; recent = {}; D = null; fromCache(); paintCard(); });

  /* ------------------------------------------------------------ hình bản đồ */
  function radar(ax, size) {
    var max = Math.max.apply(null, ORDER.map(function (k) { return ax[k]; }).concat(1)), R = 92;
    var pt = function (i, r) { var a = Math.PI * 2 * i / 6 - Math.PI / 2; return [(Math.cos(a) * r).toFixed(1), (Math.sin(a) * r).toFixed(1)]; };
    var ring = function (r) { return '<polygon points="' + ORDER.map(function (_, i) { return pt(i, r).join(); }).join(' ') + '" fill="none" stroke="var(--line)" stroke-width="1.2"/>'; };
    /* Hướng chọn nhiều nhất chạm vòng ngoài, tâm để trống một chút cho dễ nhìn */
    var pts = ORDER.map(function (k, i) { return pt(i, 10 + (R - 10) * ax[k] / max); });
    return '<svg class="sn-map" viewBox="-172 -122 344 244" style="max-width:' + size + 'px" role="img" aria-label="' + esc(ORDER.map(function (k) { return L(AX[k][0]) + ' ' + ax[k] + '%'; }).join(', ')) + '">' + ring(R) + ring(R * 2 / 3) + ring(R / 3) +
      ORDER.map(function (_, i) { var p = pt(i, R); return '<line x2="' + p[0] + '" y2="' + p[1] + '" stroke="var(--line)" stroke-width="1.2"/>'; }).join('') +
      '<polygon points="' + pts.map(function (p) { return p.join(); }).join(' ') + '" fill="var(--sn)" fill-opacity=".22" stroke="var(--sn)" stroke-width="2.5" stroke-linejoin="round"/>' + pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="var(--sn)" stroke="var(--bg)" stroke-width="2"/>'; }).join('') +
      ORDER.map(function (k, i) { var p = pt(i, R + 14), c = Math.abs(p[0]) < 5; return '<text x="' + p[0] + '" y="' + (c ? (i ? +p[1] + 10 : p[1]) : +p[1] + 5) + '" text-anchor="' + (c ? 'middle' : p[0] > 0 ? 'start' : 'end') + '" font-size="14" font-weight="700" fill="var(--ink)">' + L(AX[k][0]) + '</text>'; }).join('') + '</svg>';
  }
  function top2(ax) { return ORDER.slice().sort(function (a, b) { return ax[b] - ax[a]; }).slice(0, 2); }
  function ttl(ax) { var t = top2(ax); return L('Bạn nghiêng về {a} và {b}', { a: '<b>' + L(AX[t[0]][0]) + '</b>', b: '<b>' + L(AX[t[1]][0]) + '</b>' }); }
  function left() { return D.qs.filter(function (q) { return !q.pick; }); }

  /* ------------------------------------------------------------ thẻ ở đầu mục Bản thân */
  function cardHtml() {
    var h = '<h2>🧭 ' + L('Bản đồ suy nghĩ của tôi') + '</h2>', n = D.answered;
    if (!guest() && n >= DRAW) h += radar(D.axes, 300) + '<p class="sn-c">' + ttl(D.axes) + '</p>';
    else h += '<p class="mut" style="margin:0 0 10px">' + L(n ? 'Còn {n} câu nữa là có bản đồ' : 'Trả lời vài câu về cách sống để thấy mình đang nghiêng về đâu, và bao nhiêu người nghĩ giống bạn.', { n: Math.max(1, DRAW - n) }) + '</p>';
    return h + '<div class="sn-two">' + (!guest() && n >= DRAW ? '<button class="mx-btn" data-sn="map">' + L('Xem bản đồ') + '</button>' : '<button class="mx-btn" data-sn="q">' + L(n ? 'Trả lời tiếp' : 'Trả lời câu đầu tiên') + '</button>') +
      '<button class="mx-btn ghost" data-sn="people">💭 ' + L('Người cùng suy nghĩ') + '</button></div>' + (D.waiting ? '<button class="mx-lnk" data-sn="people">👋 ' + L('{n} người muốn trò chuyện', { n: D.waiting }) + '</button>' : '');
  }
  function drawCard() { var el = $('#snCard'); if (el) el.innerHTML = cardHtml(); }
  function paintCard() { if (!$('#snCard')) return; drawCard(); quiet(); }
  var _self = Y.V.self;
  Y.V.self = function () { setTimeout(paintCard, 0); return _self().replace(/(<p class="sfq">[\s\S]*?<\/p>)/, function (m) { return m + '<section class="sfbox sn-card" id="snCard"></section>'; }); };
  /* Khảo sát thật nằm ở trang ngoài (hoi-dap.js) */
  function outer() { try { return window.parent !== window && window.parent.HOIDAP && window.parent.HOIDAP.fromYk ? window.parent.HOIDAP : null; } catch (e) { return null; } }
  /* to: '' danh sách, 'tao' đặt câu hỏi, hoặc id một câu. Mở Zoyume riêng (không có trang ngoài) thì sang trang ngoài */
  function poll(to) { var o = outer(); ks.at = 0; if (o) o.fromYk(to); else location.href = '../index.html?cau=' + (to || 'ds'); }
  /* Màn Khảo sát (MH-97): bảng khảo sát đang mở. Năm cột do người dùng chốt 30/12/2026: số thứ tự, loại, khu vực, lứa tuổi, nghề nghiệp.
     Chưa đăng nhập cũng xem được bảng (ask/board). Đăng nhập rồi thì mỗi ô có dấu hợp hay không với thông tin đã xác nhận. */
  var K = window.KSAT, ks = { l: null, cat: '', page: 0, more: false, at: 0, who: '', n: 0, bad: '' };
  function ksRow(x, i) {
    var n = x.need || {}, f = x.fit || {}, c = function (k, v, any) { var w = f[k]; return '<td class="' + (v ? w || 'co' : 'moi') + '">' + (v ? (w === 'ok' ? '✓ ' : w === 'no' ? '✕ ' : '') + esc(v) : any) + '</td>'; };
    return '<tbody data-sn="poll" data-v="' + esc(x.id) + '"><tr><th scope="rowgroup" rowspan="2">' + (i + 1) + '</th><td colspan="4" class="q"><button data-sn="poll" data-v="' + esc(x.id) + '" translate="no">' + esc(x.q) + '</button><small><span translate="no">' + esc(x.by) + '</span> · ' + (x.n > 1 ? L('{n} câu', { n: x.n }) + ' · ' : '') + (x.tries ? L('{n} người đã trả lời', { n: x.tries }) : L('Chưa ai trả lời')) + '</small></td></tr>' +
      '<tr class="m"><td>' + esc(K.cat(x.cat)) + '</td>' + c('area', n.area && K.area(n.area), L('Mọi nơi')) + c('ages', n.ages && K.ages(n.ages).replace(/-/g, '\u2011'), L('Mọi tuổi')) + c('jobs', n.jobs && K.jobs(n.jobs), L('Mọi nghề')) + '</tr></tbody>';
  }
  function ksDraw() {
    var el = $('#ksBang'); if (!el || !K) return;
    var l = ks.l, sc = $('.ks-loc', el), sx = sc ? sc.scrollLeft : 0;
    el.innerHTML = '<div class="ks-dau"><h2>' + L('Khảo sát đang mở') + '</h2>' + (A.token() ? '<button class="mx-lnk" data-sn="ksme">' + L('Thông tin của tôi') + '</button>' : '') + '</div>' +
      '<div class="ks-loc" role="group" aria-label="' + esc(L('Loại khảo sát')) + '">' + [''].concat(K.CATS).map(function (k) { return '<button data-sn="kscat" data-v="' + k + '" aria-pressed="' + (ks.cat === k) + '">' + esc(k ? K.cat(k) : L('Tất cả')) + '</button>'; }).join('') + '</div>' +
      (l && l.length ? '<table><thead><tr><th scope="col">' + L('STT') + '</th><th scope="col">' + L('Loại') + '</th><th scope="col">' + L('Khu vực') + '</th><th scope="col">' + L('Tuổi') + '</th><th scope="col">' + L('Nghề nghiệp') + '</th></tr></thead>' + l.map(ksRow).join('') + '</table>' +
        (l.some(function (x) { return x.fit; }) ? '<p class="mut">' + L('✓ hợp với bạn, ✕ không hợp. Ô chưa có dấu: bấm vào để xác nhận.') + '</p>' : '') + (ks.more ? '<button class="mx-btn ghost" data-sn="ksmore">' + L('Xem thêm') + '</button>' : '')
        : '<p class="mut">' + (ks.bad ? esc(ks.bad) + ' <button class="mx-lnk" data-sn="kscat" data-v="' + ks.cat + '">' + L('Thử lại') + '</button>' : !l ? L('Đang tải…') : L(ks.cat ? 'Chưa có khảo sát loại này.' : 'Bạn đã trả lời hết khảo sát đang mở. Bạn tạo một khảo sát nhé.')) + '</p>');
    sc = $('.ks-loc', el); if (sc) sc.scrollLeft = sx;
  }
  function ksLoad(add) {
    var who = A.token() ? 'u' : ''; if (who !== ks.who) { ks.l = null; ks.at = 0; ks.who = who; }
    ksDraw(); if (!add && ks.l && Date.now() - ks.at < 15000) return;
    var my = ++ks.n, page = add ? ks.page + 1 : 0, q = 'page=' + page + (ks.cat ? '&cat=' + ks.cat : '');
    A.req('GET', '/../ask' + (who ? '?kind=hoi&tab=new&level=0&' + q : '/board?l=' + NGU.get() + '&' + q)).then(function (r) {
      if (my !== ks.n) return; var has = {}; (add && ks.l || []).forEach(function (x) { has[x.id] = 1; });
      ks.l = (add && ks.l || []).concat((r.items || []).filter(function (x) { return !has[x.id]; })); ks.more = r.more; ks.page = page; ks.at = Date.now(); ks.bad = ''; ksDraw();
    }, function (e) { if (my !== ks.n) return; ks.at = 0; if (!ks.l) ks.bad = e.message; ksDraw(); });
  }
  var _hoi = Y.V.hoi;
  if (_hoi) Y.V.hoi = function () { setTimeout(function () { ksLoad(); }, 0); return _hoi(); };

  /* Thế giới rộng lớn (MH-109): hai mục có người thật */
  var _tg = Y.V.thegioi;
  if (_tg) Y.V.thegioi = function () {
    var card = function (c, k, ic, b, s) { return '<button class="tgcard ' + c + '" data-sn="' + k + '"><span>' + ic + '</span><div><b>' + L(b) + '</b><small>' + L(s) + '</small></div></button>'; };
    return _tg().replace('<!--sn-->', card('c1', 'people', '💭', 'Người cùng suy nghĩ', 'Trả lời vài câu, gặp người nghĩ giống bạn ở bất cứ đâu.') + (outer() ? card('c2', 'poll', '📊', 'Mọi người nghĩ gì?', 'Câu hỏi thật, người thật trả lời. Xem bao nhiêu người nghĩ giống bạn') : ''));
  };

  /* ------------------------------------------------------------ màn bản đồ */
  function screen(id, title, keep) { view = { id: id }; return sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L(title), id: id, keep: keep || X.sheetId() === id }); }
  /* Chỉ chờ (tối đa hơn 1 giây) khi đăng nhập trên máy mới, chưa biết người này đã trả lời câu nào */
  async function open(id, title, keep, force, paint) {
    var b = screen(id, title, keep), v = view;
    quiet(force);
    if (!known && !guest()) await Promise.race([sync().catch(function () { }), later(1200)]);
    if (view === v && X.sheetId() === id) paint(b, v);
  }
  function openMap(keep) {
    goal = false;
    return open('snmap', 'Bản đồ suy nghĩ của tôi', keep, true, function paint(b, v) {
      var old = b.querySelector('.sn-my'), was = old && old.open;
      var n = D.answered, t = D.qs.length, l = left().length, h = '';
      if (guest()) h = '<p>' + L('Bạn đã trả lời thử {n} câu.', { n: n }) + '</p><button class="mx-btn sn-w" data-sn="login">' + L('Đăng nhập để lưu và xem bản đồ') + '</button>';
      else if (n >= DRAW) h = radar(D.axes, 420) + '<p class="sn-c sn-big">' + ttl(D.axes) + '</p>' + top2(D.axes).map(function (k) { return '<p class="sn-say"><b>' + L(AX[k][0]) + '.</b> ' + L(AX[k][1]) + '</p>'; }).join('') + '<p class="mx-mut mx-small">' + L('Vẽ từ {n}/{t} câu bạn đã trả lời. Góc nào xa tâm hơn là bạn chọn nhiều hơn.', { n: n, t: t }) + '</p>';
      else h = '<p>' + L(n ? 'Còn {n} câu nữa là có bản đồ' : 'Trả lời vài câu về cách sống để thấy mình đang nghiêng về đâu, và bao nhiêu người nghĩ giống bạn.', { n: DRAW - n }) + '</p>';
      h += (l ? '<button class="mx-btn sn-w' + (guest() ? ' ghost' : '') + '" data-sn="q">' + L(n ? 'Trả lời tiếp' : 'Trả lời câu đầu tiên') + '</button>' : '<p class="mx-mut">' + L('Bạn đã trả lời hết {t} câu', { t: t }) + '</p>') + (guest() ? '' : '<button class="mx-btn ghost sn-w" data-sn="people">💭 ' + L('Người cùng suy nghĩ') + '</button>');
      if (n) h += '<details class="sn-my"><summary>' + L('Câu trả lời của tôi ({n})', { n: n }) + '</summary><p class="mx-mut mx-small">' + L('Bấm vào một câu để đổi ý.') + '</p>' + D.qs.filter(function (q) { return q.pick; }).map(function (q) { return '<button class="sn-row" data-sn-q="' + q.id + '"><small>' + esc(tq(q)) + '</small><b>' + esc(to(q, q.pick)) + '</b></button>'; }).join('') + '</details>';
      b.innerHTML = h + (guest() ? '' : '<p class="mx-mut mx-small">' + L('🔒 Câu trả lời lưu trong tài khoản của bạn. Bản đồ chỉ mình bạn xem.') + '</p>' + (n ? '<button class="mx-lnk danger" data-sn="reset">' + L('Xóa hết câu trả lời') + '</button>' : ''));
      var my = $('.sn-my', b); if (my && was) my.open = true;
      v.fresh = function () { paint(b, v); };
    });
  }

  /* ------------------------------------------------------------ trả lời một câu */
  var skipped = {};
  function openQ(id, keep) {
    return open('snq', goal ? 'Người cùng suy nghĩ' : 'Bản đồ suy nghĩ của tôi', keep, false, function (b, v) {
      var l = left(), q = id ? qOf(id) : l.filter(function (x) { return !skipped[x.id]; })[0];
      if (!q && l.length) { skipped = {}; q = l[0]; }
      if (!q) return openMap(true);
      ask(b, q, v);
    });
  }
  function bar() { return '<div class="sn-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + D.qs.length + '" aria-valuenow="' + D.answered + '"><i style="width:' + D.answered / D.qs.length * 100 + '%"></i></div>'; }
  function ask(b, q, v) {
    var was = q.pick, need = D.need - D.answered;
    b.innerHTML = bar() + (goal && need > 0 ? '<p class="mx-mut sn-goal">💭 ' + L('Trả lời thêm {n} câu nữa để tìm được người nghĩ giống bạn.', { n: need }) + '</p>' : '') + '<h3 class="sn-q">' + esc(tq(q)) + '</h3><div class="sn-os">' + q.opts.map(function (_, i) { return '<button class="sn-o' + (was === i + 1 ? ' on' : '') + '" data-i="' + (i + 1) + '">' + esc(to(q, i + 1)) + '</button>'; }).join('') + '</div><div id="snR">' + (was ? '' : '<button class="mx-lnk" id="snSkip">' + L('Bỏ qua câu này') + '</button>') + '</div><div id="snFr"></div>';
    if (goal && !guest()) friendsBelow(v);
    var sk = $('#snSkip', b); if (sk) sk.onclick = function () { skipped[q.id] = 1; openQ('', true); };
    b.querySelectorAll('.sn-o').forEach(function (x) {
      x.onclick = async function () {
        b.querySelectorAll('.sn-o').forEach(function (y) { y.disabled = true; y.classList.toggle('on', y === x); });
        var id = q.id, i = +x.dataset.i, go = save(id, i);
        /* Máy chủ đang thức thì trả lời trong nháy mắt, chờ chút để hiện luôn một lần */
        if (go) await Promise.race([go, later(700)]);
        if (view !== v || X.sheetId() !== 'snq') return;
        result(b, id);
        v.fresh = function () { counts(b, id); };
        if (!tally(qOf(id))) setTimeout(function () { if (view === v) { v.slow = true; counts(b, id); } }, 3500);
      };
    });
  }
  /* Ghi ở máy trước, gửi sau. Trả về lời hứa gửi xong (không báo lỗi), hoặc null nếu không phải gửi */
  function save(id, i) {
    var q = qOf(id);
    if (guest()) { var t = read(TK); t[id] = i; write(TK, t); q.pick = i; count(); return null; }
    var w = waits(); w[id] = recent[id] = i; setWaits(w);
    q.pick = i; q.counts = undefined; count(); keepCache();
    return send().then(fresh, function () { quiet(); });
  }
  function say(q) {
    var c = tally(q); if (!c) return L(view && view.slow ? 'Đã lưu. Khi máy chủ thức dậy, số người nghĩ giống bạn sẽ hiện ở đây.' : 'Đang xem có bao nhiêu người nghĩ giống bạn…');
    var tot = c.reduce(function (a, n) { return a + n; }, 0), same = c[q.pick - 1] - 1;
    return tot <= 1 ? L('Bạn là người đầu tiên trả lời câu này') : same ? L('{a} trong {n} người nghĩ giống bạn', { a: same, n: tot - 1 }) : L('Chưa có ai khác chọn giống bạn, trong {n} người trả lời', { n: tot - 1 });
  }
  /* Phần con số: vẽ lại riêng khi máy chủ trả lời, không động tới các nút bên dưới */
  function counts(b, id) {
    var q = qOf(id), c = q && tally(q), tot = c ? c.reduce(function (a, n) { return a + n; }, 0) : 0, el = $('.sn-same', b); if (!el || !q.pick) return;
    el.textContent = say(q); el.classList.toggle('wait', !c);
    $('.sn-os', b).innerHTML = q.opts.map(function (_, i) { var p = c ? Math.round(c[i] / (tot || 1) * 100) : 0; return '<div class="sn-b' + (q.pick === i + 1 ? ' me' : '') + '"><i style="width:' + p + '%"></i><span>' + esc(to(q, i + 1)) + (q.pick === i + 1 ? ' <small>(' + L('bạn chọn') + ')</small>' : '') + '</span>' + (c ? '<b>' + p + '%</b>' : '') + '</div>'; }).join('');
  }
  function result(b, id) {
    var more = left().length, n = D.answered, ready = n >= DRAW, need = D.need - n, g = $('.sn-goal', b);
    $('.sn-bar', b).outerHTML = bar(); if (g) g.remove();
    $('.sn-os', b).insertAdjacentHTML('beforebegin', '<p class="sn-same" role="status"></p>');
    counts(b, id);
    var btn = function (k, t, main) { return '<button class="mx-btn sn-w' + (main ? '' : ' ghost') + '" data-sn="' + k + '">' + t + '</button>'; }, met = goal && need <= 0;
    $('#snR', b).innerHTML = (met ? btn('people', '💭 ' + L('Xem người nghĩ giống bạn'), true) : '') + (more ? btn('q', L('Câu tiếp theo'), !met) : '') +
      (goal && need > 0 ? '<p class="mx-mut sn-c">' + L('Còn {n} câu nữa là tìm được người nghĩ giống bạn', { n: need }) + '</p>' : ready ? btn('map', '🧭 ' + L('Xem bản đồ'), !more && !met) : '<p class="mx-mut sn-c">' + L('Còn {n} câu nữa là có bản đồ', { n: DRAW - n }) + '</p>') + '<p class="mx-mut mx-small sn-c">' + L('Bạn đổi ý lúc nào cũng được.') + '</p>';
    var f = $('#snR .mx-btn', b); if (f) f.focus({ preventScroll: true });
    drawCard();
  }

  /* ------------------------------------------------------------ người cùng suy nghĩ */
  var pend = null, P = null;
  function login(then) { if (A.token()) return false; pend = then; X.needLogin(L('Đăng nhập để lưu câu trả lời và xem bản đồ của bạn.')); return true; }
  A.on(function () {
    if (!A.token() || !pend) return;
    var go = pend, n = 0; pend = null;
    var t = setInterval(function () { if (n++ > 600) return clearInterval(t); if (n < 3 || X.sheetId()) return; clearInterval(t); go(); }, 400);
  });
  function introForm(set) {
    return '<label class="mx-lbl" for="snIntro">' + L('Một câu về bạn (không bắt buộc)') + '</label><input id="snIntro" class="sn-in" maxlength="140" autocomplete="off" placeholder="' + esc(L('Ví dụ: Thích đi bộ sáng sớm và nói chuyện chậm')) + '" value="' + esc(set.intro || '') + '">';
  }
  function friends() {
    return P.friends.length ? '<h4 class="mx-h4">' + L('Đang trò chuyện') + '</h4>' + P.friends.map(function (f) { return '<div class="sn-f">' + X.av(f.user, 40) + '<b>' + esc(f.user.name) + '</b><button class="mx-btn sm" data-sn-chat="' + f.groupId + '">' + L('💬 Vào trò chuyện') + '</button><button class="mx-lnk" data-sn-act="' + f.id + ':report">' + L('Báo cáo') + '</button></div>'; }).join('') : '';
  }
  /* Người đã xóa câu trả lời vẫn thấy những ai đang trò chuyện ở dưới câu hỏi */
  function friendsBelow(v) {
    var put = function () { var e = $('#snFr'); if (view === v && e && P) e.innerHTML = friends(); };
    if (P) return put();
    A.get('/think/people').then(function (r) { P = r; put(); }, function () { });
  }
  /* Máy chủ đang ngủ thì hỏi lại tới khi nó dậy, miễn là màn này còn mở (tối đa 3 phút) */
  async function loadPeople(v) {
    for (var t0 = Date.now(); ;) {
      try { await sync(); return await A.get('/think/people'); } catch (e) {
        if (view !== v || X.sheetId() !== v.id) return null;
        if (!(e.net || e.status >= 500) || Date.now() - t0 > 180000) throw e;
        await later(3000);
      }
    }
  }
  async function openPeople(keep) {
    /* Chưa đủ câu thì hỏi luôn, không bắt đăng nhập hay chờ máy chủ */
    if (D.answered < D.need && !D.banned) {
      if (!known && !guest()) { var b0 = screen('snq', 'Người cùng suy nghĩ', keep), v0 = view; await Promise.race([sync().catch(function () { }), later(1200)]); if (view !== v0 || X.sheetId() !== 'snq') return; keep = true; }
      if (D.answered < D.need && !D.banned) { goal = true; return openQ('', keep); }
    }
    if (login(function () { openPeople(); })) return;
    var b = screen('snpeople', 'Người cùng suy nghĩ', keep), v = view, on = function () { return view === v && X.sheetId() === 'snpeople'; };
    var slow = setTimeout(function () { if (on()) b.innerHTML = '<div class="mx-empty">' + L('⏳ Máy chủ đang thức dậy, chờ khoảng 1 phút. Xong là danh sách tự hiện, bạn cứ để màn này mở.') + (left().length ? '<br><button class="mx-btn sm" data-sn="q">' + L('Trả lời tiếp') + '</button>' : '') + '</div>'; }, 2500);
    try { var r = await loadPeople(v); clearTimeout(slow); if (r) P = r; if (r && on()) people(b); }
    catch (e) { clearTimeout(slow); if (on()) { b.innerHTML = '<div class="mx-empty">' + esc(e.message) + '<br><button class="mx-btn sm" id="snRe">' + L('Thử lại') + '</button></div>'; $('#snRe', b).onclick = function () { openPeople(true); }; } }
  }
  function people(b) {
      D.open = P.open; D.waiting = P.asks.length; keepCache(); drawCard();
      var fr = friends();
      if (D.banned) { b.innerHTML = '<div class="mx-empty">' + L('Mục này đang tạm khóa vì nhiều người đã báo cáo.') + '</div>' + fr; return; }
      if (D.answered < D.need) return void openPeople(true);
      if (!P.open) {
        b.innerHTML = '<p class="sn-big">' + L('Gặp người có cách sống giống bạn, ở bất cứ đâu') + '</p><p>' + L('Bật lên thì bạn và người nghĩ giống bạn được giới thiệu cho nhau, chưa hiện tên.') + '</p><ul class="sn-ul"><li>' + L('Người được giới thiệu thấy: số câu giống nhau, vài câu trả lời của bạn (cả câu khảo sát của Nhanh và Đúng), và lời giới thiệu bạn viết.') + '</li><li>' + L('Họ không thấy tên, ảnh, số điện thoại của bạn.') + '</li><li>' + L('Hai bên cùng đồng ý thì mới hiện tên và mở trò chuyện.') + '</li><li>' + L('Tắt lúc nào cũng được.') + '</li></ul>' +
          introForm(P) + (P.adult ? '' : '<label class="mx-chk"><input type="checkbox" id="snAdult"> ' + L('Tôi từ 18 tuổi trở lên') + '</label>') + '<button class="mx-btn sn-w" id="snOn">' + L('Bật và tìm người') + '</button>' + fr;
        $('#snOn', b).onclick = async function () {
          var ad = $('#snAdult', b); if (ad && !ad.checked) { ad.focus(); return toast(L('Bạn xác nhận từ 18 tuổi trước nhé')); }
          X.busy(this, true);
          try { await A.post('/think/open', { open: true, adult: true, intro: $('#snIntro', b).value }); openPeople(true); } catch (e) { err(e); X.busy(this, false); }
        };
        return;
      }
      var sec = function (t, l, k) { return l.length ? '<h4 class="mx-h4">' + L(t) + '</h4>' + l.map(function (p) { return person(p, k); }).join('') : ''; };
      b.innerHTML = sec('Đang ngỏ lời với bạn', P.asks, 'ask') + fr + sec('Nghĩ giống bạn', P.people, 'new') +
        (P.people.length || P.asks.length ? '' : '<div class="mx-empty">' + L('Chưa có ai đủ giống bạn. Khi có người hợp, app báo bạn ngay.') + (left().length ? '<br>' + L('Trả lời thêm câu để dễ tìm thấy nhau hơn.') + '<br><button class="mx-btn sm" data-sn="q">' + L('Trả lời tiếp') + '</button>' : '') + ' <button class="mx-btn sm ghost" data-sn="invite">' + L('Rủ bạn bè cùng trả lời') + '</button></div>') +
        sec('Đã ngỏ lời, đang chờ', P.sent, 'sent') + '<p class="mx-mut mx-small">' + L('🛡️ Đừng gửi tiền hay giấy tờ cho người mới quen. Nếu hẹn gặp, chọn nơi đông người và nói cho người trong gia đình biết.') + '</p>' +
        '<details class="sn-my"><summary>' + L('Lời giới thiệu và cài đặt') + '</summary>' + introForm(P) + '<button class="mx-btn sm" id="snSave">' + L('Lưu') + '</button><button class="mx-lnk danger" id="snOff">' + L('Tắt, đừng giới thiệu tôi nữa') + '</button></details>';
      $('#snSave', b).onclick = async function () { X.busy(this, true); try { await A.post('/think/open', { open: true, intro: $('#snIntro', b).value }); toast(L('Đã lưu')); } catch (e) { err(e); } X.busy(this, false); };
      $('#snOff', b).onclick = async function () { try { await A.post('/think/open', { open: false }); toast(L('Đã tắt. Không ai được giới thiệu với bạn nữa.')); openPeople(true); } catch (e) { err(e); } };
  }
  function person(p, k) {
    var bt = function (op, t, c) { return '<button class="' + (c || 'mx-btn sm ghost') + '" data-sn-act="' + p.id + ':' + op + '">' + L(t) + '</button>'; };
    return '<article class="sn-p" data-id="' + p.id + '"><header><b>' + L('Giống bạn {a}/{n} câu', { a: p.same, n: p.n }) + '</b><small>' + L('nghiêng về {a} và {b}', { a: L(AX[p.lean[0]][0]), b: L(AX[p.lean[1]][0]) }) + '</small></header>' + (p.intro ? '<p class="sn-it">“' + esc(p.intro) + '”</p>' : '') + (p.text ? '<div class="mx-note">💬 ' + esc(p.text) + '</div>' : '') +
      (p.alike.length ? '<p class="sn-lb">' + L('Cùng chọn') + '</p><ul class="sn-ul">' + p.alike.map(function (a) { var q = qOf(a.id); return '<li><b>' + esc(to(q, a.pick)) + '</b><small>' + esc(tq(q)) + '</small></li>'; }).join('') + '</ul>' : '') +
      p.differ.map(function (a) { var q = qOf(a.id); return '<p class="sn-lb">' + L('Nghĩ khác bạn') + '</p><p class="sn-df">' + esc(tq(q)) + ' ' + esc(L('người ấy chọn “{x}”', { x: to(q, a.pick) })) + '</p>'; }).join('') +
      '<div class="sn-act">' + (k === 'ask' ? bt('yes', 'Đồng ý trò chuyện', 'mx-btn sm') + bt('no', 'Từ chối') + bt('report', 'Báo cáo', 'mx-lnk') + '<small class="mx-mut">' + L('Đồng ý thì hai bên thấy tên nhau.') + '</small>' : k === 'new' ? '<button class="mx-btn sm" data-sn-hi="' + p.id + '">' + L('Ngỏ lời trò chuyện') + '</button>' + bt('hide', 'Bỏ qua') + bt('report', 'Báo cáo', 'mx-lnk') : '') + '</div></article>';
  }
  /* Viết lời ngỏ ngay dưới thẻ, có sẵn một câu mở lời từ điều hai người cùng chọn */
  function hello(id) {
    var c = $('.sn-p[data-id="' + id + '"] .sn-act'), p = P.people.filter(function (x) { return x.id === id; })[0]; if (!c || !p) return;
    var a = p.alike[0], q = a && qOf(a.id);
    c.innerHTML = '<label class="mx-lbl" for="snHi">' + L('Viết một câu chào') + '</label><textarea id="snHi" maxlength="300" rows="3">' + (q ? esc(L('Chào bạn, mình cũng chọn “{x}” ở câu “{q}”. Bạn kể thêm được không?', { x: to(q, a.pick), q: tq(q) })) : '') + '</textarea><button class="mx-btn sm" id="snSend">' + L('Gửi lời ngỏ') + '</button><button class="mx-btn sm ghost" data-sn="people">' + L('Thôi') + '</button>';
    $('#snHi', c).focus();
    $('#snSend', c).onclick = async function () {
      X.busy(this, true);
      try { var r = await A.post('/think/people/' + id, { op: 'ask', text: $('#snHi', c).value.trim() }); if (r.groupId) return X.openGroup(r.groupId); toast(L('Đã gửi. Người ấy đồng ý thì app báo bạn.')); openPeople(true); } catch (e) { err(e); X.busy(this, false); }
    };
  }
  async function act(x) {
    var i = x.dataset.snAct.split(':'), op = i[1];
    if (op === 'report' && !confirm(L('Báo cáo người này? Hai bạn sẽ không thấy nhau nữa.'))) return;
    x.disabled = true;
    try {
      var r = await A.post('/think/people/' + i[0], { op: op });
      if (op === 'yes') return X.openGroup(r.groupId);
      if (op === 'report') toast(L('Đã báo cáo'));
      openPeople(true);
    } catch (e) { err(e); x.disabled = false; }
  }
  async function invite() {
    var url = 'https://toankkk.github.io/ykien-app/choi-thu/?suynghi=1', t = L('Mình đang vẽ bản đồ suy nghĩ trên Zoyume. Bạn trả lời thử xem hai đứa mình nghĩ giống nhau tới đâu nhé:');
    if (navigator.share) { try { await navigator.share({ text: t, url: url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(t + ' ' + url); toast(L('Đã chép link, bạn dán vào Zalo nhé')); } catch (e) { prompt('', url); }
  }
  async function reset() {
    if (!confirm(L('Xóa hết câu trả lời và bản đồ? Gợi ý người cùng suy nghĩ cũng tắt.'))) return;
    try { var d = await A.post('/think/reset'); gen++; syncing = sending = null; recent = {}; setWaits({}); localStorage.removeItem(TK); known = true; build(d); at = Date.now(); keepCache(); toast(L('Đã xóa')); openMap(true); drawCard(); } catch (e) { err(e); }
  }

  X.backTo.snmap = function () { openMap(true); };
  X.backTo.snq = function () { openQ('', true); };
  X.backTo.snpeople = function () { openPeople(true); };
  document.addEventListener('click', function (e) {
    var x = e.target.closest('[data-sn],[data-sn-q],[data-sn-act],[data-sn-hi],[data-sn-chat]'); if (!x) return;
    var d = x.dataset;
    if (d.snQ) { goal = false; return void openQ(d.snQ); }
    if (d.snHi) return hello(d.snHi);
    if (d.snChat) return void X.openGroup(d.snChat);
    if (d.snAct) return void act(x);
    if (d.sn === 'ksme') poll('toi'); else if (d.sn === 'kscat') { if (d.v !== ks.cat) { ks.cat = d.v; ks.l = null; } ks.at = 0; ks.bad = ''; ksLoad(); } else if (d.sn === 'ksmore') { x.disabled = true; ksLoad(true); } else if (d.sn === 'map') openMap(); else if (d.sn === 'q') { if (X.sheetId() !== 'snq') goal = X.sheetId() === 'snpeople'; openQ(); } else if (d.sn === 'people') openPeople(); else if (d.sn === 'login') login(function () { openMap(); }); else if (d.sn === 'reset') reset(); else if (d.sn === 'invite') invite(); else if (d.sn === 'poll') poll(d.v || ''); else if (d.sn === 'pollnew') poll('tao');
  });
  fromCache();
  window.SUYNGHI = { card: paintCard, open: function () { return openMap(); }, ask: function () { goal = false; return openQ(); }, people: function () { return openPeople(); }, me: function () { poll('toi'); } };

  document.head.insertAdjacentHTML('beforeend', '<style>:root{--sn:light-dark(#2f7a4a,#6fce93)}' +
    '.sn-card .mx-btn,.sn-w{width:100%}.sn-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sn-two .mx-btn{margin-top:4px;padding:6px 10px;line-height:1.25}@media (max-width:359px){.sn-two{grid-template-columns:1fr}}' +
    '.sn-map{display:block;width:100%;margin:0 auto}.sn-c{text-align:center;margin:4px 0 10px}.sn-big{font-size:19px;line-height:1.4}.sn-say{margin:6px 0;line-height:1.5}' +
    '.sn-bar{height:6px;border-radius:9px;background:var(--bg2);overflow:hidden}.sn-bar i{display:block;height:100%;background:var(--sn);border-radius:9px;transition:width .3s}' +
    '.sn-q{font-size:21px;line-height:1.35;margin:18px 0 14px}.sn-os{display:grid;gap:8px;margin-bottom:10px}.sn-o{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:14px;min-height:54px;padding:10px 14px;font:inherit;font-size:16.5px;text-align:left;cursor:pointer}.sn-o.on{border-color:var(--sn);background:color-mix(in srgb,var(--sn) 12%,var(--bg))}' +
    '.sn-goal{margin:12px 0 0}.sn-same{font-size:18px;font-weight:800;margin:0 0 12px}.sn-same.wait{font-size:15.5px;font-weight:600;color:var(--mut)}.sn-b{position:relative;overflow:hidden;border-radius:14px;background:var(--bg2);min-height:50px;padding:8px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px}.sn-b i{position:absolute;left:0;top:0;bottom:0;background:color-mix(in srgb,var(--mut) 22%,transparent)}.sn-b.me i{background:color-mix(in srgb,var(--sn) 38%,transparent)}.sn-b.me{outline:2px solid var(--sn);outline-offset:-2px}.sn-b span,.sn-b b{position:relative}' +
    '.sn-my{margin:16px 0 6px;border:1px solid var(--line);border-radius:14px;padding:4px 14px}.sn-my summary{min-height:44px;display:flex;align-items:center;font-weight:700;cursor:pointer}.sn-row{display:block;width:100%;border:0;border-top:1px solid var(--line);background:none;color:var(--ink);text-align:left;font:inherit;padding:10px 0;cursor:pointer}.sn-row small,.sn-ul small{display:block;color:var(--mut);font-size:13.5px}' +
    '.sn-ul{padding-left:20px;margin:6px 0 10px;line-height:1.5}.sn-ul li{margin:5px 0}.sn-in{display:block;width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:12px;padding:11px 12px;font:inherit;font-size:16px;background:var(--bg2);color:var(--ink)}' +
    '.sn-p{border:1px solid var(--line);border-radius:18px;padding:14px;margin:10px 0}.sn-p header{position:static;background:none;color:var(--ink);padding:0;display:block}.sn-p header b{display:block;font-size:18px}.sn-p header small{color:var(--mut);font-size:14px}.sn-it{font-size:16.5px;margin:10px 0}.sn-lb{color:var(--mut);font-size:13.5px;font-weight:700;margin:10px 0 0}.sn-df{margin:4px 0}.sn-act{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;margin-top:6px}.sn-act label,.sn-act textarea,.sn-act>small{flex:1 1 100%}' +
    '.sn-f{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--line)}.sn-f b{flex:1}.sn-f .mx-btn{margin:0}.ks-loi{background:light-dark(#eefaf1,#12301e);color:light-dark(#14532d,#c6f3d5);border-radius:18px;padding:16px;margin:12px 0}.ks-loi b{display:block;font-size:20px;line-height:1.3;text-wrap:balance}.ks-loi p{margin:6px 0 0;line-height:1.5}' +
    '.ks-hai{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ks-hai button{border:0;border-radius:16px;padding:14px 12px;font:inherit;text-align:left;cursor:pointer;min-height:92px;overflow-wrap:anywhere}.ks-hai b{display:block;font-size:17px;line-height:1.25}.ks-hai small{display:block;font-size:14px;line-height:1.35;margin-top:4px}.ks-hai .tl{background:var(--can);color:var(--cant)}.ks-hai .tao{background:var(--pri);color:var(--prit)}@media (max-width:330px){.ks-hai{grid-template-columns:1fr}}' +
    '.ks-b{margin-top:16px}.ks-dau{display:flex;align-items:center;justify-content:space-between;gap:8px}.ks-dau h2{margin:0}.ks-loc{display:flex;gap:8px;overflow-x:auto;padding:8px 0 10px;scrollbar-width:none}.ks-loc button{flex:none;min-height:44px;border:1px solid var(--line);border-radius:22px;background:none;color:var(--ink);font:inherit;font-size:15px;padding:6px 14px;cursor:pointer}.ks-loc [aria-pressed=true]{background:var(--pri);border-color:var(--pri);color:var(--prit)}' +
    '.ks-b table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:14px;line-height:1.3}.ks-b th,.ks-b td{border:1px solid var(--line);padding:8px 6px;text-align:left;vertical-align:top;overflow-wrap:anywhere}.ks-b thead th{font-size:13px;background:light-dark(#f2f3f7,#191a21)}.ks-b thead th:nth-child(4){width:18%}.ks-b thead th:nth-child(2){width:23%}.ks-b thead th:nth-child(3){width:22%}@media (max-width:350px){.ks-b table{font-size:13px}.ks-b th,.ks-b td{padding:7px 4px}}.ks-b tr>th:first-child{width:34px;text-align:center;padding:8px 2px}.ks-b tbody{cursor:pointer}.ks-b .q button{display:block;width:100%;border:0;background:none;color:var(--ink);font:inherit;font-size:16px;font-weight:700;text-align:left;padding:4px 0;cursor:pointer;min-height:32px}.ks-b .q small,.ks-b td.moi{color:var(--mut)}.ks-b td.co{font-weight:700}.ks-b td.ok{color:light-dark(#14693a,#a9f5c2);font-weight:700}.ks-b td.no,.ks-b td.wait{color:light-dark(#b3202f,#ffb3bd)}'+ '</style>');
  if (Y.view === 'self' || Y.view === 'hoi') Y.render();
  /* Mở thẳng trang Zoyume bằng link rủ bạn (bình thường trang ngoài đọc link này) */
  if (window.top === window && new URLSearchParams(location.search).get('suynghi')) setTimeout(function () { openQ(); }, 300);
})();
