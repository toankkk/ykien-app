/* Máy có WebView, Chrome trước bản 123 hoặc Safari trước 17.5 không hiểu light-dark() nên mất hết màu nền, màu nút.
   Trên các máy đó, đổi light-dark(A,B) thành var(--ld-s,A) var(--ld-t,B): nền sáng thì chỉ A có hiệu lực, nền tối thì chỉ B.
   Máy mới không chạy gì ở đây. Nạp trước nen.js ở cả trang game và trang Zoyume; viết màu mới cứ dùng light-dark() như thường. */
(function () {
  if (!window.CSS || !CSS.supports || CSS.supports('color', 'light-dark(#000,#fff)')) return;
  var F = 'light-dark(';
  function doi(s) {
    for (var i; (i = s.lastIndexOf(F)) >= 0;) { /* từ cuối lên đầu để cái lồng bên trong đổi trước */
      var n = 1, c = -1, j = i + F.length;
      for (; j < s.length && n; j++) { var k = s[j]; if (k === '(') n++; else if (k === ')') n--; else if (k === ',' && n === 1 && c < 0) c = j; }
      if (n || c < 0) return s; /* chữ chưa tới đủ, lần sau đổi */
      s = s.slice(0, i) + 'var(--ld-s,' + s.slice(i + F.length, c) + ') var(--ld-t,' + s.slice(c + 1, j - 1) + ')' + s.slice(j);
    }
    return s;
  }
  function style(e) { var t = e.textContent; if (t.indexOf(F) >= 0) { var m = doi(t); if (m !== t) e.textContent = m; } }
  function link(e) {
    if (e.rel !== 'stylesheet' || e.ldXong || !e.href || new URL(e.href).origin !== location.origin) return;
    e.ldXong = 1; var goc = e.href;
    fetch(goc).then(function (r) { return r.text(); }).then(function (t) {
      if (t.indexOf(F) < 0) return;
      var s = document.createElement('style');
      s.textContent = doi(t).replace(/url\((['"]?)(?!data:|https?:|#)([^'")]+)\1\)/g, function (_, q, u) { return 'url("' + new URL(u, goc).href + '")'; });
      e.after(s);
    }).catch(function () {});
  }
  function attr(e) { var a = e.getAttribute('style'); if (a && a.indexOf(F) >= 0) e.setAttribute('style', doi(a)); }
  function nut(e) {
    if (e.nodeType === 3) e = e.parentNode;
    if (!e || e.nodeType !== 1) return;
    if (e.localName === 'style') return style(e);
    if (e.localName === 'link') return link(e);
    attr(e); e.querySelectorAll('style').forEach(style); e.querySelectorAll('link').forEach(link); e.querySelectorAll('[style*="' + F + '"]').forEach(attr);
  }
  var s = document.createElement('style');
  s.textContent = ':root{--ld-s:initial;--ld-t: }:root[data-theme=dark]{--ld-s: ;--ld-t:initial}';
  document.head.appendChild(s);
  nut(document.documentElement);
  new MutationObserver(function (ds) {
    ds.forEach(function (d) { if (d.type === 'attributes') attr(d.target); else if (d.target.localName === 'style' || d.type === 'characterData') nut(d.target); else d.addedNodes.forEach(nut); });
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style'] });
})();
