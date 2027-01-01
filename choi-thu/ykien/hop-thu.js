/* Hộp thư thời gian (20/12/2026): viết thư (chữ + giọng nói) cho người thân, mở vào một ngày định trước
   (sinh nhật 18 tuổi, ngày cưới…) hoặc "khi cần" (khi vợ chồng cãi nhau…). Chỉ người nhận mở được.
   Máy chủ: /v1/social/capsules. Khi đọc thư: in mờ tên người xem, Android chặn chụp màn hình (plugin Secure). */
(function () {
  var Y = window.YK, A = window.MXHAPI, M = window.MXH;
  if (!Y || !A || !M) return;
  var esc = Y.esc, toast = Y.toast;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var EN = {
    '🌳 Cả gia phả {x}': '🌳 Everyone in the {x} family tree', 'Gửi cả gia phả {x}': 'To the whole {x} family tree', 'gia phả {x}': '{x} family tree',
    'Chỉ người trong gia phả này đọc được thư. Tới ngày mở, cả họ cùng đọc.': 'Only people in this family tree can read the letter. On the opening day, everyone in the tree can read it.',
    'Đến ngày này, mình mong đã làm được…': 'By this day, I hope I have…',
    'Gửi mình 5 năm nữa': 'To me, 5 years from now',
    'Chào mình của 5 năm sau, bây giờ mình đang…': 'Hello, me in 5 years. Right now I am…',
    'Mở khi mình muốn bỏ cuộc': 'Open when I want to give up',
    'Nếu đang đọc thư này, chắc mình đang mệt. Hãy nhớ…': 'If I\'m reading this, I must be tired. Remember…',
    'Khi mình muốn bỏ cuộc': 'When I want to give up',
    'Gửi mình ngày sinh nhật': 'To me, on my birthday',
    'Chúc mừng sinh nhật mình! Một năm qua…': 'Happy birthday to me! This past year…',
    'Gửi các cháu, khi các cháu đọc thư này…': 'Dear grandchildren, when you read this…',
    'Nhân ngày giỗ': 'For the memorial day',
    'Nhân ngày giỗ ông bà, con cháu nhớ…': 'On this memorial day, we remember…',
    'Gửi cả họ dịp Tết': 'To the whole family at New Year',
    'Tết này cả họ sum họp…': 'This New Year we are all together…',
    'Gửi bạn 10 năm nữa': 'To my friend, 10 years from now',
    '10 năm nữa, mong hai đứa mình vẫn…': 'In 10 years, I hope we still…',
    'Gửi bạn ngày ra trường': 'To my friend, on graduation day',
    'Hôm nay ra trường rồi…': 'Today you graduate…',
    'Gửi bạn ngày cưới': 'To my friend, on the wedding day',
    'Hôm nay bạn lấy chồng/vợ…': 'Today you are getting married…',
    'Mở khi bạn buồn': 'Open when you feel sad',
    'Nếu bạn đang buồn, nhớ là luôn có mình…': 'If you\'re sad, remember I\'m always here…',
    'Khi bạn thấy buồn': 'When you feel sad',
    'Mở khi dự án hoàn thành': 'Open when the project is done',
    'Nếu đang đọc thư này, dự án đã xong rồi…': 'If you\'re reading this, the project is finished…',
    'Khi dự án hoàn thành': 'When the project is done',
    'Mở ngày chia tay': 'Open on the last day',
    'Cảm ơn những ngày làm việc cùng nhau…': 'Thank you for the days we worked together…',
    'Ngày bạn rời công ty': 'The day you leave the company',
    'Gửi đội ngày thành công': 'To the team, on the day we succeed',
    'Đến ngày này, mong cả đội đã…': 'By this day, I hope the team has…',
    'Thế giới xanh hơn': 'A greener world',
    '10 năm nữa, mình mong thế giới có nhiều cây xanh hơn…': 'In 10 years, I hope the world has more trees…',
    'Thế giới hòa bình': 'A world at peace',
    'Mình mong 10 năm nữa thế giới…': 'In 10 years, I hope the world…',
    'Ước mơ của mình cho thế giới': 'My dream for the world',
    'Ước mơ của mình cho thế giới là…': 'My dream for the world is…',
    '💌 Hộp thư thời gian': '💌 Time capsule letters', 'Viết thư cho người thân, hẹn ngày mới được mở: tuổi 18 của con, ngày cưới, khi vợ chồng cãi nhau…': 'Write letters to family that open on a chosen day: your child\'s 18th birthday, a wedding, after a quarrel…',
    'Viết thư': 'Write', '✍️ Viết thư mới': '✍️ New letter', 'Thư cho tôi': 'For me', 'Thư tôi viết': 'I wrote', 'Đang tải…': 'Loading…',
    'Chưa có thư nào cho bạn.': 'No letters for you yet.', 'Bạn chưa viết thư nào. Viết cho con, cho vợ/chồng, cho bố mẹ một lá thư để mở sau này nhé.': 'You have not written any letters. Write one for your child, partner or parents to open later.',
    'Từ {x}': 'From {x}', 'Gửi {x}': 'To {x}', 'Mở thư': 'Open', 'Đọc lại': 'Read again', 'Xem lại': 'View', 'Sửa': 'Edit', 'Xóa': 'Delete', 'Gắn tài khoản': 'Link account',
    '🔒 Mở ngày {d}': '🔒 Opens {d}', 'còn {x}': '{x} left', '{n} năm': '{n} yr', '{n} tháng': '{n} mo', '{n} ngày': '{n} days', 'Mở khi cần': 'Open when needed', 'Mở khi: {x}': 'Open when: {x}',
    'Đã mở {d}': 'Opened {d}', 'Chưa mở': 'Not opened', 'Chưa gắn tài khoản': 'No account linked yet', '🤫 Bí mật đến ngày mở': '🤫 Secret until opening day',
    'Người nhận': 'Recipient', '✍️ Người chưa có tài khoản (ghi tên)': '✍️ Someone without an account (type a name)', 'Tên người nhận, ví dụ: Bé Na': 'Recipient name, e.g. Little Na',
    'Chủ đề': 'Topic', 'Tiêu đề': 'Title', 'Nội dung thư': 'Letter', '🎤 Ghi lời nhắn bằng giọng nói': '🎤 Record a voice message', '■ Dừng ghi': '■ Stop', 'Xóa giọng nói': 'Remove voice', 'tối đa 6 phút': 'up to 6 minutes',
    'Khi nào được mở?': 'When can it be opened?', 'Đến ngày': 'On a date', 'Khi cần (người nhận mở lúc nào cũng được)': 'When needed (recipient can open any time)', 'Nên mở khi…': 'Open when…',
    'Giữ bí mật: người nhận không biết có thư cho tới ngày mở': 'Keep it secret: the recipient will not know until the opening day', 'Gửi thư': 'Send letter', 'Lưu thay đổi': 'Save changes',
    '+1 năm': '+1 yr', '+5 năm': '+5 yrs', '+10 năm': '+10 yrs', 'Xóa thư này?': 'Delete this letter?', 'Đã gửi thư 💌': 'Letter sent 💌', 'Đã lưu': 'Saved',
    'Chỉ người nhận mới mở được thư. Bạn sửa hoặc xóa được trước khi thư được mở.': 'Only the recipient can open it. You can edit or delete it before it is opened.',
    'Viết ngày {d}': 'Written {d}', '💌 Gửi lời cảm ơn': '💌 Say thank you', '📣 Chia sẻ khoảnh khắc': '📣 Share the moment', 'Ẩn thư này': 'Hide this letter', 'Đóng': 'Close',
    'Lời cảm ơn của bạn…': 'Your thank-you…', 'Gửi': 'Send', 'Đã gửi lời cảm ơn': 'Thank-you sent', 'Ẩn lá thư này khỏi hộp thư của bạn?': 'Hide this letter from your inbox?',
    'Lời cảm ơn: "{x}"': 'Thank-you: "{x}"', 'Thư riêng · {x} đang đọc': 'Private letter · {x} reading',
    'Chọn người đã kết nối để gắn thư': 'Choose a connected person for this letter', 'Chưa có ai kết nối với bạn.': 'Nobody is connected with you yet.',
    'Hôm nay mình mở lá thư {x} viết cho mình từ {t} trước 💌 Bạn cũng có thể viết thư gửi tương lai cho người thân trên Zoyume: ': 'Today I opened a letter {x} wrote me {t} ago 💌 You can write letters to the future for your family on Zoyume: ',
    'Đã chép, bạn dán vào Zalo/Facebook nhé': 'Copied, paste it into Zalo/Facebook',
    'Máy chưa cho ghi âm. Bạn cho phép micro nhé.': 'Microphone is blocked. Please allow it.',
    'Tuổi 18': 'Age 18', 'Tuổi 30': 'Age 30', 'Ngày cưới': 'Wedding day', 'Khi vợ chồng cãi nhau': 'After a quarrel', 'Bảo vệ người mình thương': 'Protecting loved ones', 'Kinh nghiệm sống': 'Life lessons', 'Sinh nhật': 'Birthday', 'Chủ đề khác': 'Other',
    'Gửi con tuổi 18': 'To you at 18', 'Gửi con tuổi 30': 'To you at 30', 'Gửi con ngày cưới': 'On your wedding day', 'Mở khi vợ chồng cãi nhau': 'Open after a quarrel', 'Để bảo vệ người con thương': 'To protect the ones you love', 'Những điều bố mẹ đã học được': 'What I have learned', 'Chúc mừng sinh nhật': 'Happy birthday',
    'Khi con đọc thư này, con đã 18 tuổi. Bố/mẹ muốn con biết rằng…': 'When you read this you are 18. I want you to know that…',
    'Tuổi 30 là lúc…': 'Thirty is when…', 'Hôm nay con lấy chồng/vợ. Điều bố/mẹ mong nhất là…': 'Today you get married. What I wish most is…',
    'Khi hai vợ chồng giận nhau, hãy nhớ…': 'When you two are angry with each other, remember…', 'Người mình thương cần mình nhất khi…': 'The ones you love need you most when…',
    'Những điều bố/mẹ đã học được, mong con biết sớm hơn…': 'Things I learned that I hope you learn sooner…', 'Chúc mừng sinh nhật! Hôm nay…': 'Happy birthday! Today…', 'Viết điều bạn muốn gửi gắm…': 'Write what you want to tell them…',
    'Khi vợ chồng con cãi nhau': 'When you and your partner quarrel', 'Khi con thấy lạc lối': 'When you feel lost',
    'Bản thân': 'Myself', 'Gia đình': 'Family', 'Họ hàng': 'Relatives', 'Bạn thân': 'Close friends', 'Đồng nghiệp': 'Colleagues', 'Thế giới': 'World', 'Gửi tới': 'Send to',
    '🌍 Thế giới': '🌍 World', 'Thư gửi chính mình': 'Letter to myself', 'Gửi thế giới': 'To the world',
    'Thông điệp gửi thế giới sẽ công khai cho mọi người vào ngày mở.': 'Messages to the world become public to everyone on the opening day.',
    'Chưa có thông điệp nào tới ngày mở. Hãy là người đầu tiên gửi thông điệp cho thế giới 10 năm sau!': 'No messages have opened yet. Be the first to send a message to the world 10 years from now!',
    '📬 Năm {y}: {n} thông điệp đang chờ mở': '📬 {y}: {n} messages waiting to open', 'Gửi tương lai': 'Letters to the future',
    'Viết cho chính mình: mục tiêu, mình 5 năm nữa, khi mình nản…': 'Write to yourself: goals, you in 5 years, when you feel down…',
    'Gửi thông điệp cho thế giới 10 năm sau: nhiều cây xanh hơn, hòa bình hơn…': 'Send a message to the world 10 years from now: greener, more peaceful…',
    'Viết thư cho người trong vòng này, hẹn ngày mới được mở.': 'Write to people in this circle, to be opened on a chosen day.',
    'Mục tiêu của mình': 'My goals', 'Mình 5 năm nữa': 'Me in 5 years', 'Khi mình nản': 'When I feel down', 'Sinh nhật mình': 'My birthday', 'Gửi con cháu đời sau': 'To future generations', 'Ngày giỗ': 'Memorial day', 'Tết sum họp': 'Tet reunion',
    'Tình bạn 10 năm': 'Friendship in 10 years', 'Ngày ra trường': 'Graduation day', 'Ngày cưới của bạn': 'Your wedding day', 'Khi bạn buồn': 'When you are sad', 'Khi dự án xong': 'When the project is done', 'Khi chia tay công ty': 'When leaving the company', 'Ngày thành công': 'Day of success',
    'Nhiều cây xanh hơn': 'More trees', 'Hòa bình': 'Peace', 'Ước mơ cho thế giới': 'Dreams for the world'

  };
  function lang() { return (Y.S && Y.S.lang) || 'vi'; }
  function L(s, p) { var r = lang() === 'vi' ? s : NGU.x(EN[s] || s); if (p) for (var k in p) r = r.split('{' + k + '}').join(p[k]); return r; }
  var FAM = {
    '18': ['🎂', 'Tuổi 18', 'Gửi con tuổi 18', 'Khi con đọc thư này, con đã 18 tuổi. Bố/mẹ muốn con biết rằng…', 'date', ''],
    '30': ['🧭', 'Tuổi 30', 'Gửi con tuổi 30', 'Tuổi 30 là lúc…', 'date', ''],
    cuoi: ['💍', 'Ngày cưới', 'Gửi con ngày cưới', 'Hôm nay con lấy chồng/vợ. Điều bố/mẹ mong nhất là…', 'need', 'Ngày cưới'],
    caunhau: ['🤝', 'Khi vợ chồng cãi nhau', 'Mở khi vợ chồng cãi nhau', 'Khi hai vợ chồng giận nhau, hãy nhớ…', 'need', 'Khi vợ chồng con cãi nhau'],
    baove: ['🛡️', 'Bảo vệ người mình thương', 'Để bảo vệ người con thương', 'Người mình thương cần mình nhất khi…', 'need', ''],
    kinhnghiem: ['📖', 'Kinh nghiệm sống', 'Những điều bố mẹ đã học được', 'Những điều bố/mẹ đã học được, mong con biết sớm hơn…', 'need', 'Khi con thấy lạc lối'],
    sinhnhat: ['🎁', 'Sinh nhật', 'Chúc mừng sinh nhật', 'Chúc mừng sinh nhật! Hôm nay…', 'date', '']
  };
  var OTHER = ['✍️', 'Chủ đề khác', '', 'Viết điều bạn muốn gửi gắm…', 'date', ''];
  var CIRC = {
    self: { ic: '🌱', n: 'Bản thân', t: {
      muctieu: ['🎯', 'Mục tiêu của mình', 'Mục tiêu của mình', 'Đến ngày này, mình mong đã làm được…', 'date', ''],
      nam5: ['🌱', 'Mình 5 năm nữa', 'Gửi mình 5 năm nữa', 'Chào mình của 5 năm sau, bây giờ mình đang…', 'date', ''],
      khinan: ['💪', 'Khi mình nản', 'Mở khi mình muốn bỏ cuộc', 'Nếu đang đọc thư này, chắc mình đang mệt. Hãy nhớ…', 'need', 'Khi mình muốn bỏ cuộc'],
      sn: ['🎂', 'Sinh nhật mình', 'Gửi mình ngày sinh nhật', 'Chúc mừng sinh nhật mình! Một năm qua…', 'date', ''] } },
    family: { ic: '🏡', n: 'Gia đình', t: FAM },
    clan: { ic: '🌳', n: 'Họ hàng', t: {
      chauchat: ['📜', 'Gửi con cháu đời sau', 'Gửi con cháu đời sau', 'Gửi các cháu, khi các cháu đọc thư này…', 'date', ''],
      gio: ['🕯️', 'Ngày giỗ', 'Nhân ngày giỗ', 'Nhân ngày giỗ ông bà, con cháu nhớ…', 'date', ''],
      tet: ['🧧', 'Tết sum họp', 'Gửi cả họ dịp Tết', 'Tết này cả họ sum họp…', 'date', ''] } },
    friends: { ic: '💛', n: 'Bạn thân', t: {
      tinhban: ['🤝', 'Tình bạn 10 năm', 'Gửi bạn 10 năm nữa', '10 năm nữa, mong hai đứa mình vẫn…', 'date', ''],
      ratruong: ['🎓', 'Ngày ra trường', 'Gửi bạn ngày ra trường', 'Hôm nay ra trường rồi…', 'date', ''],
      cuoiban: ['💍', 'Ngày cưới của bạn', 'Gửi bạn ngày cưới', 'Hôm nay bạn lấy chồng/vợ…', 'need', 'Ngày cưới của bạn'],
      khibuon: ['🫂', 'Khi bạn buồn', 'Mở khi bạn buồn', 'Nếu bạn đang buồn, nhớ là luôn có mình…', 'need', 'Khi bạn thấy buồn'] } },
    colleagues: { ic: '👔', n: 'Đồng nghiệp', t: {
      duan: ['🚀', 'Khi dự án xong', 'Mở khi dự án hoàn thành', 'Nếu đang đọc thư này, dự án đã xong rồi…', 'need', 'Khi dự án hoàn thành'],
      chiatay: ['👋', 'Khi chia tay công ty', 'Mở ngày chia tay', 'Cảm ơn những ngày làm việc cùng nhau…', 'need', 'Ngày bạn rời công ty'],
      thanhcong: ['🏆', 'Ngày thành công', 'Gửi đội ngày thành công', 'Đến ngày này, mong cả đội đã…', 'date', ''] } },
    world: { ic: '🌍', n: 'Thế giới', t: {
      cayxanh: ['🌳', 'Nhiều cây xanh hơn', 'Thế giới xanh hơn', '10 năm nữa, mình mong thế giới có nhiều cây xanh hơn…', 'date', ''],
      hoabinh: ['🕊️', 'Hòa bình', 'Thế giới hòa bình', 'Mình mong 10 năm nữa thế giới…', 'date', ''],
      uocmo: ['💡', 'Ước mơ cho thế giới', 'Ước mơ của mình cho thế giới', 'Ước mơ của mình cho thế giới là…', 'date', ''] } }
  };
  var TOP = { other: OTHER };
  Object.keys(CIRC).forEach(function (k) { CIRC[k].t.other = OTHER; Object.keys(CIRC[k].t).forEach(function (x) { TOP[x] = TOP[x] || CIRC[k].t[x]; }); });
  var R2C = { s: 'self', f: 'family', c: 'clan', b: 'friends', w: 'colleagues', g: 'world' };
  function err(e) { toast((e && e.message) || 'Error'); }
  function dmy(s) { if (!s) return ''; var p = String(s).slice(0, 10).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function dLocal(d) { d = new Date(d); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
  function left(openAt) {
    var a = new Date(), b = new Date(openAt + 'T00:00:00'), m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
    if (b.getDate() < a.getDate()) m--;
    if (m >= 12) return L('{n} năm', { n: Math.floor(m / 12) }) + (m % 12 ? ' ' + L('{n} tháng', { n: m % 12 }) : '');
    if (m >= 1) return L('{n} tháng', { n: m });
    return L('{n} ngày', { n: Math.max(1, Math.ceil((b - a) / 864e5)) });
  }
  function ago(d) {
    var days = Math.floor((Date.now() - new Date(d)) / 864e5);
    if (days >= 365) return L('{n} năm', { n: Math.floor(days / 365) });
    if (days >= 30) return L('{n} tháng', { n: Math.floor(days / 30) });
    return L('{n} ngày', { n: Math.max(1, days) });
  }
  function tomorrow(add) { var d = new Date(Date.now() + 7 * 36e5); d.setUTCDate(d.getUTCDate() + 1); if (add) d.setUTCFullYear(d.getUTCFullYear() + add); return d.toISOString().slice(0, 10); }

  /* ---------------------------------------------------------------- danh sách */
  var tab = 'in', data = null, defCircle = 'family', worldD = null;
  async function openList(t, keep, circle) {
    if (M.needLogin()) return;
    if (circle) defCircle = circle;
    if (t) tab = t;
    var b = M.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('💌 Hộp thư thời gian'), id: 'ht', keep: keep });
    try { data = await A.get('/capsules'); if (tab === 'world') worldD = await A.get('/capsules/world'); } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; return; }
    paint(b);
  }
  function paint(b) {
    var list = tab === 'in' ? data.received : data.sent;
    b.innerHTML = '<p class="mx-mut mx-small">' + L('Viết thư cho người thân, hẹn ngày mới được mở: tuổi 18 của con, ngày cưới, khi vợ chồng cãi nhau…') + '</p>' +
      '<button class="mx-btn" data-htnew style="width:100%">' + L('✍️ Viết thư mới') + '</button>' +
      '<div class="ht-tabs"><button data-httab="in" class="' + (tab === 'in' ? 'on' : '') + '">' + L('Thư cho tôi') + ' (' + data.received.length + ')</button><button data-httab="out" class="' + (tab === 'out' ? 'on' : '') + '">' + L('Thư tôi viết') + ' (' + data.sent.length + ')</button><button data-httab="world" class="' + (tab === 'world' ? 'on' : '') + '">' + L('🌍 Thế giới') + '</button></div>' +
      (tab === 'world' ? worldHtml() : list.length ? list.map(item).join('') : '<p class="mx-mut">' + (tab === 'in' ? L('Chưa có thư nào cho bạn.') : L('Bạn chưa viết thư nào. Viết cho con, cho vợ/chồng, cho bố mẹ một lá thư để mở sau này nhé.')) + '</p>');
  }
  function worldHtml() {
    if (!worldD) return '<p class="mx-mut">' + L('Đang tải…') + '</p>';
    return '<p class="mx-mut mx-small">' + L('Thông điệp gửi thế giới sẽ công khai cho mọi người vào ngày mở.') + '</p>' +
      worldD.sealed.map(function (s) { return '<div class="ht-seald">' + esc(L('📬 Năm {y}: {n} thông điệp đang chờ mở', { y: s.year, n: s.n })) + '</div>'; }).join('') +
      (worldD.opened.length ? worldD.opened.map(function (c) { var t = TOP[c.topic] || OTHER; return '<div class="ht-item"><div class="ht-env">' + t[0] + '</div><div class="ht-b"><b>' + esc(c.title || L(t[1])) + '</b><small>' + esc(L('Từ {x}', { x: (c.from && c.from.name) || '' })) + ' · ' + esc(L('Viết ngày {d}', { d: dLocal(c.createdAt) })) + '</small><p class="ht-wtext">' + esc(c.text || '') + '</p></div></div>'; }).join('')
        : '<p class="mx-mut">' + L('Chưa có thông điệp nào tới ngày mở. Hãy là người đầu tiên gửi thông điệp cho thế giới 10 năm sau!') + '</p>');
  }
  function status(c) {
    if (c.openedAt) return '✅ ' + L('Đã mở {d}', { d: dLocal(c.openedAt) });
    if (c.mode === 'need') return '🗝️ ' + (c.hint ? L('Mở khi: {x}', { x: c.hint }) : L('Mở khi cần'));
    return L('🔒 Mở ngày {d}', { d: dmy(c.openAt) }) + (c.openable ? '' : ' · ' + L('còn {x}', { x: left(c.openAt) }));
  }
  function item(c) {
    var t = TOP[c.topic] || OTHER, self = c.circle === 'self';
    var who = self ? L('Thư gửi chính mình') : c.circle === 'world' ? L('Gửi thế giới') : c.sent && c.treeId ? L('Gửi cả gia phả {x}', { x: c.tree }) : c.sent ? L('Gửi {x}', { x: (c.to && c.to.name) || c.toName || '?' }) : L('Từ {x}', { x: (c.from && c.from.name) || '' }) + (c.treeId ? ' · ' + L('gia phả {x}', { x: c.tree }) : '');
    who = (CIRC[c.circle] ? CIRC[c.circle].ic + ' ' : '') + who;
    var btns = '';
    if (self) {
      btns = (c.openedAt ? '<button class="mx-btn sm ghost" data-htview="' + c.id + '">' + L('Đọc lại') + '</button>' : c.openable ? '<button class="mx-btn sm" data-htopen="' + c.id + '">💌 ' + L('Mở thư') + '</button>' : '') +
        (c.openedAt ? '' : '<button class="mx-btn sm ghost" data-htedit="' + c.id + '">' + L('Sửa') + '</button><button class="mx-btn sm ghost" data-htdel="' + c.id + '">' + L('Xóa') + '</button>');
    } else if (c.sent) {
      btns = '<button class="mx-btn sm ghost" data-htview="' + c.id + '">' + L('Xem lại') + '</button>' + (c.openedAt ? '' : (c.treeId && c.mode === 'date' && c.openable ? '' : '<button class="mx-btn sm ghost" data-htedit="' + c.id + '">' + L('Sửa') + '</button>') + '<button class="mx-btn sm ghost" data-htdel="' + c.id + '">' + L('Xóa') + '</button>') +
        (!c.to && !c.treeId && !c.openedAt && c.circle !== 'world' ? '<button class="mx-btn sm" data-htlink="' + c.id + '">' + L('Gắn tài khoản') + '</button>' : '');
    } else if (c.openedAt) btns = '<button class="mx-btn sm ghost" data-htview="' + c.id + '">' + L('Đọc lại') + '</button>';
    else if (c.openable) btns = '<button class="mx-btn sm" data-htopen="' + c.id + '">💌 ' + L('Mở thư') + '</button>';
    var cls = (!c.sent || self) && c.openable && !c.openedAt ? ' ready' : (!c.openable ? ' locked' : '');
    return '<div class="ht-item' + cls + '"><div class="ht-env">' + t[0] + '</div><div class="ht-b"><b>' + esc(c.title || L(t[1])) + '</b><small>' + esc(who) + (c.sent && !c.to && !c.treeId && c.circle !== 'world' ? ' · ' + L('Chưa gắn tài khoản') : '') + (c.sent && c.secret ? ' · ' + L('🤫 Bí mật đến ngày mở') : '') + '</small>' +
      '<small class="ht-st">' + esc(status(c)) + '</small>' + (c.thanks ? '<small class="ht-th">' + esc(L('Lời cảm ơn: "{x}"', { x: c.thanks })) + '</small>' : '') + '<div class="mx-row">' + btns + '</div></div></div>';
  }

  /* ---------------------------------------------------------------- viết / sửa thư */
  var rec = null, audio = null;
  async function people() {
    var l = await A.get('/links'), seen = {}, out = [];
    (l.members || []).forEach(function (m) {
      if (m.status !== 'accepted') return;
      if (!seen[m.user.id]) { seen[m.user.id] = { id: m.user.id, name: m.user.name, cs: [] }; out.push(seen[m.user.id]); }
      seen[m.user.id].cs.push(m.circle);
    });
    return out;
  }
  async function compose(id, circle) {
    if (M.needLogin()) return;
    var old = null, ps = [];
    var b = M.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('✍️ Viết thư mới').replace('✍️ ', ''), id: 'htc:' + (id || '') });
    try { ps = await people(); if (id) old = await A.get('/capsules/' + id); } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; return; }
    audio = old && old.audio ? old.audio : null; stopRec(false);
    var cir = (old && old.circle) || circle || defCircle || 'family'; if (!CIRC[cir]) cir = 'family';
    var tops = CIRC[cir].t, topic = (old && old.topic) || Object.keys(tops)[0], t = TOP[topic] || OTHER;
    var inCir = function (p) { return p.cs.indexOf(cir) >= 0 || (cir === 'clan' && p.cs.indexOf('family') >= 0); };
    var ps2 = ps.filter(inCir).concat(ps.filter(function (p) { return !inCir(p); }));
    /* Họ hàng: gửi cả một gia phả, chỉ người trong gia phả đó đọc được; ở nhiều gia phả thì chọn một */
    var cs = Y.CLS(), trees = cir === 'clan' ? cs.list.filter(function (c) { return c.srv; }).sort(function (a, b) { return (b.id === cs.cur) - (a.id === cs.cur); }) : [];
    var toSel = old ? (old.treeId ? 't:' + old.treeId : old.to ? old.to.id : '_') : trees[0] ? 't:' + trees[0].srv : (ps.filter(inCir)[0] ? ps.filter(inCir)[0].id : '_');
    var who = cir === 'self' || cir === 'world';
    b.innerHTML = '<form class="mx-form ht-form" id="htF">' +
      '<p class="mx-lbl">' + L('Gửi tới') + '</p><div class="ht-chips ht-cir">' + Object.keys(CIRC).map(function (k) { return '<button type="button" data-cir="' + k + '" class="' + (k === cir ? 'on' : '') + '"' + (old ? ' disabled' : '') + '>' + CIRC[k].ic + ' ' + esc(L(CIRC[k].n)) + '</button>'; }).join('') + '</div>' +
      (cir === 'world' ? '<p class="mx-mut mx-small">🌍 ' + L('Thông điệp gửi thế giới sẽ công khai cho mọi người vào ngày mở.') + '</p>' : '') +
      '<label' + (who ? ' hidden' : '') + '>' + L('Người nhận') + '<select name="to">' + trees.map(function (c) { return '<option value="t:' + esc(c.srv) + '"' + (toSel === 't:' + c.srv ? ' selected' : '') + '>' + esc(L('🌳 Cả gia phả {x}', { x: c.name })) + '</option>'; }).join('') + ps2.map(function (p) { return '<option value="' + esc(p.id) + '"' + (toSel === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') +
      '<option value="_"' + (toSel === '_' ? ' selected' : '') + '>' + L('✍️ Người chưa có tài khoản (ghi tên)') + '</option></select></label>' +
      '<label class="ht-name"' + (toSel === '_' && !who ? '' : ' hidden') + '><input name="toName" maxlength="60" placeholder="' + esc(L('Tên người nhận, ví dụ: Bé Na')) + '" value="' + esc(old && !old.to ? old.toName : '') + '"></label>' +
      '<p class="mx-lbl">' + L('Chủ đề') + '</p><div class="ht-chips">' + Object.keys(tops).map(function (k) { return '<button type="button" data-tp="' + k + '" class="' + (k === topic ? 'on' : '') + '">' + tops[k][0] + ' ' + esc(L(tops[k][1])) + '</button>'; }).join('') + '</div>' +
      '<label>' + L('Tiêu đề') + '<input name="title" maxlength="120" value="' + esc(old ? old.title : L(t[2])) + '"></label>' +
      '<label>' + L('Nội dung thư') + '<textarea name="text" rows="8" maxlength="8000" placeholder="' + esc(L(t[3])) + '">' + esc(old ? old.text || '' : '') + '</textarea></label>' +
      '<div class="ht-voice"></div>' +
      '<p class="mx-lbl">' + L('Khi nào được mở?') + '</p>' +
      '<label class="ht-rad"' + (cir === 'world' ? ' hidden' : '') + '><input type="radio" name="mode" value="date"> ' + L('Đến ngày') + '</label>' +
      '<div class="ht-date"><input type="date" name="openAt" min="' + tomorrow() + '" value="' + esc((old && old.openAt) || tomorrow(1)) + '"><div class="mx-row"><button type="button" class="mx-btn sm ghost" data-add="1">' + L('+1 năm') + '</button><button type="button" class="mx-btn sm ghost" data-add="5">' + L('+5 năm') + '</button><button type="button" class="mx-btn sm ghost" data-add="10">' + L('+10 năm') + '</button></div>' +
      '<label class="ht-rad mx-small"' + (who ? ' hidden' : '') + '><input type="checkbox" name="secret"' + (old && old.secret ? ' checked' : '') + '> ' + L('Giữ bí mật: người nhận không biết có thư cho tới ngày mở') + '</label></div>' +
      '<label class="ht-rad"' + (cir === 'world' ? ' hidden' : '') + '><input type="radio" name="mode" value="need"> ' + L('Khi cần (người nhận mở lúc nào cũng được)') + '</label>' +
      '<div class="ht-need"><input name="hint" maxlength="120" placeholder="' + esc(L('Nên mở khi…')) + '" value="' + esc(old ? old.hint : L(t[5])) + '"></div>' +
      '<p class="mx-mut mx-small ht-only"></p>' +
      '<button class="mx-btn" style="width:100%">' + (old ? L('Lưu thay đổi') : L('Gửi thư')) + '</button></form>';
    var f = $('#htF', b);
    f.mode.value = old ? old.mode : cir === 'world' ? 'date' : t[4];
    if (!old && cir === 'world') f.openAt.value = (function () { var d = new Date(Date.now() + 7 * 36e5); d.setUTCFullYear(d.getUTCFullYear() + 10); return d.toISOString().slice(0, 10); })();
    function modeUi() { $('.ht-date', f).hidden = f.mode.value !== 'date'; $('.ht-need', f).hidden = f.mode.value !== 'need'; }
    function onlyUi() { $('.ht-only', f).textContent = '🔐 ' + (!who && /^t:/.test(f.to.value) ? L('Chỉ người trong gia phả này đọc được thư. Tới ngày mở, cả họ cùng đọc.') : L('Chỉ người nhận mới mở được thư. Bạn sửa hoặc xóa được trước khi thư được mở.')); }
    modeUi(); onlyUi(); paintVoice(f);
    f.addEventListener('change', function (e) { if (e.target.name === 'mode') modeUi(); if (e.target.name === 'to') { $('.ht-name', f).hidden = f.to.value !== '_'; onlyUi(); } });
    f.addEventListener('click', function (e) {
      var tp = e.target.closest('[data-tp]'), ad = e.target.closest('[data-add]'), cb = e.target.closest('[data-cir]');
      if (cb && !old && cb.dataset.cir !== cir) { defCircle = cb.dataset.cir; compose(null, cb.dataset.cir); return; }
      if (tp) {
        var prev = tops[topic] || OTHER; topic = tp.dataset.tp; var nt = tops[topic] || OTHER;
        f.querySelectorAll('[data-tp]').forEach(function (x) { x.classList.toggle('on', x === tp); });
        if (!f.title.value || f.title.value === L(prev[2])) f.title.value = L(nt[2]);
        f.text.placeholder = L(nt[3]);
        if (!old) { f.mode.value = nt[4]; if (!f.hint.value || f.hint.value === L(prev[5])) f.hint.value = L(nt[5]); modeUi(); }
      }
      if (ad) { var d = new Date(Date.now() + 7 * 36e5); d.setUTCFullYear(d.getUTCFullYear() + +ad.dataset.add); f.openAt.value = d.toISOString().slice(0, 10); }
      var v = e.target.closest('[data-voice]');
      if (v) { if (v.dataset.voice === 'rec') startRec(f); else if (v.dataset.voice === 'stop') stopRec(true); else { audio = null; paintVoice(f); } }
    });
    f.onsubmit = async function (e) {
      e.preventDefault();
      if (rec) stopRec(true);
      var body = { circle: cir, topic: topic, title: f.title.value, text: f.text.value, mode: f.mode.value, openAt: f.mode.value === 'date' ? f.openAt.value : null, hint: f.hint.value, secret: f.secret.checked, audio: audio };
      if (!who) { if (f.to.value === '_') body.toName = f.toName.value; else if (/^t:/.test(f.to.value)) body.treeId = f.to.value.slice(2); else body.toId = f.to.value; }
      var bt = $('button:not([type])', f) || f.querySelector('.mx-btn:last-child'); M.busy(bt, true);
      try {
        if (old) await A.patch('/capsules/' + old.id, body); else await A.post('/capsules', body);
        toast(old ? L('Đã lưu') : L('Đã gửi thư 💌')); openList(cir === 'self' ? 'in' : 'out');
      } catch (x) { err(x); M.busy(bt, false); }
    };
  }
  function paintVoice(f) {
    var box = $('.ht-voice', f); if (!box) return;
    if (rec) box.innerHTML = '<button type="button" class="mx-btn sm ht-recon" data-voice="stop">' + L('■ Dừng ghi') + ' <span class="ht-t">0:00</span></button>';
    else if (audio) box.innerHTML = '<audio controls src="' + esc(audio) + '"></audio><button type="button" class="mx-lnk" data-voice="del">' + L('Xóa giọng nói') + '</button>';
    else box.innerHTML = '<button type="button" class="mx-btn sm ghost" data-voice="rec">' + L('🎤 Ghi lời nhắn bằng giọng nói') + '</button> <small class="mx-mut">(' + L('tối đa 6 phút') + ')</small>';
  }
  async function startRec(f) {
    if (rec) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) return toast(L('Máy chưa cho ghi âm. Bạn cho phép micro nhé.'));
    var st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast(L('Máy chưa cho ghi âm. Bạn cho phép micro nhé.')); }
    var type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].filter(function (x) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x); })[0];
    var mr = new MediaRecorder(st, type ? { mimeType: type, audioBitsPerSecond: 32000 } : { audioBitsPerSecond: 32000 }), parts = [], t0 = Date.now();
    rec = { mr: mr, keep: false, f: f };
    mr.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
    mr.onstop = function () {
      st.getTracks().forEach(function (x) { x.stop(); });
      var keep = rec && rec.keep; clearInterval(rec && rec.t); rec = null;
      if (!keep || !parts.length) { paintVoice(f); return; }
      var fr = new FileReader();
      fr.onload = function () { audio = String(fr.result).replace(/^data:audio\/([^;,]+)[^,]*?(;base64,)/, 'data:audio/$1$2'); paintVoice(f); };
      fr.readAsDataURL(new Blob(parts, { type: mr.mimeType || type || 'audio/webm' }));
    };
    mr.start(1000); paintVoice(f);
    rec.t = setInterval(function () { var s = Math.floor((Date.now() - t0) / 1000), el = $('.ht-t', f); if (el) el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (s >= 360) stopRec(true); }, 300);
  }
  function stopRec(keep) { if (!rec) return; rec.keep = keep; try { rec.mr.stop(); } catch (e) { } }

  /* ---------------------------------------------------------------- đọc thư (in mờ tên + chặn chụp Android) */
  var secureP = null;
  function secure(on) {
    try {
      var w = window; try { if (window.top.Capacitor) w = window.top; } catch (e) { }
      var cap = w.Capacitor; if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return;
      secureP = secureP || (cap.registerPlugin ? cap.registerPlugin('Secure') : cap.Plugins && cap.Plugins.Secure);
      if (secureP) (on ? secureP.on() : secureP.off()).catch(function () { });
    } catch (e) { }
  }
  function wm() {
    var u = A.user(), txt = L('Thư riêng · {x} đang đọc', { x: (u && u.name) || '' }).replace(/[<&>]/g, '') + ' · ' + dLocal(new Date());
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="380" height="200"><text x="0" y="110" transform="rotate(-22 190 100)" font-family="Arial" font-size="16" fill="rgba(120,80,40,.13)">' + txt + '</text></svg>';
    return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")';
  }
  function letter(c, fresh) {
    var t = TOP[c.topic] || TOP.other, ov = document.createElement('div');
    ov.className = 'ht-ov' + (fresh ? ' fresh' : ''); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="ht-paper" style="background-image:' + wm() + '">' + Y.shTag('htopen') + '<div class="ht-seal">' + t[0] + '</div>' +
      '<h2>' + esc(c.title || L(t[1])) + '</h2><p class="ht-meta">' + esc(L('Từ {x}', { x: (c.from && c.from.name) || '' })) + ' · ' + esc(L('Viết ngày {d}', { d: dLocal(c.createdAt) })) + '</p>' +
      (c.text ? '<div class="ht-text">' + esc(c.text) + '</div>' : '') + (c.audio ? '<audio controls src="' + esc(c.audio) + '"></audio>' : '') +
      (c.thanks ? '<p class="ht-th">' + esc(L('Lời cảm ơn: "{x}"', { x: c.thanks })) + '</p>' : '') +
      '<div class="ht-acts">' + (!c.sent ? (c.thanks || c.treeId ? '' : '<button class="mx-btn sm" data-la="thanks">' + L('💌 Gửi lời cảm ơn') + '</button>') + '<button class="mx-btn sm ghost" data-la="share">' + L('📣 Chia sẻ khoảnh khắc') + '</button>' : '') +
      '<button class="mx-btn sm ghost" data-la="close">' + L('Đóng') + '</button>' + (!c.sent && !c.treeId ? '<button class="mx-lnk" data-la="hide">' + L('Ẩn thư này') + '</button>' : '') + '</div></div>';
    document.body.appendChild(ov); secure(true);
    function done() { ov.remove(); secure(false); var a = $('audio', ov); if (a) a.pause(); }
    ov.addEventListener('click', async function (e) {
      var b = e.target.closest('[data-la]'); if (!b) { if (e.target === ov) done(); return; }
      var k = b.dataset.la;
      if (k === 'close') return done();
      if (k === 'thanks') {
        var box = document.createElement('div'); box.className = 'ht-thx';
        box.innerHTML = '<textarea rows="3" maxlength="500" placeholder="' + esc(L('Lời cảm ơn của bạn…')) + '"></textarea><button class="mx-btn sm">' + L('Gửi') + '</button>';
        b.replaceWith(box); var ta = $('textarea', box); ta.focus();
        $('button', box).onclick = async function () { M.busy(this, true); try { await A.post('/capsules/' + c.id + '/thanks', { text: ta.value }); toast(L('Đã gửi lời cảm ơn')); box.remove(); } catch (x) { err(x); M.busy(this, false); } };
      }
      if (k === 'share') {
        var url; try { var u = new URL(window.top.location.href); u.search = ''; u.hash = ''; url = u.href; } catch (x) { url = location.href; }
        var text = L('Hôm nay mình mở lá thư {x} viết cho mình từ {t} trước 💌 Bạn cũng có thể viết thư gửi tương lai cho người thân trên Zoyume: ', { x: (c.from && c.from.name) || '', t: ago(c.createdAt) });
        if (navigator.share) { try { await navigator.share({ text: text, url: url }); return; } catch (x) { if (x && x.name === 'AbortError') return; } }
        try { await navigator.clipboard.writeText(text + url); toast(L('Đã chép, bạn dán vào Zalo/Facebook nhé')); } catch (x) { prompt('', text + url); }
      }
      if (k === 'hide') { if (!confirm(L('Ẩn lá thư này khỏi hộp thư của bạn?'))) return; try { await A.post('/capsules/' + c.id + '/hide'); done(); openList('in', true); } catch (x) { err(x); } }
    });
  }

  /* ---------------------------------------------------------------- sự kiện */
  document.addEventListener('click', async function (e) {
    var x = e.target.closest('[data-ht],[data-htnew],[data-httab],[data-htopen],[data-htview],[data-htedit],[data-htdel],[data-htlink]');
    if (!x) return;
    e.preventDefault();
    if (x.hasAttribute('data-ht')) {
      var v = x.dataset.ht || 'in';
      if (v.indexOf('c:') === 0) { var cc = v.slice(2); return openList(cc === 'world' ? 'world' : cc === 'self' ? 'in' : 'out', false, cc); }
      return openList(v === 'new' ? null : v);
    }
    if (x.hasAttribute('data-htnew')) return compose(null, defCircle);
    if (x.hasAttribute('data-httab')) { tab = x.dataset.httab; if (tab === 'world') { worldD = null; A.get('/capsules/world').then(function (w) { worldD = w; var bb = $('#mxSheet .mx-body'); if (bb && tab === 'world') paint(bb); }, err); } var b = $('#mxSheet .mx-body'); if (b && data) paint(b); return; }
    if (x.hasAttribute('data-htedit')) return compose(x.dataset.htedit);
    try {
      if (x.hasAttribute('data-htopen')) { M.busy(x, true); var c = await A.post('/capsules/' + x.dataset.htopen + '/open'); M.busy(x, false); letter(c, true); openList('in', true); return; }
      if (x.hasAttribute('data-htview')) { letter(await A.get('/capsules/' + x.dataset.htview), false); return; }
      if (x.hasAttribute('data-htdel')) { if (!confirm(L('Xóa thư này?'))) return; await A.del('/capsules/' + x.dataset.htdel); openList('out', true); return; }
      if (x.hasAttribute('data-htlink')) {
        var id = x.dataset.htlink, ps = await people();
        var s = M.sheet('<p class="mx-lbl">' + L('Chọn người đã kết nối để gắn thư') + '</p>' + (ps.length ? ps.map(function (p) { return '<button class="mx-btn ghost" style="width:100%" data-htto="' + esc(p.id) + '">' + esc(p.name) + '</button>'; }).join('') : '<p class="mx-mut">' + L('Chưa có ai kết nối với bạn.') + '</p>'), { title: L('Gắn tài khoản'), id: 'htl:' + id });
        s.onclick = async function (ev) { var p = ev.target.closest('[data-htto]'); if (!p) return; try { await A.patch('/capsules/' + id, { toId: p.dataset.htto }); toast(L('Đã lưu')); openList('out'); } catch (er) { err(er); } };
      }
    } catch (er) { err(er); M.busy(x, false); }
  });
  /* thẻ ở trang chủ, ngay dưới các thẻ Bình an / Đố vui */
  function card() {
    if (!A.token()) return;
    var hc = $('#mxHC'); if (!hc || $('#htCard')) return;
    var d = document.createElement('div'); d.id = 'htCard'; d.className = 'ht-card';
    d.innerHTML = '<span class="ht-env">💌</span><span><b>' + L('💌 Hộp thư thời gian').replace('💌 ', '') + '</b><small>' + L('Viết thư cho người thân, hẹn ngày mới được mở: tuổi 18 của con, ngày cưới, khi vợ chồng cãi nhau…') + '</small></span><button class="mx-btn sm" data-ht="in">' + L('Viết thư') + '</button>';
    hc.after(d);
  }
  /* ô "Gửi tương lai" trong màn Bản thân và Thế giới (các vòng khác có nút trong khung người thân) */
  function ringCard() {
    var v = Y.view, c = v === 'self' ? 'self' : (v === 'dream' && Y.arg === 'g') || /^tg/.test(v || '') ? 'world' : null, m = $('#main');
    if (!c || !m || $('#htRing', m)) return;
    var d = document.createElement('div'); d.id = 'htRing'; d.className = 'ht-card';
    d.innerHTML = '<span class="ht-env">💌</span><span><b>' + L('Gửi tương lai') + '</b><small>' + (c === 'self' ? L('Viết cho chính mình: mục tiêu, mình 5 năm nữa, khi mình nản…') : L('Gửi thông điệp cho thế giới 10 năm sau: nhiều cây xanh hơn, hòa bình hơn…')) + '</small></span><button class="mx-btn sm" data-ht="c:' + c + '">' + L('Viết thư') + '</button>';
    var band = $('.rband', m); band ? band.after(d) : m.prepend(d);
  }
  new MutationObserver(function () { card(); ringCard(); }).observe(document.body, { childList: true, subtree: true });
  window.HT = { open: openList, compose: compose };
  var css = document.createElement('style');
  css.textContent = '.ht-card{display:flex;gap:10px;align-items:center;background:linear-gradient(135deg,#fff5e6,#fde8ef);color:#5a2a1a;border-radius:18px;padding:12px 14px;margin:0 0 12px}.ht-card span:nth-child(2){flex:1}.ht-card small{display:block;opacity:.8;margin-top:2px;font-size:12.5px}.ht-card .mx-btn{margin:0;flex:none}.ht-env{font-size:30px;line-height:1}' +
    '.ht-tabs{display:flex;gap:6px;margin:12px 0}.ht-tabs button{flex:1;border:1px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:99px;padding:9px;font:600 14px inherit;cursor:pointer}.ht-tabs button.on{background:var(--ink);color:var(--bg)}' +
    '.ht-item{display:flex;gap:12px;background:var(--bg2);border-radius:16px;padding:12px;margin-bottom:8px}.ht-item.ready{background:linear-gradient(135deg,#fff1d6,#ffe1e8);color:#4a2412}.ht-item.locked .ht-env{filter:grayscale(.4)}.ht-b{flex:1;min-width:0}.ht-b b{display:block}.ht-b small{display:block;opacity:.8;margin-top:2px}.ht-st{font-weight:600}.ht-th{font-style:italic}.ht-b .mx-row{flex-wrap:wrap;gap:6px;margin-top:6px}.ht-b .mx-btn{margin:0}' +
    '.ht-seald{background:var(--bg2);border-radius:12px;padding:10px 12px;margin-bottom:6px;font-weight:600}.ht-wtext{white-space:pre-wrap;margin:6px 0 0}.ht-form label[hidden],.ht-form .ht-rad[hidden]{display:none}.ht-chips button:disabled{opacity:.5}.ht-cir button.on{background:var(--ink);border-color:var(--ink)}' +
    '.ht-chips{display:flex;flex-wrap:wrap;gap:6px}.ht-chips button{border:1px solid var(--line);background:var(--bg2);color:var(--ink);border-radius:99px;padding:7px 11px;font:13px inherit;cursor:pointer}.ht-chips button.on{background:var(--co);border-color:var(--co);color:#fff}' +
    '.ht-form .ht-rad{display:flex;gap:8px;align-items:center;margin-top:8px}.ht-form .ht-rad input{width:auto;margin:0}.ht-date,.ht-need{padding-left:26px}.ht-date[hidden],.ht-need[hidden],.ht-name[hidden]{display:none}.ht-date .mx-row{gap:6px;margin-top:6px}.ht-date .mx-btn{margin:0}.ht-voice{margin:10px 0}.ht-voice audio{width:100%}.ht-recon{background:#e5484d}' +
    '.ht-ov{position:fixed;inset:0;z-index:100003;background:rgba(30,20,10,.55);display:flex;align-items:center;justify-content:center;padding:14px}.ht-paper{position:relative;width:min(560px,100%);max-height:92vh;overflow:auto;background-color:#fffaf0;background-repeat:repeat;color:#3b2a1a;border-radius:10px;padding:76px 22px 20px;box-shadow:0 20px 60px rgba(0,0,0,.4);font-family:Georgia,"Times New Roman",serif}' +
    '.ht-ov.fresh .ht-paper{animation:htIn .9s cubic-bezier(.2,.8,.2,1)}@keyframes htIn{0%{transform:translateY(40px) scale(.7) rotate(-4deg);opacity:0}60%{transform:translateY(-6px) scale(1.02)}100%{transform:none;opacity:1}}' +
    '.ht-seal{position:absolute;top:14px;left:50%;transform:translateX(-50%);width:54px;height:54px;border-radius:50%;background:#c0392b;color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;box-shadow:0 4px 10px rgba(0,0,0,.3)}' +
    '.ht-paper h2{text-align:center;margin:8px 0 2px;font-size:22px}.ht-meta{text-align:center;opacity:.7;font-size:13px;margin:0 0 14px}.ht-text{white-space:pre-wrap;font-size:17px;line-height:1.7}.ht-paper audio{width:100%;margin:12px 0}.ht-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;font-family:inherit}.ht-acts .mx-btn{margin:0}.ht-thx{width:100%}.ht-thx textarea{width:100%;box-sizing:border-box;border-radius:10px;padding:8px;font:15px system-ui}';
  document.head.appendChild(css);
})();
