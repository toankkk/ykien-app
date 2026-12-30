/* Ký hiệu các màn trong game (GM-xx) để người dùng nhắn đúng số màn cần sửa. Màn Zoyume dùng MH-xx, PU-xx (ykien/index.html).
   Số chỉ in vào chỗ trống trên thanh tiêu đề, dòng thành tích ở sảnh hoặc dưới bảng tên trong phòng, bằng CSS (biến --gmb, --gm) nên không chặn bấm.
   Tắt / bật cùng ô "Hiện tên màn hình" ở Tài khoản (localStorage yk-so). Thêm màn mới thì thêm số ở cuối, không đổi số cũ. */
(function () {
  var MODE = { 'Liên tiếp': 3, 'Nâng cao': 4, 'Thách Hạt': 5, 'Đấu đội': 6, 'Phòng riêng': 7, 'Chơi với người thân': 8 };
  var POP = { 'p-room': 10, 'p-rank': 14, 'p-board': 15, 'p-shop': 16, 'p-prof': 17, 'p-quiz': 18, 'p-vote': 19, 'p-event': 20, 'p-ev': 21 };
  /* Cửa sổ nhỏ dùng chung: nhận theo tiêu đề; tiêu đề lạ là GM-32 */
  var SMALL = [['NHANH VÀ ĐÚNG', 11], ['CHỌN LĨNH VỰC', 12], ['TẠO PHÒNG RIÊNG', 13], ['CÀI ĐẶT', 22], ['CÁCH CHƠI', 23], ['HỘP THƯ', 24], ['TRÒ CHUYỆN', 25], ['ẢNH VỪA CHỤP', 26],
    ['THÔNG BÁO', 27], ['TÊN CỦA BẠN', 28], ['KHÁC MÁY CHỦ', 29], ['Ý KIẾN NHANH', 30], ['SÁNG TẠO', 31]];
  /* Game nhóm và cờ: chục là game, đơn vị là màn. 1 giới thiệu, 2 đang ghép người, 3 phòng chờ, 4 đang chơi, 5 kết quả, 6 xem lại */
  var GAME = { ve: 40, tamsao: 50, matma: 60, giamao: 70, caro: 80, tuong: 90, vua: 100, nha: 140 }, STEP = { intro: 1, find: 2, lobby: 3, het: 5, al: 6 };
  /* Sáng tạo 11x, Khảo sát 12x */
  var ASK = { list: 1, item: 2, 'new': 3, login: 4, code: 5, need: 6, facts: 7, hua: 8, truoc: 9, run: 2 };
  var $ = function (id) { return document.getElementById(id); }, txt = function (id) { return (($(id) || {}).textContent || '').trim(); };
  function base() {
    var l = document.querySelector('.layer.on'); l = l && l.id;
    if (l === 's-load') return 1; if (l === 's-lobby') return 2;
    var n = txt('gname'); for (var k in MODE) if (n.indexOf(k) === 0) return MODE[k];
    return 9;
  }
  function top() {
    var b = $('nh-body');
    if (b) {
      var k = String(b.dataset.k || ''), hd = /^hd-(\w+)/.exec(k);
      if (/^wait/.test(k) || (hd && hd[1] === 'wait')) return 39;
      if (hd) return (b.closest('.hd-sang') ? 120 : 110) + (ASK[hd[1]] || 9);
      return (GAME[window.NHOM && NHOM.game] || 130) + (STEP[k.split(':')[0]] || 4);
    }
    var p = document.querySelector('.pop.on'); if (!p) return 0;
    if (p.id !== 'p-small') return POP[p.id] || 33;
    var t = txt('p-small-h'), s = SMALL.filter(function (x) { return t.indexOf(x[0]) === 0; })[0];
    return s ? s[1] : 32;
  }
  function off() { try { return localStorage.getItem('yk-so') === '0'; } catch (e) { return false; } }
  function name(n) { return n && !off() ? '"GM-' + (n < 10 ? '0' : '') + n + '"' : '""'; }
  var was = '';
  function put() {
    if (document.hidden) return;
    var a = name(base()), b = name(top()); if (a + b === was) return; was = a + b;
    var s = document.documentElement.style; s.setProperty('--gmb', a); s.setProperty('--gm', b);
  }
  setInterval(put, 300); put();
  window.KYHIEU = { now: function () { return [base(), top()]; } };
})();
