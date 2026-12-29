/* Chiều màn cố định trên điện thoại (người dùng chọn 23/12): phòng Nhanh và Đúng nằm ngang, mọi màn khác đứng dọc.
   - App Android (APK) và trình duyệt cho phép: khóa chiều thật.
   - iPhone không cho trang web khóa chiều: phòng Nhanh và Đúng tự xoay khung 90 độ khi máy đang dọc (kể cả khi bật Khóa hướng dọc),
     các màn dọc thì hiện lời nhắc xoay lại khi máy đang ngang.
   - Máy tính bảng, máy tính: giữ bố cục theo hình màn hình. */
(function () {
  'use strict';
  var cur = '', cover = null, tip = null, go = null, timer = 0;
  function $(i) { return document.getElementById(i); }
  function phone() { return matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600; }
  function plugin() { try { var C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.isPluginAvailable('ScreenOrientation') && C.Plugins.ScreenOrientation || null; } catch (e) { return null; } }
  function want() { var g = $('s-game'); return !$('nh') && !$('yk-full') && g && g.classList.contains('on') ? 'ngang' : 'doc'; }
  /* Hỏi chiều máy chứ không so rộng với cao: bàn phím mở ra cũng làm màn thấp hơn rộng */
  function held() { var o = screen.orientation && screen.orientation.type; return o ? /^landscape/.test(o) : Math.abs(window.orientation || 0) === 90; }
  function turned() { return phone() && want() === 'ngang' && !held(); }

  function lock(w) {
    var P = plugin(), p;
    try {
      if (P) {
        if (phone()) p = P.lock({ orientation: w === 'ngang' ? 'landscape' : 'portrait' });
        else p = $('nh') || $('yk-full') ? P.unlock() : P.lock({ orientation: 'landscape' });
      } else if (phone() && screen.orientation && screen.orientation.lock) p = screen.orientation.lock(w === 'ngang' ? 'landscape' : 'portrait');
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  function sheet(cls, big, small) {
    var d = document.createElement('div'); d.className = 'cm ' + cls; d.setAttribute('role', 'alert');
    d.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="30" y="10" width="40" height="80" rx="8"/><path d="M45 80h10"/></svg><b>' + big + '</b><span>' + small + '</span>';
    document.body.appendChild(d); return d;
  }
  function wrong() {
    var on = phone() && !plugin() && want() === 'doc' && held();
    if (on && !cover) {
      cover = sheet('cm-doc', 'Xoay dọc điện thoại để ' + ($('yk-full') ? 'xem' : 'chơi') + ' tiếp', 'Màn đang mở vẫn được giữ nguyên.' + ($('nh') ? ' Ván online thì đồng hồ vẫn chạy.' : ''));
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    } else if (!on && cover) { cover.remove(); cover = null; }
  }
  function endTip() { clearTimeout(timer); if (tip) { tip.remove(); tip = null; } var f = go; go = null; if (f) f(); }
  function apply() {
    var w = want(), key = w + (phone() ? '' : !!($('nh') || $('yk-full')));
    if (key !== cur) {
      var first = w === 'ngang' && cur.indexOf('ngang') < 0; cur = key; lock(w);
      if (first && turned() && !plugin()) { tip = tip || sheet('cm-ngang', 'Xoay ngang điện thoại', 'Phòng Nhanh và Đúng chơi màn ngang. Chạm để vào ngay.'); tip.onclick = endTip; clearTimeout(timer); timer = setTimeout(endTip, 2500); }
      dispatchEvent(new Event('resize'));
    }
    if (tip && !turned()) endTip();
    wrong();
  }
  /* Bắt đầu ván sau khi người chơi kịp xoay máy, để không mất giây của câu đầu */
  function start(f) { apply(); if (tip) go = f; else f(); }

  window.CHIEU = { turned: turned, start: start, apply: apply };
  document.addEventListener('DOMContentLoaded', function () {
    var ob = new MutationObserver(apply); ob.observe(document.body, { childList: true }); ob.observe($('s-game'), { attributes: true, attributeFilter: ['class'] }); apply();
  });
  addEventListener('resize', function () { apply(); });
  addEventListener('orientationchange', function () { setTimeout(apply, 60); setTimeout(apply, 300); });
  if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', function () { dispatchEvent(new Event('resize')); });
})();
