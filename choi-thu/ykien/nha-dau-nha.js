/* Thẻ mời chơi "Game gia đình đấu nhau" (tên cũ: Nhà đấu nhà) ở đầu mục Gia đình (người dùng muốn 27/12/2026: vào Gia đình là thấy game, bấm là cả nhà chơi).
   Từ 28/12/2026 thẻ thu nhỏ, đứng bên phải ô Cây Gia Đình.
   Game chạy ở trang ngoài (../nhom.js, NHOM.fromYk): bấm thẻ thì khung Zoyume khép lại, chơi xong trở về đúng mục Gia đình.
   Mở app Zoyume riêng (không có trang ngoài) cũng không thấy. */
(function () {
  var Y = window.YK, K = window.YKC, A = window.MXHAPI;
  if (!Y || !K) return;
  var HOME = { famstart: 1, famp: 1, famc: 1 }, esc = Y.esc, stat = null, asked = '', c = null; /* c: thẻ game, giữ một phần tử dùng lại mỗi lần vẽ màn */
  var EN = {
    'Gia đình mình': 'Our house', 'Game gia&nbsp;đình đấu&nbsp;nhau': 'Family vs Family', 'Siêu vui, gắn&nbsp;kết các gia&nbsp;đình!': 'Super fun, brings families together!',
    'Đúng 5 câu, cây thêm đom&nbsp;đóm': '5 right answers bring a firefly to your tree', 'Đã chơi {x} trận, thắng {y}': 'Played {x}, won {y}', 'Đấu với 5 gia đình khác': 'Against 5 other families', 'Chơi ngay': 'Play now'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function outer() { try { var N = window.parent !== window && window.parent.NHOM; return N && N.fromYk ? N : null; } catch (e) { return null; } }
  function fam() { var F = K.FM(); return F && F.fid ? F : null; }
  /* Tên ghi trong ngôi nhà: bỏ chữ "Gia đình" cho vừa, "Gia đình nhà Tôm" thành "Nhà Tôm" */
  function brief(n) { var s = String(n || '').trim().replace(/^gia đình\s+(?!mình$)/i, '').replace(/(\S)\s+family$/i, '$1'); return s && s !== 'Gia đình mình' && s !== 'Nhà mình' && s !== 'Our home' ? s.charAt(0).toUpperCase() + s.slice(1) : L('Gia đình mình'); }
  function html() {
    var F = fam(), h = F && stat && stat.fid === F.fid ? stat : null;
    return '<span class="ndn-h" aria-hidden="true"><b translate="no">' + esc(brief(h ? h.name : F && F.name)) + '</b><i></i><i></i></span>' +
      '<span class="ndn-t"><b>' + L('Game gia&nbsp;đình đấu&nbsp;nhau') + '</b><em>' + L(window.CAY && window.CAY.on() ? 'Đúng 5 câu, cây thêm đom&nbsp;đóm' : 'Siêu vui, gắn&nbsp;kết các gia&nbsp;đình!') + '</em><small>' + (h && h.plays ? L('Đã chơi {x} trận, thắng {y}', { x: h.plays, y: h.wins }) : L('Đấu với 5 gia đình khác')) + '</small></span>' +
      '<span class="ndn-b">' + L('Chơi ngay') + '</span>';
  }
  /* Số trận của nhà: hỏi máy chủ một lần cho mỗi nhóm mỗi lần mở app */
  function load() {
    var F = fam(), N = outer(), k = F && A && A.token() ? F.fid : '';
    if (!k || !N || asked === k) return; asked = k;
    N.house(k).then(function (h) { if (!h) return; stat = h; if (c) c.innerHTML = html(); }, function () {});
  }
  function put() {
    var row = window.CAY && HOME[Y.view] && outer() ? window.CAY.put() : null; /* cùng hàng, bên phải ô Cây Gia Đình (cay.js) */
    if (!row) return;
    var k = [Y.S.lang, window.CAY.on(), (fam() || {}).name].join('|');
    if (c && c.dataset.k !== k) { c.innerHTML = html(); c.dataset.k = k; }
    if (c && c.parentNode === row) return;
    if (!c) { c = document.createElement('button'); c.id = 'ndn'; c.type = 'button'; c.innerHTML = html(); c.dataset.k = k; }
    row.append(c); load();
  }
  function play() { var F = fam(), N = outer(); if (N) N.fromYk('nha', F ? F.fid : '', F ? F.name : '', function () { if (window.CAY) window.CAY.done('nha'); }); }
  document.addEventListener('click', function (e) { if (e.target.closest('#ndn')) play(); });
  window.NDN = { on: function () { return !!outer(); }, play: play };
  new MutationObserver(put).observe(document.body, { childList: true, subtree: true });
  put();
})();
