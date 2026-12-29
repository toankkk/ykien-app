/* Ngôn ngữ của app, dùng chung cho trang game (khung ngoài) và Zoyume (khung trong).
   Thứ tự chọn: ?lang= trên link > người dùng đã chọn (localStorage yk-lang) > người dùng cũ giữ ngôn ngữ đang dùng > ngôn ngữ của máy >
   quốc gia (đoán theo múi giờ, không hỏi vị trí) > tiếng Anh. Máy có tiếng Việt trong danh sách ngôn ngữ thì ra tiếng Việt.

   Code chỉ viết HAI thứ tiếng: tiếng Việt và tiếng Anh. NGU.get() luôn là 'vi' hoặc 'en'. Các thứ tiếng khác đi từ câu tiếng Anh:
   tieng/<mã>.js là bảng { 'câu tiếng Anh': 'câu tiếng đó' }, NGU.x(câu tiếng Anh) tra bảng, chưa có thì hiện tiếng Anh.
   Thêm một thứ tiếng: thêm một dòng vào LIST, thêm tệp tieng/<mã>.js và thêm tệp đó vào sw.js.
     NGU.code(): mã thứ tiếng đang hiện ('ko', 'ja'…). NGU.l('en-GB'): mã vùng để viết ngày, số. NGU.pick(): ô chọn ngôn ngữ.

   NGU.tr(chữ): dịch một câu tiếng Việt theo ngon-ngu-en.js (câu của game và câu máy chủ trả về). Không có trong từ điển thì giữ nguyên.
   Trang game dịch ngay trên màn: chữ hiện ra là được thay, nên code game vẫn viết tiếng Việt như cũ. Thêm câu mới thì thêm vào ngon-ngu-en.js.
   Chỗ hiện chữ do người dùng viết: gắn translate="no" để không bị dịch. */
