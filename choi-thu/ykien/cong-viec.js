/* Công việc (MH-110, người dùng muốn 1/1/2027): nhắn tin công việc kiểu Zalo, danh sách bên trái, khung chat bên phải; điện thoại thì mỗi lúc một bên.
   Gồm: người mình xếp vào vòng Đồng nghiệp (tin nhắn riêng) và nhóm có cờ work trên máy chủ (social_groups.work), cộng nhóm chat của vòng Đồng nghiệp.
   Chuyện gia đình, bạn bè không hiện ở đây, chuyện công việc không hiện ở bảng Tin nhắn (openMsgs trong mxh.js chỉ để một dòng dẫn sang).
   Khung chat dùng lại chatView của mxh.js (MXH.openThread, MXH.openGroup với tham số P), nên sửa chat ở mxh.js là ở đây có theo.
   Mỗi lần vẽ màn app ghi lại cả #main: nút gốc `root` được giữ và gắn lại, để chữ đang gõ dở không mất. */
(function () {
  var Y = window.YK, A = window.MXHAPI, X = window.MXH; if (!Y || !A || !X) return;
  var esc = Y.esc, toast = Y.toast, $ = function (s, r) { return (r || document).querySelector(s); };
  var EN = {
    'Công việc': 'Work', 'Thứ bạn không dùng nữa, có người đang cần.': 'What you no longer use, someone needs.', 'Chơi game': 'Play',
    'Tìm tên người, tên nhóm': 'Search people and groups', 'Tạo nhóm công việc': 'New work group', 'Tin nhắn': 'Messages', 'Danh bạ': 'Contacts', 'Nhóm': 'Groups', 'Chưa có nhóm nào. Tạo nhóm để mọi người cùng trao đổi.': 'No groups yet. Create one so everyone can talk together.', 'Không thấy nhóm nào khớp với “{x}”.': 'No group matches “{x}”.',
    'Chưa có cuộc trò chuyện nào. Mở Danh bạ để mời đồng nghiệp.': 'No chats yet. Open Contacts to invite co-workers.', 'Mở Danh bạ': 'Open Contacts',
    'Không thấy ai khớp với “{x}”.': 'No match for “{x}”.', 'Tìm “{x}” trên Zoyume': 'Search Zoyume for “{x}”', 'Mời bằng link': 'Invite by link', 'Mời đồng nghiệp bằng link': 'Invite co-workers with a link',
    'Lời mời kết nối': 'Connection requests', 'Đồng ý': 'Accept', 'Để sau': 'Later', 'Đã kết nối': 'Connected', 'Đồng nghiệp': 'Co-workers', 'Chờ đồng ý': 'Waiting for reply',
    'Chưa có đồng nghiệp nào. Gửi link mời, họ mở link là hai người nhắn tin được ngay.': 'No co-workers yet. Send an invite link; once they open it you can message each other.',
    'Trên Zoyume': 'On Zoyume', 'Kết bạn': 'Connect', 'Đã gửi lời mời': 'Request sent', 'Ở vòng khác của bạn': 'In another circle of yours', 'Đang tìm…': 'Searching…',
    'Bạn: ': 'You: ', '{n} người': '{n} people', 'Chọn một cuộc trò chuyện để bắt đầu': 'Pick a chat to start', 'Ở đây chỉ có chuyện công việc. Đồng nghiệp không thấy gia đình, bạn bè của bạn.': 'Only work lives here. Co-workers do not see your family or friends.',
    'Đăng nhập để nhắn tin công việc': 'Log in to message your co-workers', 'Đăng nhập': 'Log in', 'Quay lại': 'Back', 'Gọi video': 'Video call', 'Ảnh và tệp': 'Photos and files', 'Thành viên': 'Members',
    'Tên nhóm': 'Group name', 'Ví dụ: Dự án cửa hàng': 'e.g. Shop project', 'Chọn người vào nhóm': 'Choose people', 'Bạn chọn ít nhất 1 người nhé': 'Choose at least 1 person', 'Bạn đặt tên nhóm nhé': 'Please name the group',
    'Tạo nhóm': 'Create group', 'Mời đồng nghiệp trước, rồi lập nhóm ở đây.': 'Invite co-workers first, then create a group here.',
    'Chưa có ảnh hay tệp nào. Gửi vào nhóm là tự có ở đây.': 'No photos or files yet. Anything sent to the group appears here.', 'Ảnh': 'Photos', 'Tệp': 'Files',
    'Thêm người': 'Add people', 'Gửi link mời vào nhóm': 'Send group invite link', 'Trưởng nhóm': 'Group leader', 'Mời ra': 'Remove', 'Mời {x} ra khỏi nhóm?': 'Remove {x} from the group?', 'Rời nhóm': 'Leave group',
    'Mời bạn vào nhóm {x}': 'Join the group {x}', '{x}: nhóm công việc trên Zoyume. Bấm vào để tham gia: ': '{x}: a work group on Zoyume. Tap to join: ', 'Đã chép link mời. Bạn dán gửi cho mọi người nhé.': 'Invite link copied. Paste it to send.', 'Chép link này:': 'Copy this link:',
    'Thoát nhóm': 'Leave groups', 'Xóa bạn bè': 'Remove contacts', 'Hủy': 'Cancel', 'Chọn tất cả': 'Select all', 'Bỏ chọn hết': 'Clear all', 'Tích vào nhóm bạn muốn thoát': 'Tick the groups you want to leave', 'Tích vào người bạn muốn xóa': 'Tick the people you want to remove',
    'Thoát ({n})': 'Leave ({n})', 'Xóa ({n})': 'Remove ({n})', 'Bạn là trưởng nhóm. Trao quyền cho:': 'You lead this group. Hand it over to:', 'Chọn người nhận': 'Choose a person', 'Chỉ còn bạn trong nhóm. Thoát là nhóm đóng lại, tin nhắn và tệp không xem lại được.': 'You are the only one here. Leaving closes the group, and its messages and files can no longer be opened.',
    'Bạn muốn thoát thế nào?': 'How do you want to leave?', 'Công khai': 'Let everyone know', 'Cả nhóm thấy một dòng báo bạn đã rời nhóm.': 'The whole group sees a note that you left.', 'Im lặng': 'Quietly', 'Nhóm không thấy dòng báo, chỉ trưởng nhóm được báo để tiện bàn giao.': 'No note in the group. Only the group leader is told, so work can be handed over.',
    'Bạn chọn người nhận quyền trưởng nhóm trước nhé': 'Please choose the new group leader first', 'Đã thoát {n} nhóm': 'Groups left: {n}', 'Chưa thoát được nhóm {x}: {e}': 'Could not leave {x}: {e}',
    'Hai bên sẽ không còn trong danh bạ của nhau. Tin nhắn cũ vẫn giữ, nhóm chung vẫn ở lại.': 'You will no longer be in each other’s contacts. Old messages are kept, and you both stay in shared groups.', 'Ai cũng là người gia đình, họ hàng của bạn thì vẫn giữ kết nối.': 'Anyone who is also your family or relative stays connected.',
    'Đã xóa khỏi danh bạ: {n} người.': 'Removed from your contacts: {n}.', 'Giữ lại {x} vì cũng là người gia đình, họ hàng.': 'Kept {x}, who is also family or a relative.',
    'Đang tải…': 'Loading…', 'Thử lại': 'Retry',
    'Giờ làm việc': 'Working hours', 'Không kêu ngoài giờ làm': 'Stay silent outside working hours', 'Bắt đầu': 'Start', 'Kết thúc': 'End', 'Ngày làm việc': 'Working days', 'Lưu': 'Save',
    'Ngoài giờ này, tin công việc vẫn tới nhưng máy không kêu. Việc gấp, cần xong trong 2 giờ, thì vẫn kêu.': 'Outside these hours, work messages still arrive but your phone stays silent. Urgent tasks due within 2 hours still ring.',
    'Từ 22 giờ tới 7 giờ sáng, việc gấp cũng không kêu, trừ khi đó là giờ làm của bạn.': 'From 10 pm to 7 am even urgent tasks stay silent, unless those are your working hours.',
    'Ca qua đêm, kết thúc vào sáng hôm sau.': 'Overnight shift, ending the next morning.', 'Bạn chọn ít nhất một ngày làm việc nhé': 'Choose at least one working day', 'Giờ bắt đầu và giờ kết thúc phải khác nhau': 'Start and end times must be different',
    'Đã lưu giờ làm việc': 'Working hours saved', 'Đã tắt giờ làm việc': 'Working hours turned off', 'Đang ngoài giờ làm, tin công việc không kêu': 'Outside working hours, work messages are silent'
  };
  function L(s, p) { var r = Y.S.lang === 'vi' ? s : NGU.x(EN[s] || s); if (p) for (var k in p) r = r.split('{' + k + '}').join(p[k]); return r; }
  function svg(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var IC = { back: '<path d="M15 5l-7 7 7 7"/>', video: '<rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 10.5l6-3.5v10l-6-3.5z"/>', files: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    people: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19.5a6.5 6.5 0 0 1 13 0M16 5.3a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.3"/>', group: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19.5a6.5 6.5 0 0 1 13 0M19 7v6M16 10h6"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', find: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>' };
  var WIDE = matchMedia('(min-width:900px) and (min-height:501px)');
  var root = document.createElement('div'); root.className = 'cvx';
  var tab = 'chat', q = '', items = null, bad = '', links = null, found = null, cur = null, live = false, gen = 0, P = null, drafts = {}, pick = null; /* pick: đang tích chọn để thoát nhóm hoặc xóa bạn, {id: 1} */

  /* ------------------------------------------------------------ màn và chỗ gắn */
  Y.V.congviec = function () { return '<h1>' + (window.YKICON ? YKICON('work', 32) : '💼') + ' ' + L('Công việc') + '</h1><div id="cvRoot"></div>'; };
  var more = Y.V.more;
  /* Cho & nhận ở đầu màn Thêm, Công việc đã xuống thanh dưới (người dùng chốt 2/1/2027) */
  Y.V.more = function () { return more().replace('<div class="motiles">', '<div class="motiles"><button class="motile" data-go="chonhan"><span class="ic" style="background:#e1f3e7">🎁</span><b>' + esc(Y.t('nv_cn')) + '</b><small>' + L('Thứ bạn không dùng nữa, có người đang cần.') + '</small></button>'); };
  var held = null;
  root.addEventListener('scroll', function (e) { e.target.cvY = e.target.scrollTop; }, true);
  root.addEventListener('focusin', function (e) { held = e.target; });
  root.addEventListener('focusout', function () { if (root.isConnected) held = null; });
  function mount() {
    var s = document.getElementById('cvRoot');
    if (!s) { if (live) { live = false; X.paneOff(); } return; }
    if (root.parentNode !== s) {
      var h = held; s.appendChild(root);
      root.querySelectorAll('.cv-list,.cv-body').forEach(function (x) { if (x.cvY != null) x.scrollTop = x.cvY; });
      if (live && h && h.isConnected) h.focus({ preventScroll: true });
    }
    if (!live) { live = true; enter(); }
  }
  new MutationObserver(mount).observe(document.getElementById('main'), { childList: true });
  function enter() { pick = null; if (cur && !WIDE.matches && !cur.now) cur = null; draw(); if (A.token()) { load(); openCur(); } }

  /* ------------------------------------------------------------ dữ liệu */
  async function load(fresh) {
    if (!A.token()) return;
    var g = ++gen;
    try {
      var r = await Promise.all([A.get('/messages'), A.get('/groups'), fresh || !links ? X.freshLinks() : X.ensureLinks()]);
      if (g !== gen) return;
      links = r[2]; bad = '';
      items = r[0].filter(function (c) { return X.isMate(c.user.id); }).map(function (c) { return { k: 'th', id: c.user.id, name: c.user.name, user: c.user, last: c.last, at: c.lastAt, n: c.unread, kind: c.kind, mine: c.mine }; })
        .concat(r[1].filter(function (x) { return x.work; }).map(function (x) { return { k: 'gr', id: x.id, name: x.name, last: x.last, at: x.lastAt, n: x.unread, kind: x.kind, mine: x.mine, by: x.by, members: x.members, own: x.own }; }))
        .sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
    } catch (e) { if (g !== gen) return; bad = e.message; }
    list();
  }
  var soonT = 0; function soon(fresh) { clearTimeout(soonT); soonT = setTimeout(function () { if (live) load(fresh); else if (fresh) links = null; }, 400); }
  window.addEventListener('mxlive', function (e) { var d = e.detail || {}; if (d.type === 'message' || d.type === 'group') soon(); else if (d.type === 'notif' && /^(invite|accepted|group|nhom)$/.test(d.kind)) soon(true); });
  window.addEventListener('mxh-online', function () { soon(true); });
  window.addEventListener('mxh-wrote', function (e) { if (/^\/(links|block|unblock)/.test(e.detail)) soon(true); else if (/^\/(groups|messages|funds|tasks)/.test(e.detail)) soon(); });
  document.addEventListener('visibilitychange', function () { if (live && document.visibilityState === 'visible' && !X.live()) load(); });
  A.on(function () { pick = null; items = links = found = cur = null; drafts = {}; q = ''; X.paneOff(); if (live) enter(); });

  /* ------------------------------------------------------------ danh sách */
  function plain(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  function hit(n) { return !q || plain(n).indexOf(plain(q)) >= 0; }
  function gav(n) { return '<span class="cv-gav" style="width:' + n + 'px;height:' + n + 'px">' + svg(IC.people) + '</span>'; }
  function draw() {
    if (!A.token()) { root.className = 'cvx out'; root.innerHTML = '<div class="cv-hi">' + (window.YKICON ? YKICON('work', 72) : '') + '<h2>' + L('Đăng nhập để nhắn tin công việc') + '</h2><p>' + L('Ở đây chỉ có chuyện công việc. Đồng nghiệp không thấy gia đình, bạn bè của bạn.') + '</p><button class="mx-btn" data-cv="login">' + L('Đăng nhập') + '</button></div>'; return; }
    root.className = 'cvx';
    root.innerHTML = '<section class="cv-l"><div class="cv-top"><label class="cv-find">' + svg(IC.find) + '<input type="search" aria-label="' + esc(L('Tìm tên người, tên nhóm')) + '" placeholder="' + esc(L('Tìm tên người, tên nhóm')) + '" value="' + esc(q) + '"></label><button class="cv-ib" data-cv="hours" aria-label="' + esc(L('Giờ làm việc')) + '" title="' + esc(L('Giờ làm việc')) + '">' + svg(IC.clock) + '</button><button class="cv-ib" data-cv="new" aria-label="' + esc(L('Tạo nhóm công việc')) + '" title="' + esc(L('Tạo nhóm công việc')) + '">' + svg(IC.group) + '</button></div>' +
      '<button class="cv-off" data-cv="hours" hidden></button><div class="cv-tabs" role="group"><button data-cv="tab" data-v="chat">' + L('Tin nhắn') + '</button><button data-cv="tab" data-v="people">' + L('Danh bạ') + '<span class="cv-n"></span><i></i></button><button data-cv="tab" data-v="group">' + L('Nhóm') + '<span class="cv-n"></span></button></div><div class="cv-list"></div><div class="cv-bar" hidden></div></section><section class="cv-c"></section>';
    $('input', root).oninput = function () { q = this.value.trim(); found = null; list(); };
    list(); blank();
  }
  function blank() { $('.cv-c', root).innerHTML = '<div class="cv-hi">' + (window.YKICON ? YKICON('chat', 64) : '') + '<h2>' + L('Chọn một cuộc trò chuyện để bắt đầu') + '</h2><p>' + L('Ở đây chỉ có chuyện công việc. Đồng nghiệp không thấy gia đình, bạn bè của bạn.') + '</p></div>'; root.classList.remove('mo'); }
  function incoming() { return ((links && links.incoming) || []).filter(function (x) { return x.theirCircle === 'colleagues'; }); }
  function mates() { return ((links && links.members) || []).filter(function (m) { return m.circle === 'colleagues'; }).sort(function (a, b) { return a.user.name.localeCompare(b.user.name); }); }
  function row(o) { return '<button class="cv-r' + (o.cls || '') + '" data-cv="' + o.act + '" data-v="' + esc(o.id) + '"' + (pick && o.act === 'pick' ? ' role="checkbox" aria-checked="' + !!pick[o.id] + '"' : '') + (o.on ? ' aria-current="true"' : '') + '>' + o.av + '<span class="cv-t"><b translate="no">' + esc(o.name) + '</b>' + (o.sub ? '<small' + (o.raw ? ' translate="no"' : '') + '>' + esc(o.sub) + '</small>' : '') + '</span>' + (pick && o.act === 'pick' ? '<i class="cv-ck" aria-hidden="true"></i>' : o.end || '') + '</button>'; }
  /* Đầu tab Nhóm, Danh bạ: nút chính và nút bật tích chọn nhiều (người dùng muốn 2/1/2027) */
  function topBar(act, name, del, hint, any) {
    if (pick) return '<div class="cv-hd"><b>' + L(hint) + '</b><button class="mx-btn sm ghost" data-cv="pickoff">' + L('Hủy') + '</button></div>';
    return '<div class="cv-hd"><button class="mx-btn" data-cv="' + act + '">' + L(name) + '</button>' + (any ? '<button class="mx-btn ghost" data-cv="pickon">' + L(del) + '</button>' : '') + '</div>';
  }
  function pickable() { return tab === 'group' ? (items || []).filter(function (x) { return x.k === 'gr'; }) : mates().map(function (m) { return { id: m.user.id, name: m.user.name }; }); }
  function picked() { return pick ? pickable().filter(function (x) { return pick[x.id]; }) : []; }
  function bar() {
    var b = $('.cv-bar', root); if (!b) return; b.hidden = !pick; if (!pick) { b.innerHTML = ''; return; }
    var n = picked().length, all = pickable().filter(function (x) { return hit(x.name); }), full = all.length && all.every(function (x) { return pick[x.id]; });
    b.innerHTML = '<button class="mx-btn ghost" data-cv="pickall">' + L(full ? 'Bỏ chọn hết' : 'Chọn tất cả') + '</button><button class="mx-btn cv-del" data-cv="pickgo"' + (n ? '' : ' disabled') + '>' + L(tab === 'group' ? 'Thoát ({n})' : 'Xóa ({n})', { n: n }) + '</button>';
  }
  /* Giờ làm việc mỗi người tự đặt (người dùng đồng ý 2/1/2027): máy chủ quyết định kêu hay không (work-hours.ts), ở đây chỉ để đặt và nhắc là đang ngoài giờ */
  function offNow() {
    var w = X.me && X.me.work; if (!w || !w.on) return false;
    var d = new Date(), m = d.getHours() * 60 + d.getMinutes(), y = d.getDay(), has = function (x) { return w.days.indexOf(x) >= 0; };
    return !(w.from < w.to ? has(y) && m >= w.from && m < w.to : (has(y) && m >= w.from) || (has((y + 6) % 7) && m < w.to));
  }
  function offLine() { var b = $('.cv-off', root); if (!b) return; b.hidden = !offNow(); b.textContent = b.hidden ? '' : '🌙 ' + L('Đang ngoài giờ làm, tin công việc không kêu'); }
  setInterval(function () { if (live && document.visibilityState === 'visible') offLine(); }, 30000);
  function hoursSheet() {
    if (!X.me) return X.refreshMe().then(function () { if (X.me) hoursSheet(); });
    var w = X.me.work || { on: true, from: 480, to: 1050, days: [1, 2, 3, 4, 5] }, p2 = function (n) { return String(n).padStart(2, '0'); }, hm = function (m) { return p2(Math.floor(m / 60)) + ':' + p2(m % 60); }, mm = function (s) { var a = s.split(':'); return a.length > 1 ? +a[0] * 60 + +a[1] : -1; };
    var day = function (d, k) { return new Date(2027, 0, 3 + d).toLocaleDateString(NGU.l(Y.S.lang === 'vi' ? 'vi-VN' : 'en-GB'), { weekday: k }); }; /* 3/1/2027 là Chủ nhật */
    var b = X.sheet('<form class="mx-form gv-f"><label class="cv-sw"><input type="checkbox" name="on"' + (w.on ? ' checked' : '') + '><span>' + L('Không kêu ngoài giờ làm') + '</span></label><div class="cv-hr"><div class="gv-t"><label>' + L('Bắt đầu') + '<input type="time" name="from" required value="' + hm(w.from) + '"></label><label>' + L('Kết thúc') + '<input type="time" name="to" required value="' + hm(w.to) + '"></label></div><p class="cv-dem" hidden>' + L('Ca qua đêm, kết thúc vào sáng hôm sau.') + '</p><fieldset><legend>' + L('Ngày làm việc') + '</legend><div class="gv-d">' +
      [1, 2, 3, 4, 5, 6, 0].map(function (d) { return '<button type="button" data-d="' + d + '" aria-label="' + esc(day(d, 'long')) + '" aria-pressed="' + (w.days.indexOf(d) >= 0) + '">' + esc(day(d, 'short')) + '</button>'; }).join('') + '</div></fieldset></div><p>' + L('Ngoài giờ này, tin công việc vẫn tới nhưng máy không kêu. Việc gấp, cần xong trong 2 giờ, thì vẫn kêu.') + '</p><p>' + L('Từ 22 giờ tới 7 giờ sáng, việc gấp cũng không kêu, trừ khi đó là giờ làm của bạn.') + '</p><button class="mx-btn gv-ok">' + L('Lưu') + '</button></form>', { title: L('Giờ làm việc'), id: 'cvgio' }), f = $('form', b);
    function paint() { $('.cv-hr', f).hidden = !f.on.checked; $('.cv-dem', f).hidden = !f.from.value || !f.to.value || mm(f.to.value) >= mm(f.from.value); }
    paint(); f.oninput = f.onchange = paint;
    f.addEventListener('click', function (e) { var x = e.target.closest('[data-d]'); if (x) x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); });
    f.onsubmit = async function (e) {
      e.preventDefault(); var on = f.on.checked, o = { on: on, from: mm(f.from.value), to: mm(f.to.value), tz: -new Date().getTimezoneOffset(), days: Array.prototype.map.call(f.querySelectorAll('[aria-pressed=true]'), function (x) { return +x.dataset.d; }) };
      if (on && !o.days.length) return toast(L('Bạn chọn ít nhất một ngày làm việc nhé')); if (on && o.from === o.to) return toast(L('Giờ bắt đầu và giờ kết thúc phải khác nhau'));
      if (!on) { o.from = w.from; o.to = w.to; }
      var bt = $('.gv-ok', f); X.busy(bt, true);
      try { var r = await A.post('/me/work', o); if (X.me) X.me.work = r.work; X.close(); toast(L(on ? 'Đã lưu giờ làm việc' : 'Đã tắt giờ làm việc')); offLine(); } catch (x) { X.err(x); X.busy(bt, false); }
    };
  }
  function list() {
    var el = $('.cv-list', root); if (!el) return; offLine(); var inc = incoming(), h = '';
    root.querySelectorAll('.cv-tabs button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === tab); }); $('.cv-tabs i', root).textContent = X.badge(inc.length);
    /* Số người đã kết nối và số nhóm ngay trên tên tab (người dùng muốn 2/1/2027) */
    var gs = (items || []).filter(function (x) { return x.k === 'gr'; }), all = mates(), nOk = all.filter(function (m) { return m.status === 'accepted'; }).length;
    $('[data-v=people] .cv-n', root).textContent = links ? ' (' + nOk + ')' : ''; $('[data-v=group] .cv-n', root).textContent = items ? ' (' + gs.length + ')' : '';
    if (!items) h = bad ? '<p class="cv-no">' + esc(bad) + '<br><button class="mx-btn sm ghost" data-cv="again">' + L('Thử lại') + '</button></p>' : '<p class="cv-no">' + L('Đang tải…') + '</p>';
    else if (tab === 'chat') {
      var xs = items.filter(function (x) { return hit(x.name); });
      h = xs.map(function (x) {
        var who = x.mine ? L('Bạn: ') : x.k === 'gr' && x.by && x.last ? x.by + ': ' : '', on = cur && cur.k === x.k && cur.id === x.id;
        return row({ act: x.k, id: x.id, on: on, cls: x.n && !on ? ' new' : '', av: x.k === 'gr' ? gav(46) : X.av(x.user, 46), name: x.name, raw: 1, sub: x.last ? who + String(X.shortOf({ kind: x.kind, text: x.last }) || x.last).slice(0, 90) : L('{n} người', { n: x.members }),
          end: '<span class="cv-e"><small>' + X.ago(x.at) + '</small>' + (x.n && !on ? '<i>' + X.badge(x.n) + '</i>' : '') + '</span>' });
      }).join('');
      if (!h) h = '<p class="cv-no">' + (q ? L('Không thấy ai khớp với “{x}”.', { x: esc(q) }) : L('Chưa có cuộc trò chuyện nào. Mở Danh bạ để mời đồng nghiệp.')) + '<br><button class="mx-btn sm" data-cv="tab" data-v="people">' + L('Mở Danh bạ') + '</button></p>';
    } else if (tab === 'group') {
      h = gs.filter(function (x) { return hit(x.name); }).map(function (x) { var on = cur && cur.k === 'gr' && cur.id === x.id; return row({ act: pick ? 'pick' : 'gr', id: x.id, on: on && !pick, cls: x.n && !on ? ' new' : '', av: gav(46), name: x.name, sub: L('{n} người', { n: x.members }) + (x.own ? ' · ' + L('Trưởng nhóm') : ''), end: x.n && !on ? '<span class="cv-e"><i>' + X.badge(x.n) + '</i></span>' : '' }); }).join('');
      h = topBar('new', 'Tạo nhóm', 'Thoát nhóm', 'Tích vào nhóm bạn muốn thoát', gs.length) + (h || '<p class="cv-no">' + (q ? L('Không thấy nhóm nào khớp với “{x}”.', { x: esc(q) }) : L('Chưa có nhóm nào. Tạo nhóm để mọi người cùng trao đổi.')) + '</p>');
    } else {
      var ms = all.filter(function (m) { return hit(m.user.name); });
      h = topBar('invite', all.length ? 'Mời bằng link' : 'Mời đồng nghiệp bằng link', 'Xóa bạn bè', 'Tích vào người bạn muốn xóa', all.length) +
        (inc.length && !pick ? '<h3>' + L('Lời mời kết nối') + '</h3>' + inc.map(function (x) { return '<div class="cv-inv">' + X.av(x.user, 42) + '<b translate="no">' + esc(x.user.name) + '</b><button class="mx-btn sm" data-cv="yes" data-v="' + x.user.id + '">' + L('Đồng ý') + '</button><button class="mx-btn sm ghost" data-cv="no" data-v="' + x.user.id + '">' + L('Để sau') + '</button></div>'; }).join('') : '') +
        (ms.length ? [['Đồng nghiệp', 'accepted'], ['Chờ đồng ý']].map(function (k) {
          var ps = ms.filter(function (m) { return (m.status === 'accepted') === !!k[1]; });
          return ps.length ? '<h3>' + L(k[0]) + ' (' + ps.length + ')</h3>' + ps.map(function (m) { return row({ act: pick ? 'pick' : k[1] ? 'th' : 'who', id: m.user.id, av: X.av(m.user, 42), name: m.user.name }); }).join('') : '';
        }).join('')
          : '<p class="cv-no">' + (q ? L('Không thấy ai khớp với “{x}”.', { x: esc(q) }) : L('Chưa có đồng nghiệp nào. Gửi link mời, họ mở link là hai người nhắn tin được ngay.')) + '</p>') +
        (q.length > 1 && !pick ? found ? '<h3>' + L('Trên Zoyume') + '</h3>' + (found.length ? found.map(function (u) {
          var r = u.relation, mate = r && r.status === 'accepted' && X.isMate(u.id);
          return r ? row({ act: mate ? 'th' : 'who', id: u.id, av: X.av(u, 42), name: u.name, sub: mate ? L('Đồng nghiệp') : L(r.status === 'accepted' ? 'Ở vòng khác của bạn' : 'Chờ đồng ý') })
            : '<div class="cv-inv">' + X.av(u, 42) + '<b translate="no">' + esc(u.name) + '</b><button class="mx-btn sm" data-cv="ask" data-v="' + u.id + '">' + L('Kết bạn') + '</button></div>';
        }).join('') : '<p class="cv-no">' + L('Không thấy ai khớp với “{x}”.', { x: esc(q) }) + '</p>') : '<button class="mx-btn ghost cv-moi" data-cv="find">' + L('Tìm “{x}” trên Zoyume', { x: esc(q) }) + '</button>' : '');
    }
    if (el.innerHTML !== h) { var y = el.scrollTop; el.innerHTML = h; el.scrollTop = y; }
    bar();
  }

  /* ------------------------------------------------------------ khung chat */
  function open(k, id, prefill, keep) { cur = { k: k, id: id, now: 1 }; if (prefill) drafts[k + id] = prefill; if (!keep) { tab = 'chat'; pick = null; } if (Y.view !== 'congviec') return Y.go('congviec'); mount(); openCur(); list(); }
  function keepDraft() { var i = P && $('#mxSend input[name=t]', P.body); if (i) drafts[P.key] = i.value; }
  function openCur() {
    if (!cur || !A.token()) return; keepDraft();
    var c = cur, box = $('.cv-c', root), g = c.k === 'gr', key = c.k + c.id, it = (items || []).filter(function (x) { return x.k === c.k && x.id === c.id; })[0];
    function ib(a, n) { return '<button class="cv-ib" data-cv="' + a + '" aria-label="' + esc(L(n)) + '" title="' + esc(L(n)) + '">' + svg(IC[a]) + '</button>'; }
    box.innerHTML = '<div class="cv-h">' + ib('back', 'Quay lại') + '<button class="cv-who" data-cv="' + (g ? 'people' : 'who') + '" data-v="' + esc(c.id) + '"></button>' + ib('video', 'Gọi video') + (g ? ib('files', 'Ảnh và tệp') + ib('people', 'Thành viên') : '') + '</div><div class="cv-viec"></div><div class="cv-body"></div>';
    root.classList.add('mo');
    var p = P = { key: key, body: $('.cv-body', box), focus: WIDE.matches, loaded: function (r) {
      p.info = r; var u = r.user;
      var h = (g ? gav(42) : X.av(u, 42)) + '<span><b translate="no">' + esc(r.title) + '</b><small>' + (g ? L('{n} người', { n: (r.members || []).length }) : L('Đồng nghiệp')) + '</small></span>', w = $('.cv-who', box); if (w.innerHTML !== h) w.innerHTML = h;
      var vs = $('.cv-viec', box), vh = window.GIAOVIEC ? GIAOVIEC.strip(r) : ''; if (vs.innerHTML !== vh) vs.innerHTML = vh;
      var x = (items || []).filter(function (x) { return x.k === c.k && x.id === c.id; })[0]; if (x && x.n) { x.n = 0; list(); }
    } };
    if (it) $('.cv-who', box).innerHTML = (g ? gav(42) : X.av(it.user, 42)) + '<span><b translate="no">' + esc(it.name) + '</b></span>';
    if (g) X.openGroup(c.id, false, p, drafts[key]); else X.openThread(c.id, false, drafts[key], p);
  }
  function shut() { keepDraft(); X.paneOff(); cur = null; P = null; blank(); list(); }

  /* ------------------------------------------------------------ nhóm */
  function newGroup() {
    var all = X.accepted().filter(function (m) { return m.circle === 'colleagues' || m.circle === 'friends'; }).sort(function (a, b) { return (a.circle === 'friends') - (b.circle === 'friends'); });
    if (!all.length) { var e = X.sheet('<p>' + L('Mời đồng nghiệp trước, rồi lập nhóm ở đây.') + '</p><button class="mx-btn" style="width:100%" data-cv="invite">' + L('Mời đồng nghiệp bằng link') + '</button>', { title: L('Tạo nhóm công việc'), id: 'cvnhom' }); return e; }
    var b = X.sheet('<form class="mx-form"><label>' + L('Tên nhóm') + '<input name="name" maxlength="60" required placeholder="' + esc(L('Ví dụ: Dự án cửa hàng')) + '"></label><p class="mx-lbl">' + L('Chọn người vào nhóm') + '</p>' + X.memberChecks(all, function () { return false; }) + '<button class="mx-btn">' + L('Tạo nhóm') + '</button></form>', { title: L('Tạo nhóm công việc'), id: 'cvnhom', focus: 'input[name=name]' });
    $('form', b).onsubmit = async function (e) {
      e.preventDefault(); var n = this.name.value.trim(), ids = Array.prototype.map.call(b.querySelectorAll('.mx-chk input:checked'), function (x) { return x.value; }), bt = $('.mx-btn', this);
      if (!n) return toast(L('Bạn đặt tên nhóm nhé')); if (!ids.length) return toast(L('Bạn chọn ít nhất 1 người nhé'));
      X.busy(bt, true); try { var g = await A.post('/groups', { name: n, memberIds: ids, work: true }); X.close(); open('gr', g.id); } catch (x) { X.err(x); X.busy(bt, false); }
    };
  }
  async function files() {
    var gid = cur.id, b = X.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Ảnh và tệp'), id: 'cvtep' });
    try {
      var r = await A.get('/groups/' + gid + '/files'), im = r.filter(function (x) { return x.image; }), fs = r.filter(function (x) { return x.file; });
      b.innerHTML = (fs.length ? '<h4 class="mx-h4">' + L('Tệp') + '</h4><div class="cv-fs">' + fs.map(function (x) { return X.fileHtml(x.file) + '<small translate="no">' + esc(x.from) + ' · ' + X.ago(x.createdAt) + '</small>'; }).join('') + '</div>' : '') +
        (im.length ? '<h4 class="mx-h4">' + L('Ảnh') + '</h4><div class="mx-album">' + im.map(function (x) { return '<a href="' + esc(X.src(x.image)) + '" target="_blank" rel="noopener" title="' + esc(x.from) + '"><img src="' + esc(X.src(x.image)) + '" alt="" loading="lazy"></a>'; }).join('') + '</div>' : '') || '<p class="mx-mut">' + L('Chưa có ảnh hay tệp nào. Gửi vào nhóm là tự có ở đây.') + '</p>';
    } catch (e) { b.innerHTML = '<p class="mx-mut">' + esc(e.message) + '</p>'; }
  }
  function members() {
    if (!P || !P.info || !P.info.groupInfo) return;
    var gid = cur.id, r = P.info, G = r.groupInfo, me = (A.user() || {}).id, boss = G.ownerId === me && G.own;
    var b = X.sheet('<div class="mx-row"><button class="mx-btn" data-a="add">' + L('Thêm người') + '</button>' + (G.own ? '<button class="mx-btn ghost" data-a="link">' + L('Gửi link mời vào nhóm') + '</button>' : '') + '</div>' + r.members.map(function (u) {
      return '<div class="cv-inv">' + X.av(u, 42) + '<b translate="no">' + esc(u.name) + (u.id === G.ownerId ? '<small>' + L('Trưởng nhóm') + '</small>' : '') + '</b>' + (boss && u.id !== me ? '<button class="mx-btn sm ghost" data-a="kick" data-v="' + u.id + '">' + L('Mời ra') + '</button>' : '') + '</div>';
    }).join('') + '<button class="mx-lnk danger" data-a="leave">' + L('Rời nhóm') + '</button>', { title: L('Thành viên'), id: 'cvnguoi', keep: X.sheetId() === 'cvnguoi' });
    async function redo() { X.close(); await X.reloadChat(); load(); }
    b.onclick = async function (e) {
      var t = e.target.closest('[data-a]'); if (!t || X.sheetId() !== 'cvnguoi') return; var a = t.dataset.a;
      if (a === 'add') return X.addPeople(gid, r.members.map(function (u) { return u.id; }), redo);
      if (a === 'link') return invite(gid, t);
      var u = r.members.filter(function (x) { return x.id === t.dataset.v; })[0];
      if (a === 'leave') return leaveSheet([{ id: gid, name: r.title || G.name, own: G.ownerId === me, members: r.members.length }]);
      if (!confirm(L('Mời {x} ra khỏi nhóm?', { x: u.name }))) return;
      X.busy(t, true);
      try { await A.post('/funds/' + gid + '/kick', { userId: u.id }); await redo(); members(); } catch (x) { X.err(x); X.busy(t, false); }
    };
  }
  /* ------------------------------------------------------------ thoát nhóm, xóa bạn */
  /* Trưởng nhóm phải chọn người nhận quyền rồi mới thoát được nhóm đó: bàn giao xong mới đi (người dùng chốt 2/1/2027) */
  async function leaveSheet(gs) {
    var me = (A.user() || {}).id, b = X.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L(gs.length > 1 ? 'Thoát nhóm' : 'Rời nhóm'), id: 'cvthoat' }), ppl = {};
    try { await Promise.all(gs.filter(function (g) { return g.own; }).map(async function (g) { ppl[g.id] = (await A.get('/groups/' + g.id + '/members')).filter(function (u) { return u.id !== me; }); })); }
    catch (e) { b.innerHTML = '<p class="mx-mut">' + esc(e.message) + '</p>'; return; }
    if (X.sheetId() !== 'cvthoat') return;
    gs = gs.slice().sort(function (x, y) { return !!y.own - !!x.own; });
    b.innerHTML = '<form class="cv-out">' + gs.map(function (g) {
      var ps = ppl[g.id];
      return '<div class="cv-og">' + gav(38) + '<div><b translate="no">' + esc(g.name) + '</b>' + (ps && ps.length ? '<label>' + L('Bạn là trưởng nhóm. Trao quyền cho:') + '<select data-g="' + g.id + '"><option value="">' + L('Chọn người nhận') + '</option>' + ps.map(function (u) { return '<option value="' + u.id + '" translate="no">' + esc(u.name) + '</option>'; }).join('') + '</select></label>'
        : ps || g.members < 2 ? '<small>' + L('Chỉ còn bạn trong nhóm. Thoát là nhóm đóng lại, tin nhắn và tệp không xem lại được.') + '</small>' : '') + '</div></div>';
    }).join('') + '<fieldset><legend>' + L('Bạn muốn thoát thế nào?') + '</legend>' + [['', 'Công khai', 'Cả nhóm thấy một dòng báo bạn đã rời nhóm.'], ['1', 'Im lặng', 'Nhóm không thấy dòng báo, chỉ trưởng nhóm được báo để tiện bàn giao.']].map(function (o, i) {
      return '<label><input type="radio" name="how" value="' + o[0] + '"' + (i ? '' : ' checked') + '><span><b>' + L(o[1]) + '</b><small>' + L(o[2]) + '</small></span></label>';
    }).join('') + '</fieldset><button class="mx-btn cv-del">' + L('Thoát ({n})', { n: gs.length }) + '</button></form>';
    $('form', b).onchange = function (e) { if (e.target.value) e.target.classList.remove('bad'); };
    $('form', b).onsubmit = async function (e) {
      e.preventDefault(); var f = this, bt = $('.cv-del', f), miss = Array.prototype.filter.call(f.querySelectorAll('select'), function (s) { s.classList.toggle('bad', !s.value); return !s.value; });
      if (miss.length) { miss[0].focus(); return toast(L('Bạn chọn người nhận quyền trưởng nhóm trước nhé')); }
      X.busy(bt, true); var n = 0, silent = f.elements.how.value === '1', bads = [];
      for (var i = 0; i < gs.length; i++) {
        var s = $('select[data-g="' + gs[i].id + '"]', f);
        try { await A.post('/groups/' + gs[i].id + '/leave', { silent: silent, to: s ? s.value : undefined }); n++; if (pick) delete pick[gs[i].id]; if (cur && cur.k === 'gr' && cur.id === gs[i].id) shut(); }
        catch (x) { bads.push(L('Chưa thoát được nhóm {x}: {e}', { x: gs[i].name, e: x.message })); }
      }
      if (!bads.length) pick = null; X.close(); toast(bads[0] || L('Đã thoát {n} nhóm', { n: n })); X.refreshMe(); await load();
    };
  }
  function removeSheet(us) {
    var b = X.sheet('<form class="cv-out"><div class="cv-xs">' + us.map(function (u) { return '<b translate="no">' + esc(u.name) + '</b>'; }).join('') + '</div><p>' + L('Hai bên sẽ không còn trong danh bạ của nhau. Tin nhắn cũ vẫn giữ, nhóm chung vẫn ở lại.') + '</p><p>' + L('Ai cũng là người gia đình, họ hàng của bạn thì vẫn giữ kết nối.') + '</p><button class="mx-btn cv-del">' + L('Xóa ({n})', { n: us.length }) + '</button></form>', { title: L('Xóa bạn bè'), id: 'cvxoa' });
    $('form', b).onsubmit = async function (e) {
      e.preventDefault(); var bt = $('.cv-del', this); X.busy(bt, true);
      try {
        var r = await A.post('/links/remove-mates', { userIds: us.map(function (u) { return u.id; }) }), kept = us.filter(function (u) { return r.kept.indexOf(u.id) >= 0; }).map(function (u) { return u.name; }).join(', ');
        if (cur && cur.k === 'th' && r.removed.indexOf(cur.id) >= 0) shut();
        pick = null; X.close(); toast([r.removed.length ? L('Đã xóa khỏi danh bạ: {n} người.', { n: r.removed.length }) : '', kept ? L('Giữ lại {x} vì cũng là người gia đình, họ hàng.', { x: kept }) : ''].join(' ').trim()); X.refreshMe(); await load(true);
      } catch (x) { X.err(x); X.busy(bt, false); }
    };
  }
  async function invite(gid, bt) {
    X.busy(bt, true);
    try {
      var r = await A.post('/funds/' + gid + '/invite'), u = X.publicUrl(), s = L('{x}: nhóm công việc trên Zoyume. Bấm vào để tham gia: ', { x: r.name });
      u.searchParams.set('nhomban', r.code); u = A.gt(u.href, 'nhom'); X.busy(bt, false);
      if (navigator.share) { try { return await navigator.share({ title: L('Mời bạn vào nhóm {x}', { x: r.name }), text: s, url: u }); } catch (e) { if (e && e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(s + u); toast(L('Đã chép link mời. Bạn dán gửi cho mọi người nhé.')); } catch (e) { prompt(L('Chép link này:'), u); }
    } catch (e) { X.err(e); X.busy(bt, false); }
  }

  /* ------------------------------------------------------------ bấm */
  document.addEventListener('click', async function (e) {
    var t = e.target.closest('[data-cv]'); if (!t) return; var a = t.dataset.cv, v = t.dataset.v;
    if (a === 'login') return X.needLogin();
    if (a === 'tab') { tab = v; pick = null; if (v === 'people') load(true); return list(); }
    if (a === 'hours') return hoursSheet();
    if (a === 'again') { bad = ''; list(); return load(true); }
    if (a === 'th' || a === 'gr') return cur && cur.k === a && cur.id === v && P ? null : open(a, v, '', true); /* mở từ tab nào thì quay lại vẫn ở tab đó */
    if (a === 'pickon' || a === 'pickoff') { pick = a === 'pickon' ? {} : null; return list(); }
    if (a === 'pick') { if (!pick) return; if (pick[v]) delete pick[v]; else pick[v] = 1; list(); var again = $('.cv-r[data-v="' + v + '"]', root); if (again) again.focus({ preventScroll: true }); return; }
    if (a === 'pickall') { var all = pickable().filter(function (x) { return hit(x.name); }), on = all.every(function (x) { return pick[x.id]; }); all.forEach(function (x) { if (on) delete pick[x.id]; else pick[x.id] = 1; }); return list(); }
    if (a === 'pickgo') { var ps = picked(); return !ps.length ? null : tab === 'group' ? leaveSheet(ps) : removeSheet(ps); }
    if (a === 'who') return openWho(v);
    if (a === 'new') return newGroup();
    if (a === 'invite') return X.shareInvite('colleagues', t);
    if (a === 'back') return shut();
    if (a === 'video') return P && P.call && P.call();
    if (a === 'files') return files();
    if (a === 'people') return members();
    X.busy(t, true);
    try {
      if (a === 'find') { var w = q, r = await A.get('/people?q=' + encodeURIComponent(w)); if (w === q) found = r; }
      if (a === 'yes') { await A.post('/links/accept', { userId: v, circle: 'colleagues' }); toast(L('Đã kết nối')); X.refreshMe(); await load(true); }
      if (a === 'no') { await A.post('/links/decline', { userId: v }); X.refreshMe(); await load(true); }
      if (a === 'ask') { await A.post('/links/invite', { userId: v, circle: 'colleagues' }); toast(L('Đã gửi lời mời')); found = null; await load(true); }
      list();
    } catch (x) { X.err(x); }
    if (t.isConnected) X.busy(t, false);
  });
  function openWho(id) { X.openProfile(id); }
  window.CONGVIEC = { open: open };
  Y.render();
})();
