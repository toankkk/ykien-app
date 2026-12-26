/* Màu nền Zoyume: 'sang' (mặc định) hoặc 'toi', lưu trên máy (localStorage yk-nen). Không theo chế độ tối của máy.
   Nạp ở đầu cả trang game (khung ngoài) và trang Zoyume (khung trong); đổi ở một khung thì khung kia đổi theo. */
(function () {
  var K = 'yk-nen';
  function get() { try { return localStorage.getItem(K) === 'toi' ? 'toi' : 'sang'; } catch (e) { return cur; } }
  var cur = 'sang'; cur = get();
  function put() {
    var d = document.documentElement; d.dataset.theme = cur === 'toi' ? 'dark' : 'light';
    document.querySelectorAll('[data-nen]').forEach(function (b) { var on = b.dataset.nen === cur; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    document.querySelectorAll('[data-nendoi]').forEach(function (b) { if (window.YKICON) b.innerHTML = window.YKICON(cur === 'toi' ? 'sun' : 'moon'); else b.textContent = cur === 'toi' ? '☀️' : '🌙'; var s = cur === 'toi' ? 'Đổi sang nền sáng' : 'Đổi sang nền tối'; if (window.NGU) s = NGU.tr(s); b.title = s; b.setAttribute('aria-label', s); });
  }
  function apply(v) { cur = v === 'toi' ? 'toi' : 'sang'; put(); }
  function set(v) {
    apply(v); try { localStorage.setItem(K, cur); } catch (e) {}
    try { if (window.parent !== window && window.parent.NEN) window.parent.NEN.apply(cur); } catch (e) {}
    document.querySelectorAll('iframe').forEach(function (f) { try { f.contentWindow.NEN && f.contentWindow.NEN.apply(cur); } catch (e) {} });
  }
  window.NEN = { get: function () { return cur; }, set: set, apply: apply, put: put };
  put();
  addEventListener('storage', function (e) { if (e.key === K) apply(e.newValue); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-nen],[data-nendoi]'); if (!b) return;
    e.stopPropagation(); set(b.dataset.nen || (cur === 'toi' ? 'sang' : 'toi'));
  }, true);
})();
