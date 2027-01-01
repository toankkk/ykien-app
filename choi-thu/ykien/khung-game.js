/* Khung game ở cột phải trên web (người dùng muốn 31/12/2026): cùng nền, cùng màu ô với sảnh game (#gz trong ../nhom.css), thay thẻ chữ "Nhanh và Đúng".
   Bấm một ô là mở đúng game đó, chơi xong đóng game thì về lại màn đang xem. Bấm Nhanh và Đúng thì mở bảng chọn kiểu chơi; bấm chỗ nền thì vào sảnh game.
   Danh sách game, hình, tên lấy từ trang ngoài (parent.NHOM) nên thêm game ở nhom.js là ở đây có theo. Mở Zoyume riêng, không có trang ngoài, thì không có khung này.
   Chỉ có mặt ở cột phải (.dt-side, .nt-side) nên điện thoại không thấy. */
(function () {
  var D = document.documentElement;
  function outer() { try { var w = window.parent; return w !== window && w.NHOM && w.NHOM.fromWeb && w.document.querySelector('#yk-full [data-ykclose]') ? w : null; } catch (e) { return null; } }
  function font() {
    if (document.getElementById('kg-font')) return;
    var l = document.createElement('link'); l.id = 'kg-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&display=swap'; document.head.appendChild(l);
  }
  function html() {
    var w = outer(); if (!w) return ''; font();
    var N = w.NHOM, T = function (s) { return w.NGU.tr(s); }, en = w.NGU.get() === 'en';
    return '<section class="kg" data-kg="sanh" aria-label="Game">' +
      '<button class="kg-choi" data-kg="sanh">' + w.YKICON('game', 30) + '<b>' + T('Chơi game') + '</b><i aria-hidden="true">›</i></button>' +
      '<button class="kg-nd" data-kg="nd" aria-label="' + T('Nhanh và Đúng, đấu trí so tài: bấm để chọn kiểu chơi').replace(/"/g, '&quot;') + '"><img src="../img/logo-text' + (en ? '-en' : '') + '.webp" alt=""><span>' + T('CHƠI NGAY') + '</span></button>' +
      '<h3>' + T('GAME NHÓM · RỦ CẢ GIA ĐÌNH CÙNG CHƠI') + '</h3>' +
      N.shown().map(function (k) { var g = N.G[k]; return (k === 'caro' ? '<h3>' + T('CỜ · ĐẤU 2 NGƯỜI') + '</h3>' : '') + '<button class="kg-o kg-' + k + '" data-kg="' + k + '">' + N.icon(k) + '<b>' + T(g.n) + '</b><i>' + T(g.s) + '</i></button>'; }).join('') + '</section>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-kg]'), w = b && outer(); if (!w) return;
    w.NHOM.fromWeb(b.dataset.kg, window.YK.view, window.YK.arg);
  });
  /* Cột phải dính theo trang. Cột cao hơn cửa sổ thì dính bằng đáy, chừa chỗ hai nút nổi Tôi muốn cho, Tôi cần để hàng game cuối không bị che */
  function stick() { var s = document.querySelector('.dt-side'); if (s && s.offsetHeight) s.style.top = Math.min(16, innerHeight - s.offsetHeight - 84) + 'px'; }
  var wait = 0; function later() { cancelAnimationFrame(wait); wait = requestAnimationFrame(stick); }
  new MutationObserver(later).observe(document.getElementById('main'), { childList: true });
  addEventListener('resize', later); if (document.fonts) document.fonts.addEventListener('loadingdone', later);
  window.KHUNGGAME = { html: html };
  if (D.classList.contains('ykwide')) window.YK.render();
})();
