/* "Nhờ ship" cho món đồ trong "Tôi muốn cho / Tôi cần". Máy chủ: /v1/social/give/:id/ship (phí ước chừng) và /give/ask/:id/ship (ship.service.ts).
   Người cho chọn người nhận → người nhận ghi chỗ giao → người cho ghi chỗ lấy → có phí, người nhận mới đặt.
   Mỗi bên chỉ thấy địa chỉ của chính mình. carrier.test = true: phí thử nghiệm, chưa có đơn thật.
   cho-nhan.js gọi SHIP.attach(b, p) mỗi khi vẽ xong màn xem một món. */
(function () {
  var A = window.MXHAPI, Y = window.YK, X = window.MXH, M = window.MONAN;
  if (!A || !Y || !X || !M) return;
  var esc = Y.esc, toast = Y.toast;
  var EN = {
    'Nhờ ship': 'Get it delivered', '🛵 Nhờ ship': '🛵 Get it delivered', '🛵 Ở xa? Xem phí ship': '🛵 Far away? See the delivery fee', 'Ship tới bạn khoảng {x}': 'Delivery to you: about {x}', 'phí thử': 'test fee',
    'Món đồ miễn phí, bạn chỉ trả tiền ship.': 'The item is free, you only pay for delivery.', 'Đang chạy thử: phí này là phí thử nghiệm, chưa phải giá của hãng ship nào. Bấm đặt thì chưa có tài xế tới và bạn không mất tiền.': 'Trial: this is a test fee, not the price of any courier. Booking sends no driver and costs nothing.',
    'Phí ship ước chừng': 'Estimated delivery fee', 'Phí ship': 'Delivery fee', 'khoảng {n} km': 'about {n} km', 'Tạm tính theo tỉnh, thành. Bấm "Vị trí của tôi" để tính sát hơn.': 'Based on the province only. Tap "My location" for a closer figure.', 'Tạm tính theo tỉnh, thành vì chưa có vị trí của cả hai bên.': 'Based on the province only, as one side has no location yet.',
    'Giao tới đâu?': 'Deliver to?', 'Chọn tỉnh, thành': 'Choose a province', '📍 Vị trí của tôi': '📍 My location', '✅ Đã có vị trí': '✅ Location added', 'Đang tính phí…': 'Working out the fee…', 'Bạn chọn tỉnh, thành để xem phí.': 'Choose a province to see the fee.', 'Hiện chỉ ship trong Việt Nam.': 'Delivery is only within Vietnam for now.',
    'Món đồ cỡ nào?': 'How big is it?', 'Nhỏ': 'Small', 'Vừa': 'Medium', 'Cồng kềnh': 'Bulky', 'dưới 5 kg, xe máy': 'under 5 kg, motorbike', '5 đến 20 kg, xe máy': '5 to 20 kg, motorbike', 'tủ, bàn, cần xe tải': 'furniture, needs a van',
    'Xin nhận món này trước. Người cho chọn bạn rồi, nút "Nhờ ship" sẽ hiện ở đây.': 'Ask for the item first. Once the giver chooses you, the delivery button appears here.',
    'Bạn ghi chỗ giao': 'You enter the delivery address', '{x} ghi chỗ lấy hàng': '{x} enters the pickup address', 'Bạn xem phí rồi đặt': 'You see the fee, then book', '{x} ghi chỗ giao': '{x} enters the delivery address', 'Bạn ghi chỗ lấy hàng': 'You enter the pickup address', '{x} xem phí rồi đặt': '{x} sees the fee, then books',
    'Tên người nhận hàng': 'Recipient name', 'Tên người đưa hàng': 'Name of the person handing it over', 'Số điện thoại để tài xế gọi': 'Phone for the driver', 'Tỉnh, thành': 'Province', 'Số nhà, đường, phường': 'Street address and ward', 'Ví dụ: 12 Phố Huế, phường Hai Bà Trưng': 'e.g. 12 Pho Hue, Hai Ba Trung ward',
    '🔒 Địa chỉ và số điện thoại chỉ để đưa cho tài xế. {x} không thấy. Xong việc thì app tự xóa.': '🔒 Your address and phone are only for the driver. {x} cannot see them, and they are deleted afterwards.', 'Đang chạy thử nên bạn ghi địa chỉ ví dụ cũng được.': 'This is a trial, so an example address is fine.',
    'Gửi cho {x}': 'Send to {x}', 'Lưu chỗ giao': 'Save', 'Xong, báo phí cho {x}': 'Done, send the fee to {x}', 'Đã gửi. Có phí là app báo bạn.': 'Sent. We will tell you when the fee is ready.', 'Đã báo phí cho {x}': '{x} can now see the fee',
    '⏳ Chờ {x} ghi chỗ lấy hàng': '⏳ Waiting for {x} to enter the pickup address', '⏳ Chờ {x} xem phí và đặt ship': '⏳ Waiting for {x} to see the fee and book', '🛵 {x} muốn nhờ ship': '🛵 {x} would like it delivered', 'Bạn ghi chỗ tài xế tới lấy. Bạn không phải trả tiền ship.': 'Enter where the driver should pick it up. You do not pay for delivery.',
    'Đặt ship thử, {x}': 'Test booking, {x}', 'Đặt ship, {x}': 'Book, {x}', '✅ Đã đặt ship thử': '✅ Test booking made', '✅ Đã đặt ship': '✅ Booked', 'Mã đơn {x}': 'Order {x}', 'Bản thử chưa gọi tài xế. Hai bạn vẫn cần tự hẹn nhau để trao đồ.': 'No driver has been called. You still need to arrange the handover yourselves.',
    'Từ {a} tới {b}': 'From {a} to {b}', 'Sửa chỗ giao': 'Edit delivery address', 'Sửa chỗ lấy hàng': 'Edit pickup address', 'Bỏ nhờ ship': 'Cancel delivery', 'Bỏ nhờ ship món này? Địa chỉ đã ghi cũng xóa.': 'Cancel delivery? The addresses will be deleted.', 'Đã bỏ nhờ ship': 'Delivery cancelled', '{x} chưa nhờ ship.': '{x} has not asked for delivery.', 'Bạn chưa được chọn để nhận món này.': 'You have not been chosen for this item.',
    '📦 Gói kỹ trước khi giao. Hãng ship không nhận hàng cấm, đồ dễ cháy nổ.': '📦 Pack it well. Couriers refuse banned or flammable goods.', 'Đang tải…': 'Loading…', 'Có lỗi, bạn thử lại nhé': 'Something went wrong, please try again', 'người cho': 'the giver', 'người nhận': 'the recipient', 'Xem phí và đặt ship': 'See the fee and book', 'Ghi chỗ lấy hàng': 'Enter the pickup address', 'Xem việc nhờ ship': 'See the delivery'
  };
  function L(s, p) { var r = Y.S && Y.S.lang && Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function err(e) { toast((e && e.message) || L('Có lỗi, bạn thử lại nhé')); }
  function vnd(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + 'đ'; }
  var VN = M.places.filter(function (p) { return p.r !== 'x'; });
  function isVn(n) { return VN.some(function (p) { return p.n === n; }); }
  var SIZE = { small: ['📦', 'Nhỏ', 'dưới 5 kg, xe máy'], medium: ['🧳', 'Vừa', '5 đến 20 kg, xe máy'], large: ['🛋️', 'Cồng kềnh', 'tủ, bàn, cần xe tải'] };
  function here() { return window.CHONHAN && CHONHAN.here ? CHONHAN.here() : null; }
  function area() { var n = localStorage.getItem('ag-loc'); return isVn(n) ? n : ''; }
  /* Vị trí ước chừng chỉ dùng khi đúng tỉnh, thành đang chọn */
  function posOf(a) { var h = here(); return h && h.n === a ? h : null; }
  function opts(sel) { return '<option value="">' + esc(L('Chọn tỉnh, thành')) + '</option>' + VN.map(function (p) { return '<option' + (p.n === sel ? ' selected' : '') + '>' + esc(p.n) + '</option>'; }).join(''); }
  function sizes(sel) { return '<div class="sh-sz" role="radiogroup" aria-label="' + esc(L('Món đồ cỡ nào?')) + '">' + Object.keys(SIZE).map(function (k) { var s = SIZE[k]; return '<label><input type="radio" name="size" value="' + k + '"' + (k === sel ? ' checked' : '') + '><span><i>' + s[0] + '</i><b>' + L(s[1]) + '</b><small>' + L(s[2]) + '</small></span></label>'; }).join('') + '</div>'; }
  function testNote(c) { return c && c.test ? '<p class="cn-safe">🧪 ' + L('Đang chạy thử: phí này là phí thử nghiệm, chưa phải giá của hãng ship nào. Bấm đặt thì chưa có tài xế tới và bạn không mất tiền.') + '</p>' : ''; }
  function feeBox(q, c, t, rough) {
    return '<div class="sh-fee"><small>' + L(t) + (c && c.test ? ' <em>' + L('phí thử') + '</em>' : '') + '</small><b>' + vnd(q.fee) + '</b><small>' + L('khoảng {n} km', { n: q.km }) + '</small></div>' + (q.rough ? '<p class="mx-mut mx-small">' + L(rough) + '</p>' : '');
  }
  function feeUrl(id, a, size) { var h = posOf(a); return '/give/' + id + '/ship?size=' + (size || 'small') + '&area=' + encodeURIComponent(a) + (h ? '&lat=' + h.la + '&lng=' + h.lo : ''); }

  /* ------------------------------------------------------------ dòng ship trong màn xem một món */
  function row(t, s, id) { return '<button class="cn-jrow sh-row" data-ship="' + id + '"><i>🛵</i><span><b>' + t + '</b>' + (s ? '<small>' + s + '</small>' : '') + '</span><em>›</em></button>'; }
  function put(el, html, how) { if (el) el.insertAdjacentHTML(how, html); }
  async function attach(b, p) {
    if (p.kind !== 'item') return;
    if (!A.token()) return;
    var ask = p.mine ? (p.asks || []).filter(function (a) { return a.status === 'pick'; })[0] : p.my && p.my.status === 'pick' ? p.my : null;
    if (ask) {
      var d; try { d = await A.get('/give/ask/' + ask.id + '/ship'); } catch (e) { return; }
      if (!b.isConnected || X.sheetId() !== 'cn1:' + p.id || $('.sh-row', b)) return;
      var s = d.ship, x = esc(d.other || L(d.role === 'giver' ? 'người nhận' : 'người cho')), t, sub = '';
      if (!s) { if (d.role === 'giver') return; t = L('Nhờ ship'); sub = L('Món đồ miễn phí, bạn chỉ trả tiền ship.'); }
      else if (s.status === 'booked') { t = L(d.carrier.test ? '✅ Đã đặt ship thử' : '✅ Đã đặt ship'); sub = L('Mã đơn {x}', { x: esc(s.code) }); }
      else if (s.status === 'ready') { t = d.role === 'giver' ? L('⏳ Chờ {x} xem phí và đặt ship', { x: x }) : L('Xem phí và đặt ship'); sub = vnd(s.fee) + (d.carrier.test ? ' (' + L('phí thử') + ')' : ''); }
      else { t = d.role === 'giver' ? L('Ghi chỗ lấy hàng') : L('⏳ Chờ {x} ghi chỗ lấy hàng', { x: x }); sub = d.role === 'giver' ? L('🛵 {x} muốn nhờ ship', { x: x }).replace('🛵 ', '') : ''; }
      return p.mine ? put($('.cn-ask.on', b), row(t, sub, 'a:' + ask.id), 'beforeend') : put($('.cn-safe', b), row(t, sub, 'a:' + ask.id), 'beforebegin');
    }
    if (p.mine || p.side !== 'give' || p.status !== 'open' || !isVn(p.area) || (p.my && p.my.status === 'no')) return;
    put($('#cnAsk', b) || $('.cn-safe', b), row(L('🛵 Ở xa? Xem phí ship').replace('🛵 ', ''), L('Món đồ miễn phí, bạn chỉ trả tiền ship.'), 'g:' + p.id), 'beforebegin');
    var el = $('.sh-row b', b), a = area(); if (!a || !el) return;
    try { var q = await A.get(feeUrl(p.id, a)); if (q.fee && el.isConnected) el.innerHTML = L('Ship tới bạn khoảng {x}', { x: vnd(q.fee) }) + (q.carrier.test ? ' (' + L('phí thử') + ')' : ''); } catch (e) {}
  }

  /* ------------------------------------------------------------ xem phí ước chừng trước khi xin nhận */
  function openFee(id, keep) {
    var a0 = area(), n = 0;
    var b = X.sheet('<form class="mx-form"><label>' + L('Giao tới đâu?') + '<select name="area">' + opts(a0) + '</select></label><button type="button" class="mx-btn sm ghost sh-geo">' + L(posOf(a0) ? '✅ Đã có vị trí' : '📍 Vị trí của tôi') + '</button><p class="mx-lbl">' + L('Món đồ cỡ nào?') + '</p>' + sizes('small') + '</form><div class="sh-out" aria-live="polite"></div><p class="mx-mut">' + L('Xin nhận món này trước. Người cho chọn bạn rồi, nút "Nhờ ship" sẽ hiện ở đây.') + '</p>', { title: L('Phí ship ước chừng'), id: 'shipfee:' + id, keep: keep });
    var f = $('form', b), out = $('.sh-out', b), geo = $('.sh-geo', b);
    async function load() {
      var a = f.area.value, my = ++n; geo.textContent = L(posOf(a) ? '✅ Đã có vị trí' : '📍 Vị trí của tôi');
      if (!a) { out.innerHTML = '<p class="mx-mut">' + L('Bạn chọn tỉnh, thành để xem phí.') + '</p>'; return; }
      out.innerHTML = '<p class="mx-mut">' + L('Đang tính phí…') + '</p>';
      try { var q = await A.get(feeUrl(id, a, f.size.value)); if (my !== n) return; out.innerHTML = q.fee ? feeBox(q, q.carrier, 'Phí ship ước chừng', 'Tạm tính theo tỉnh, thành. Bấm "Vị trí của tôi" để tính sát hơn.') + testNote(q.carrier) : '<p class="mx-mut">' + L('Hiện chỉ ship trong Việt Nam.') + '</p>'; }
      catch (e) { if (my === n) out.innerHTML = '<div class="mx-empty">' + esc(e.message) + '</div>'; }
    }
    f.onsubmit = function (e) { e.preventDefault(); }; f.onchange = load; bindGeo(geo, f, load); load();
  }
  function bindGeo(btn, f, done) {
    if (!window.CHONHAN || !CHONHAN.locate) { btn.hidden = true; return; }
    btn.onclick = function () { btn.disabled = true; CHONHAN.locate(function (nm) { btn.disabled = false; if (!f.isConnected) return; if (isVn(nm)) f.area.value = nm; else toast(L('Hiện chỉ ship trong Việt Nam.')); done(); }, function () { btn.disabled = false; }); };
  }

  /* ------------------------------------------------------------ nhờ ship, khi đã được chọn */
  async function openShip(askId, keep) {
    var b = X.sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Nhờ ship'), id: 'ship:' + askId, keep: keep || X.sheetId() === 'ship:' + askId });
    try { paint(b, await A.get('/give/ask/' + askId + '/ship')); } catch (e) { b.innerHTML = '<div class="mx-empty">' + esc(e.message) + '</div>'; }
  }
  function paint(b, d, edit) {
    if (X.sheetId() !== 'ship:' + d.askId) return;
    var s = d.ship, giver = d.role === 'giver', x = esc(d.other || L(giver ? 'người nhận' : 'người cho')), P = { x: x };
    var step = !s ? 0 : s.status === 'wait' ? 1 : s.status === 'ready' ? 2 : 3;
    var names = giver ? ['{x} ghi chỗ giao', 'Bạn ghi chỗ lấy hàng', '{x} xem phí rồi đặt'] : ['Bạn ghi chỗ giao', '{x} ghi chỗ lấy hàng', 'Bạn xem phí rồi đặt'];
    var h = '<h2 class="cn-h">' + esc(d.title) + '</h2><ol class="sh-steps">' + names.map(function (t, i) { return '<li class="' + (i < step ? 'ok' : i === step ? 'on' : '') + '"' + (i === step ? ' aria-current="step"' : '') + '><i>' + (i < step ? '✓' : i + 1) + '</i>' + L(t, P) + '</li>'; }).join('') + '</ol>';
    var form = d.open && (edit || (giver ? s && s.status === 'wait' : !s)), cancel = s ? '<button class="mx-lnk danger" data-sh="cancel">' + L('Bỏ nhờ ship') + '</button>' : '';
    if (form) h += formHtml(d, x);
    else if (!d.open && !s) h += '<div class="mx-note">' + (giver ? L('{x} chưa nhờ ship.', P) : L('Bạn chưa được chọn để nhận món này.')) + '</div>';
    else if (!s) h += '<div class="mx-note">' + L('{x} chưa nhờ ship.', P) + '</div>';
    else {
      if (s.fee) h += feeBox(s, d.carrier, 'Phí ship', 'Tạm tính theo tỉnh, thành vì chưa có vị trí của cả hai bên.') + '<p>📍 ' + L('Từ {a} tới {b}', { a: esc(s.from), b: esc(s.to) }) + ' · ' + SIZE[s.size][0] + ' ' + L(SIZE[s.size][1]) + '</p>';
      else if (s.guess) h += feeBox(s.guess, d.carrier, 'Phí ship ước chừng', 'Tạm tính theo tỉnh, thành vì chưa có vị trí của cả hai bên.');
      if (s.status === 'wait') h += '<div class="mx-note">' + L('⏳ Chờ {x} ghi chỗ lấy hàng', P) + '</div>';
      if (s.status === 'ready') h += giver ? '<div class="mx-note">' + L('⏳ Chờ {x} xem phí và đặt ship', P) + '</div>' : '<p class="mx-mut">' + L('Món đồ miễn phí, bạn chỉ trả tiền ship.') + '</p><button class="mx-btn cn-go cn-wide" data-sh="book">🛵 ' + L(d.carrier.test ? 'Đặt ship thử, {x}' : 'Đặt ship, {x}', { x: vnd(s.fee) }) + '</button>';
      if (s.status === 'booked') h += '<div class="mx-note"><b>' + L(d.carrier.test ? '✅ Đã đặt ship thử' : '✅ Đã đặt ship') + '</b><br>' + L('Mã đơn {x}', { x: esc(s.code) }) + (d.carrier.test ? '<br>' + L('Bản thử chưa gọi tài xế. Hai bạn vẫn cần tự hẹn nhau để trao đồ.') : '') + '</div>';
      if (s.status !== 'booked') h += testNote(d.carrier);
      if (d.open && s.status !== 'booked' && s.mine) h += '<button class="mx-lnk" data-sh="edit">' + L(giver ? 'Sửa chỗ lấy hàng' : 'Sửa chỗ giao') + '</button> ';
    }
    b.innerHTML = h + (form && giver ? '<p class="mx-mut mx-small">' + L('📦 Gói kỹ trước khi giao. Hãng ship không nhận hàng cấm, đồ dễ cháy nổ.') + '</p>' : '') + cancel;
    if (form) bindForm(b, d);
    b.querySelectorAll('[data-sh]').forEach(function (y) {
      y.onclick = async function () {
        var o = y.dataset.sh;
        if (o === 'edit') return paint(b, d, true);
        if (o === 'cancel' && !confirm(L('Bỏ nhờ ship món này? Địa chỉ đã ghi cũng xóa.'))) return;
        X.busy(y, true);
        try { var r = await A.post('/give/ask/' + d.askId + '/ship', { op: o, fee: o === 'book' ? s.fee : undefined }); if (o === 'cancel') toast(L('Đã bỏ nhờ ship')); paint(b, r); }
        catch (e) { err(e); if (o === 'book') openShip(d.askId, true); else X.busy(y, false); }
      };
    });
  }
  var draft = {};
  function formHtml(d, x) {
    var giver = d.role === 'giver', s = d.ship, me = A.user() || {}, v = draft[d.askId] || (s && s.mine) || { name: me.name || '', phone: '', addr: '', area: giver && isVn(d.area) ? d.area : area() };
    return (giver ? '<div class="mx-note"><b>' + L('🛵 {x} muốn nhờ ship', { x: x }) + '</b><br>' + L('Bạn ghi chỗ tài xế tới lấy. Bạn không phải trả tiền ship.') + '</div>' : '') + '<form class="mx-form" id="shForm">' +
      '<label>' + L('Tỉnh, thành') + '<select name="area" required>' + opts(v.area) + '</select></label><button type="button" class="mx-btn sm ghost sh-geo"></button>' +
      '<label>' + L('Số nhà, đường, phường') + '<input name="addr" maxlength="200" required autocomplete="street-address" placeholder="' + esc(L('Ví dụ: 12 Phố Huế, phường Hai Bà Trưng')) + '" value="' + esc(v.addr) + '"></label>' +
      '<label>' + L(giver ? 'Tên người đưa hàng' : 'Tên người nhận hàng') + '<input name="name" maxlength="60" required autocomplete="name" value="' + esc(v.name) + '"></label>' +
      '<label>' + L('Số điện thoại để tài xế gọi') + '<input name="phone" type="tel" inputmode="tel" maxlength="20" required autocomplete="tel" value="' + esc(v.phone) + '"></label>' +
      '<p class="mx-mut mx-small">' + L('🔒 Địa chỉ và số điện thoại chỉ để đưa cho tài xế. {x} không thấy. Xong việc thì app tự xóa.', { x: x }) + (d.carrier.test ? ' ' + L('Đang chạy thử nên bạn ghi địa chỉ ví dụ cũng được.') : '') + '</p>' +
      (giver || !s || s.status === 'wait' ? '<p class="mx-lbl">' + L('Món đồ cỡ nào?') + '</p>' + sizes(v.size || (s && s.size) || 'small') : '') +
      (giver ? '' : '<div class="sh-out" aria-live="polite"></div>') +
      '<button class="mx-btn">' + (giver ? L('Xong, báo phí cho {x}', { x: x }) : s ? L('Lưu chỗ giao') : L('Gửi cho {x}', { x: x })) + '</button></form>' + (giver ? '' : testNote(d.carrier));
  }
  function bindForm(b, d) {
    var f = $('#shForm', b), giver = d.role === 'giver', geo = $('.sh-geo', b), out = $('.sh-out', b), n = 0, old = d.ship && d.ship.mine;
    function grab() { return { area: f.area.value, addr: f.addr.value, name: f.name.value, phone: f.phone.value, size: f.elements.size ? f.elements.size.value : undefined }; }
    /* Vị trí ước chừng: chỗ đứng hiện tại, hoặc vị trí đã lưu lần trước nếu không đổi tỉnh, thành */
    function pos() { var h = posOf(f.area.value); return h ? { lat: h.la, lng: h.lo } : old && old.area === f.area.value && old.lat !== null ? { lat: old.lat, lng: old.lng } : {}; }
    async function fee() {
      geo.textContent = L(pos().lat !== undefined ? '✅ Đã có vị trí' : '📍 Vị trí của tôi');
      if (!out || !d.area || !f.area.value) { if (out) out.innerHTML = ''; return; }
      var my = ++n;
      try { var q = await A.get(feeUrl(d.giveId, f.area.value, f.elements.size ? f.elements.size.value : d.ship.size)); if (my === n && q.fee) out.innerHTML = feeBox(q, q.carrier, 'Phí ship ước chừng', 'Tạm tính theo tỉnh, thành. Bấm "Vị trí của tôi" để tính sát hơn.'); } catch (e) {}
    }
    f.oninput = function () { draft[d.askId] = grab(); };
    f.onchange = function (e) { draft[d.askId] = grab(); if (/^(area|size)$/.test(e.target.name)) fee(); };
    bindGeo(geo, f, function () { draft[d.askId] = grab(); fee(); }); fee();
    f.onsubmit = async function (e) {
      e.preventDefault(); var bt = f.querySelector('button:not([type=button])'), was = d.ship; X.busy(bt, true);
      try {
        var r = await A.post('/give/ask/' + d.askId + '/ship', Object.assign(grab(), pos(), { op: giver ? 'pickup' : 'ask' }));
        delete draft[d.askId]; toast(giver ? L('Đã báo phí cho {x}', { x: d.other }) : was ? L('Lưu chỗ giao') : L('Đã gửi. Có phí là app báo bạn.')); paint(b, r); b.scrollTop = 0;
      } catch (x) { err(x); X.busy(bt, false); }
    };
  }

  document.head.insertAdjacentHTML('beforeend', '<style>.sh-row{margin:12px 0}.sh-fee{display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--bg2);border:1.5px solid #2f7a4a;border-radius:16px;padding:12px;margin:12px 0;text-align:center}.sh-fee b{font-size:30px;line-height:1.15}.sh-fee small{color:var(--mut);font-size:14px}' +
    '.sh-fee em{font-style:normal;font-weight:700;background:#fff1d6;color:#7a4a00;border-radius:99px;padding:1px 8px;margin-left:4px}' +
    '.sh-sz{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mx-form .sh-sz label{margin:0;position:relative;font-weight:400}.mx-form .sh-sz input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.sh-sz span{display:flex;flex-direction:column;align-items:center;text-align:center;height:100%;box-sizing:border-box;border:1.5px solid var(--line);border-radius:14px;padding:8px 4px;background:var(--bg)}.sh-sz i{font-style:normal;font-size:24px}.sh-sz small{color:var(--mut);font-size:12px;line-height:1.3}.sh-sz input:checked+span{border-color:#2f7a4a;box-shadow:inset 0 0 0 1px #2f7a4a}.sh-sz input:focus-visible+span{outline:3px solid #2563a6;outline-offset:2px}' +
    '.sh-steps{list-style:none;margin:10px 0;padding:0}.sh-steps li{display:flex;align-items:center;gap:10px;padding:5px 0;color:var(--mut)}.sh-steps i{font-style:normal;flex:none;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--line);font-size:13px;font-weight:700}.sh-steps li.on{color:var(--ink);font-weight:700}.sh-steps li.on i{border-color:#2f7a4a}.sh-steps li.ok i{background:#2f7a4a;border-color:#2f7a4a;color:#fff}.mx-form .sh-geo{width:auto}</style>');
  X.backTo.ship = function (id) { openShip(id, true); };
  X.backTo.shipfee = function (id) { openFee(id, true); };
  document.addEventListener('click', function (e) { var x = e.target.closest('[data-ship]'); if (!x) return; var k = x.dataset.ship.split(':'); if (k[0] === 'a') openShip(k[1]); else openFee(k[1]); });
  window.SHIP = { attach: attach, open: openShip };
})();
