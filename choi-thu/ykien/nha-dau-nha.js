/* Thẻ mời chơi "Game gia đình đấu nhau" (tên cũ: Nhà đấu nhà) ở đầu mục Gia đình (người dùng muốn 27/12/2026: vào Gia đình là thấy game, bấm là cả nhà chơi).
   Game chạy ở trang ngoài (../nhom.js, NHOM.fromYk): bấm thẻ thì khung Zoyume khép lại, chơi xong trở về đúng mục Gia đình.
   Mở app Zoyume riêng (không có trang ngoài) cũng không thấy. */
(function () {
  var Y = window.YK, K = window.YKC, A = window.MXHAPI;
  if (!Y || !K) return;
  var HOME = { famstart: 1, famp: 1, famc: 1 }, esc = Y.esc, stat = null, asked = '';
  var EN = {
    'Nhà mình': 'Our house', 'Game gia&nbsp;đình đấu&nbsp;nhau': 'Family&nbsp;vs&nbsp;Family', 'Siêu vui, gắn&nbsp;kết các gia&nbsp;đình!': 'Super fun, brings families together!',
    'Cả nhà đã chơi {x} trận, thắng {y}. Chơi thêm trận nữa nhé!': 'Your family has played {x} matches and won {y}. Up for another?', 'Bố một câu, con một câu, đấu với 5 nhà khác.': 'One question for you, one for your kid, against 5 other families.', 'Chơi ngay': 'Play now'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function outer() { try { var N = window.parent !== window && window.parent.NHOM; return N && N.fromYk ? N : null; } catch (e) { return null; } }
  function fam() { var F = K.FM(); return F && F.fid ? F : null; }
  /* Tên ghi trong ngôi nhà: bỏ chữ "Gia đình" cho vừa, "Gia đình nhà Tôm" thành "Nhà Tôm" */
  function brief(n) { var s = String(n || '').trim().replace(/^gia đình\s+/i, '').replace(/(\S)\s+family$/i, '$1'); return s ? s.charAt(0).toUpperCase() + s.slice(1) : L('Nhà mình'); }
  function html() {
    var F = fam(), h = F && stat && stat.fid === F.fid ? stat : null;
    return '<span class="ndn-h" aria-hidden="true"><b translate="no">' + esc(brief(h ? h.name : F && F.name)) + '</b><i></i><i></i></span>' +
      '<span class="ndn-t"><b>' + L('Game gia&nbsp;đình đấu&nbsp;nhau') + '</b><em>' + L('Siêu vui, gắn&nbsp;kết các gia&nbsp;đình!') + '</em><small>' + (h && h.plays ? L('Cả nhà đã chơi {x} trận, thắng {y}. Chơi thêm trận nữa nhé!', { x: h.plays, y: h.wins }) : L('Bố một câu, con một câu, đấu với 5 nhà khác.')) + '</small></span>' +
      '<span class="ndn-b">' + L('Chơi ngay') + '</span>';
  }
  /* Số trận của nhà: hỏi máy chủ một lần cho mỗi nhóm mỗi lần mở app */
  function load() {
    var F = fam(), N = outer(), k = F && A && A.token() ? F.fid : '';
    if (!k || !N || asked === k) return; asked = k;
    N.house(k).then(function (h) { if (!h) return; stat = h; var c = document.getElementById('ndn'); if (c) c.innerHTML = html(); }, function () {});
  }
  function put() {
    var m = document.getElementById('main'), c = document.getElementById('ndn');
    if (!m || !HOME[Y.view] || !outer()) { if (c) c.remove(); return; }
    var band = m.querySelector('.rband') || m.querySelector('.rsw');
    if (c && (!band || band.nextElementSibling === c)) return;
    if (!c) { c = document.createElement('button'); c.id = 'ndn'; c.type = 'button'; c.innerHTML = html(); }
    if (band) band.after(c); else m.prepend(c);
    load();
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#ndn')) return;
    var F = fam(), N = outer(); if (N) N.fromYk('nha', F ? F.fid : '', F ? F.name : '');
  });
  new MutationObserver(put).observe(document.body, { childList: true, subtree: true });
  put();
})();
