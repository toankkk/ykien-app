/* Khảo sát: tên loại, nghề, nhóm tuổi, khu vực và giá dự kiến, dùng chung cho màn Khảo sát (ykien/suy-nghi.js, MH-97) và phần trả lời, tạo khảo sát (hoi-dap.js, GM-12x).
   Mã phải khớp với src/modules/ask/ask.need.ts ở máy chủ. Máy chủ mới là nơi quyết định ai được trả lời; ở đây chỉ để hiển thị. */
(function () {
  if (window.KSAT) return;
  function L(v, e, p) { var s = NGU.get() === 'en' ? NGU.x(e) : v; for (var k in p) s = s.split('{' + k + '}').join(p[k]); return s; }
  var CATS = { an: ['Thực phẩm, đồ uống', 'Food & drink'], mac: ['Thời trang, làm đẹp', 'Fashion & beauty'], phim: ['Điện ảnh, âm nhạc', 'Film & music'], hang: ['Mua sắm', 'Shopping'], cn: ['Công nghệ', 'Technology'], dulich: ['Du lịch', 'Travel'], hoc: ['Giáo dục', 'Education'], khoe: ['Thể thao, sức khỏe', 'Sport & health'], nha: ['Nhà cửa', 'Home & living'], xe: ['Xe, đi lại', 'Cars & transport'], viec: ['Công việc', 'Work'], song: ['Cuộc sống', 'Daily life'], khac: ['Khác', 'Other'] };
  var JOBS = { hs: ['Học sinh, sinh viên', 'Student'], vp: ['Văn phòng', 'Office worker'], cn: ['Công nhân', 'Factory worker'], bh: ['Bán hàng, kinh doanh', 'Sales & business'], gv: ['Giáo viên', 'Teacher'], yte: ['Y tế', 'Healthcare'], kt: ['Kỹ thuật, máy tính', 'Engineering & IT'], nong: ['Nông nghiệp', 'Farming'], xe: ['Lái xe, giao hàng', 'Driver & delivery'], cc: ['Công chức', 'Civil servant'], nt: ['Nghệ thuật, thiết kế', 'Arts & design'], td: ['Làm tự do', 'Freelancer'], noitro: ['Nội trợ', 'Homemaker'], huu: ['Đã nghỉ hưu', 'Retired'], tim: ['Đang tìm việc', 'Job seeker'], khac: ['Nghề khác', 'Another job'] };
  var AGES = [18, 25, 35, 45, 55];
  function name(m, k) { var x = m[k]; return x ? L(x[0], x[1]) : ''; }
  function age(a) { var i = AGES.indexOf(a); return i === AGES.length - 1 ? L('Từ 55', '55 and over') : a + '-' + (AGES[i + 1] - 1); }
  /* Các nhóm liền nhau gộp lại: 25-34 và 35-44 thành 25-44 */
  function ages(l) {
    var out = [], i = 0;
    while (i < l.length) { var j = i; while (l[j + 1] !== undefined && AGES.indexOf(l[j + 1]) === AGES.indexOf(l[j]) + 1) j++; out.push(l[j] === 55 ? (i === j ? age(55) : L('Từ {a}', '{a} and over', { a: l[i] })) : l[i] + '-' + (AGES[AGES.indexOf(l[j]) + 1] - 1)); i = j + 1; }
    return out.join(', ');
  }
  var dn = null;
  function nat(c) { try { dn = dn || new Intl.DisplayNames([NGU.loc], { type: 'region' }); return dn.of(c) || c; } catch (e) { return c; } }
  function area(a) { var p = a.split('|'); return p[1] ? p[1] + (p[0] === 'VN' ? '' : ', ' + nat(p[0])) : nat(p[0]); }
  /* Hạt Vàng dự kiến cho mỗi người trả lời. P: bảng giá do máy chủ gửi (ASK_PRICE), cùng cách tính với askPrice() */
  function price(P, n, len, texts) {
    n = n || {}; var a = (n.area || '').split('|'), k = 1, g = P.g3.indexOf(a[0]) >= 0 ? 2 : P.g2.indexOf(a[0]) >= 0 ? 1 : 0;
    if (a[1]) k += P.city; if (n.ages && n.ages.length && n.ages.length < AGES.length) k += n.ages.length > 1 ? P.age2 : P.age1; if (n.jobs && n.jobs.length) k += n.jobs.length > 1 ? P.job2 : P.job1;
    return Math.ceil(+((P.len[len || 0] * k + (texts || 0) * (P.text || 0)) * P.nat[g]).toFixed(4));
  }
  window.KSAT = {
    L: L, CATS: Object.keys(CATS), JOBS: Object.keys(JOBS), AGES: AGES, age: age, ages: ages, nat: nat, area: area, price: price, len: function (n) { return n <= 5 ? 0 : n <= 10 ? 1 : 2; },
    cat: function (k) { return name(CATS, k) || name(CATS, 'khac'); }, job: function (k) { return name(JOBS, k); },
    jobs: function (l) { return l.map(function (k) { return name(JOBS, k); }).join(', '); }
  };
})();
