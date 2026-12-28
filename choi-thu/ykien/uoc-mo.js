/* Những ước mơ của gia đình (MH-103). Người dùng chốt 28/12/2026: thay ô "Gửi tương lai" ở Gia đình.
   Mỗi người trong nhóm nhà có một ô "Ước mơ cho Bố, cho Mẹ…"; bấm vào thấy danh sách kèm ngày gửi, ai gửi cho ai, và gửi thêm được. Cả nhà cùng xem.
   Lưu ở families/{fid}/wm {to: mã người nhận ('' nếu chưa có tài khoản), toN: tên, x, n: tên người gửi, at}; ai gửi người đó xóa được.
   Thư hẹn ngày mở viết trước đây (hop-thu.js) vẫn riêng tư giữa người gửi và người nhận, không đưa vào đây. */
(function () {
  var Y = window.YK, K = window.YKC; if (!Y || !K) return;
  var esc = Y.esc, D = [], fidD = '', draft = {}, delQ = '', busy = false;
  var EN = {
    'Những ước mơ của gia đình': 'Our family’s dreams',
    'Gửi ước mơ của bạn cho từng người trong nhà. Mỗi ước mơ ghi rõ ngày gửi và người gửi, chỉ người trong nhóm nhìn thấy.': 'Send a dream to each person in the family. Every dream keeps its date and sender, and only your family group can see it.',
    'Ước mơ cho {x}': 'Dreams for {x}', 'Ước mơ của {x} (bạn)': '{x}’s dreams (you)', '{n} ước mơ': '{n} dreams', '1 ước mơ': '1 dream', 'Chưa có, bạn gửi trước nhé': 'None yet, be the first',
    'Tất cả ước mơ': 'All dreams', 'Chưa có ước mơ nào. Chọn một người ở trên để gửi ước mơ đầu tiên.': 'No dreams yet. Pick someone above to send the first one.',
    'Chưa có ước mơ nào ở đây.': 'No dreams here yet.', 'gửi': 'to', 'cho chính mình': 'to themselves', 'Bạn mơ ước điều gì cho {x}?': 'What do you dream of for {x}?', 'Bạn mơ ước điều gì?': 'What do you dream of?',
    'VD: Mong luôn khỏe và vui, năm sau cả nhà mình cùng đi biển.': 'e.g. Good health and joy, and a family trip to the sea next year.', 'VD: Một ngôi nhà nhỏ có vườn cho bố mẹ.': 'e.g. A small house with a garden for my parents.',
    'Gửi ước mơ': 'Send dream', 'Đang gửi…': 'Sending…', 'Đã gửi. Cả nhà cùng thấy ước mơ này ✨': 'Sent. The whole family can see it ✨', 'Viết ước mơ của bạn trước nhé': 'Write your dream first', 'Chưa gửi được: {x}': 'Could not send: {x}',
    'Xóa': 'Delete', 'Bấm lần nữa để xóa': 'Tap again to delete', 'Xem ước mơ của cả nhà': 'See the whole family’s dreams', 'Đã rời nhóm': 'Left the group',
    'Biết ngay khi có người gửi ước mơ cho bạn.': 'Know right away when someone sends you a dream.', '💌 Thư hẹn ngày mở (riêng tư)': '💌 Letters that open on a set day (private)', '✨ Ước mơ chung ghi trước đây trên máy này': '✨ Shared dreams saved earlier on this device'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? EN[s] || s : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function meId() { return K.CLOUD.uid; }
  function watch(fid) {
    if (fid !== fidD) { fidD = fid; D = []; }
    var k = 'wm' + fid, C = K.CLOUD; if (C.w[k]) return;
    C.w[k] = C.be.watch('families/' + fid + '/wm', function (l) {
      D = l.filter(function (x) { return x.x && (x.to || x.toN); }); if (Y.view === 'uocmo') redraw();
    }, { order: ['at', 'desc'] });
  }
  /* Có tin mới thì vẽ lại mà không mất chữ đang gõ */
  function redraw() {
    var a = document.activeElement, on = a && a.id === 'umx', p = on ? a.selectionStart : 0; Y.render();
    if (on) { var n = document.getElementById('umx'); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(p, p); } }
  }
  /* Người trong nhóm; người được ghi tên sẵn nhưng chưa dùng app; người đã rời nhóm mà còn ước mơ */
  function people() {
    var F = K.FM(), out = F.members.map(function (m) { return { k: m.id, id: m.id, n: m.n, me: m.id === meId() }; });
    (F.extra || []).forEach(function (n) { if (n && !out.some(function (p) { return p.n === n; })) out.push({ k: 'n~' + n, id: '', n: n }); });
    D.forEach(function (d) { if (!out.some(function (p) { return of(p, d); })) out.push(d.to ? { k: d.to, id: d.to, n: d.toN || '?', gone: 1 } : { k: 'n~' + d.toN, id: '', n: d.toN, gone: 1 }); });
    return out;
  }
  /* Ước mơ gửi cho tên chưa có tài khoản sẽ tự về đúng người khi người cùng tên vào nhóm */
  function of(p, d) { return d.to ? d.to === p.id : d.toN === p.n; }
  function nameOf(id, n) { var m = K.FM().members.filter(function (x) { return x.id === id; })[0]; return m ? m.n : n || '?'; }
  function day(ms) { return new Date(ms).toLocaleDateString(Y.S.lang === 'vi' ? 'vi-VN' : 'en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
  function row(d) {
    var from = nameOf(d.by, d.n), self = d.to && d.to === d.by;
    return '<article class="um-d">' + K.pfAv(from, 1) + '<div><p class="um-h"><b>' + esc(from) + '</b> ' + (self ? L('cho chính mình') : L('gửi') + ' <b>' + esc(d.to ? nameOf(d.to, d.toN) : d.toN) + '</b>') + '<time>' + day(+d.at || 0) + '</time></p><p class="um-x">' + esc(d.x) + '</p>' +
      (d.by === meId() ? '<button class="lnk" data-umdel="' + esc(d._id) + '">' + L(delQ === d._id ? 'Bấm lần nữa để xóa' : 'Xóa') + '</button>' : '') + '</div></article>';
  }
  Y.V.uocmo = function () {
    var F = K.FM(), title = '✨ ' + L('Những ước mơ của gia đình'), note = L('Gửi ước mơ của bạn cho từng người trong nhà. Mỗi ước mơ ghi rõ ngày gửi và người gửi, chỉ người trong nhóm nhìn thấy.');
    if (!K.CLOUD.on || !F.fid || F.cl !== 2) return K.famNeed(title, note);
    watch(F.fid);
    var P = people(), p = Y.arg && P.filter(function (x) { return x.k === Y.arg; })[0];
    if (p) {
      var l = D.filter(function (d) { return of(p, d); });
      return '<h1 class="jrfam">✨ ' + esc(L(p.me ? 'Ước mơ của {x} (bạn)' : 'Ước mơ cho {x}', { x: p.n })) + '</h1>' +
        (p.gone ? '' : '<div class="um-w"><label for="umx">' + esc(p.me ? L('Bạn mơ ước điều gì?') : L('Bạn mơ ước điều gì cho {x}?', { x: p.n })) + '</label><textarea id="umx" rows="3" maxlength="500" data-k="' + esc(p.k) + '" placeholder="' + esc(L(p.me ? 'VD: Một ngôi nhà nhỏ có vườn cho bố mẹ.' : 'VD: Mong luôn khỏe và vui, năm sau cả nhà mình cùng đi biển.')) + '">' + esc(draft[p.k] || '') + '</textarea>' +
          '<button class="btn" data-umgo="' + esc(p.k) + '"' + (busy ? ' disabled' : '') + '>' + L(busy ? 'Đang gửi…' : 'Gửi ước mơ') + '</button></div>') +
        (l.length ? l.map(row).join('') : '<p class="mut">' + L('Chưa có ước mơ nào ở đây.') + '</p>') + '<p class="um-f"><button class="lnk" data-go="uocmo">' + L('Xem ước mơ của cả nhà') + ' ›</button></p>';
    }
    return '<h1 class="jrfam">' + title + '</h1><p class="jrnote">' + note + '</p>' + K.famSee() + (window.MXH ? MXH.pushNote(L('Biết ngay khi có người gửi ước mơ cho bạn.')) : '') +
      '<div class="um-g">' + P.map(function (p) {
        var n = D.filter(function (d) { return of(p, d); }).length;
        return '<button data-go="uocmo" data-arg="' + esc(p.k) + '">' + K.pfAv(p.n) + '<b>' + esc(L(p.me ? 'Ước mơ của {x} (bạn)' : 'Ước mơ cho {x}', { x: p.n })) + '</b><small>' + (p.gone ? L('Đã rời nhóm') + ' · ' : '') + (n ? L(n === 1 ? '1 ước mơ' : '{n} ước mơ', { n: n }) : L('Chưa có, bạn gửi trước nhé')) + '</small></button>';
      }).join('') + '</div><h2>' + L('Tất cả ước mơ') + '</h2>' + (D.length ? D.map(row).join('') : '<p class="mut">' + L('Chưa có ước mơ nào. Chọn một người ở trên để gửi ước mơ đầu tiên.') + '</p>') +
      '<p class="um-f"><button class="lnk" data-ht="c:family">' + L('💌 Thư hẹn ngày mở (riêng tư)') + '</button>' + (K.oldDreams() ? '<button class="lnk" data-go="dream" data-arg="f">' + L('✨ Ước mơ chung ghi trước đây trên máy này') + '</button>' : '') + '</p>';
  };
  document.addEventListener('input', function (e) { if (e.target.id === 'umx') draft[e.target.dataset.k] = e.target.value; });
  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-umgo],[data-umdel]'); if (!b) return;
    var base = 'families/' + K.FM().fid + '/wm', id = b.dataset.umdel;
    if (id) {
      if (delQ !== id) { delQ = id; return Y.render(); }
      delQ = ''; try { await K.CLOUD.be.del(base + '/' + id); } catch (x) { Y.toast(x.message); } return Y.render();
    }
    var k = b.dataset.umgo, p = people().filter(function (x) { return x.k === k; })[0], x = (draft[k] || '').trim(); if (!p || busy) return;
    if (!x) { Y.toast(L('Viết ước mơ của bạn trước nhé')); return; }
    busy = true; Y.render();
    try {
      await K.CLOUD.be.add(base, { to: p.id, toN: p.n, x: x.slice(0, 500), n: K.FM().me || '', at: Date.now() });
      delete draft[k]; Y.toast(L('Đã gửi. Cả nhà cùng thấy ước mơ này ✨'));
    } catch (er) { Y.toast(L('Chưa gửi được: {x}', { x: er.message || '?' })); }
    busy = false; if (Y.view === 'uocmo') Y.render();
  });
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.um-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:12px 0}.um-g button{display:grid;justify-items:center;gap:6px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:18px;padding:14px 8px;cursor:pointer;text-align:center}.um-g small{color:var(--mut);font-size:13px}.um-g b{font-size:15px;line-height:1.3}' +
    '.um-w{background:var(--bg2);border-radius:18px;padding:12px 14px;margin:10px 0 16px}.um-w label{font-weight:700;display:block;margin-bottom:6px}.um-w textarea{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font-size:16px;margin-bottom:8px}' +
    '.um-d{display:flex;gap:10px;border-bottom:1px solid var(--line);padding:12px 0}.um-d>div{flex:1;min-width:0}.um-h{margin:0;font-size:14px;color:var(--mut)}.um-h b{color:var(--ink)}.um-h time{float:right;font-size:13px}.um-x{margin:4px 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px;line-height:1.5}.um-d .lnk{font-size:13px;padding:0}.um-f{display:grid;gap:8px;justify-items:start;margin-top:18px}' +
    '</style>');
})();
