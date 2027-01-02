/* Giao việc trong nhóm công việc (người dùng muốn 2/1/2027): gõ @ để tag người, biến một tin nhắn thành việc có người làm, có hạn, máy chủ nhắc khi gần tới hạn.
   mxh.js gọi: tag (gợi ý khi gõ @), mark (tô tên được tag), card và chip (thẻ trong chat), open (bấm thông báo). cong-viec.js gọi strip (dòng "Việc của nhóm" trên khung chat).
   Máy chủ: task.service.ts, /v1/social/groups/:id/tasks và /tasks/:id. */
(function () {
  var Y = window.YK, A = window.MXHAPI, X = window.MXH; if (!Y || !A || !X) return;
  var esc = Y.esc, toast = Y.toast, $ = function (s, r) { return (r || document).querySelector(s); };
  var EN = {
    'Biến thành việc': 'Turn into a task', 'Xem việc': 'View task', 'Giao việc': 'Assign task', 'Sửa việc': 'Edit task', 'Việc của nhóm': 'Group tasks', 'Thêm việc': 'Add task',
    'Việc cần làm': 'What needs doing', 'Ví dụ: Gửi báo giá cho khách': 'e.g. Send the quote to the client', 'Ai làm?': 'Who will do it?', 'Hạn': 'Due date', 'Không hạn': 'No due date', 'Hôm nay': 'Today', 'Ngày mai': 'Tomorrow', '1 tuần nữa': 'In 1 week', 'Cần gấp, tính từ bây giờ': 'Urgent, starting now', '{n} phút': '{n} min', '1 giờ': '1 hour', '2 giờ': '2 hours', 'Hoặc chọn ngày giờ': 'Or pick a date and time', 'Ngày': 'Date', 'Giờ': 'Time', 'Còn {n} phút': '{n} min left', 'Giờ này đã qua, bạn chọn giờ khác nhé': 'That time has passed. Please pick another',
    'Người làm được nhắc trước khi tới hạn và khi tới hạn.': 'They are reminded before it is due and when it is due.', 'Bạn ghi việc cần làm nhé': 'Please write what needs doing', 'Bạn chọn người làm việc này nhé': 'Please choose who will do this',
    'Đã giao việc': 'Task assigned', 'Đã giao việc. {x} đang trong giờ nghỉ đêm nên máy không kêu, bạn gọi cho họ nhé.': 'Task assigned. It is night for {x}, so their phone stays silent. Please call them.', 'Đã lưu': 'Saved', 'Lưu': 'Save', 'Xong': 'Done', 'Việc mới': 'New task', 'Đã xong': 'Done', 'Việc này đã bỏ': 'This task was removed', 'Quá hạn {d}': 'Overdue {d}', 'Hạn {d}': 'Due {d}',
    'Của bạn': 'Yours', 'Tất cả': 'All', 'Chưa xong ({n})': 'To do ({n})', 'Đã xong ({n})': 'Done ({n})', 'Chưa có việc nào. Bấm vào một tin nhắn trong chat, chọn “Biến thành việc”.': 'No tasks yet. Tap a message in the chat and choose “Turn into a task”.', 'Không có việc nào của bạn.': 'Nothing for you here.',
    '{n} việc chưa xong': '{n} to do', '{n} của bạn': '{n} yours', 'Mọi việc đã xong': 'All done', '{x} giao': 'From {x}', '{x} làm xong': 'Done by {x}', 'Làm tiếp': 'Reopen', 'Sửa': 'Edit', 'Bỏ việc': 'Remove', 'Bỏ việc này?': 'Remove this task?', 'Chọn người để nhắc': 'Choose someone to mention', 'Đang tải…': 'Loading…'
  };
  function L(s, p) { var r = Y.S.lang === 'vi' ? s : NGU.x(EN[s] || s); if (p) for (var k in p) r = r.split('{' + k + '}').join(p[k]); return r; }
  function plain(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  function hm(d) { return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function ymd(plus) { var d = new Date(); d.setDate(d.getDate() + (plus || 0)); return dstr(d); }
  function dstr(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function low(s) { return /^(vi|en|es|pt|fr|id|fil)$/.test(Y.S.lang) ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
  /* Hạn có giờ: bọc lại để đếm ngược tại chỗ, không phải tải lại chat */
  function dueTxt(t) { var h = dueIn(t); return h && t.dueAt && !t.done ? '<span class="gv-due" data-due="' + esc(t.due) + '|' + esc(t.dueAt) + '">' + h + '</span>' : h; }
  setInterval(function () { if (document.visibilityState !== 'visible') return; document.querySelectorAll('.gv-due').forEach(function (x) { var p = x.dataset.due.split('|'), h = dueIn({ due: p[0], dueAt: p[1] }); if (x.innerHTML !== h) x.innerHTML = h; }); }, 15000);
  function dueIn(t) {
    if (!t.due) return '';
    var at = t.dueAt ? new Date(t.dueAt) : null, left = at ? Math.ceil((at - Date.now()) / 6e4) : 0, day = at ? dstr(at) : t.due;
    if (at && !t.done && left > 0 && left < 60) return '<em class="gv-gap">⏰ ' + L('Còn {n} phút', { n: left }) + '</em>';
    var d = day === ymd() ? low(L('Hôm nay')) : day === ymd(1) ? low(L('Ngày mai')) : new Date(day + 'T12:00').toLocaleDateString(NGU.l(Y.S.lang === 'vi' ? 'vi-VN' : 'en-GB'), { weekday: 'short', day: 'numeric', month: 'numeric' });
    if (at) d = hm(at) + ' ' + d;
    return !t.done && (at ? left <= 0 : day < ymd()) ? '<em class="gv-tre">' + L('Quá hạn {d}', { d: esc(d) }) + '</em>' : '<em' + (!t.done && day <= ymd(1) ? ' class="gv-gan"' : '') + '>' + L('Hạn {d}', { d: esc(d) }) + '</em>';
  }
  function whoTxt(t) { var n = t.who.map(function (u) { return u.name; }); return '<span translate="no">' + esc(n.slice(0, 2).join(', ') + (n.length > 2 ? ' +' + (n.length - 2) : '')) + '</span>'; }
  function body(t) { return '<b translate="no">' + esc(t.text) + '</b><span class="gv-m">' + whoTxt(t) + dueTxt(t) + '</span>'; }

  /* ------------------------------------------------------------ gõ @ để tag người */
  function inChat(r) { return ((r && r.members) || []); }
  function tagged(text, info) { return String(text || '').indexOf('@') < 0 ? [] : inChat(info).filter(function (u) { return text.indexOf('@' + u.name) >= 0; }).map(function (u) { return u.id; }); }
  function mark(html, at, me) {
    if (!at || !at.length) return html;
    var ns = at.map(function (a) { return esc('@' + a.n); }).sort(function (a, b) { return b.length - a.length; }), mine = {}; at.forEach(function (a) { if (a.id === me) mine[esc('@' + a.n)] = 1; });
    return html.replace(new RegExp(ns.map(function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'), 'g'), function (s) { return '<b class="gv-at' + (mine[s] ? ' me' : '') + '" translate="no">' + s + '</b>'; });
  }
  function tag(f, info) {
    var i = f.t, box = document.createElement('div'), list = [], at = 0, from = 0; box.className = 'gv-tag'; box.hidden = true; box.setAttribute('role', 'listbox'); box.setAttribute('aria-label', L('Chọn người để nhắc')); f.parentNode.insertBefore(box, f);
    function hide() { box.hidden = true; list = []; }
    function paint() { box.innerHTML = list.map(function (u, k) { return '<button type="button" role="option" aria-selected="' + (k === at) + '" data-k="' + k + '">' + X.av(u, 34) + '<b translate="no">' + esc(u.name) + '</b></button>'; }).join(''); box.hidden = !list.length; var s = $('[aria-selected=true]', box); if (s) s.scrollIntoView({ block: 'nearest' }); }
    function look() {
      var v = i.value.slice(0, i.selectionStart), m = /(^|\s)@([^@]{0,40})$/.exec(v); if (!m) return hide();
      var q = plain(m[2]), me = (A.user() || {}).id; from = v.length - m[2].length - 1; at = 0;
      list = inChat(info()).filter(function (u) { var n = plain(u.name); return u.id !== me && (!q || n.indexOf(q) === 0 || n.indexOf(' ' + q) >= 0); });
      if (list.length) paint(); else hide();
    }
    function take(k) { var u = list[k]; if (!u) return; var end = i.selectionStart, rest = i.value.slice(end), put = '@' + u.name + ' '; i.value = i.value.slice(0, from) + put + rest.replace(/^\s/, ''); hide(); i.focus(); i.setSelectionRange(from + put.length, from + put.length); }
    i.addEventListener('input', look); i.addEventListener('click', look); i.addEventListener('blur', function () { setTimeout(hide, 200); });
    i.addEventListener('keydown', function (e) {
      if (box.hidden || e.isComposing) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { at = (at + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length; paint(); }
      else if (e.key === 'Enter' || e.key === 'Tab') take(at); else if (e.key === 'Escape') hide(); else return;
      e.preventDefault(); e.stopPropagation();
    });
    box.onmousedown = function (e) { e.preventDefault(); };
    box.onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) take(+b.dataset.k); };
  }

  /* ------------------------------------------------------------ trong chat */
  function card(m) {
    var t = m.task, x = String(m.text || '').replace(/^\S+ [^:]*: /, '');
    if (/^✅/.test(m.text)) return '<div class="gv-c ok"><i>✅ ' + L('Đã xong') + '</i><b translate="no">' + esc(t ? t.text : x) + '</b></div>';
    if (!t) return '<div class="gv-c"><i>📋 ' + L('Việc mới') + '</i><b translate="no"><s>' + esc(x) + '</s></b><span class="gv-m">' + L('Việc này đã bỏ') + '</span></div>';
    return '<div class="gv-c' + (t.done ? ' ok' : '') + '"><i>' + (t.done ? '✅ ' + L('Đã xong') : '📋 ' + L('Việc mới')) + '</i>' + body(t) + '<span class="gv-b">' + (t.mine && !t.done ? '<button type="button" class="mx-btn sm" data-viec="done" data-v="' + t.id + '">' + L('Xong') + '</button>' : '') + '<button type="button" class="mx-btn sm ghost" data-viec="list">' + L('Xem việc') + '</button></span></div>';
  }
  function chip(t) { return '<button type="button" class="gv-chip" data-viec="list">' + (t.done ? '✅' : '📋') + ' ' + whoTxt(t) + dueTxt(t) + '</button>'; }
  function strip(r) {
    var n = r && r.tasks; if (!n || !n.all) return '';
    return '<button type="button" class="gv-s" data-viec="list"><span>📋 <b>' + L('Việc của nhóm') + '</b></span><span>' + (n.open ? L('{n} việc chưa xong', { n: n.open }) : L('Mọi việc đã xong')) + (n.mine ? ' · <b>' + L('{n} của bạn', { n: n.mine }) + '</b>' : '') + '</span></button>';
  }

  /* ------------------------------------------------------------ bảng giao việc, danh sách việc */
  var gid = '', info = null, rows = [], only = false;
  function here() { var c = X.chatInfo(); if (c) { gid = c.gid; info = c.info; } return !!gid; }
  /* m: tin nhắn đang biến thành việc; t: việc đang sửa; from: mở từ danh sách thì xong quay về danh sách */
  function form(m, t, from) {
    if (!here()) return;
    var at = t ? t.who.map(function (u) { return u.id; }) : m ? (m.at || []).map(function (a) { return a.id; }) : [], text = t ? t.text : m ? m.kind === 'file' ? String(m.text || '').replace(/^📎\s*/, '') : m.text || '' : '', ps = inChat(info).slice(), me = (A.user() || {}).id, mins = 0, old = t && t.dueAt ? new Date(t.dueAt) : null;
    if (m) (m.at || []).forEach(function (a) { text = text.split('@' + a.n).join(' '); }); text = text.replace(/\s+/g, ' ').replace(/^[\s,:.]+/, '').trim();
    if (t) t.who.forEach(function (u) { if (!ps.some(function (p) { return p.id === u.id; })) ps.push(u); });
    ps.sort(function (a, b) { return (at.indexOf(b.id) >= 0) - (at.indexOf(a.id) >= 0) || (a.id === me) - (b.id === me) || a.name.localeCompare(b.name); });
    var b = X.sheet('<form class="mx-form gv-f"><label>' + L('Việc cần làm') + '<textarea name="text" rows="3" maxlength="500" placeholder="' + esc(L('Ví dụ: Gửi báo giá cho khách')) + '">' + esc(text) + '</textarea></label><fieldset><legend>' + L('Ai làm?') + '</legend><div class="gv-p">' + ps.map(function (u) {
      return '<label><input type="checkbox" name="who" value="' + u.id + '"' + (at.indexOf(u.id) >= 0 ? ' checked' : '') + '>' + X.av(u, 30) + '<span translate="no">' + esc(u.name) + '</span></label>';
    }).join('') + '</div></fieldset><fieldset><legend>' + L('Hạn') + '</legend><p>' + L('Cần gấp, tính từ bây giờ') + '</p><div class="gv-d">' + [[10, '{n} phút'], [30, '{n} phút'], [60, '1 giờ'], [120, '2 giờ']].map(function (x) { return '<button type="button" data-m="' + x[0] + '">' + L(x[1], { n: x[0] }) + '</button>'; }).join('') + '</div><p>' + L('Hoặc chọn ngày giờ') + '</p><div class="gv-d">' + [[0, 'Hôm nay'], [1, 'Ngày mai'], [7, '1 tuần nữa'], ['', 'Không hạn']].map(function (x) { return '<button type="button" data-d="' + (x[0] === '' ? '' : ymd(x[0])) + '">' + L(x[1]) + '</button>'; }).join('') + '</div><div class="gv-t"><label>' + L('Ngày') + '<input type="date" name="due" value="' + (old ? dstr(old) : (t && t.due) || '') + '"></label><label>' + L('Giờ') + '<input type="time" name="at" value="' + (old ? hm(old) : '') + '"></label></div><small>' + L('Người làm được nhắc trước khi tới hạn và khi tới hạn.') + '</small></fieldset><button class="mx-btn gv-ok">' + L(t ? 'Lưu' : 'Giao việc') + '</button></form>', { title: L(t ? 'Sửa việc' : m ? 'Biến thành việc' : 'Thêm việc'), id: 'gvform' }), f = $('form', b);
    function paint() { f.querySelectorAll('[data-d]').forEach(function (x) { x.setAttribute('aria-pressed', !mins && x.dataset.d === f.due.value); }); f.querySelectorAll('[data-m]').forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.m === mins); }); }
    paint(); f.due.oninput = f.due.onchange = function () { mins = 0; if (!f.due.value) f.at.value = ''; paint(); };
    f.at.oninput = f.at.onchange = function () { mins = 0; if (f.at.value && !f.due.value) f.due.value = ymd(); paint(); };
    f.addEventListener('click', function (e) {
      var x = e.target.closest('[data-d],[data-m]'); if (!x) return;
      if (x.dataset.m) { mins = +x.dataset.m; var d = new Date(Date.now() + mins * 6e4); f.due.value = dstr(d); f.at.value = hm(d); } /* hiện luôn giờ phải xong cho người giao thấy */
      else { if (mins || !x.dataset.d) f.at.value = ''; mins = 0; f.due.value = x.dataset.d; }
      paint();
    });
    f.onsubmit = async function (e) {
      e.preventDefault(); var v = f.text.value.trim(), who = Array.prototype.map.call(f.querySelectorAll('[name=who]:checked'), function (x) { return x.value; }), bt = $('.gv-ok', f);
      if (!v) { f.text.focus(); return toast(L('Bạn ghi việc cần làm nhé')); } if (!who.length) return toast(L('Bạn chọn người làm việc này nhé'));
      var at = f.due.value && f.at.value ? new Date(f.due.value + 'T' + f.at.value) : null, o = { text: v, who: who, due: f.due.value || null, tz: -new Date().getTimezoneOffset() };
      if (mins) o.mins = mins; else if (at && old && dstr(old) + hm(old) === dstr(at) + hm(at)) o.dueAt = t.dueAt; /* không đổi hạn thì gửi đúng giờ cũ, kể cả giây */
      else if (at) { if (at <= Date.now()) return toast(L('Giờ này đã qua, bạn chọn giờ khác nhé')); o.dueAt = at.toISOString(); } if (m) o.messageId = m.id; X.busy(bt, true);
      try {
        var r = await A.post(t ? '/tasks/' + t.id : '/groups/' + gid + '/tasks', o), zz = ps.filter(function (p) { return (r.quiet || []).indexOf(p.id) >= 0; }).map(function (p) { return p.name; }).join(', ');
        toast(zz ? L('Đã giao việc. {x} đang trong giờ nghỉ đêm nên máy không kêu, bạn gọi cho họ nhé.', { x: zz }) : L(t ? 'Đã lưu' : 'Đã giao việc')); X.close(); await X.reloadChat(); if (from) list(); } catch (x) { X.err(x); X.busy(bt, false); }
    };
  }
  function item(t) {
    return '<div class="gv-i' + (t.done ? ' ok' : '') + '"><div>' + body(t) + '<small>' + (t.done && t.doneBy ? L('{x} làm xong', { x: '<span translate="no">' + esc(t.doneBy) + '</span>' }) : t.by ? L('{x} giao', { x: '<span translate="no">' + esc(t.by) + '</span>' }) : '') + '</small></div><div class="gv-b">' + (t.mine || t.can ? t.done ? '<button class="mx-btn sm ghost" data-a="undo" data-v="' + t.id + '">' + L('Làm tiếp') + '</button>' : '<button class="mx-btn sm" data-a="done" data-v="' + t.id + '">' + L('Xong') + '</button>' : '') +
      (t.can ? (t.done ? '' : '<button class="mx-btn sm ghost" data-a="edit" data-v="' + t.id + '">' + L('Sửa') + '</button>') + '<button class="mx-lnk danger" data-a="drop" data-v="' + t.id + '">' + L('Bỏ việc') + '</button>' : '') + '</div></div>';
  }
  async function list() {
    if (!here()) return;
    var id = gid, b = X.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Việc của nhóm'), id: 'gvds', keep: X.sheetId() === 'gvds' });
    function draw() {
      var xs = rows.filter(function (t) { return !only || t.mine; }), op = xs.filter(function (t) { return !t.done; }), ok = xs.filter(function (t) { return t.done; });
      b.innerHTML = '<div class="gv-h"><div class="gv-d"><button data-a="all" aria-pressed="' + !only + '">' + L('Tất cả') + '</button><button data-a="me" aria-pressed="' + only + '">' + L('Của bạn') + '</button></div><button class="mx-btn sm" data-a="add">' + L('Thêm việc') + '</button></div>' +
        (op.length ? '<h4 class="mx-h4">' + L('Chưa xong ({n})', { n: op.length }) + '</h4>' + op.map(item).join('') : '') + (ok.length ? '<h4 class="mx-h4">' + L('Đã xong ({n})', { n: ok.length }) + '</h4>' + ok.map(item).join('') : '') ||
        '';
      if (!xs.length) b.insertAdjacentHTML('beforeend', '<p class="mx-mut">' + L(rows.length ? 'Không có việc nào của bạn.' : 'Chưa có việc nào. Bấm vào một tin nhắn trong chat, chọn “Biến thành việc”.') + '</p>');
    }
    async function get() { rows = (await A.get('/groups/' + id + '/tasks')).tasks; if (X.sheetId() === 'gvds') draw(); }
    b.onclick = async function (e) {
      var x = e.target.closest('[data-a]'); if (!x || X.sheetId() !== 'gvds') return; var a = x.dataset.a, t = rows.filter(function (r) { return r.id === x.dataset.v; })[0];
      if (a === 'all' || a === 'me') { only = a === 'me'; return draw(); }
      if (a === 'add') { X.close(); return form(null, null, true); } if (a === 'edit') { X.close(); return form(null, t, true); }
      if (a === 'drop' && !confirm(L('Bỏ việc này?'))) return;
      X.busy(x, true);
      try { if (a === 'drop') await A.del('/tasks/' + t.id); else await A.post('/tasks/' + t.id + '/done', { on: a === 'done' }); await get(); X.reloadChat(); } catch (y) { X.err(y); X.busy(x, false); }
    };
    try { await get(); } catch (e) { b.innerHTML = '<p class="mx-mut">' + esc(e.message) + '</p>'; }
  }
  document.addEventListener('click', async function (e) {
    var x = e.target.closest('[data-viec]'); if (!x) return;
    if (x.dataset.viec === 'list') { only = false; return list(); }
    X.busy(x, true); try { await A.post('/tasks/' + x.dataset.v + '/done', { on: true }); await X.reloadChat(); } catch (y) { X.err(y); } if (x.isConnected) X.busy(x, false);
  });
  /* Bấm thông báo "giao việc", "tới hạn": vào nhóm rồi mở danh sách việc */
  async function open(id) { X.openGroup(id); for (var i = 0; i < 40; i++) { var c = X.chatInfo(); if (c && c.gid === id && c.info) return list(); await new Promise(function (ok) { setTimeout(ok, 150); }); } }
  window.GIAOVIEC = { tag: tag, tagged: tagged, mark: mark, card: card, chip: chip, strip: strip, form: form, list: list, open: open, L: L };
})();
