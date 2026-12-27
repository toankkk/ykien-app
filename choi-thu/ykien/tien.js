/* Tài chính của bạn (MH-99) và Tài chính gia đình (MH-100). Người dùng chốt bản đầu 24/12/2026: ghi nhanh thu chi, tháng này còn tiêu được bao nhiêu, sổ chung của nhà, hóa đơn chung.
   - Của bạn: chỉ mình bạn đọc được, lưu trong tài khoản (/v1/social/money/sync), chưa đăng nhập thì lưu trên máy, đăng nhập xong tự đưa lên.
   - Gia đình: nằm trong nhóm Gia đình (families/{fid}): tcs = khoản chi, tch = hóa đơn, tct = lần trả hóa đơn, tcc/cfg = loại tiền. Ai ghi thì người đó sửa.
   - Khoản riêng không tự hiện sang gia đình: chỉ khoản nào bạn chọn (có f = mã nhóm) mới có bản sao trong tcs.
   - Không so ai tiêu nhiều hơn, không nối ngân hàng, không giữ hay chuyển tiền.
   Số tiền lưu bằng số nguyên theo đơn vị nhỏ nhất của loại tiền. Thêm chữ mới: viết tiếng Việt và thêm dòng vào EN. */
(function () {
  var Y = window.YK, X = window.MXH, K = window.YKC, A = window.MXHAPI;
  if (!A || !Y || !X || !K) return;
  var esc = Y.esc;
  var EN = {
    'Tài chính của bạn': 'Your money', 'Tài chính gia đình': 'Family money', 'Của bạn': 'Yours', 'Gia đình': 'Family', 'Tài chính': 'Money',
    'Chỉ mình bạn thấy': 'Only you can see this', 'Chỉ người trong nhóm nhà thấy': 'Only your family group can see this',
    'Tháng này còn tiêu được': 'Left to spend this month', 'Tháng này đã vượt': 'Over your limit this month', 'Đã chi {a} trong {b}.': 'Spent {a} of {b}.', 'Đã chi {a}, thu {b}.': 'Spent {a}, received {b}.',
    'Còn {n} ngày, khoảng {x} mỗi ngày.': '{n} days left, about {x} a day.', 'Hôm nay là ngày cuối tháng.': 'Today is the last day of the month.', 'Mức này là do bạn đặt, đổi lúc nào cũng được.': 'You set this limit and can change it any time.',
    'Đặt mức chi mỗi tháng': 'Set a monthly limit', 'Đổi mức chi': 'Change limit', 'Mức chi mỗi tháng': 'Monthly limit', 'Mỗi tháng bạn định tiêu khoảng bao nhiêu?': 'About how much do you plan to spend each month?',
    'Đặt một mức chi, app sẽ cho biết tháng này bạn còn tiêu được bao nhiêu.': 'Set a limit and the app shows how much you can still spend this month.', 'Tháng này đã chi': 'Spent this month', 'Đã chi trong {m}': 'Spent in {m}', 'Mức này dùng từ tháng này trở đi. Bỏ trống nếu không muốn đặt.': 'Used from this month on. Leave empty for no limit.',
    'Ghi nhanh': 'Quick entry', 'Ví dụ: ăn trưa 45k': 'For example: lunch 12.50', 'Ghi lại': 'Save', 'Cả nhà vừa chi gì?': 'What did the family spend on?', 'Ví dụ: đi chợ 200k': 'For example: groceries 48',
    'Viết thêm số tiền, ví dụ {x}.': 'Add an amount, for example {x}.', 'Chi': 'Spent', 'Thu': 'Received', 'Nhóm': 'Category', 'cộng {n} số': '{n} amounts added up', 'Ghi cả vào sổ của tôi': 'Also save in my own book',
    'Ăn uống': 'Food', 'Đi lại': 'Transport', 'Nhà cửa': 'Home & bills', 'Mua sắm': 'Shopping', 'Sức khỏe': 'Health', 'Học hành': 'Education', 'Con cái': 'Children', 'Vui chơi': 'Fun', 'Biếu tặng, hiếu hỉ': 'Gifts & occasions', 'Khác': 'Other', 'Lương': 'Salary', 'Bán hàng, làm thêm': 'Sales & side work', 'Thu khác': 'Other income',
    'Tháng trước': 'Previous month', 'Tháng sau': 'Next month', 'Chi vào việc gì': 'Where it went', 'Hôm nay': 'Today', 'Hôm qua': 'Yesterday',
    'Chưa ghi khoản nào trong tháng này.': 'Nothing recorded for this month.', 'Có {n} khoản bằng tiền khác, không cộng vào đây.': '{n} entries in another currency are not counted here.',
    'Loại tiền': 'Currency', 'Đổi loại tiền không quy đổi các khoản đã ghi.': 'Changing currency does not convert past entries.', 'Đã chia sẻ với nhà': 'Shared with family',
    'Đang lưu trên máy này. Đăng nhập để đổi máy vẫn còn.': 'Kept on this device for now. Log in to keep it when you change devices.', 'Đăng nhập': 'Log in', 'Đăng nhập để sổ của bạn không mất khi đổi máy.': 'Log in so your book stays when you change devices.', 'Đăng nhập để cả nhà cùng ghi một sổ.': 'Log in so the whole family can share one book.',
    'Đã lưu trong tài khoản của bạn, đổi máy vẫn còn.': 'Saved in your account. It stays when you change devices.', 'Đang chờ gửi lên máy chủ. App sẽ tự gửi lại.': 'Waiting to be sent to the server. The app will retry by itself.',
    'Sửa khoản này': 'Edit entry', 'Số tiền': 'Amount', 'Ghi chú': 'Note', 'Ngày': 'Date', 'Lưu': 'Save changes', 'Xóa': 'Delete', 'Xóa khoản này?': 'Delete this entry?', 'Cho nhà cùng thấy khoản này': 'Let my family see this entry', 'Khoản này sẽ hiện trong Sổ chung của nhà.': 'It will appear in the family book.', 'Số tiền chưa đúng. Ví dụ: {x}.': 'That amount does not look right. For example: {x}.',
    'Tháng này cả nhà đã chi': 'The family spent this month', 'Hóa đơn chung': 'Shared bills', 'Thêm hóa đơn': 'Add a bill', 'Chưa có hóa đơn nào. Thêm tiền điện, tiền nước, tiền nhà để cả nhà biết khoản nào đã trả.': 'No bills yet. Add electricity, water or rent so everyone knows what has been paid.',
    'Sổ chung của nhà': 'Family book', 'Ngày chi': 'Date', 'Lý do chi': 'What for', 'Ai chi': 'Who', 'Năm trước': 'Previous year', 'Năm sau': 'Next year', 'Bảng chi năm {y}': 'Spending in {y}', 'Cả năm đã chi': 'Spent this year', '{n} khoản': 'Entries: {n}', 'Chưa ghi': 'Nothing yet', 'Viết thêm lý do chi để cả nhà cùng hiểu.': 'Add what it was for, so the family knows.', 'Đã trả': 'Paid', 'Ghi đã trả': 'Mark paid', 'Hôm nay đến hạn': 'Due today', 'Còn {n} ngày': 'Due in {n} days', 'Quá hạn {n} ngày': '{n} days late', '{x} đã trả ngày {d}': '{x} paid on {d}', 'Ngày {d} hằng tháng': 'Day {d} of every month', 'chưa trả của {m}': 'unpaid for {m}',
    'App nhắc cả nhà trước hạn 1 ngày và đúng ngày đến hạn.': 'The app reminds the family one day before and on the due date.',
    'Tên hóa đơn': 'Bill name', 'Ví dụ: Tiền điện': 'For example: Electricity', 'Số tiền (bỏ trống nếu mỗi tháng một khác)': 'Amount (leave empty if it changes each month)', 'Hạn trả ngày mấy trong tháng': 'Due on which day of the month', 'Tháng nào cũng có': 'Repeats every month', 'Sửa hóa đơn': 'Edit bill', 'Bạn điền tên hóa đơn nhé.': 'Please enter the bill name.', 'Xóa hóa đơn này? Các lần đã trả vẫn còn trong sổ.': 'Delete this bill? Past payments stay in the book.',
    'Ai trả?': 'Who paid?', '{x} (bạn)': '{x} (you)', 'Bỏ ghi đã trả': 'Undo payment', 'Hóa đơn': 'Bill', 'Khoản này do {x} ghi, chỉ người đó sửa được.': '{x} recorded this, and only they can edit it.',
    'Sổ chung nằm trong nhóm Gia đình. Tạo nhóm, mời người nhà vào, rồi cả nhà cùng ghi.': 'The family book lives in your Family group. Create the group, invite your family, then record together.', 'Tạo nhóm Gia đình': 'Create a Family group', 'Đang nối với máy chủ…': 'Connecting to the server…', 'Chưa tải được sổ của nhà. App sẽ tự thử lại.': 'Could not load the family book yet. The app will retry by itself.', 'Mời người nhà': 'Invite family',
    'Chưa lưu được vào sổ của nhà. Bạn thử lại nhé.': 'Could not save to the family book. Please try again.', 'Đã ghi.': 'Saved.', 'Đã xóa.': 'Deleted.', 'Ghi thu chi, xem tháng này còn tiêu được bao nhiêu': 'Track spending and see what is left this month', 'Sổ chung của nhà, hóa đơn chung': 'Family book and shared bills', 'Mở': 'Open'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function loc() { return Y.S.lang === 'vi' ? 'vi-VN' : navigator.language && navigator.language.slice(0, 2) === Y.S.lang ? navigator.language : Y.S.lang || 'en'; }

  /* ------------------------------------------------------------ nhóm chi, nhóm thu; từ khóa để tự xếp nhóm */
  var OUT = [
    ['an', '🍚', 'Ăn uống', 'ăn|ăn sáng|ăn trưa|ăn tối|cơm|phở|bún|bánh|bánh mì|cà phê|cafe|coffee|trà|trà sữa|nước uống|đi chợ|chợ|siêu thị|rau|thịt|cá|gạo|sữa|trái cây|hoa quả|nhậu|bia|lẩu|quán|đồ ăn|food|lunch|dinner|breakfast|grocery|groceries|restaurant|snack|tea|milk|pizza'],
    ['di', '🛵', 'Đi lại', 'xăng|xe|gửi xe|sửa xe|grab|taxi|xe ôm|xe buýt|vé xe|vé tàu|vé máy bay|đổ xăng|phí cầu đường|gas|fuel|bus|train|uber|parking|flight|car'],
    ['nha', '🏠', 'Nhà cửa', 'điện|tiền điện|nước|tiền nước|tiền nhà|thuê nhà|trọ|tiền trọ|internet|wifi|mạng|tiền mạng|gas nấu|bình gas|chung cư|phí quản lý|rác|điện thoại|nạp điện thoại|sửa nhà|rent|electricity|water bill|phone bill|mortgage'],
    ['mua', '🛍️', 'Mua sắm', 'mua|áo|quần|giày|dép|túi|mỹ phẩm|shopee|lazada|tiktok shop|đồ dùng|máy|tủ|bàn|ghế|clothes|shoes|shopping|amazon|mua điện thoại'],
    ['sk', '💊', 'Sức khỏe', 'thuốc|khám|khám bệnh|bệnh viện|bác sĩ|nha khoa|răng|viện phí|bảo hiểm|gym|medicine|doctor|dentist|pharmacy|hospital|insurance'],
    ['hoc', '📚', 'Học hành', 'học|học phí|học thêm|sách|vở|khóa học|tiền học|school|tuition|books|course'],
    ['con', '🧸', 'Con cái', 'bỉm|tã|sữa bột|đồ chơi|cho con|tiền cho con|gửi trẻ|diapers|toys|daycare|babysitter'],
    ['vui', '🎬', 'Vui chơi', 'xem phim|phim|du lịch|karaoke|game|khách sạn|vé|đi chơi|netflix|spotify|movie|travel|hotel|concert|trip'],
    ['bieu', '🎁', 'Biếu tặng, hiếu hỉ', 'biếu|tặng|quà|mừng cưới|đám cưới|đám giỗ|phúng|phúng viếng|lì xì|mừng tuổi|từ thiện|ủng hộ|sinh nhật|gift|wedding|donation|charity|birthday'],
    ['khac', '✏️', 'Khác', '']
  ], IN = [
    ['luong', '💼', 'Lương', 'lương|thưởng|salary|paycheck|wages|bonus'],
    ['ban', '🧺', 'Bán hàng, làm thêm', 'bán|bán hàng|làm thêm|hoa hồng|freelance|sold|sale'],
    ['thu', '➕', 'Thu khác', '']
  ];
  function cats(k) { return k === 'i' ? IN : OUT; }
  function cat(k, g) { var l = cats(k); return l.filter(function (x) { return x[0] === g; })[0] || l[l.length - 1]; }
  function plain(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }
  function words(s) { return ' ' + s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' '; }
  /* Cụm từ khớp dài nhất thắng ("mua điện thoại" là Mua sắm, "điện thoại" là Nhà cửa). Người gõ không dấu thì so không dấu. */
  function guess(k, s) {
    var w = words(s), np = w === plain(w), best = null, n = 0;
    cats(k).forEach(function (c) { c[3].split('|').forEach(function (x) { if (x && x.length > n && w.indexOf(' ' + (np ? plain(x) : x) + ' ') >= 0) { best = c[0]; n = x.length; } }); });
    return best || cat(k, '')[0];
  }

  /* ------------------------------------------------------------ tiền */
  var CUR = ['VND', 'USD', 'EUR', 'GBP', 'AUD', 'CAD', 'SGD', 'JPY', 'KRW', 'CNY', 'TWD', 'HKD', 'THB', 'MYR', 'IDR', 'PHP', 'INR', 'LAK', 'KHR', 'AED', 'CHF', 'SEK', 'PLN', 'CZK', 'KES', 'NGN', 'ZAR', 'BRL', 'MXN'];
  var REG = { VN: 'VND', US: 'USD', GB: 'GBP', AU: 'AUD', CA: 'CAD', SG: 'SGD', JP: 'JPY', KR: 'KRW', CN: 'CNY', TW: 'TWD', HK: 'HKD', TH: 'THB', MY: 'MYR', ID: 'IDR', PH: 'PHP', IN: 'INR', LA: 'LAK', KH: 'KHR', AE: 'AED', CH: 'CHF', SE: 'SEK', PL: 'PLN', CZ: 'CZK', KE: 'KES', NG: 'NGN', ZA: 'ZAR', BR: 'BRL', MX: 'MXN', DE: 'EUR', FR: 'EUR', IT: 'EUR', ES: 'EUR', NL: 'EUR', IE: 'EUR', FI: 'EUR', AT: 'EUR', BE: 'EUR', PT: 'EUR' };
  function defCur() { return Y.S.lang === 'vi' ? 'VND' : REG[(String(navigator.language).split('-')[1] || '').toUpperCase()] || 'USD'; }
  var DG = {};
  function digits(c) { if (!(c in DG)) try { DG[c] = new Intl.NumberFormat('en', { style: 'currency', currency: c }).resolvedOptions().maximumFractionDigits; } catch (e) { DG[c] = 2; } return DG[c]; }
  function fmt(a, c) {
    var d = digits(c), v = a / Math.pow(10, d);
    try { return new Intl.NumberFormat(loc(), { style: 'currency', currency: c, minimumFractionDigits: Number.isInteger(v) ? 0 : d }).format(v); } catch (e) { return v + ' ' + c; }
  }
  /* Số để điền lại vào ô nhập, đọc lại bằng money() phải ra đúng số cũ */
  function raw(a, c) { return a ? (a / Math.pow(10, digits(c))).toLocaleString(c === 'VND' ? 'vi-VN' : 'en-US', { maximumFractionDigits: digits(c) }) : ''; }
  function eg(c) { return c === 'VND' ? '45k' : digits(c) ? '12.50' : '1,200'; }

  /* Đọc câu ghi nhanh: "ăn trưa 45k", "hôm qua đổ xăng 1tr2", "lương 15 triệu", "lunch 12.50".
     Số có đơn vị được ưu tiên (nhiều số có đơn vị thì cộng lại); không có thì lấy số cuối. Tiền Việt gõ dưới 1000 mà không có đơn vị là nghìn đồng. */
  var UNIT = { 'trăm nghìn': 1e5, 'trăm ngàn': 1e5, 'trăm triệu': 1e8, 'chục nghìn': 1e4, 'chục ngàn': 1e4, 'chục triệu': 1e7, 'nghìn': 1e3, 'ngàn': 1e3, 'triệu': 1e6, 'trăm': 1e5, 'chục': 1e4, 'tỷ': 1e9, 'tỉ': 1e9, 'tr': 1e6, 'củ': 1e6, 'k': 1e3, 'đồng': 1, 'vnđ': 1, 'vnd': 1, 'đ': 1, '₫': 1 };
  Object.keys(UNIT).forEach(function (u) { var p = plain(u); if (p !== 'ti' && p !== 'cu' && !(p in UNIT)) UNIT[p] = UNIT[u]; });
  var ULIST = Object.keys(UNIT).sort(function (a, b) { return b.length - a.length; }).join('|');
  function num(s, big) {
    var a = s.lastIndexOf('.'), b = s.lastIndexOf(',');
    if (a >= 0 && b >= 0) { var d = a > b ? '.' : ','; return +s.split(d === '.' ? ',' : '.').join('').replace(d, '.'); }
    if (a < 0 && b < 0) return +s;
    var c = a >= 0 ? '.' : ',', p = s.split(c);
    /* 45.000 là bốn mươi lăm nghìn; nhưng 1.250 triệu là 1,25 triệu */
    if (p.slice(1).every(function (x) { return x.length === 3; }) && (p.length > 2 || !big)) return +p.join('');
    return p.length === 2 ? +p.join('.') : NaN;
  }
  function amounts(s, c) {
    var re = new RegExp('(?:([$€£¥₩฿₹₱])\\s?)?(\\d+(?:[.,]\\d+)*)(?:\\s*(' + ULIST.replace('$', '\\$') + '|[$€£¥₩฿₹₱]|' + CUR.join('|') + ')(?!\\p{L}))?', 'giu'), m, out = [];
    while ((m = re.exec(s))) {
      var st = m.index, en = re.lastIndex, pre = s.slice(0, st), post = s.slice(en), u = (m[3] || '').toLowerCase();
      if (/[\p{L}/:]$/u.test(pre) || !u && /^(\s*[/:%]|\p{L})/u.test(post)) continue;
      var k = UNIT[u] || 1, v = num(m[2], k >= 1e6) * k, t;
      if (k > 1) {
        /* 1tr2 = 1,2 triệu; 2k5 = 2,5 nghìn; 1 triệu rưỡi */
        if ((t = /^\s*(rưỡi|ruoi)(?!\p{L})/iu.exec(post))) v += k / 2;
        else if ((t = /^(\d{1,3})(?![\d.,]|\s*\p{L})/u.exec(post)) || (t = /^\s+(\d)\s*$/.exec(post))) v += +('0.' + t[1]) * k;
        else if ((t = /^(\d{1,3})(?=\s)/.exec(post)) && !new RegExp('^\\s*(' + ULIST + ')(?!\\p{L})', 'iu').test(post.slice(t[0].length))) v += +('0.' + t[1]) * k;
        else t = null;
        if (t) { en += t[0].length; re.lastIndex = en; }
      }
      if (!(v > 0)) continue;
      out.push({ v: v, u: !!(u || m[1]), s: st, e: en });
    }
    var w = out.filter(function (x) { return x.u; }); if (!w.length) w = out.slice(-1);
    w.forEach(function (x) { if (!x.u && c === 'VND' && x.v < 1000) x.v *= 1000; });
    return w;
  }
  function minor(l, c) { var a = Math.round(l.reduce(function (s, x) { return s + x.v; }, 0) * Math.pow(10, digits(c))); return a > 0 && a <= 1e14 ? a : 0; }
  function money(s, c) { return minor(amounts(String(s || '').normalize('NFC'), c), c); }
  function shift(d, n) { var p = d.split('-'); return new Date(Date.UTC(+p[0], p[1] - 1, +p[2] + n)).toISOString().slice(0, 10); }
  function ymd(y, m, d) { var x = new Date(Date.UTC(y, m - 1, d)); return x.getUTCMonth() === m - 1 && x.getUTCDate() === d ? x.toISOString().slice(0, 10) : null; }
  function parse(s, c) {
    s = String(s || '').normalize('NFC').trim();
    var today = K.fDay(), d = today, cut = [], m;
    if ((m = /(^|[^\p{L}])(hôm qua|hom qua|tối qua|yesterday)(?!\p{L})/iu.exec(s))) { d = shift(today, -1); cut.push([m.index + m[1].length, m.index + m[0].length]); }
    else if ((m = /(^|[^\p{L}])(hôm kia|hom kia)(?!\p{L})/iu.exec(s))) { d = shift(today, -2); cut.push([m.index + m[1].length, m.index + m[0].length]); }
    else if ((m = /(?:ngày\s+|ngay\s+)?(?<![\d/])(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?(?![\d/])/iu.exec(s))) {
      /* Tiếng Anh ở Mỹ viết tháng trước */
      var us = Y.S.lang !== 'vi' && /-US$/.test(loc()), dd = +m[us ? 2 : 1], mm = +m[us ? 1 : 2], y = +(m[3] || today.slice(0, 4)), x = ymd(y, mm, dd);
      if (x && x > today && !m[3]) x = ymd(y - 1, mm, dd);
      if (x) { d = x; cut.push([m.index, m.index + m[0].length]); }
    }
    var am = amounts(cut.reduce(function (t, z) { return t.slice(0, z[0]) + ' '.repeat(z[1] - z[0]) + t.slice(z[1]); }, s), c);
    var n = s, low = words(s), lp = plain(low);
    am.map(function (z) { return [z.s, z.e]; }).concat(cut).sort(function (a, b) { return b[0] - a[0]; }).forEach(function (z) { n = n.slice(0, z[0]) + ' ' + n.slice(z[1]); });
    n = n.replace(/\s+/g, ' ').replace(/^[\s+,.;:=-]+|[\s+,;:=-]+$/g, '').slice(0, 120);
    var inc = /^\s*\+/.test(s) || /^ (thu|nhận|lương|thưởng|bán|hoàn tiền|được cho|được tặng|lãi|salary|paycheck|bonus|received|refund|sold) /.test(low) || / (tiền lương|nhận lương|lĩnh lương) /.test(low) && !/ trả lương /.test(low) || low === lp && /^ (luong|nhan luong|tien luong|thuong) /.test(low);
    var k = inc ? 'i' : 'o';
    return { a: minor(am, c), many: am.length, k: k, g: guess(k, n || s), n: n && n[0].toUpperCase() + n.slice(1), d: d, c: c };
  }

  /* ------------------------------------------------------------ sổ của bạn: bản gương trên máy, khóa 'yk-tien:<id>' ('may' = chưa đăng nhập)
     { since, items: { mã: { v: khoản | null, at: giờ sửa } }, cho: { mã: 1 chưa gửi } }. Sửa sau thắng, việc xóa giữ v = null. */
  function me() { var u = A.token() && A.user(); return u ? u.id : null; }
  function who() { return me() || 'may'; }
  function key(u) { return 'yk-tien:' + u; }
  function read(u) { var r = null; try { r = JSON.parse(localStorage.getItem(key(u))); } catch (e) { /* hỏng thì lấy lại từ máy chủ */ } return r && r.items && r.cho ? r : { since: 0, items: {}, cho: {} }; }
  function write(u, r) { try { localStorage.setItem(key(u), JSON.stringify(r)); return true; } catch (e) { return false; } }
  function put(id, v) {
    var u = who(), r = read(u);
    r.items[id] = { v: v, at: Math.max(Date.now(), ((r.items[id] || {}).at || 0) + 1) }; r.cho[id] = 1;
    if (!r.items.cfg && id !== 'cfg' && v) { r.items.cfg = { v: { c: v.c }, at: 1 }; r.cho.cfg = 1; }
    write(u, r); send();
  }
  function get(id) { var x = read(who()).items[id]; return x ? x.v : null; }
  function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function myCur() { var x = get('cfg'); return x ? x.c : defCur(); }
  function limit(r, mo, c) {
    var k = Object.keys(r.items).filter(function (i) { return i[0] === 'b' && r.items[i].v && r.items[i].v.c === c && i.slice(1) <= mo; }).sort().pop();
    return k ? r.items[k].v.a : 0;
  }
  function mine(r, mo) {
    return Object.keys(r.items).filter(function (i) { var v = r.items[i].v; return i[0] === 'x' && v && v.d.slice(0, 7) === mo; }).map(function (i) { return Object.assign({ id: i, at: r.items[i].at }, r.items[i].v); }).sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : b.at - a.at; });
  }
  function total(l, k, c) { return l.reduce(function (s, x) { return x.k === k && x.c === c ? s + x.a : s; }, 0); }

  var busy = false, again = false, syncAt = 0, retry = 0, wait = 0, soon = 0;
  function send() { clearTimeout(soon); soon = setTimeout(sync, 600); }
  async function sync() {
    var u = me(); if (!u) return;
    if (busy) { again = true; return; }
    busy = true; clearTimeout(retry); syncAt = Date.now();
    try {
      do {
        again = false;
        var r = read(u), was = JSON.stringify(r), ks = Object.keys(r.cho).sort().slice(0, 400), sent = {};
        var res = await A.post('/money/sync', { since: Math.max(0, r.since - 5000), items: ks.map(function (k) { sent[k] = r.items[k].at; return { id: k, v: r.items[k].v, at: r.items[k].at }; }) });
        if (me() !== u) return;
        r = read(u); /* trong lúc chờ có thể vừa ghi thêm */
        ks.forEach(function (k) { if (r.items[k] && r.items[k].at === sent[k]) delete r.cho[k]; });
        res.items.forEach(function (x) { if (!r.cho[x.id] || x.at > r.items[x.id].at) { r.items[x.id] = { v: x.v, at: x.at }; delete r.cho[x.id]; } });
        r.since = res.now; write(u, r); wait = 0;
        if (JSON.stringify(r) !== was) paint();
      } while (again || Object.keys(read(u).cho).length);
    } catch (e) {
      /* Máy chủ ngủ, mất mạng: thử lại thưa dần. Lỗi khác thì chờ lần mở sau */
      if (e.net || e.status >= 500) { wait = Math.min(300000, wait ? wait * 2 : 15000); retry = setTimeout(sync, wait); }
      paint();
    } finally { busy = false; }
  }
  /* Đăng nhập: đưa phần ghi lúc chưa đăng nhập vào tài khoản. Đăng xuất: dọn bản trên máy (nếu đã gửi hết), để người dùng chung máy không đọc được */
  function owner() {
    var u = me(), was = localStorage.getItem('yk-tien-u');
    if (was && was !== u && !Object.keys(read(was).cho).length) localStorage.removeItem(key(was));
    if (u) {
      var g = read('may');
      if (Object.keys(g.items).length) {
        var r = read(u);
        Object.keys(g.items).forEach(function (i) { if (!r.items[i] || g.items[i].at > r.items[i].at) { r.items[i] = g.items[i]; r.cho[i] = 1; } });
        if (write(u, r)) localStorage.removeItem(key('may'));
      }
      localStorage.setItem('yk-tien-u', u); sync();
    } else localStorage.removeItem('yk-tien-u');
    if (was !== u) { ov = {}; if (on()) Y.render(); }
  }

  /* ------------------------------------------------------------ sổ của nhà */
  var FA = { k: '', s: [], h: [], t: [], c: null };
  function fam() { var F = K.FM(); return F.fid && F.cl === 2 && K.CLOUD.on && K.CLOUD.srv ? F : null; }
  function ok(x) { return x && x.a > 0 && /^[A-Z]{3}$/.test(x.c) && /^\d{4}-\d\d-\d\d$/.test(x.d); }
  function watch() {
    var F = fam(), C = K.CLOUD; if (!F) { FA = { k: '', s: [], h: [], t: [], c: null }; return null; }
    var k = F.fid + C.uid; if (FA.k !== k) FA = { k: k, s: [], h: [], t: [], c: null };
    [['tcs', 's'], ['tch', 'h'], ['tct', 't'], ['tcc', 'c']].forEach(function (z) {
      var w = 'tn' + z[0] + F.fid; if (C.w[w]) return;
      C.w[w] = C.be.watch('families/' + F.fid + '/' + z[0], function (l) {
        if (FA.k !== k) return;
        FA[z[1]] = z[0] === 'tcc' ? l[0] && l[0].c || null : z[0] === 'tch' ? l.filter(function (x) { return x.n && x.day; }) : l.filter(ok);
        paint();
      });
    });
    return F;
  }
  function famCur() { return FA.c || myCur(); }
  function fset(F, p, d) { return K.CLOUD.be.set('families/' + F.fid + '/' + p, d); }
  function fdel(fid, p) { return K.CLOUD.be.del('families/' + fid + '/' + p).catch(function (e) { if (e.status !== 404) throw e; }); }
  function myName() { var F = K.FM(); return F.me || K.pfName() || (A.user() || {}).name || '?'; }
  function setFamCur(F, c) { return FA.c ? Promise.resolve() : fset(F, 'tcc/cfg', { c: c }); }
  function famRows(mo) {
    return FA.s.map(function (x) { return Object.assign({ id: x._id }, x, { k: 'o' }); }).concat(FA.t.map(function (x) { return Object.assign({ id: x._id }, x, { k: 'o', bill: 1 }); }))
      .filter(function (x) { return x.d.slice(0, 7) === mo; }).sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : (b.at || 0) - (a.at || 0); });
  }
  function days(mo) { var p = mo.split('-'); return new Date(Date.UTC(+p[0], +p[1], 0)).getUTCDate(); }
  function dueOf(h, mo) { return mo + '-' + String(Math.min(h.day, days(mo))).padStart(2, '0'); }
  function between(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); }
  function moAdd(mo, n) { var p = mo.split('-'); return new Date(Date.UTC(+p[0], p[1] - 1 + n, 1)).toISOString().slice(0, 7); }
  /* Hóa đơn cần xem lúc này: tháng này, tháng trước còn thiếu, và khoản trả một lần chưa trả */
  function dueList() {
    var mo = K.fDay().slice(0, 7), pre = moAdd(mo, -1), out = [];
    FA.h.forEach(function (h) {
      (h.r ? [pre, mo] : [h.m]).forEach(function (m) {
        if (m < h.m) return;
        var pay = FA.t.filter(function (x) { return x._id === h._id + '_' + m; })[0];
        if (pay && m !== mo && pay.d.slice(0, 7) !== mo) return;
        if (pay && m !== mo && h.r) return;
        out.push({ h: h, m: m, pay: pay, due: dueOf(h, m) });
      });
    });
    return out.sort(function (a, b) { return !a.pay === !b.pay ? (a.due < b.due ? -1 : 1) : a.pay ? 1 : -1; });
  }

  /* ------------------------------------------------------------ màn */
  var mo = null, ov = {}, text = { me: '', nha: '' }, both = localStorage.getItem('yk-tien-ca') !== '0';
  function on() { return Y.view === 'tien' || Y.view === 'tiennha'; }
  function month() { var n = K.fDay().slice(0, 7); return mo && mo < n ? mo : n; }
  function moName(m) { var p = m.split('-'); return new Date(Date.UTC(+p[0], p[1] - 1, 1)).toLocaleDateString(loc(), { month: 'long', year: 'numeric', timeZone: 'UTC' }); }
  function dName(d) {
    var t = K.fDay(); if (d === t) return L('Hôm nay'); if (d === shift(t, -1)) return L('Hôm qua');
    return new Date(d + 'T00:00:00Z').toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'numeric', timeZone: 'UTC' });
  }
  function dShort(d) { return new Date(d + 'T00:00:00Z').toLocaleDateString(loc(), { day: 'numeric', month: 'numeric', timeZone: 'UTC' }); }
  function lock() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'; }
  function head(f) {
    return '<h1>💰 ' + L(f ? 'Tài chính gia đình' : 'Tài chính của bạn') + '</h1><p class="tn-lock">' + lock() + L(f ? 'Chỉ người trong nhóm nhà thấy' : 'Chỉ mình bạn thấy') + '</p>' +
      '<div class="tn-tab">' + [['tien', 'Của bạn'], ['tiennha', 'Gia đình']].map(function (x, i) { return '<button data-go="' + x[0] + '"' + (!!f === !!i ? ' class="on" aria-current="page"' : '') + '>' + L(x[1]) + '</button>'; }).join('') + '</div>';
  }
  /* Số chính của tháng */
  function left(r, m) {
    var c = myCur(), l = mine(r, m), out = total(l, 'o', c), inc = total(l, 'i', c), lim = limit(r, m, c);
    return { c: c, l: l, out: out, inc: inc, lim: lim, base: lim || inc, rest: (lim || inc) - out };
  }
  function hero() {
    var m = month(), now = m === K.fDay().slice(0, 7), x = left(read(who()), m), h = '';
    if (!now) h = '<small>' + L('Đã chi trong {m}', { m: moName(m) }) + '</small><b>' + fmt(x.out, x.c) + '</b>' + (x.inc || x.lim ? '<p>' + (x.lim ? L('Đã chi {a} trong {b}.', { a: fmt(x.out, x.c), b: fmt(x.lim, x.c) }) : L('Đã chi {a}, thu {b}.', { a: fmt(x.out, x.c), b: fmt(x.inc, x.c) })) + '</p>' : '');
    else if (!x.base) h = '<small>' + L('Tháng này đã chi') + '</small><b>' + fmt(x.out, x.c) + '</b><p>' + L('Đặt một mức chi, app sẽ cho biết tháng này bạn còn tiêu được bao nhiêu.') + '</p>';
    else {
      var n = days(m) - +K.fDay().slice(8) + 1, d = digits(x.c), step = x.c === 'VND' ? 1000 : Math.pow(10, d), per = Math.floor(x.rest / n / step) * step;
      h = '<small>' + L(x.rest < 0 ? 'Tháng này đã vượt' : 'Tháng này còn tiêu được') + '</small><b>' + fmt(Math.abs(x.rest), x.c) + '</b>' +
        '<i class="tn-bar" aria-hidden="true"><i style="width:' + Math.min(100, Math.round(x.out / x.base * 100)) + '%"></i></i>' +
        '<p>' + (x.lim ? L('Đã chi {a} trong {b}.', { a: fmt(x.out, x.c), b: fmt(x.lim, x.c) }) : L('Đã chi {a}, thu {b}.', { a: fmt(x.out, x.c), b: fmt(x.inc, x.c) })) + ' ' +
        (x.rest < 0 ? x.lim ? L('Mức này là do bạn đặt, đổi lúc nào cũng được.') : '' : n === 1 ? L('Hôm nay là ngày cuối tháng.') : per > 0 ? L('Còn {n} ngày, khoảng {x} mỗi ngày.', { n: n, x: fmt(per, x.c) }) : '') + '</p>';
    }
    return h + (now ? '<button class="mx-btn sm' + (x.base ? ' ghost' : '') + '" data-tn="lim">' + L(x.lim ? 'Đổi mức chi' : 'Đặt mức chi mỗi tháng') + '</button>' : '');
  }
  function monthNav() {
    var m = month(), now = K.fDay().slice(0, 7);
    return '<div class="tn-mo"><button data-tn="pre" aria-label="' + esc(L('Tháng trước')) + '">‹</button><h2>' + esc(moName(m)) + '</h2><button data-tn="nxt" aria-label="' + esc(L('Tháng sau')) + '"' + (m >= now ? ' disabled' : '') + '>›</button></div>';
  }
  /* Chi vào việc gì, và lời nhắc khi có khoản bằng tiền khác */
  function sums(l, c) {
    var odd = l.filter(function (x) { return x.c !== c; }).length, sum = {}, all = total(l, 'o', c);
    l.forEach(function (x) { if (x.k === 'o' && x.c === c) { var g = cat('o', x.g)[0]; sum[g] = (sum[g] || 0) + x.a; } });
    var gs = Object.keys(sum).sort(function (a, b) { return sum[b] - sum[a]; });
    return (gs.length > 1 ? '<details class="tn-g"' + (openG ? ' open' : '') + '><summary>' + L('Chi vào việc gì') + '</summary>' + gs.map(function (g) {
      var z = cat('o', g); return '<div><span>' + z[1] + ' ' + L(z[2]) + '</span><b>' + fmt(sum[g], c) + '</b><i class="tn-bar" aria-hidden="true"><i style="width:' + Math.max(2, Math.round(sum[g] / all * 100)) + '%"></i></i></div>'; }).join('') + '</details>' : '') +
      (odd ? '<p class="mx-mut mx-small">' + L('Có {n} khoản bằng tiền khác, không cộng vào đây.', { n: odd }) + '</p>' : '');
  }
  function rows(l, c) {
    var by = {}, ds = [];
    l.forEach(function (x) { if (!by[x.d]) { by[x.d] = []; ds.push(x.d); } by[x.d].push(x); });
    return sums(l, c) +
      (ds.length ? ds.map(function (d) {
        return '<h3 class="tn-d">' + esc(dName(d)) + '</h3>' + by[d].map(function (x) {
          var z = cat(x.k, x.g), sub = [x.n && x.n !== L(z[2]) ? L(z[2]) : '', x.f ? L('Đã chia sẻ với nhà') : ''].filter(Boolean).join(' · ');
          return '<button class="tn-r" data-tn-e="' + esc(x.id) + '" data-w="me"><i>' + z[1] + '</i><span>' + (x.n ? esc(x.n) : L(z[2])) + (sub ? '<small>' + sub + '</small>' : '') + '</span><b' + (x.k === 'i' ? ' class="in">+' : '>') + fmt(x.a, x.c) + '</b></button>';
        }).join(''); }).join('') : '<div class="mx-empty">' + L('Chưa ghi khoản nào trong tháng này.') + '</div>');
  }
  var openG = false;
  /* Bảng cả năm của nhà: mỗi tháng một dòng (tháng mới ở trên), bấm vào thì mở bảng ngày chi, lý do chi, ai chi, số tiền */
  var famMo = null, yr = null; /* famMo: null = tháng này, '' = đang gập hết */
  function year() { return yr || (famMo || K.fDay()).slice(0, 4); }
  function openMo() { return famMo === null ? K.fDay().slice(0, 7) : famMo; }
  function moTable(l, c) {
    var uid = K.CLOUD.uid;
    return '<div class="tn-md">' + (l.length ? sums(l, c) + '<table class="tn-t"><thead><tr>' + ['Ngày chi', 'Lý do chi', 'Ai chi', 'Số tiền'].map(function (x) { return '<th scope="col">' + L(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + l.map(function (x) {
      var z = cat('o', x.g), g = L(z[2]);
      return '<tr><td>' + dShort(x.d) + '</td><td><button data-tn-e="' + esc(x.id) + '" data-w="' + (x.bill ? 't' : 's') + '"' + (x.by !== uid ? ' data-by="' + esc(x.w || '?') + '"' : '') + '>' + (x.n ? esc(x.n) : g) + '</button><small>' + z[1] + ' ' + (x.bill ? L('Hóa đơn') : g) + '</small></td><td>' + esc(x.w || '?') + '</td><td>' + fmt(x.a, x.c) + '</td></tr>';
    }).join('') + '</tbody></table>' : '<p class="mx-mut">' + L('Chưa ghi khoản nào trong tháng này.') + '</p>') + '</div>';
  }
  function yearTable() {
    var y = year(), now = K.fDay().slice(0, 7), c = famCur(), ms = [], top = 0, all = 0, o = openMo();
    for (var i = 12; i > 0; i--) { var m = y + '-' + String(i).padStart(2, '0'); if (m <= now) { var l = famRows(m), a = total(l, 'o', c); ms.push({ m: m, l: l, a: a }); all += a; top = Math.max(top, a); } }
    return '<div class="tn-mo"><button data-tn="ypre" aria-label="' + esc(L('Năm trước')) + '">‹</button><h2>' + L('Bảng chi năm {y}', { y: y }) + '</h2><button data-tn="ynxt" aria-label="' + esc(L('Năm sau')) + '"' + (y >= now.slice(0, 4) ? ' disabled' : '') + '>›</button></div>' +
      '<p class="tn-ya">' + L('Cả năm đã chi') + ' <b>' + fmt(all, c) + '</b></p>' + ms.map(function (z) {
        var on = z.m === o, p = z.m.split('-'), nm = new Date(Date.UTC(+p[0], p[1] - 1, 1)).toLocaleDateString(loc(), { month: 'long', timeZone: 'UTC' });
        return '<div class="tn-ym' + (on ? ' on' : '') + '"><button data-tn-m="' + z.m + '" aria-expanded="' + on + '"><span>' + esc(nm) + '<small>' + (z.l.length ? L('{n} khoản', { n: z.l.length }) : L('Chưa ghi')) + '</small></span><b>' + (z.l.length ? fmt(z.a, c) : '–') + '</b><em aria-hidden="true">›</em>' + (z.a ? '<i class="tn-bar" aria-hidden="true"><i style="width:' + Math.round(z.a / top * 100) + '%"></i></i>' : '') + '</button>' + (on ? moTable(z.l, c) : '') + '</div>';
      }).join('');
  }
  function curBox(c) {
    var l = CUR.indexOf(c) < 0 ? [c].concat(CUR) : CUR, nm = null; try { nm = new Intl.DisplayNames([loc()], { type: 'currency' }); } catch (e) { /* máy cũ */ }
    return '<label class="tn-cur"><span>' + L('Loại tiền') + '</span><select data-tn-cur>' + l.map(function (x) { return '<option value="' + x + '"' + (x === c ? ' selected' : '') + '>' + x + (nm ? ' · ' + esc(nm.of(x)) : '') + '</option>'; }).join('') + '</select></label><p class="mx-mut mx-small">' + L('Đổi loại tiền không quy đổi các khoản đã ghi.') + '</p>';
  }
  function list() { var x = left(read(who()), month()); return monthNav() + rows(x.l, x.c); }
  function foot() {
    var w = Object.keys(read(who()).cho).length;
    return curBox(myCur()) + (me() ? '<p class="mx-mut mx-small">' + L(w ? 'Đang chờ gửi lên máy chủ. App sẽ tự gửi lại.' : 'Đã lưu trong tài khoản của bạn, đổi máy vẫn còn.') + '</p>'
      : '<p class="mx-mut">' + L('Đang lưu trên máy này. Đăng nhập để đổi máy vẫn còn.') + '</p><button class="mx-btn ghost" data-tn="login">' + L('Đăng nhập') + '</button>');
  }
  function form(w) {
    var c = w === 'me' ? myCur() : famCur();
    return '<form class="tn-f" data-tn-f="' + w + '"><label for="tnX">' + L(w === 'me' ? 'Ghi nhanh' : 'Cả nhà vừa chi gì?') + '</label><div><input id="tnX" maxlength="160" autocomplete="off" enterkeyhint="done" placeholder="' + esc(c === 'VND' && Y.S.lang === 'vi' ? L(w === 'me' ? 'Ví dụ: ăn trưa 45k' : 'Ví dụ: đi chợ 200k') : EN[w === 'me' ? 'Ví dụ: ăn trưa 45k' : 'Ví dụ: đi chợ 200k']) + '" value="' + esc(text[w]) + '"><button class="mx-btn">' + L('Ghi lại') + '</button></div><div id="tnP" aria-live="polite">' + preview(w) + '</div></form>';
  }
  function draft(w) { var p = parse(text[w], w === 'me' ? myCur() : famCur()); if (w === 'nha' && p.k === 'i') { p.k = 'o'; p.g = guess('o', p.n); } if (ov.k && w === 'me' && ov.k !== p.k) { p.k = ov.k; p.g = guess(p.k, p.n); } if (ov.g) p.g = cat(p.k, ov.g)[0]; if (ov.d) p.d = ov.d; return p; }
  function gSel(k, g, attr) { return '<select ' + attr + ' aria-label="' + esc(L('Nhóm')) + '">' + cats(k).map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === g ? ' selected' : '') + '>' + x[1] + ' ' + L(x[2]) + '</option>'; }).join('') + '</select>'; }
  function seg(k) { return '<span class="tn-k" role="group">' + [['o', 'Chi'], ['i', 'Thu']].map(function (x) { return '<button type="button" data-tn-k="' + x[0] + '" aria-pressed="' + (k === x[0]) + '">' + L(x[1]) + '</button>'; }).join('') + '</span>'; }
  function preview(w) {
    if (!text[w].trim()) return '';
    var p = draft(w); if (!p.a) return '<p class="mx-mut">' + L('Viết thêm số tiền, ví dụ {x}.', { x: eg(p.c) }) + '</p>';
    var nha = w === 'nha';
    return '<div class="tn-p"><b>' + fmt(p.a, p.c) + '</b>' + (p.many > 1 ? '<small>' + L('cộng {n} số', { n: p.many }) + '</small>' : '') + (nha ? '<small>' + (p.n ? L('Lý do chi') + ': <strong>' + esc(p.n) + '</strong>' : L('Viết thêm lý do chi để cả nhà cùng hiểu.')) + '</small>' : '') + '</div><div class="tn-p">' + (w === 'me' ? seg(p.k) : '') + gSel(p.k, p.g, 'data-tn-g') + '<label class="tn-dd"><span>' + L(nha ? 'Ngày chi' : 'Ngày') + '</span><input type="date" data-tn-d required max="' + K.fDay() + '" value="' + p.d + '"></label></div>' +
      (w === 'nha' ? '<label class="tn-ck"><input type="checkbox" data-tn-ca' + (both ? ' checked' : '') + '> ' + L('Ghi cả vào sổ của tôi') + '</label>' : '');
  }
  function bills() {
    var t = K.fDay(), l = dueList();
    return '<div class="tn-bh"><h2>🧾 ' + L('Hóa đơn chung') + '</h2><button class="mx-lnk" data-tn="hd">＋ ' + L('Thêm hóa đơn') + '</button></div>' + (l.length ? X.pushNote(L('App nhắc cả nhà trước hạn 1 ngày và đúng ngày đến hạn.')) : '') + (l.length ? l.map(function (z) {
      var n = between(t, z.due), late = !z.pay && n < 0;
      var s = z.pay ? '✓ ' + L('{x} đã trả ngày {d}', { x: esc(z.pay.w || '?'), d: dShort(z.pay.d) }) : n === 0 ? L('Hôm nay đến hạn') : n > 0 ? L('Còn {n} ngày', { n: n }) : L('Quá hạn {n} ngày', { n: -n });
      if (z.h.r && z.m !== t.slice(0, 7)) s = L('chưa trả của {m}', { m: esc(moName(z.m)) }) + ' · ' + s;
      return '<div class="tn-b' + (z.pay ? ' ok' : late ? ' late' : '') + '"><button class="tn-bn" data-tn-h="' + esc(z.h._id) + '"><b>' + esc(z.h.n) + '</b><span>' + (z.pay ? fmt(z.pay.a, z.pay.c) : z.h.a ? fmt(z.h.a, z.h.c) : '') + '</span><small>' + s + '</small></button><button class="mx-btn sm' + (z.pay ? ' ghost' : '') + '" data-tn-t="' + esc(z.h._id + '_' + z.m) + '">' + L(z.pay ? 'Đã trả' : 'Ghi đã trả') + '</button></div>';
    }).join('') : '<p class="mx-mut">' + L('Chưa có hóa đơn nào. Thêm tiền điện, tiền nước, tiền nhà để cả nhà biết khoản nào đã trả.') + '</p>');
  }
  function famHero() {
    var l = famRows(K.fDay().slice(0, 7)), f = (window.YKFAM && YKFAM.fams()[K.FM().fid]) || {};
    return '<small>' + L('Tháng này cả nhà đã chi') + '</small><b>' + fmt(total(l, 'o', famCur()), famCur()) + '</b>' + (f.err ? '<p>' + L('Chưa tải được sổ của nhà. App sẽ tự thử lại.') + '</p>' : '');
  }
  function famList() { return '<h2>📒 ' + L('Sổ chung của nhà') + '</h2>' + yearTable(); }

  Y.V.tien = function () {
    return head() + '<section class="tn-hero" id="tnHero">' + hero() + '</section>' + form('me') + '<section id="tnList">' + list() + '</section><section id="tnFoot">' + foot() + '</section>';
  };
  Y.V.tiennha = function () {
    var F = K.FM(), h = head(1);
    if (!A.token()) return h + '<div class="tn-hero"><p>' + L('Sổ chung nằm trong nhóm Gia đình. Tạo nhóm, mời người nhà vào, rồi cả nhà cùng ghi.') + '</p><button class="mx-btn" data-tn="login">' + L('Đăng nhập') + '</button></div>';
    if (!F.fid) return h + '<div class="tn-hero"><p>' + L('Sổ chung nằm trong nhóm Gia đình. Tạo nhóm, mời người nhà vào, rồi cả nhà cùng ghi.') + '</p><button class="mx-btn" data-go="famstart">' + L('Tạo nhóm Gia đình') + '</button></div>';
    if (!watch()) return h + '<div class="mx-empty">' + L('Đang nối với máy chủ…') + '</div>';
    return h + '<section class="tn-hero" id="tnHero">' + famHero() + '</section>' + form('nha') + '<section id="tnBill">' + bills() + '</section><section id="tnList">' + famList() + '</section><section id="tnFoot">' + curBox(famCur()) + '</section>';
  };
  /* Chỉ vẽ lại phần số liệu, giữ nguyên ô đang gõ */
  function paint() {
    if (!on()) { var s = $('#tnSelf'); if (s) s.outerHTML = selfCard(); return; }
    var f = Y.view === 'tiennha', set = function (i, h) { var e = $(i); if (e && !e.contains(document.activeElement && /^(SELECT)$/.test(document.activeElement.tagName) ? document.activeElement : null)) e.innerHTML = h; };
    if (f && (!fam() || !$('#tnBill'))) { if (fam()) Y.render(); return; }
    set('#tnHero', f ? famHero() : hero()); set('#tnList', f ? famList() : list()); set('#tnFoot', f ? curBox(famCur()) : foot()); if (f) set('#tnBill', bills());
    var p = $('#tnP'); if (p && !p.contains(document.activeElement)) p.innerHTML = preview(f ? 'nha' : 'me');
  }

  /* ------------------------------------------------------------ lối vào */
  function selfCard() {
    var x = left(read(who()), K.fDay().slice(0, 7)), any = x.base || x.l.length;
    return '<button class="tn-in" id="tnSelf" data-go="tien"><i>💰</i><span><b>' + L('Tài chính của bạn') + '</b><small>' + (any ? L(x.base ? x.rest < 0 ? 'Tháng này đã vượt' : 'Tháng này còn tiêu được' : 'Tháng này đã chi') + ' <strong>' + fmt(Math.abs(x.base ? x.rest : x.out), x.c) + '</strong>' : L('Ghi thu chi, xem tháng này còn tiêu được bao nhiêu')) + '</small></span><em aria-hidden="true">›</em></button>';
  }
  function famCard() { return '<button class="tn-in" data-go="tiennha"><i>💰</i><span><b>' + L('Tài chính gia đình') + '</b><small>' + L('Sổ chung của nhà, hóa đơn chung') + '</small></span><em aria-hidden="true">›</em></button>'; }
  (function () {
    var s = Y.V.self, c = Y.V.famc, p = Y.V.famp;
    Y.V.self = function () { var h = s(); return h.indexOf('<section class="sfbox">') < 0 ? h : h.replace('<section class="sfbox">', function (m) { return selfCard() + m; }); };
    Y.V.famc = function () { var h = c(), k = '<div class="hhsec">'; return !K.FM().fid ? h : h.indexOf(k) < 0 ? h + famCard() : h.replace(k, function (m) { return famCard() + m; }); };
    Y.V.famp = function () { var h = p(); return K.FM().fid ? h + famCard() : h; };
  })();

  /* ------------------------------------------------------------ bảng sửa, mức chi, hóa đơn, trả hóa đơn */
  var ed = null;
  function fld(l, h) { return '<label>' + l + h + '</label>'; }
  function amt(a, c, need) { return '<input name="a" inputmode="text" autocomplete="off" maxlength="40" value="' + esc(raw(a, c)) + '" placeholder="' + esc(eg(c)) + '"' + (need ? ' required' : '') + ' data-tn-a><small class="tn-sh" aria-live="polite">' + (a ? fmt(a, c) : '') + '</small>'; }
  function done() { return '<p class="tn-er" role="alert"></p><button class="mx-btn">' + L('Lưu') + '</button>'; }
  function openEdit(id, w) {
    var F = fam(), x = w === 'me' ? get(id) : FA.s.filter(function (z) { return z._id === id; })[0]; if (!x) return;
    ed = { t: 'e', id: id, w: w, c: x.c, k: w === 'me' ? x.k : 'o', f: x.f || '' };
    var bill = /^xh_/.test(id);
    X.sheet('<form class="mx-form" data-tn-s>' + (w === 'me' ? seg(ed.k) : '') + fld(L('Số tiền') + ' (' + ed.c + ')', amt(x.a, x.c, 1)) + fld(L(w === 'me' ? 'Ghi chú' : 'Lý do chi'), '<input name="n" maxlength="120" autocomplete="off" value="' + esc(x.n || '') + '">') + fld(L('Nhóm'), gSel(ed.k, cat(ed.k, x.g)[0], 'name="g"')) + fld(L('Ngày'), '<input name="d" type="date" required max="' + K.fDay() + '" value="' + x.d + '">') +
      (w === 'me' && !bill && (F || x.f) ? '<label class="tn-ck"' + (ed.k === 'i' ? ' hidden' : '') + '><input type="checkbox" name="f"' + (x.f ? ' checked' : '') + '><span>' + L('Cho nhà cùng thấy khoản này') + '<small>' + L('Khoản này sẽ hiện trong Sổ chung của nhà.') + '</small></span></label>' : '') + done() + '</form><button class="mx-lnk danger" data-tn="del">' + L('Xóa') + '</button>', { title: L('Sửa khoản này'), id: 'tiensua' });
  }
  function openLimit() {
    var c = myCur(), a = limit(read(who()), K.fDay().slice(0, 7), c); ed = { t: 'l', c: c };
    X.sheet('<form class="mx-form" data-tn-s><p>' + L('Mỗi tháng bạn định tiêu khoảng bao nhiêu?') + '</p>' + fld(L('Mức chi mỗi tháng') + ' (' + c + ')', amt(a, c)) + '<p class="mx-mut mx-small">' + L('Mức này dùng từ tháng này trở đi. Bỏ trống nếu không muốn đặt.') + '</p>' + done() + '</form>', { title: L('Mức chi mỗi tháng'), id: 'tienmuc', focus: 'input' });
  }
  function openBill(id) {
    var h = FA.h.filter(function (z) { return z._id === id; })[0] || { n: '', a: 0, c: famCur(), day: +K.fDay().slice(8), r: 1 }; ed = { t: 'h', id: id, c: h.c, m: h.m, g: h.g };
    X.sheet('<form class="mx-form" data-tn-s>' + fld(L('Tên hóa đơn'), '<input name="n" maxlength="60" autocomplete="off" placeholder="' + esc(L('Ví dụ: Tiền điện')) + '" value="' + esc(h.n) + '" required>') + fld(L('Số tiền (bỏ trống nếu mỗi tháng một khác)'), amt(h.a, h.c)) + fld(L('Hạn trả ngày mấy trong tháng'), '<select name="day">' + Array.from({ length: 31 }, function (_, i) { return '<option' + (i + 1 === h.day ? ' selected' : '') + '>' + (i + 1) + '</option>'; }).join('') + '</select>') +
      '<label class="tn-ck"><input type="checkbox" name="r"' + (h.r ? ' checked' : '') + '> ' + L('Tháng nào cũng có') + '</label>' + done() + '</form>' + (id ? '<button class="mx-lnk danger" data-tn="hdel">' + L('Xóa') + '</button>' : ''), { title: L(id ? 'Sửa hóa đơn' : 'Thêm hóa đơn'), id: 'tienhd', focus: id ? '' : 'input' });
  }
  function openPay(id) {
    var i = id.lastIndexOf('_'), h = FA.h.filter(function (z) { return z._id === id.slice(0, i); })[0], p = FA.t.filter(function (z) { return z._id === id; })[0], F = fam(); if (!F || !h && !p) return;
    if (p && p.by !== K.CLOUD.uid) return Y.toast(L('Khoản này do {x} ghi, chỉ người đó sửa được.', { x: p.w || '?' }));
    var nm = myName(), l = [nm].concat(F.members.filter(function (m) { return m.id !== K.CLOUD.uid && m.id !== 'me'; }).map(function (m) { return m.n; })).filter(function (n, j, a) { return n && a.indexOf(n) === j; });
    if (p && l.indexOf(p.w) < 0) l.push(p.w);
    var x = p || { n: h.n, a: h.a, c: h.c, d: K.fDay(), w: nm, g: h.g }; ed = { t: 't', id: id, c: x.c, n: x.n, g: x.g, me: nm };
    X.sheet('<form class="mx-form" data-tn-s><p><b>' + esc(x.n) + '</b></p>' + fld(L('Số tiền') + ' (' + x.c + ')', amt(x.a, x.c, 1)) + fld(L('Ai trả?'), '<select name="w">' + l.map(function (n) { return '<option value="' + esc(n) + '"' + (n === x.w ? ' selected' : '') + '>' + esc(n === nm ? L('{x} (bạn)', { x: n }) : n) + '</option>'; }).join('') + '</select>') + fld(L('Ngày'), '<input name="d" type="date" required max="' + K.fDay() + '" value="' + x.d + '">') +
      '<label class="tn-ck"' + (x.w !== nm ? ' hidden' : '') + '><input type="checkbox" name="ca"' + ((p ? get('xh_' + id) : both) ? ' checked' : '') + '> ' + L('Ghi cả vào sổ của tôi') + '</label>' + done() + '</form>' + (p ? '<button class="mx-lnk danger" data-tn="tdel">' + L('Bỏ ghi đã trả') + '</button>' : ''), { title: L(p ? 'Đã trả' : 'Ghi đã trả'), id: 'tientra', focus: x.a ? '' : 'input' });
  }
  /* Ghi vào sổ nhà trước; được rồi mới ghi sổ riêng, để hai bên không lệch */
  async function save(f) {
    var v = function (n) { var e = f.elements[n]; return e ? e.type === 'checkbox' ? e.checked && !e.closest('[hidden]') : e.value.trim() : ''; };
    var a = money(v('a'), ed.c), F = fam(), at = Date.now(), bad = function (m) { var e = new Error(m); e.mine = 1; throw e; };
    if (v('a') && !a || !a && (ed.t === 'e' || ed.t === 't')) bad(L('Số tiền chưa đúng. Ví dụ: {x}.', { x: eg(ed.c) }));
    if (ed.t === 'l') put('b' + K.fDay().slice(0, 7), { a: a, c: ed.c });
    else if (ed.t === 'e') {
      var x = { k: ed.k, a: a, c: ed.c, g: v('g'), n: v('n'), d: v('d') }, s = { a: a, c: x.c, g: x.g, n: x.n, d: x.d, w: myName(), at: at };
      if (ed.w !== 'me') { if (!F) bad(L('Chưa lưu được vào sổ của nhà. Bạn thử lại nhé.')); await fset(F, 'tcs/' + ed.id, s); if (get(ed.id)) put(ed.id, Object.assign({ f: F.fid }, x)); return; }
      var bill = /^xh_/.test(ed.id), want = bill ? false : ed.k === 'o' && (f.elements.f ? v('f') : false);
      if (want) { if (!F) bad(L('Chưa lưu được vào sổ của nhà. Bạn thử lại nhé.')); await fset(F, 'tcs/' + ed.id, s); await setFamCur(F, x.c); x.f = F.fid; if (ed.f && ed.f !== F.fid) await fdel(ed.f, 'tcs/' + ed.id); }
      else if (ed.f && !bill) await fdel(ed.f, 'tcs/' + ed.id);
      else if (bill && ed.f) x.f = ed.f;
      put(ed.id, x);
    } else {
      if (!F) bad(L('Chưa lưu được vào sổ của nhà. Bạn thử lại nhé.'));
      if (ed.t === 'h') {
        if (!v('n')) bad(L('Bạn điền tên hóa đơn nhé.'));
        var g = guess('o', v('n')); await fset(F, 'tch/' + (ed.id || 'h' + newId()), { n: v('n'), a: a, c: ed.c, day: +v('day'), r: v('r') ? 1 : 0, m: ed.m || K.fDay().slice(0, 7), g: g === 'khac' ? 'nha' : g, at: at });
      } else {
        await fset(F, 'tct/' + ed.id, { n: ed.n, a: a, c: ed.c, g: ed.g || 'nha', d: v('d'), w: v('w'), at: at });
        if (v('ca')) put('xh_' + ed.id, { k: 'o', a: a, c: ed.c, g: ed.g || 'nha', n: ed.n, d: v('d'), f: F.fid }); else if (get('xh_' + ed.id)) put('xh_' + ed.id, null);
      }
      await setFamCur(F, ed.c);
    }
  }
  async function remove(t) {
    var F = fam();
    if (t === 'del') {
      if (ed.w !== 'me') { await fdel(F.fid, 'tcs/' + ed.id); var x = get(ed.id); if (x) { x = Object.assign({}, x); delete x.f; put(ed.id, x); } }
      else { if (ed.f && !/^xh_/.test(ed.id)) await fdel(ed.f, 'tcs/' + ed.id); put(ed.id, null); }
    } else if (t === 'hdel') await fdel(F.fid, 'tch/' + ed.id);
    else { await fdel(F.fid, 'tct/' + ed.id); if (get('xh_' + ed.id)) put('xh_' + ed.id, null); }
  }
  function why(e) { return e.mine || e.net || e.status ? e.message : L('Chưa lưu được vào sổ của nhà. Bạn thử lại nhé.'); }

  document.addEventListener('input', function (e) {
    if (e.target.id === 'tnX') { var w = e.target.form.dataset.tnF; text[w] = e.target.value; if (!e.target.value.trim()) ov = {}; $('#tnP').innerHTML = preview(w); }
    else if (e.target.hasAttribute && e.target.hasAttribute('data-tn-a')) { var a = money(e.target.value, ed.c); e.target.nextElementSibling.textContent = a ? fmt(a, ed.c) : ''; }
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.dataset) return;
    if ('tnG' in t.dataset) ov.g = t.value;
    else if ('tnD' in t.dataset) { if (/^\d{4}-\d\d-\d\d$/.test(t.value) && t.value <= K.fDay()) ov.d = t.value; else delete ov.d; }
    else if ('tnCa' in t.dataset) { both = t.checked; try { localStorage.setItem('yk-tien-ca', both ? '1' : '0'); } catch (x) { /* máy đầy */ } }
    else if ('tnCur' in t.dataset) {
      if (Y.view === 'tien') { put('cfg', { c: t.value }); Y.render(); }
      else { var F = fam(), c = t.value; if (F) fset(F, 'tcc/cfg', { c: c }).then(function () { FA.c = c; Y.render(); }, function (x) { Y.toast(why(x)); Y.render(); }); }
    } else if (t.name === 'w' && t.closest('[data-tn-s]')) t.form.elements.ca.closest('label').hidden = t.value !== ed.me;
  });
  document.addEventListener('toggle', function (e) { if (e.target.classList && e.target.classList.contains('tn-g')) openG = e.target.open; }, true);
  document.addEventListener('submit', async function (e) {
    var f = e.target, w = f.dataset && f.dataset.tnF;
    if (w) {
      e.preventDefault(); var i = $('#tnX'), p = draft(w), b = $('button.mx-btn', f); if (!p.a) { i.focus(); if (!text[w].trim()) $('#tnP').innerHTML = '<p class="mx-mut">' + L('Viết thêm số tiền, ví dụ {x}.', { x: eg(p.c) }) + '</p>'; return; }
      var id = 'x' + newId(), v = { k: p.k, a: p.a, c: p.c, g: p.g, n: p.n, d: p.d };
      if (w === 'nha') {
        var F = fam(); if (b.disabled) return; b.disabled = true;
        try { if (!F) throw new Error(); await fset(F, 'tcs/' + id, { a: v.a, c: v.c, g: v.g, n: v.n, d: v.d, w: myName(), at: Date.now() }); await setFamCur(F, v.c); } catch (x) { b.disabled = false; return Y.toast(why(x)); }
        b.disabled = false; if (both) put(id, Object.assign({ f: F.fid }, v));
      } else put(id, v);
      text[w] = ''; ov = {}; if (w === 'nha') { famMo = v.d.slice(0, 7); yr = null; } else mo = v.d.slice(0, 7); if ($('#tnX')) { $('#tnX').value = ''; $('#tnP').innerHTML = ''; } paint(); Y.toast(L('Đã ghi.')); return;
    }
    if (f.dataset && 'tnS' in f.dataset) {
      e.preventDefault(); var s = $('button.mx-btn', f), er = $('.tn-er', f); if (s.disabled) return; s.disabled = true; er.textContent = '';
      try { await save(f); X.close(); paint(); } catch (x) { er.textContent = why(x); s.disabled = false; }
    }
  });
  document.addEventListener('click', async function (e) {
    var b = e.target.closest('[data-tn],[data-tn-k],[data-tn-e],[data-tn-h],[data-tn-t],[data-tn-m]'); if (!b) return;
    var d = b.dataset;
    if (d.tnK) {
      var s = b.closest('[data-tn-s]');
      if (!s) { ov = { k: d.tnK, d: ov.d }; $('#tnP').innerHTML = preview('me'); $('[data-tn-k="' + d.tnK + '"]').focus(); return; }
      ed.k = d.tnK; s.querySelectorAll('[data-tn-k]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      s.elements.g.innerHTML = $('select', Object.assign(document.createElement('div'), { innerHTML: gSel(ed.k, guess(ed.k, s.elements.n.value), '') })).innerHTML; if (s.elements.f) s.elements.f.closest('label').hidden = ed.k === 'i'; return;
    }
    if (d.tnE) {
      if (d.by) return Y.toast(L('Khoản này do {x} ghi, chỉ người đó sửa được.', { x: d.by }));
      return d.w === 't' ? openPay(d.tnE) : openEdit(d.tnE, d.w);
    }
    if (d.tnM) { famMo = openMo() === d.tnM ? '' : d.tnM; yr = d.tnM.slice(0, 4); paint(); var q = $('[data-tn-m="' + d.tnM + '"]'); if (q) q.focus({ preventScroll: true }); return; }
    if (d.tnH) return openBill(d.tnH);
    if (d.tnT) return openPay(d.tnT);
    if (d.tn === 'pre' || d.tn === 'nxt') { mo = moAdd(month(), d.tn === 'pre' ? -1 : 1); paint(); var n = $('[data-tn=' + d.tn + ']'); if (n) n.focus({ preventScroll: true }); }
    else if (d.tn === 'ypre' || d.tn === 'ynxt') { yr = String(+year() + (d.tn === 'ypre' ? -1 : 1)); famMo = yr === K.fDay().slice(0, 4) ? null : ''; paint(); var v = $('[data-tn=' + d.tn + ']'); if (v) v.focus({ preventScroll: true }); }
    else if (d.tn === 'lim') openLimit();
    else if (d.tn === 'hd') openBill('');
    else if (d.tn === 'login') X.needLogin(L(Y.view === 'tiennha' ? 'Đăng nhập để cả nhà cùng ghi một sổ.' : 'Đăng nhập để sổ của bạn không mất khi đổi máy.'));
    else if (/^[ht]?del$/.test(d.tn)) {
      if (!confirm(L(d.tn === 'hdel' ? 'Xóa hóa đơn này? Các lần đã trả vẫn còn trong sổ.' : 'Xóa khoản này?')) || b.disabled) return;
      b.disabled = true; try { await remove(d.tn); X.close(); paint(); Y.toast(L('Đã xóa.')); } catch (x) { b.disabled = false; Y.toast(why(x)); }
    }
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - syncAt > 300000) sync(); });
  A.on(owner); window.addEventListener('online', sync); setTimeout(owner, 0);

  window.TIEN = {
    parse: parse, fmt: fmt, sync: sync, money: money, raw: raw, eg: eg, defCur: defCur, CUR: CUR,
    /* Xóa tài khoản: bỏ luôn bản trên máy */
    forget: function () { var u = me(); if (u) localStorage.removeItem(key(u)); }
  };
  if (on()) Y.render();
})();
