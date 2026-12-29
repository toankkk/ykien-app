/* Màu nền Zoyume: 'sang' (mặc định), 'toi' hoặc 'vong' (Cầu vồng: nền sáng nhiều màu dịu, lớp html.cv), lưu trên máy (localStorage yk-nen). Không theo chế độ tối của máy.
   Nạp ở đầu cả trang game (khung ngoài) và trang Zoyume (khung trong); đổi ở một khung thì khung kia đổi theo. */
(function () {
  var K = 'yk-nen';
  function ok(v) { return v === 'toi' || v === 'vong' ? v : 'sang'; }
  function get() { try { return ok(localStorage.getItem(K)); } catch (e) { return cur; } }
  var cur = 'sang', light = 'sang'; cur = get(); /* light: nền sáng dùng gần nhất, để nút mặt trời/mặt trăng quay về đúng nền đó */
  function put() {
    var d = document.documentElement; d.dataset.theme = cur === 'toi' ? 'dark' : 'light'; d.classList.toggle('cv', cur === 'vong'); if (cur !== 'toi') light = cur;
    document.querySelectorAll('[data-nen]').forEach(function (b) { var on = b.dataset.nen === cur; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    document.querySelectorAll('[data-nendoi]').forEach(function (b) { if (window.YKICON) b.innerHTML = window.YKICON(cur === 'toi' ? 'sun' : 'moon'); else b.textContent = cur === 'toi' ? '☀️' : '🌙'; var s = cur === 'toi' ? 'Đổi sang nền sáng' : 'Đổi sang nền tối'; if (window.NGU) s = NGU.tr(s); b.title = s; b.setAttribute('aria-label', s); });
  }
  function apply(v) { cur = ok(v); put(); }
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
    e.stopPropagation(); set(b.dataset.nen || (cur === 'toi' ? light : 'toi'));
  }, true);
})();