(function () {
  if (window.NGU) return;
  /* mã, tên hiện ở ô chọn, mã vùng để viết ngày và số, các nước (theo múi giờ) mặc định dùng thứ tiếng này */
  var LIST = [
    ['vi', 'Tiếng Việt', 'vi-VN', 'Asia/Ho_Chi_Minh Asia/Saigon'],
    ['en', 'English', 'en-US', ''],
    ['es', 'Español', 'es-419', 'Europe/Madrid Atlantic/Canary America/Mexico_City America/Tijuana America/Monterrey America/Cancun America/Merida America/Hermosillo America/Chihuahua America/Bogota America/Lima America/Santiago America/Caracas America/Guayaquil America/La_Paz America/Asuncion America/Montevideo America/Guatemala America/El_Salvador America/Tegucigalpa America/Managua America/Costa_Rica America/Panama America/Havana America/Santo_Domingo America/Buenos_Aires America/Argentina/'],
    ['pt', 'Português', 'pt-BR', 'America/Sao_Paulo America/Fortaleza America/Recife America/Bahia America/Belem America/Manaus America/Cuiaba America/Campo_Grande America/Porto_Velho America/Maceio Europe/Lisbon Africa/Luanda Africa/Maputo'],
    ['fr', 'Français', 'fr-FR', 'Europe/Paris Africa/Abidjan Africa/Dakar Africa/Douala Africa/Kinshasa Africa/Bamako Africa/Ouagadougou'],
    ['id', 'Bahasa Indonesia', 'id-ID', 'Asia/Jakarta Asia/Pontianak Asia/Makassar Asia/Jayapura'],
    ['fil', 'Filipino', 'fil-PH', 'Asia/Manila'],
    ['th', 'ไทย', 'th-TH', 'Asia/Bangkok'],
    ['ko', '한국어', 'ko-KR', 'Asia/Seoul'],
    ['ja', '日本語', 'ja-JP', 'Asia/Tokyo'],
    ['zh', '繁體中文', 'zh-TW', 'Asia/Taipei Asia/Hong_Kong Asia/Macau'],
    ['hi', 'हिन्दी', 'hi-IN', 'Asia/Kolkata Asia/Calcutta']
  ];
  var K = 'yk-lang', me = document.currentScript, OK = {};
  LIST.forEach(function (l) { OK[l[0]] = l; });
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function code(x) { x = String(x || '').toLowerCase().split(/[-_]/)[0]; return x === 'tl' ? 'fil' : x === 'in' ? 'id' : OK[x] ? x : ''; }
  function device() {
    var a = Array.prototype.map.call(navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''], code);
    if (a.indexOf('vi') >= 0) return 'vi';
    return a.filter(Boolean)[0] || country() || 'en';
  }
  function country() {
    var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var l = z && LIST.filter(function (l) { return l[3].split(' ').some(function (p) { return p && (p === z || p.slice(-1) === '/' && z.indexOf(p) === 0); }); })[0];
    return l ? l[0] : '';
  }
  /* Trước đây app luôn ép về tiếng Việt lần đầu (cờ nvd-yklang): ai đã dùng từ hồi đó thì giữ nguyên thứ tiếng họ đang thấy */
  function old() { if (!ls('nvd-yklang')) return ''; try { return JSON.parse(ls('ykien-v1')).lang; } catch (e) { return 'vi'; } }
  var q = ''; try { q = new URLSearchParams(location.search).get('lang') || ''; } catch (e) {}
  q = code(q);
  if (OK[q]) ls(K, q);
  var cur = OK[q] ? q : OK[ls(K)] ? ls(K) : OK[old()] ? old() : device();
  var base = cur === 'vi' ? 'vi' : 'en';
  document.documentElement.lang = cur === 'zh' ? 'zh-Hant' : cur;

  /* Từ tiếng Anh sang thứ tiếng đang dùng */
  var DICT = {};
  function dich(d) { for (var k in d) DICT[k] = d[k]; }
  function x(s) { return typeof s === 'string' && Object.prototype.hasOwnProperty.call(DICT, s) ? DICT[s] : s; }

  var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
  var EXACT = new Map(), PAT = [], CH = new Map(), OUT = new Set(), frag = null;
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function norm(s) { return s.normalize('NFC').replace(/\s+/g, ' ').trim(); }
  /* d: { 'câu tiếng Việt': 'câu tiếng Anh' }, chỗ thay đổi viết {0}, {1}… */
  function add(d) {
    Object.keys(d).forEach(function (k) {
      var to = x(d[k]); OUT.add(norm(to));
      if (!/\{\d+\}/.test(k)) { EXACT.set(k, to); return; }
      var lit = k.split(/\{\d+\}/), long = lit.slice().sort(function (a, b) { return b.length - a.length; })[0];
      /* Câu mẫu ngắn mở đầu bằng chỗ trống ("{0} vàng") chỉ nhận số hoặc chữ có trong từ điển, để "Áo vàng" của người dùng không bị dịch */
      var strict = !lit[0] && k.indexOf('“') < 0 && lit.join('').replace(/[^\p{L}]/gu, '').length < 8, hole = '([\\s\\S]*?)', ids = [];
      var re = '^' + k.split(/(\{\d+\})/).map(function (p) { var m = /^\{(\d+)\}$/.exec(p); if (m) { ids.push(+m[1]); return hole; } return esc(p); }).join('') + '$';
      PAT.push({ re: new RegExp(re), has: long, ids: ids, en: to, strict: strict, n: lit.join('').length });
    });
    PAT.sort(function (a, b) { return b.n - a.n; }); CH.clear(); frag = null;
  }
  /* Câu ghép từ nhiều mẩu ("Đúng nhận" + 5 + "vàng"): dịch từng mẩu; còn sót chữ thường tiếng Việt thì thôi, để nguyên cả câu */
  function pieces(s) {
    if (!frag) frag = new RegExp('(^|[^\\p{L}\\p{N}])(' + Array.from(EXACT.keys()).sort(function (a, b) { return b.length - a.length; }).map(esc).join('|') + ')(?![\\p{L}\\p{N}])', 'gu');
    var hit = 0, r = s.replace(frag, function (m, a, b) { hit++; return a + EXACT.get(b); });
    if (!hit) return s;
    var rest = s.replace(frag, '$1 ').replace(/[“"«][^”"»]*[”"»]/g, ' ').match(/[\p{L}]+/gu) || [];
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
    if (base !== 'en' || !s || typeof s !== 'string') return s;
    var k = norm(s); if (!k || OUT.has(k) && !EXACT.has(k) || !(VN.test(k) || EXACT.has(k))) return s;
    var r = CH.get(k); if (r === undefined) { r = one(k); if (CH.size > 4000) CH.clear(); CH.set(k, r); if (r !== k) { if (OUT.size > 20000) OUT.clear(); OUT.add(norm(r)); } }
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
  /* Ô chọn ngôn ngữ: danh sách của máy, dùng tốt trên điện thoại */
  function pick(cls) {
    return '<select class="' + (cls || 'ngu-pick') + '" data-lang-pick translate="no" aria-label="Language">' + LIST.map(function (l) {
      return '<option value="' + l[0] + '" lang="' + l[0] + '"' + (l[0] === cur ? ' selected' : '') + '>' + l[1] + '</option>';
    }).join('') + '</select>';
  }
  window.NGU = {
    get: function () { return base; }, code: function () { return cur; }, name: function () { return OK[cur][1]; }, list: LIST, set: set, tr: tr, add: add, x: x, dich: dich, pick: pick,
    loc: OK[cur][2], l: function (en) { return cur === 'en' ? en : OK[cur][2]; },
    ready: function () { if (base === 'en' && me && me.hasAttribute('data-dom')) dom(); }
  };
  function put(f) { document.write('<script src="' + me.getAttribute('src').replace('ngon-ngu.js', f) + '"><\/script>'); }
  if (base === 'en') { if (cur !== 'en') put('tieng/' + cur + '.js'); put('ngon-ngu-en.js'); }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-lang]'); if (b) { e.stopPropagation(); set(b.dataset.lang); } }, true);
  document.addEventListener('change', function (e) { var b = e.target; if (b && b.hasAttribute && b.hasAttribute('data-lang-pick')) { e.stopPropagation(); set(b.value); } }, true);
})();
