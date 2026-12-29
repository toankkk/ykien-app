/* Bấm nút mà chưa điền ô bên cạnh: trước đây nút im lặng, người dùng tưởng app lỗi.
   Nếu bấm xong màn không đổi gì và gần đó có ô chữ còn trống thì nhắc và đưa con trỏ vào ô đó. */
(function () {
  var changes = 0;
  new MutationObserver(function (m) { changes += m.length; }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, characterData: true });
  function empty(btn) {
    for (var p = btn.parentElement, i = 0; p && p !== document.body && i < 4; p = p.parentElement, i++) {
      var f = [].filter.call(p.querySelectorAll('input,textarea'), function (e) { return (e.tagName === 'TEXTAREA' || /^(text|number|tel|date|time|email|url|)$/.test(e.getAttribute('type') || '')) && !e.value.trim() && !e.disabled && e.getClientRects().length; })[0];
      if (f) return f;
    }
    return null;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.btn,.mx-btn'); if (!b || b.tagName !== 'BUTTON' || b.disabled) return;
    var f = empty(b); if (!f || (b.form && !b.form.checkValidity())) return;
    var was = changes, act = document.activeElement;
    setTimeout(function () {
      if (changes !== was || !f.isConnected || f.value.trim() || (document.activeElement !== act && document.activeElement === f)) return;
      f.focus();
      var en = window.NGU && NGU.get() === 'en';
      if (typeof toast === 'function') toast(en ? NGU.x('Please fill in this box first') : 'Bạn điền vào ô này trước nhé');
    }, 300);
  }, true);
})();
