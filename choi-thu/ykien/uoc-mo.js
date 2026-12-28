/* Những ước mơ của gia đình (MH-103). Người dùng chốt 28/12/2026: thay ô "Gửi tương lai" ở Gia đình.
   Mở ra là thấy lời gợi ý, chỗ viết và danh sách ước mơ có ngày viết; không bắt lập nhóm trước (lúc gửi app tự lập, K.famHome). Cả nhà cùng đọc.
   Lưu ở families/{fid}/wm {to: mã người nhận, 'all' = cả nhà, '' = người chưa có tài khoản; toN: tên, x, n: tên người gửi, at}; ai gửi người đó xóa được.
   Thư hẹn ngày mở viết trước đây (hop-thu.js) vẫn riêng tư giữa người gửi và người nhận, không đưa vào đây. */
(function () {
  var Y = window.YK, K = window.YKC; if (!Y || !K) return;
  var esc = Y.esc, D = [], fidD = '', draft = '', to = 'all', other = null, flt = '', lastArg = null, delQ = '', busy = false;
  var EN = {
    'Những ước mơ của gia đình': 'Our family’s dreams', 'Bạn hãy gửi ước mơ của bạn đối với gia đình, với các thành viên gia đình…': 'Send your dreams for your family and for each person in it…',
    'Mong con 18 tuổi sẽ đỗ trường học con muốn…': 'I hope that at 18 you get into the school you want…', 'Mong ông sống trăm tuổi…': 'I hope Grandpa lives to be a hundred…',
    'Ước mơ này dành cho ai?': 'Who is this dream for?', 'Cả nhà': 'Whole family', 'Bố': 'Dad', 'Mẹ': 'Mum', 'Ông': 'Grandpa', 'Bà': 'Grandma', 'Con': 'My child', 'Người khác': 'Someone else', 'Tên người đó': 'Their name', 'tôi': 'me',
    'Viết ước mơ của bạn': 'Write your dream', 'Mong…': 'I hope…', 'Gửi ước mơ': 'Send dream', 'Đang gửi…': 'Sending…', 'Đã gửi ước mơ ✨': 'Dream sent ✨', 'Viết ước mơ của bạn trước nhé': 'Write your dream first', 'Bạn ghi tên người nhận nhé': 'Please enter a name', 'Chưa gửi được: {x}': 'Could not send: {x}',
    'Chỉ người trong nhóm gia đình đọc được': 'Only people in your family group can read this', 'Ước mơ đã viết': 'Dreams written so far', 'Tất cả': 'All', 'Cho {x}': 'For {x}', 'Chưa có ước mơ nào. Bạn viết ước mơ đầu tiên nhé.': 'No dreams yet. Write the first one.', 'gửi': 'to', 'cho chính mình': 'to themselves', 'Viết ngày {x}': 'Written on {x}',
    'Xóa': 'Delete', 'Bấm lần nữa để xóa': 'Tap again to delete', 'Biết ngay khi có người gửi ước mơ cho bạn.': 'Know right away when someone sends you a dream.',
    '💌 Thư hẹn ngày mở (riêng tư)': '💌 Letters that open on a set day (private)', '✨ Ước mơ chung ghi trước đây trên máy này': '✨ Shared dreams saved earlier on this device'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function meId() { return K.CLOUD.uid; }
  function ready() { var F = K.FM(); return K.CLOUD.on && F.fid && F.cl === 2; }
  function watch(fid) {
    if (fid !== fidD) { fidD = fid; D = []; }
    var k = 'wm' + fid, C = K.CLOUD; if (C.w[k]) return;
    C.w[k] = C.be.watch('families/' + fid + '/wm', function (l) {
      D = l.filter(function (x) { return x.x && (x.to || x.toN); }); if (Y.view === 'uocmo') redraw();
    }, { order: ['at', 'desc'] });
  }
  /* Có tin mới thì vẽ lại mà không mất chữ đang gõ */
  function redraw() {
    var a = document.activeElement, id = a && /^um[xn]$/.test(a.id) ? a.id : '', p = id ? a.selectionStart : 0; Y.render();
    var n = id && document.getElementById(id); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(p, p); }
  }
  /* Người nhận: người trong nhóm, tên đã ghi sẵn, tên từng được gửi; chưa đủ thì thêm Bố, Mẹ, Ông, Bà, Con */
  function people() {
    var F = K.FM(), out = F.fid ? F.members.map(function (m) { return { k: m.id, id: m.id, n: m.n, me: m.id === meId() || m.id === 'me' }; }) : [];
    function add(n) { if (n && !out.some(function (p) { return p.n.toLowerCase() === n.toLowerCase(); })) out.push({ k: 'n~' + n, id: '', n: n }); }
    if (F.fid) (F.extra || []).forEach(add);
    D.forEach(function (d) { if (!d.to) add(d.toN); });
    ['Bố', 'Mẹ', 'Ông', 'Bà', 'Con'].forEach(function (n) { add(L(n)); });
    return out;
  }
  /* Ước mơ gửi cho tên chưa có tài khoản sẽ tự về đúng người khi người cùng tên vào nhóm */
  function of(p, d) { return d.to ? d.to === p.id : String(d.toN).toLowerCase() === p.n.toLowerCase(); }
  function nameOf(id, n) { if (id === 'all') return L('Cả nhà'); var m = K.FM().members.filter(function (x) { return x.id === id; })[0]; return m ? m.n : n || '?'; }
  function day(ms) { return new Date(ms).toLocaleDateString(Y.S.lang === 'vi' ? 'vi-VN' : 'en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
  function row(d) {
    var from = nameOf(d.by, d.n), self = d.to && d.to === d.by;
    return '<article class="um-d">' + K.pfAv(from, 1) + '<div><p class="um-h"><b>' + esc(from) + '</b> ' + (self ? L('cho chính mình') : L('gửi') + ' <b>' + esc(nameOf(d.to, d.toN)) + '</b>') + '</p><p class="um-x">' + esc(d.x) + '</p><p class="um-h"><time>📅 ' + L('Viết ngày {x}', { x: day(+d.at || 0) }) + '</time>' +
      (d.by === meId() ? '<button class="lnk" data-umdel="' + esc(d._id) + '">' + L(delQ === d._id ? 'Bấm lần nữa để xóa' : 'Xóa') + '</button>' : '') + '</p></div></article>';
  }
  function chip(attr, k, on, label) { return '<button ' + attr + '="' + esc(k) + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + !!on + '">' + esc(label) + '</button>'; }
  Y.V.uocmo = function () {
    var ok = ready(); if (ok) watch(K.FM().fid); else { D = []; fidD = ''; }
    if (Y.arg !== lastArg) { lastArg = Y.arg; flt = Y.arg || ''; }
    var P = people(), has = P.filter(function (p) { return D.some(function (d) { return of(p, d); }); }), f = has.filter(function (p) { return p.k === flt; })[0], l = f ? D.filter(function (d) { return of(f, d); }) : D;
    return '<h1 class="jrfam">✨ ' + L('Những ước mơ của gia đình') + '</h1><div class="jrnote"><b>' + L('Bạn hãy gửi ước mơ của bạn đối với gia đình, với các thành viên gia đình…') + '</b><br>' + L('Mong con 18 tuổi sẽ đỗ trường học con muốn…') + '<br>' + L('Mong ông sống trăm tuổi…') + '</div>' +
      '<div class="um-w"><p>' + L('Ước mơ này dành cho ai?') + '</p><div class="um-c">' + chip('data-umto', 'all', to === 'all', L('Cả nhà')) + P.map(function (p) { return chip('data-umto', p.k, to === p.k, p.n + (p.me ? ' (' + L('tôi') + ')' : '')); }).join('') + chip('data-umto', '+', to === '+', '＋ ' + L('Người khác')) + '</div>' +
      (to === '+' ? '<input id="umn" maxlength="30" value="' + esc(other || '') + '" placeholder="' + esc(L('Tên người đó')) + '" aria-label="' + esc(L('Tên người đó')) + '">' : '') +
      '<label for="umx">' + L('Viết ước mơ của bạn') + '</label><textarea id="umx" rows="3" maxlength="500" placeholder="' + esc(L('Mong…')) + '">' + esc(draft) + '</textarea><button class="btn" data-umgo' + (busy ? ' disabled' : '') + '>' + L(busy ? 'Đang gửi…' : 'Gửi ước mơ') + '</button><p class="um-l">🔒 ' + L('Chỉ người trong nhóm gia đình đọc được') + '</p></div>' +
      '<h2>' + L('Ước mơ đã viết') + '</h2>' + (has.length ? '<div class="um-c">' + chip('data-umf', '', !f, L('Tất cả') + ' ' + D.length) + has.map(function (p) { return chip('data-umf', p.k, f === p, L('Cho {x}', { x: p.n }) + ' ' + D.filter(function (d) { return of(p, d); }).length); }).join('') + '</div>' : '') +
      (l.length ? l.map(row).join('') : '<p class="mut">' + L('Chưa có ước mơ nào. Bạn viết ước mơ đầu tiên nhé.') + '</p>') + (ok ? K.famSee() + (window.MXH && K.FM().members.length > 1 ? MXH.pushNote(L('Biết ngay khi có người gửi ước mơ cho bạn.')) : '') : '') +
      '<p class="um-f"><button class="lnk" data-ht="c:family">' + L('💌 Thư hẹn ngày mở (riêng tư)') + '</button>' + (K.oldDreams() ? '<button class="lnk" data-go="dream" data-arg="f">' + L('✨ Ước mơ chung ghi trước đây trên máy này') + '</button>' : '') + '</p>';
  };
  document.addEventListener('input', function (e) { if (e.target.id === 'umx') draft = e.target.value; if (e.target.id === 'umn') other = e.target.value; });
  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-umgo],[data-umdel],[data-umto],[data-umf]'); if (!b) return;
    var s = b.dataset;
    if ('umto' in s) { to = s.umto; Y.render(); if (to === '+') { var n = document.getElementById('umn'); if (n) n.focus(); } return; }
    if ('umf' in s) { flt = s.umf; return Y.render(); }
    if (s.umdel) {
      if (delQ !== s.umdel) { delQ = s.umdel; return Y.render(); }
      delQ = ''; try { await K.CLOUD.be.del('families/' + K.FM().fid + '/wm/' + s.umdel); } catch (x) { Y.toast(x.message); } return Y.render();
    }
    if (busy) return;
    var x = draft.trim(), nm = (other || '').trim(), p = to === '+' ? { id: '', n: nm } : people().filter(function (q) { return q.k === to; })[0], all = to === 'all' || !p;
    if (!x) { Y.toast(L('Viết ước mơ của bạn trước nhé')); return; }
    if (!all && !p.n) { Y.toast(L('Bạn ghi tên người nhận nhé')); return; }
    if (to === '+') p = people().filter(function (q) { return q.n.toLowerCase() === nm.toLowerCase(); })[0] || p;
    busy = true; Y.render();
    try {
      if (await K.famHome()) {
        var F = K.FM(); watch(F.fid);
        await K.CLOUD.be.add('families/' + F.fid + '/wm', { to: all ? 'all' : p.id === 'me' ? meId() : p.id, toN: all ? '' : p.n, x: x.slice(0, 500), n: F.me || '', at: Date.now() });
        draft = ''; other = null; to = 'all'; flt = ''; Y.toast(L('Đã gửi ước mơ ✨'));
      }
    } catch (er) { Y.toast(L('Chưa gửi được: {x}', { x: er.message || '?' })); }
    busy = false; if (Y.view === 'uocmo') Y.render();
  });
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.um-c{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px}.um-c button{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;min-height:42px;padding:6px 14px;font:inherit;font-size:15px;cursor:pointer}.um-c button.on{background:#c2255c;border-color:#c2255c;color:#fff}' +
    '.um-w{background:var(--bg2);border-radius:18px;padding:12px 14px;margin:10px 0 18px}.um-w p,.um-w label{font-weight:700;display:block;margin:0 0 6px}.um-w .um-l{font-weight:400;font-size:14px;color:var(--mut);text-align:center;margin:8px 0 0}.um-w textarea,.um-w input{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:16px;margin-bottom:10px}' +
    '.um-d{display:flex;gap:10px;border-bottom:1px solid var(--line);padding:12px 0}.um-d>div{flex:1;min-width:0}.um-h{margin:0;font-size:14px;color:var(--mut);display:flex;flex-wrap:wrap;gap:0 5px}.um-h b{color:var(--ink)}.um-x{margin:4px 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:17px;line-height:1.5}.um-d .lnk{font-size:13px;padding:0;margin-left:auto}.um-f{display:grid;gap:8px;justify-items:start;margin-top:18px}' +
    '</style>');
})();
