/* Ngôn ngữ của app: 'vi' hoặc 'en', dùng chung cho trang game (khung ngoài) và Zoyume (khung trong).
   Thứ tự chọn: ?lang= trên link > người dùng đã chọn (localStorage yk-lang) > người dùng cũ giữ ngôn ngữ đang dùng > ngôn ngữ của máy.
   Máy có tiếng Việt trong danh sách ngôn ngữ thì ra tiếng Việt, còn lại ra tiếng Anh.
   NGU.tr(chữ): dịch một câu tiếng Việt theo ngon-ngu-en.js (câu của game và câu máy chủ trả về). Không có trong từ điển thì giữ nguyên.
   Trang game dịch ngay trên màn: chữ hiện ra là được thay, nên code game vẫn viết tiếng Việt như cũ. Thêm câu mới thì thêm vào ngon-ngu-en.js.
   Chỗ hiện chữ do người dùng viết: gắn translate="no" để không bị dịch. */
(function () {
  if (window.NGU) return;
  var K = 'yk-lang', me = document.currentScript, OK = { vi: 1, en: 1 };
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function device() {
    var a = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'vi']);
    return Array.prototype.some.call(a, function (x) { return /^vi\b/i.test(x); }) ? 'vi' : 'en';
  }
  /* Trước đây app luôn ép về tiếng Việt lần đầu (cờ nvd-yklang): ai đã dùng từ hồi đó thì giữ nguyên thứ tiếng họ đang thấy */
  function old() { if (!ls('nvd-yklang')) return ''; try { return JSON.parse(ls('ykien-v1')).lang; } catch (e) { return 'vi'; } }
  var q = ''; try { q = new URLSearchParams(location.search).get('lang') || ''; } catch (e) {}
  if (OK[q]) ls(K, q);
  var cur = OK[q] ? q : OK[ls(K)] ? ls(K) : OK[old()] ? old() : device();
  document.documentElement.lang = cur;

  var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
  var EXACT = new Map(), PAT = [], CH = new Map(), frag = null;
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function norm(s) { return s.normalize('NFC').replace(/\s+/g, ' ').trim(); }
  /* d: { 'câu tiếng Việt': 'câu tiếng Anh' }, chỗ thay đổi viết {0}, {1}… */
  function add(d) {
    Object.keys(d).forEach(function (k) {
      if (!/\{\d+\}/.test(k)) { EXACT.set(k, d[k]); return; }
      var lit = k.split(/\{\d+\}/), long = lit.slice().sort(function (a, b) { return b.length - a.length; })[0];
      /* Câu mẫu ngắn mở đầu bằng chỗ trống ("{0} vàng") chỉ nhận số hoặc chữ có trong từ điển, để "Áo vàng" của người dùng không bị dịch */
      var strict = !lit[0] && k.indexOf('“') < 0 && lit.join('').replace(/[^\p{L}]/gu, '').length < 8, hole = '([\\s\\S]*?)', ids = [];
      var re = '^' + k.split(/(\{\d+\})/).map(function (p) { var m = /^\{(\d+)\}$/.exec(p); if (m) { ids.push(+m[1]); return hole; } return esc(p); }).join('') + '$';
      PAT.push({ re: new RegExp(re), has: long, ids: ids, en: d[k], strict: strict, n: lit.join('').length });
    });
    PAT.sort(function (a, b) { return b.n - a.n; }); CH.clear(); frag = null;
  }
  /* Câu ghép từ nhiều mẩu ("Đúng nhận" + 5 + "vàng"): dịch từng mẩu; còn sót chữ thường tiếng Việt thì thôi, để nguyên cả câu */
  function pieces(s) {
    if (!frag) frag = new RegExp('(^|[^\\p{L}\\p{N}])(' + Array.from(EXACT.keys()).sort(function (a, b) { return b.length - a.length; }).map(esc).join('|') + ')(?![\\p{L}\\p{N}])', 'gu');
    var hit = 0, r = s.replace(frag, function (m, a, b) { hit++; return a + EXACT.get(b); });
    if (!hit) return s;
    var rest = r.replace(/[“"«][^”"»]*[”"»]/g, ' ').match(/[\p{L}]+/gu) || [];
    return rest.some(function (w) { return VN.test(w) && w[0] === w[0].toLowerCase(); }) ? s : r;
  }
  function one(s) {
    if (EXACT.has(s)) return EXACT.get(s);
    for (var i = 0; i < PAT.length; i++) {
      var p = PAT[i]; if (p.has && s.indexOf(p.has) < 0) continue;
      var m = p.re.exec(s); if (!m || p.strict && m.slice(1).some(function (v) { return !/^[\d.,:+\-–/% ]*$/.test(v) && !EXACT.has(v.trim()); })) continue;
      return p.en.replace(/\{(\d+)\}/g, function (x, n) { var v = m[p.ids.indexOf(+n) + 1]; return v && VN.test(v) ? pieces(v.trim()) === v.trim() ? v : v.replace(v.trim(), one(v.trim())) : v || ''; });
    }
    return pieces(s);
  }
  function tr(s) {
    if (cur !== 'en' || !s || typeof s !== 'string') return s;
    var k = norm(s); if (!k || !(VN.test(k) || EXACT.has(k))) return s;
    var r = CH.get(k); if (r === undefined) { r = one(k); if (CH.size > 4000) CH.clear(); CH.set(k, r); }
    return r === k ? s : /^\s*/.exec(s)[0] + r + /\s*$/.exec(s)[0];
  }
  var AT = ['title', 'aria-label', 'placeholder', 'alt'], SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, IFRAME: 1 };
  function text(n) { var v = n.nodeValue, r = tr(v); if (r !== v) n.nodeValue = r; }
  function attr(el, a) { var v = el.getAttribute(a); if (!v) return; var r = tr(v); if (r !== v) el.setAttribute(a, r); }
  function off(el) { return !el || !el.closest || !!el.closest('[translate=no]'); }
  function walk(n) {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1 || SKIP[n.tagName] && n.tagName !== 'TEXTAREA' || n.getAttribute('translate') === 'no') return;
    if (n.dataset && n.dataset.en) n.src = n.dataset.en; /* hình có chữ: bản tiếng Anh ghi ở data-en */
    for (var i = 0; i < AT.length; i++) if (n.hasAttribute(AT[i])) attr(n, AT[i]);
    if (n.tagName !== 'TEXTAREA') for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  function dom() {
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(function (n) { var p = n.parentElement; if (p && !SKIP[p.tagName] && !off(p)) walk(n); });
        else if (m.type === 'characterData') { var p = m.target.parentElement; if (p && !SKIP[p.tagName] && !off(p)) text(m.target); }
        else if (!off(m.target)) attr(m.target, m.attributeName);
      });
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT });
    walk(document.documentElement);
    ['confirm', 'alert'].forEach(function (k) { var f = window[k]; window[k] = function (m) { return f.call(window, tr(m)); }; });
  }
  /* Đổi ngôn ngữ: nhớ lựa chọn rồi tải lại app một lần, cả hai khung cùng đổi */
  function set(v) {
    if (!OK[v]) return; ls(K, v); if (v === cur) return;
    var w = window; try { if (window.parent !== window && window.parent.NGU) w = window.parent; } catch (e) {}
    var u = new URL(w.location.href); u.searchParams.delete('lang'); if (u.href === w.location.href) w.location.reload(); else w.location.replace(u.href);
  }
  window.NGU = { get: function () { return cur; }, set: set, tr: tr, add: add, loc: cur === 'vi' ? 'vi-VN' : 'en-US', ready: function () { if (cur === 'en' && me && me.hasAttribute('data-dom')) dom(); } };
  if (cur === 'en') document.write('<script src="' + me.getAttribute('src').replace('ngon-ngu.js', 'ngon-ngu-en.js') + '"><\/script>');
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-lang]'); if (b) { e.stopPropagation(); set(b.dataset.lang); } }, true);
})();
