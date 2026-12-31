/* Khu vườn quanh cây và cửa hàng trang trí (MH-107), dùng cho cả Cây của tôi (cay-toi.js) và Cây Gia Đình (cay.js).
   Người dùng chốt 29/12/2026: phần cây (lớn lên, hoa, đèn) KHÔNG mua được; chỉ bán đồ trang trí, ao cá, con vật, thức ăn, khung. Con vật đói thì chỉ buồn ngủ, không ốm, không chết.
   Giá, giới hạn, mùa bán nằm ở máy chủ (garden.data.ts), app chỉ đọc rồi vẽ. Nét vẽ: vuon-ve.js. fid rỗng là vườn của tôi, có fid là vườn cả nhà. */
(function () {
  var Y = window.YK, X = window.MXH, A = window.MXHAPI, D = window.VUONVE; if (!Y || !X || !A || !D) return;
  var esc = Y.esc;
  var NAME = {
    meo: ['Mèo mướp', 'Tabby cat'], tho: ['Thỏ trắng', 'White rabbit'], cao: ['Cáo nhỏ', 'Little fox'], canh: ['Chim cánh cụt', 'Penguin'], de: ['Dê con ngày Tết', 'New Year goat'],
    chum: ['Chum nước', 'Water jar'], chong: ['Chõng tre, ấm trà', 'Bamboo bench with tea'], leu: ['Lều cắm trại', 'Camping tent'], lua: ['Bếp lửa trại', 'Campfire'], khan: ['Khăn dã ngoại', 'Picnic blanket'], xe: ['Xe đạp giỏ hoa', 'Bike with flowers'], sach: ['Chồng sách', 'Pile of books'], loa: ['Đài radio', 'Radio'], ghe: ['Ghế đá', 'Stone bench'],
    neu: ['Cây nêu', 'New Year bamboo pole'], banh: ['Bánh chưng', 'Banh chung rice cakes'], bep: ['Bếp nấu bánh đêm 30', 'New Year’s Eve cooking pot'], tuyet: ['Người tuyết', 'Snowman'], qua: ['Hộp quà', 'Gift boxes'],
    da: ['Vòng đá quanh gốc', 'Ring of stones'], hoa: ['Luống hoa', 'Flower bed'], rao: ['Hàng rào tre', 'Bamboo fence'], den: ['Dây đèn màu', 'Coloured string lights'], khanlen: ['Khăn len cho cây', 'Knitted tree scarf'], codau: ['Dây cờ đuôi nheo', 'Bunting'], nhacay: ['Nhà trên cây', 'Tree house'],
    dieu: ['Con diều', 'Kite'], khicau: ['Khinh khí cầu', 'Hot-air balloon'], cauvong: ['Cầu vồng', 'Rainbow'], trang: ['Trăng khuyết', 'Crescent moon'],
    'k-tre': ['Khung tre', 'Bamboo frame'], 'k-tet': ['Khung mai đào Tết', 'New Year blossom frame'], 'k-sen': ['Khung hoa sen', 'Lotus frame'], 'k-may': ['Khung mây', 'Cloud frame'], 'k-gom': ['Khung gốm xanh trắng', 'Blue and white china frame'], 'k-dong': ['Khung mùa đông', 'Winter frame'],
    chuong: ['Chuồng gà', 'Hen house'], bai: ['Bãi cỏ nuôi cừu', 'Sheep pasture'], nuoc: ['Đổ đầy nước', 'Fill with water'],
    ca: ['Cá vàng', 'Goldfish'], koi: ['Cá chép koi', 'Koi carp'], rua: ['Rùa', 'Turtle'], vit: ['Vịt', 'Duck'], nga: ['Thiên nga', 'Swan'], ga: ['Gà mái', 'Hen'], trong: ['Gà trống', 'Rooster'], gacon: ['Gà con', 'Chick'], cuu: ['Cừu', 'Sheep'],
    t1: ['Túi nhỏ', 'Small bag'], t2: ['Bao vừa', 'Medium sack'], t3: ['Bao lớn', 'Big sack'], n1: ['Túi thức ăn ngon', 'Bag of tasty food']
  };
  var GROUP = [['tet', 'Tết đang bán'], ['con', 'Bạn nhỏ'], ['do', 'Đặt quanh cây'], ['goc', 'Dưới gốc cây'], ['than', 'Quấn quanh thân'], ['treo', 'Treo trên cây'], ['troi', 'Trên trời']];
  var TABS = [['do', 'Đồ trang trí'], ['ao', 'Ao cá'], ['ga', 'Gà và cừu'], ['an', 'Thức ăn'], ['khung', 'Khung']];
  var EN = {
    'Tết đang bán': 'Lunar New Year, on sale now', 'Bạn nhỏ': 'Little friends', 'Đặt quanh cây': 'Around the tree', 'Dưới gốc cây': 'At the foot of the tree', 'Quấn quanh thân': 'Around the trunk', 'Treo trên cây': 'Hanging on the tree', 'Trên trời': 'In the sky',
    'Đồ trang trí': 'Decorations', 'Ao cá': 'Pond', 'Gà và cừu': 'Hens and sheep', 'Thức ăn': 'Food', 'Khung': 'Frames', 'Trang trí vườn cây': 'Decorate the garden', 'Vườn của tôi': 'My garden', 'Vườn gia đình': 'Our family garden', '{n} Hạt': '{n} Seeds',
    'Bấm vào một món để xem thử ngay trên vườn.': 'Tap an item to try it in the garden.', 'đang xem thử': 'trying it on', 'Mua {n} Hạt': 'Buy for {n} Seeds', 'Mua cho cả gia đình, {n} Hạt': 'Buy for the family, {n} Seeds', 'Đang bày': 'On show', 'Trong kho': 'Stored', 'Bày ra': 'Put on show', 'Cất vào kho': 'Put away', 'Dùng khung này': 'Use this frame', 'Bỏ khung': 'Remove frame',
    'Trả lại, nhận lại đủ {n} Hạt': 'Return it, get all {n} Seeds back', 'Đã trả lại, Hạt đã về ví.': 'Returned. The Seeds are back.', 'Chỉ bán tới {x}': 'On sale until {x}', 'Bán lại từ {x}': 'Back on sale from {x}', 'Cây lên bậc Cây non mới có chỗ đặt': 'Your tree needs to be a Sapling first', 'Cây lên bậc Cây lớn mới có chỗ đặt': 'Your tree needs to be a Big tree first', 'Đợi cây lớn': 'Tree too small',
    'Đăng nhập để mua': 'Log in to buy', 'Đăng nhập để có khu vườn của bạn. Chỉ mất một phút.': 'Log in to have your own garden. It takes a minute.',
    'Bạn nhỏ ngủ tới khi bạn làm một việc tốt trong ngày.': 'Your friend sleeps until you do a good deed that day.', 'Mua một lần, dùng mãi. Trả lại được trong {n} giờ.': 'Buy once, keep forever. You can return it within {n} hours.', 'Mua một lần, dùng mãi. Đổi khung lúc nào cũng được.': 'Buy once, keep forever. Switch frames any time.',
    'Góp chung với cả gia đình': 'Chip in together', 'Cả gia đình đã góp {a} trên {b} Hạt': 'The family has put in {a} of {b} Seeds', 'Góp {n}': 'Add {n}', 'Góp nốt {n}': 'Add the last {n}', 'Thôi góp, trả Hạt cho mọi người': 'Stop, give everyone their Seeds back', 'Đủ Hạt là món đồ về vườn ngay.': 'The item arrives as soon as it is paid for.', 'Cả gia đình đang góp mua {x}': 'The family is chipping in for {x}', 'Xem': 'View', 'Đã góp {n} Hạt. Cảm ơn bạn!': 'You added {n} Seeds. Thank you!', 'Đủ Hạt rồi! {x} đã về vườn gia đình.': 'All paid! {x} is now in your family garden.', 'Đã trả Hạt lại cho mọi người.': 'Everyone has their Seeds back.',
    '{x} đã về vườn của bạn.': '{x} is now in your garden.', '{x} đã nằm trong kho. Cất bớt một món rồi bày ra nhé.': '{x} is stored. Put something away first to show it.', 'Chưa làm được: {x}': 'That did not work: {x}', 'Mất mạng, bạn thử lại nhé. Hạt không bị trừ hai lần.': 'Connection lost, please try again. You will not be charged twice.', 'Đang tải…': 'Loading…', 'Chưa tải được cửa hàng.': 'Could not load the shop.', 'Thử lại': 'Retry',
    'Quà cho bạn': 'A gift for you', 'Cây đã nảy mầm! Chọn một món để trang trí, không tốn Hạt.': 'Your tree has sprouted! Pick one decoration, free.', 'Nhận món này': 'Take this one', 'Chọn quà': 'Pick your gift',
    'Gói Ao đầu tiên': 'First pond pack', 'Cho người mới': 'For a new garden', 'Ao {a} m² đầy nước và một con cá vàng, có ngay không phải chờ đào. Mua lẻ hết {n} Hạt.': 'A {a} m² pond full of water and a goldfish, ready at once with no digging. Bought separately: {n} Seeds.', 'Ao đầu tiên đã xong, cá vàng đang bơi.': 'Your first pond is ready and the goldfish is swimming.', 'Gói này chỉ dành cho vườn chưa có ao': 'This pack is only for a garden without a pond', 'Thả cá hoặc nuôi gà trước nhé': 'Add a fish or a hen first', 'Tới ao cá': 'Go to the pond', 'Còn thiếu {n} Hạt. Có thêm Hạt bằng cách:': 'You need {n} more Seeds. Ways to earn them:', 'Cho một món': 'Give something', 'Mời bạn mới': 'Invite a friend', 'Chơi game': 'Play a game',
    'Đào ao {a} m²': 'Dig a {a} m² pond', 'Nới ao lên {a} m²': 'Widen the pond to {a} m²', 'Ao {a} m²': '{a} m² pond', 'Thuê thợ đào {n} giờ là xong. Thả được nhiều nhất {m} con. Nước đổ sau, thêm {w} Hạt.': 'A worker digs it in {n} hours. Room for up to {m} animals. Water comes after, {w} more Seeds.', 'Bác thợ đang đào ao, còn {x} nữa là xong.': 'The worker is digging. Ready in {x}.', 'Ao đã đào xong, giờ đổ nước vào thôi.': 'The pond is dug. Time to fill it with water.', '{n} giờ': '{n} h', '{n} phút': '{n} min', 'Bước 1: đào ao': 'Step 1: dig the pond', 'Bước 1: ao của bạn': 'Step 1: your pond', 'Bước 2: đổ nước': 'Step 2: add water', 'Bước 3: thả con vật': 'Step 3: add animals', 'Đổ {a} m² nước, chỉ trả một lần.': '{a} m² of water, paid once.', 'Ao đã có {a} m² nước.': 'The pond holds {a} m² of water.', 'Ao rộng {a} m², còn chỗ {b} m². Đang có {n} trên {m} con.': '{a} m² pond, {b} m² free. {n} of {m} animals.', 'Ao rộng nhất rồi': 'Largest size', 'Ao và con vật mua rồi thì không trả lại được.': 'Ponds and animals cannot be returned.', 'của bạn': 'yours',
    'Mỗi ngày ăn {f} miếng, cần {m} m² ao.': 'Eats {f} bites a day, needs {m} m² of pond.', 'Mỗi ngày ăn {f} miếng.': 'Eats {f} bites a day.', 'Ăn đủ {g} ngày là lớn hẳn.': 'Fully grown after {g} days of meals.', 'Cần ao từ {n} m².': 'Needs a pond of {n} m² or more.', 'Hai ngày được ăn thì đẻ một trứng, ấp ra gà con.': 'Lays an egg every two fed days, and eggs can hatch.', 'Ăn đủ {n} ngày thì xén được len, đan khăn cho cây.': 'After {n} fed days you can shear the wool and knit a tree scarf.', 'Bạn có {n} con': 'You have {n}', '{n} con': '{n}', 'Thả {n} Hạt': 'Add for {n} Seeds', 'Đón về {n} Hạt': 'Bring home for {n} Seeds', 'Thả một con về thiên nhiên': 'Set one free', 'Bấm lần nữa để thả đi. Không nhận lại Hạt.': 'Tap again to set it free. No Seeds back.', 'Con lớn nhất đã ăn {n} ngày.': 'The oldest has eaten for {n} days.', 'Đã thả về thiên nhiên.': 'Set free.',
    'Chuồng nuôi được {a} gà mái, {b} gà trống và gà con.': 'Room for {a} hens, {b} rooster, and chicks.', 'Bãi cỏ nuôi được {n} con cừu.': 'Room for {n} sheep.', 'Chuồng và bãi': 'Buildings', 'Con vật': 'Animals', 'Trứng và len': 'Eggs and wool', '{n} quả trứng': 'Eggs: {n}', 'Ấp một quả': 'Hatch one', 'Gà con đã nở!': 'A chick has hatched!', '{n} cuộn len': 'Balls of wool: {n}', 'Xén lông cừu': 'Shear the sheep', 'Đan khăn cho cây': 'Knit a tree scarf', 'Đã xén xong, có len rồi.': 'Done, you have wool now.', 'Khăn đã đan xong, nằm trong kho.': 'The scarf is ready, in your storage.', 'Chưa có trứng, chưa có len. Cho gà và cừu ăn mỗi ngày nhé.': 'No eggs or wool yet. Feed your hens and sheep every day.',
    'Cho cả vườn ăn': 'Feed everyone', 'Cho ăn món ngon': 'Serve tasty food', 'Cả vườn đã ăn no hôm nay.': 'Everyone is full for today.', '{n} con chưa ăn hôm nay, đang buồn ngủ.': 'Not fed yet today and feeling sleepy: {n}.', 'Có {n} miếng miễn phí vì hôm nay đã có việc tốt.': 'You have {n} free bites, thanks to a good deed today.', 'Làm một việc tốt hôm nay là có {n} miếng miễn phí.': 'Do one good deed today for {n} free bites.', 'Kho còn {n} miếng.': 'In storage: {n} bites.', 'Kho còn {n} miếng và {m} miếng món ngon.': 'In storage: {n} bites and {m} tasty bites.', 'Cả vườn mỗi ngày ăn {n} miếng.': 'The garden eats {n} bites a day.', 'Vườn chưa có con vật nào.': 'No animals in the garden yet.', '{n} miếng': '{n} bites', 'Ăn món này, con vật lớn nhanh gấp đôi.': 'Animals grow twice as fast on this.', 'Thức ăn cho cá, vịt, thiên nga, gà và cừu.': 'For fish, ducks, swans, hens and sheep.', 'Đã thêm {n} miếng vào kho.': 'Bites added to storage: {n}', 'Đã cho {n} con ăn.': 'Animals fed: {n}.', 'Còn {n} con chưa no, bạn mua thêm thức ăn nhé.': 'Still hungry: {n}. You need a little more food.', 'Có thêm {n} quả trứng!': 'New eggs: {n}!', 'Con vật đói chỉ buồn ngủ, không ốm và không chết.': 'Hungry animals only get sleepy. They never get ill or die.', 'Mua thức ăn': 'Buy food',
    'Cây không mua được bằng Hạt, cây chỉ lớn nhờ việc tốt.': 'The tree itself cannot be bought. Only good deeds make it grow.', 'Đồ mua bằng Hạt, đẹp cho vườn, không làm cây lớn nhanh hơn.': 'Decorations make the garden pretty. They do not make the tree grow faster.', 'Gà, cừu': 'Hens, sheep', 'Kéo sang hai bên để xem hết vườn': 'Swipe sideways to see the whole garden', 'Về cây': 'Tree', 'Cho ăn': 'Feed', 'Cả gia đình': 'Family', 'Bạn chưa có nhóm gia đình. Mở mục Gia đình và gieo Cây Gia Đình trước nhé.': 'No family group yet. Open Family and plant the Family Garden first.', 'Mở mục Gia đình': 'Open Family',
    /* câu báo của máy chủ */
    'Bạn đã có món này rồi': 'You already have this', 'Bạn chưa đủ Hạt': 'Not enough Seeds', 'Không có món này': 'This item does not exist', 'Bạn chưa có món này': 'You do not have this yet', 'Vườn chưa có ao, bạn đào ao trước nhé': 'Dig a pond first', 'Bác thợ đang đào, chờ xong rồi đổ nước nhé': 'Still digging. Add water when it is done', 'Bác thợ đang đào, chờ xong rồi đào thêm nhé': 'Still digging. Wait until it is done', 'Ao đã đầy nước rồi': 'The pond is already full', 'Kho thức ăn đã đầy': 'Food storage is full', 'Món này chỉ bán theo mùa, mùa sau quay lại nhé': 'This is seasonal. Please come back next season', 'Cây lớn thêm chút nữa mới đặt được món này': 'Your tree needs to grow a bit more for this', 'Ao của bạn đã rộng từng này rồi': 'Your pond is already this big', 'Bạn dựng chuồng gà trước nhé': 'Build the hen house first', 'Bạn làm bãi cỏ trước nhé': 'Make the pasture first', 'Đã đủ số con cho chỗ này': 'There is no more room here', 'Ao chưa có nước, chưa thả được': 'The pond has no water yet', 'Ao còn nhỏ, bạn đào rộng thêm rồi thả nhé': 'The pond is too small. Widen it first', 'Ao đã đông rồi, bạn đào rộng thêm nhé': 'The pond is full. Widen it first', 'Cả gia đình đang góp cho món này, bạn góp thêm nhé': 'The family is already chipping in for this. Please add to it', 'Cả nhà đang góp cho món này, bạn góp thêm nhé': 'The family is already chipping in for this. Please add to it', 'Cả gia đình đang góp cho món khác, góp xong món đó đã nhé': 'The family is chipping in for something else. Finish that first', 'Cả nhà đang góp cho món khác, góp xong món đó đã nhé': 'The family is chipping in for something else. Finish that first', 'Món này vừa đủ Hạt rồi': 'This is already fully paid', 'Vườn vừa thay đổi, bạn xem lại rồi mua nhé': 'The garden just changed. Please check and buy again', 'Vườn vừa thay đổi, bạn xem lại rồi góp nhé': 'The garden just changed. Please check and try again', 'Món này đã quá thời gian trả lại': 'It is too late to return this', 'Trong này đang có con vật, chưa trả lại được': 'There are animals inside, so it cannot be returned', 'Quanh cây đã đủ 8 món, bạn cất bớt một món nhé': 'There are already 8 items on show. Put one away first', 'Hôm nay cả vườn đã no rồi': 'Everyone is already full today', 'Vườn chưa có con vật nào': 'No animals yet', 'Hết thức ăn rồi, bạn mua thêm nhé': 'Out of food. Please buy more', 'Chưa có thức ăn. Làm một việc tốt là có phần miễn phí, hoặc bạn mua thêm': 'No food. A good deed gives you a free portion, or you can buy some', 'Chưa có quả trứng nào': 'No eggs yet', 'Lông cừu chưa đủ dày': 'The wool is not thick enough yet', 'Chưa có len để đan': 'No wool to knit yet'
  };
  function L(s, p) { var r = Y.S.lang !== 'vi' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function nm(k) { return NAME[k] ? Y.S.lang !== 'vi' ? NGU.x(NAME[k][1]) : NAME[k][0] : k; }
  function num(n) { return Number(n).toLocaleString(Y.S.lang === 'vi' ? 'vi-VN' : NGU.l('en-US')); }
  function hat(n) { return L('{n} Hạt', { n: num(n) }); }
  function $(s) { return document.querySelector(s); }

  /* ------------------------------------------------------------ dữ liệu: mỗi vườn một bản, nhớ trên máy để mở app là thấy ngay */
  var G = {}, own = null, rule = null, none = false, err = false, ops = {};
  function me() { var u = A.token() && A.user(); return u ? u.id : null; }
  function owner() { var u = me(); if (u !== own) { own = u; G = {}; ops = {}; sel = ''; pay = false; } }
  function key(f) { return 'yk-vg:' + own + ':' + f; }
  function cell(f) {
    owner(); if (G[f]) return G[f]; var c = G[f] = { d: null, at: 0, busy: false };
    if (own) try { c.d = JSON.parse(localStorage.getItem(key(f)) || 'null'); if (c.d) { rule = rule || c.d.rule; if (c.d.day !== today()) { c.d.good = false; c.d.free = 0; c.d.day = today(); c.d.an.forEach(function (a) { a.ok = false; }); } } } catch (e) { c.d = null; }
    return c;
  }
  function today() { return new Date(Date.now() + 252e5).toISOString().slice(0, 10); }
  function take(f, d) {
    var c = cell(f), ao = d.ao; if (ao) { ao.end = ao.left ? Date.now() + ao.left : 0; }
    c.d = d; c.at = Date.now(); rule = d.rule; err = false;
    try { localStorage.setItem(key(f), JSON.stringify(d)); } catch (e) { /* máy đầy */ }
  }
  async function load(f, force) {
    var c = cell(f); if (none || c.busy || (!force && Date.now() - c.at < 60000)) return;
    c.busy = true; c.at = Date.now(); var u = own;
    try {
      if (!u) { if (!rule) { rule = await A.get('/garden/open'); err = false; tell(f); } }
      else { var d = await A.get('/garden' + (f ? '?fid=' + encodeURIComponent(f) : '')), old = JSON.stringify(c.d && [c.d.on, c.d.an, c.d.ao && [c.d.ao.a, c.d.ao.w], c.d.gold, c.d.pot, c.d.good]); if (u === me()) { var had = !!c.d; take(f, d); if (!had || old !== JSON.stringify([d.on, d.an, d.ao && [d.ao.a, d.ao.w], d.gold, d.pot, d.good])) tell(f); } }
    } catch (e) { c.at = 0; if (e.status === 404 && !f) none = true; else err = true; if (none || Y.view === 'vuon') tell(f); } /* máy chủ bản cũ chưa có vườn: ẩn hẳn */
    c.busy = false;
  }
  /* Vẽ lại những chỗ đang thấy vườn này */
  function tell(f) {
    if (Y.view === 'vuon') { if (!X.sheetId()) redraw(); return; }
    if (f) { if (window.CAY && CAY.paint) CAY.paint(); } else if (window.CAYTOI && CAYTOI.paint) CAYTOI.paint();
  }
  function redraw() { var y = scrollY; Y.render(); scrollTo(0, y); }
  function digging(d) { return d && d.ao && d.ao.end > Date.now(); }
  /* Bản gọn cho người vẽ; null là vườn chưa có gì */
  function deco(d) {
    if (!d || (!d.on.length && !d.ao && !d.an.length)) return null;
    return { on: d.on, an: d.an, ao: d.ao ? { a: d.ao.a, w: d.ao.w, dig: digging(d) } : null, egg: d.egg, good: d.good };
  }
  function of(f) { if (!f && f !== '') return null; return none ? null : deco(cell(f).d); }
  function hungry(d) { return d ? d.an.filter(function (a) { return !a.ok; }).length : 0; }
  A.on(function () { if (me() !== own) { owner(); if (Y.view === 'vuon') Y.render(); } });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Y.view === 'vuon') load(where()); });

  /* ------------------------------------------------------------ khung nhìn vườn: rộng hơn màn hình thì kéo sang hai bên, giữ nguyên chỗ đang xem */
  var pos = {};
  function stage(id, svg, d) {
    var w = D.wide(d), f = D.frameOf(d); queueMicrotask(settle);
    return '<div class="vg-view' + (w ? ' wide' : '') + '"><div class="vg-sc" data-vgsc="' + id + '"' + (w ? ' tabindex="0" role="region" aria-label="' + esc(L('Kéo sang hai bên để xem hết vườn')) + '"' : '') + '>' + svg + '</div>' + (f ? D.frame(f, 26) : '') +
      (w ? '<div class="vg-to">' + (d.on.some(function (x) { return x === 'chuong' || x === 'bai'; }) ? '<button data-vgto="l">‹ ' + L('Gà, cừu') + '</button>' : '<i></i>') + (d.ao ? '<button data-vgto="r">' + L('Ao cá') + ' ›</button>' : '') + '</div>' : '') + '</div>';
  }
  function at(e, p) { return (e.scrollWidth - e.clientWidth) * p; }
  function settle() { var hd = $('.app>header') || $('header'); if (hd) document.documentElement.style.setProperty('--vgh', Math.max(0, hd.offsetHeight - 1) + 'px'); document.querySelectorAll('.vg-sc').forEach(function (e) { if (e.dataset.on) return; e.dataset.on = 1; var p = pos[e.dataset.vgsc]; e.scrollLeft = at(e, p == null ? .5 : p); }); }
  function slide(e, p) { e.scrollTo({ left: at(e, p), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  document.addEventListener('scroll', function (ev) { var e = ev.target; if (e.dataset && e.dataset.vgsc && e.dataset.on && e.scrollWidth > e.clientWidth) pos[e.dataset.vgsc] = e.scrollLeft / (e.scrollWidth - e.clientWidth); }, true);

  /* Hàng nút dưới cây, cho cả hai màn cây */
  function bar(f) {
    if (none) return ''; setTimeout(function () { load(f); }, 0);
    var d = cell(f).d, a = f ? ' data-arg="f"' : '', n = hungry(d), h = '';
    if (d && d.gift) h += '<button class="vg-gift" data-go="vuon"><i>' + D.icon('chum') + '</i><span><b>' + L('Quà cho bạn') + '</b>' + L('Cây đã nảy mầm! Chọn một món để trang trí, không tốn Hạt.') + '</span></button>';
    if (d && d.pot) h += '<button class="vg-gift" data-go="vuon" data-arg="f" data-vgsel="' + d.pot.p + '"><i>' + D.icon(iconOf(d.pot.p)) + '</i><span><b>' + esc(L('Cả gia đình đang góp mua {x}', { x: title(d.pot.p) })) + '</b>' + L('Cả gia đình đã góp {a} trên {b} Hạt', { a: num(potSum(d)), b: num(price(d, d.pot.p)) }) + '</span></button>';
    if (d && d.an.length) h += '<p class="vg-hun">' + (n ? L('{n} con chưa ăn hôm nay, đang buồn ngủ.', { n: n }) + ' ' + (d.free ? L('Có {n} miếng miễn phí vì hôm nay đã có việc tốt.', { n: d.free }) : d.good ? '' : L('Làm một việc tốt hôm nay là có {n} miếng miễn phí.', { n: rule.free })) : '✓ ' + L('Cả vườn đã ăn no hôm nay.')) + '</p>';
    return '<div class="vg-bar">' + h + '<div class="vg-bt">' + (n ? '<button class="btn" data-vgfeed="' + esc(f) + '">' + L('Cho cả vườn ăn') + '</button>' : '') + '<button class="btn' + (n ? ' sec' : '') + '" data-go="vuon"' + a + '>' + L('Trang trí vườn cây') + '</button></div></div>';
  }

  /* ------------------------------------------------------------ giá và trạng thái từng món (máy chủ vẫn kiểm tra lại) */
  var sel = '', tab = 'do', pay = false, busy = false, sure = '';
  function where() { return Y.arg === 'f' && window.CAY ? CAY.fid() || '-' : ''; }
  function part(p) { return p.split(':'); }
  function iconOf(p) { var a = part(p); return p === 'goi-ao' ? 'ca' : a[0] === 'dao' ? 'dao' : a[1] || p; }
  function title(p) { var a = part(p); return p === 'goi-ao' ? L('Gói Ao đầu tiên') : a[0] === 'dao' ? L('Ao {a} m²', { a: a[1] }) : nm(a[1] || p); }
  function price(d, p) {
    var a = part(p); if (p === 'goi-ao') return rule.pack.p; if (a[0] === 'dao') return (a[1] - (d && d.ao ? d.ao.a : 0)) * rule.dig;
    if (p === 'nuoc') return d && d.ao ? (d.ao.a - d.ao.w) * rule.water : 0;
    return a[0] === 'con' ? rule.kinds[a[1]].p : a[0] === 'an' ? rule.foods[a[1]].p : rule.items[p].p;
  }
  function potSum(d) { var s = 0; if (d && d.pot) for (var k in d.pot.got) s += d.pot.got[k]; return s; }
  function inSea(m) { if (!m) return true; var x = rule.seasons[m], d = today().slice(5); return x[0] <= x[1] ? d >= x[0] && d <= x[1] : d >= x[0] || d <= x[1]; }
  function dm(s) { var a = s.split('-'); return Y.S.lang === 'vi' ? +a[1] + '/' + +a[0] : new Date(2024, a[0] - 1, a[1]).toLocaleDateString(NGU.l('en-GB'), { day: 'numeric', month: 'short' }); }
  function swim(d) { return d.an.filter(function (a) { return rule.kinds[a.k].m; }); }
  function space(d) { return swim(d).reduce(function (n, a) { return n + rule.kinds[a.k].m; }, 0); }
  function count(d, k) { return d ? d.an.filter(function (a) { return a.k === k; }).length : 0; }
  /* Vì sao chưa mua được; rỗng là mua được */
  function why(d, p) {
    var a = part(p), x;
    if (p === 'goi-ao') return d && d.ao ? L('Gói này chỉ dành cho vườn chưa có ao') : '';
    if (a[0] === 'dao') return digging(d) ? L('Bác thợ đang đào, chờ xong rồi đào thêm nhé') : d && d.ao && +a[1] <= d.ao.a ? L('Ao của bạn đã rộng từng này rồi') : '';
    if (p === 'nuoc') return !d || !d.ao ? L('Vườn chưa có ao, bạn đào ao trước nhé') : digging(d) ? L('Bác thợ đang đào, chờ xong rồi đổ nước nhé') : d.ao.w >= d.ao.a ? L('Ao đã đầy nước rồi') : '';
    if (a[0] === 'con') {
      x = rule.kinds[a[1]];
      if (x.at) return !d || d.own.indexOf(x.at) < 0 ? L(x.at === 'chuong' ? 'Bạn dựng chuồng gà trước nhé' : 'Bạn làm bãi cỏ trước nhé') : count(d, a[1]) >= x.max ? L('Đã đủ số con cho chỗ này') : '';
      var w = d && d.ao ? d.ao.w : 0; if (!w) return L('Ao chưa có nước, chưa thả được');
      if (x.min && w < x.min) return L('Cần ao từ {n} m².', { n: x.min });
      return swim(d).length >= rule.ponds.filter(function (y) { return y.a <= w; }).pop().max || space(d) + x.m > w ? L('Ao đã đông rồi, bạn đào rộng thêm nhé') : '';
    }
    if (a[0] === 'an') return d && !d.an.length ? L('Thả cá hoặc nuôi gà trước nhé') : ''; /* chưa có con vật thì mua thức ăn là phí Hạt */
    x = rule.items[p]; if (!inSea(x.m)) return L('Bán lại từ {x}', { x: dm(rule.seasons[x.m][0]) });
    return x.k && d && d.k < x.k ? L(x.k > 2 ? 'Cây lên bậc Cây lớn mới có chỗ đặt' : 'Cây lên bậc Cây non mới có chỗ đặt') : '';
  }

  /* Vườn với món đang xem thử */
  function preview(d) {
    var o = deco(d) || { on: [], an: [], ao: null, egg: 0, good: true }; if (!own) o.good = true; if (!sel) return o;
    var a = part(sel); o = Object.assign({}, o);
    if (sel === 'goi-ao') { if (!o.ao) { o.ao = { a: rule.pack.a, w: rule.pack.a }; o.an = o.an.concat({ i: 7, k: rule.pack.k, n: 90, ok: true, w: 0 }); } }
    else if (a[0] === 'dao') { if (!o.ao || !o.ao.dig) o.ao = { a: +a[1], w: +a[1] }; }
    else if (sel === 'nuoc') { if (o.ao && !o.ao.dig) o.ao = { a: o.ao.a, w: o.ao.a }; }
    else if (a[0] === 'con') {
      var x = rule.kinds[a[1]]; if (x.at) { if (o.on.indexOf(x.at) < 0) o.on = o.on.concat(x.at); } else if (!o.ao || (!o.ao.w && !o.ao.dig)) o.ao = { a: 12, w: 12 };
      if (!why(d, sel) || !count(d, a[1])) o.an = o.an.concat({ i: 7, k: a[1], n: 90, ok: true, w: 0 });
    } else if (rule.items[sel] && o.on.indexOf(sel) < 0) {
      var s = rule.items[sel].s, same = o.on.filter(function (y) { return rule.items[y].s === s; });
      o.on = o.on.filter(function (y) { return same.length < rule.slots[s] || y !== same[0]; }).concat(sel); o.good = true;
    }
    return o;
  }

  /* ------------------------------------------------------------ màn cửa hàng */
  function card(d, p, o) {
    o = o || {}; var a = part(p), it = rule.items[p], have = it && d && d.own.indexOf(p) >= 0, on = have && d.on.indexOf(p) >= 0, w = have || !d ? '' : why(d, p), late = it && !have && !inSea(it.m), big = it && it.k && d && d.k < it.k && !have, n = a[0] === 'con' ? count(d, a[1]) : 0;
    var sub = o.sub || (on ? '<em class="on">✓ ' + L('Đang bày') + '</em>' : have ? '<em>' + L('Trong kho') + '</em>' : big ? '<em class="no">' + L('Đợi cây lớn') + '</em>' : late ? '<em class="no">' + L('Bán lại từ {x}', { x: dm(rule.seasons[it.m][0]) }) + '</em>' : '<em class="p">' + hat(price(d, p)) + '</em>');
    return '<button class="vg-c' + (sel === p ? ' sel' : '') + (w && !have ? ' off' : '') + '" data-vgsel="' + p + '" aria-pressed="' + (sel === p) + '"><i>' + D.icon(iconOf(p)) + '</i><b>' + esc(o.name || title(p)) + '</b>' + sub + (n ? '<u>' + num(n) + '</u>' : '') + '</button>';
  }
  function grid(l) { return '<div class="vg-g">' + l.join('') + '</div>'; }
  function tabDo(d) {
    return GROUP.map(function (g) {
      var l = Object.keys(rule.items).filter(function (k) { var x = rule.items[k], t = x.m === 'tet' && inSea('tet'); return x.s !== 'khung' && x.s !== 'dat' && (g[0] === 'tet' ? t : x.s === g[0] && !t); });
      if (!l.length) return ''; if (g[0] === 'tet') return '<h2>' + L(g[1]) + '</h2><p class="vg-m">' + L('Chỉ bán tới {x}', { x: dm(rule.seasons.tet[1]) }) + '</p>' + grid(l.map(function (k) { return card(d, k); }));
      return '<h2>' + L(g[1]) + '</h2>' + grid(l.map(function (k) { return card(d, k); }));
    }).join('');
  }
  function left(d) { var m = Math.max(1, Math.ceil((d.ao.end - Date.now()) / 6e4)); return m > 90 ? L('{n} giờ', { n: Math.ceil(m / 60) }) : L('{n} phút', { n: m }); }
  function tabAo(d) {
    /* Vườn chưa có ao thì mời gói Ao đầu tiên, thay cho ô đào ao cùng cỡ (mua lẻ đắt hơn). Máy chủ bản cũ chưa có gói thì thôi */
    var ao = d && d.ao, dig = digging(d), pk = !ao && rule.pack, h = (pk ? '<h2>' + L('Cho người mới') + '</h2>' + grid([card(d, 'goi-ao')]) : '') + '<h2>' + L(ao ? 'Bước 1: ao của bạn' : 'Bước 1: đào ao') + '</h2>';
    if (dig) h += '<p class="vg-note">' + L('Bác thợ đang đào ao, còn {x} nữa là xong.', { x: left(d) }) + '</p>';
    h += grid(rule.ponds.filter(function (x) { return !pk || x.a !== pk.a; }).map(function (x) { return card(d, 'dao:' + x.a, ao && x.a <= ao.a ? { sub: x.a === ao.a ? '<em class="on">✓ ' + L('của bạn') + '</em>' : '<em>✓</em>' } : {}); }));
    h += '<h2>' + L('Bước 2: đổ nước') + '</h2>' + (ao && ao.w >= ao.a ? '<p class="vg-m">✓ ' + L('Ao đã có {a} m² nước.', { a: ao.w }) + '</p>' : grid([card(d, 'nuoc', ao ? {} : { sub: '<em>' + hat(rule.water) + '/m²</em>' })]));
    h += '<h2>' + L('Bước 3: thả con vật') + '</h2>';
    if (ao && ao.w) h += '<p class="vg-m">' + L('Ao rộng {a} m², còn chỗ {b} m². Đang có {n} trên {m} con.', { a: ao.w, b: ao.w - space(d), n: swim(d).length, m: rule.ponds.filter(function (y) { return y.a <= ao.w; }).pop().max }) + '</p>';
    return h + grid(['ca', 'koi', 'rua', 'vit', 'nga'].map(function (k) { return card(d, 'con:' + k); })) + '<p class="vg-m">' + L('Con vật đói chỉ buồn ngủ, không ốm và không chết.') + ' ' + L('Ao và con vật mua rồi thì không trả lại được.') + '</p>';
  }
  function tabGa(d) {
    var h = '<h2>' + L('Chuồng và bãi') + '</h2>' + grid([card(d, 'chuong'), card(d, 'bai')]) + '<h2>' + L('Con vật') + '</h2>' + grid(['ga', 'trong', 'cuu'].map(function (k) { return card(d, 'con:' + k); }).concat(count(d, 'gacon') ? [card(d, 'con:gacon', { sub: '<em>' + L('Bạn có {n} con', { n: count(d, 'gacon') }) + '</em>' })] : []));
    if (d && (d.own.indexOf('chuong') >= 0 || d.own.indexOf('bai') >= 0)) {
      var ready = d.an.some(function (a) { return a.k === 'cuu' && a.w >= rule.wool; });
      h += '<h2>' + L('Trứng và len') + '</h2>' + (d.egg || d.wool || ready ? '<div class="vg-l">' + (d.egg ? '<div><i>' + D.icon('trung') + '</i><b>' + L('{n} quả trứng', { n: d.egg }) + '</b><button class="btn sm" data-vgact="ap">' + L('Ấp một quả') + '</button></div>' : '') + (ready ? '<div><i>' + D.icon('cuu') + '</i><b>' + nm('cuu') + '</b><button class="btn sm" data-vgact="xen">' + L('Xén lông cừu') + '</button></div>' : '') + (d.wool ? '<div><i>' + D.icon('len') + '</i><b>' + L('{n} cuộn len', { n: d.wool }) + '</b>' + (d.own.indexOf('khanlen') < 0 ? '<button class="btn sm" data-vgact="dan">' + L('Đan khăn cho cây') + '</button>' : '') + '</div>' : '') + '</div>' : '<p class="vg-m">' + L('Chưa có trứng, chưa có len. Cho gà và cừu ăn mỗi ngày nhé.') + '</p>');
    }
    return h + '<p class="vg-m">' + L('Con vật đói chỉ buồn ngủ, không ốm và không chết.') + '</p>';
  }
  function tabAn(d) {
    var h = '', n = hungry(d), eat = d ? d.an.reduce(function (s, a) { return s + rule.kinds[a.k].f; }, 0) : 0;
    if (d) h += '<div class="vg-note">' + (eat ? (n ? L('{n} con chưa ăn hôm nay, đang buồn ngủ.', { n: n }) : L('Cả vườn đã ăn no hôm nay.')) + ' ' + L('Cả vườn mỗi ngày ăn {n} miếng.', { n: eat }) : L('Vườn chưa có con vật nào.')) + '<br>' + (d.free ? L('Có {n} miếng miễn phí vì hôm nay đã có việc tốt.', { n: d.free }) + ' ' : d.good ? '' : L('Làm một việc tốt hôm nay là có {n} miếng miễn phí.', { n: rule.free }) + ' ') + (d.fg ? L('Kho còn {n} miếng và {m} miếng món ngon.', { n: num(d.fd), m: num(d.fg) }) : L('Kho còn {n} miếng.', { n: num(d.fd) })) +
      (n ? '<div class="vg-bt"><button class="btn" data-vgfeed="' + esc(where()) + '">' + L('Cho cả vườn ăn') + '</button>' + (d.fg ? '<button class="btn sec" data-vgfeed="' + esc(where()) + '" data-ngon="1">' + L('Cho ăn món ngon') + '</button>' : '') + '</div>' : '') + '</div>';
    return h + '<h2>' + L('Mua thức ăn') + '</h2>' + grid(Object.keys(rule.foods).map(function (k) { return card(d, 'an:' + k, { sub: '<em>' + L('{n} miếng', { n: rule.foods[k].n }) + '</em><em class="p">' + hat(rule.foods[k].p) + '</em>' }); })) + '<p class="vg-m">' + L('Con vật đói chỉ buồn ngủ, không ốm và không chết.') + '</p>';
  }
  function tabKhung(d) { return grid(Object.keys(rule.items).filter(function (k) { return rule.items[k].s === 'khung'; }).map(function (k) { return card(d, k); })); }

  function about(d, p) {
    var a = part(p), x, s;
    if (p === 'goi-ao') { x = rule.pack; return L('Ao {a} m² đầy nước và một con cá vàng, có ngay không phải chờ đào. Mua lẻ hết {n} Hạt.', { a: x.a, n: num(x.a * (rule.dig + rule.water) + rule.kinds[x.k].p) }); }
    if (a[0] === 'dao') { x = rule.ponds.filter(function (y) { return y.a === +a[1]; })[0]; return L('Thuê thợ đào {n} giờ là xong. Thả được nhiều nhất {m} con. Nước đổ sau, thêm {w} Hạt.', { n: x.h, m: x.max, w: num((x.a - (d && d.ao ? d.ao.w : 0)) * rule.water) }); }
    if (p === 'nuoc') return d && d.ao ? L('Đổ {a} m² nước, chỉ trả một lần.', { a: d.ao.a - d.ao.w }) : '';
    if (a[0] === 'an') return L(rule.foods[a[1]].ngon ? 'Ăn món này, con vật lớn nhanh gấp đôi.' : 'Thức ăn cho cá, vịt, thiên nga, gà và cừu.');
    if (a[0] === 'con') {
      x = rule.kinds[a[1]]; s = x.m ? L('Mỗi ngày ăn {f} miếng, cần {m} m² ao.', { f: x.f, m: x.m }) : L('Mỗi ngày ăn {f} miếng.', { f: x.f });
      if (x.g) s += ' ' + L('Ăn đủ {g} ngày là lớn hẳn.', { g: x.g }); if (a[1] === 'ga') s += ' ' + L('Hai ngày được ăn thì đẻ một trứng, ấp ra gà con.'); if (a[1] === 'cuu') s += ' ' + L('Ăn đủ {n} ngày thì xén được len, đan khăn cho cây.', { n: rule.wool });
      if (d && d.an.some(function (y) { return y.k === a[1] && y.n; })) s += ' ' + L('Con lớn nhất đã ăn {n} ngày.', { n: Math.max.apply(0, d.an.filter(function (y) { return y.k === a[1]; }).map(function (y) { return y.n; })) });
      return s;
    }
    if (p === 'chuong') return L('Chuồng nuôi được {a} gà mái, {b} gà trống và gà con.', { a: rule.kinds.ga.max, b: rule.kinds.trong.max }); if (p === 'bai') return L('Bãi cỏ nuôi được {n} con cừu.', { n: rule.kinds.cuu.max });
    x = rule.items[p]; if (d && d.own.indexOf(p) >= 0) return x.s === 'con' ? L('Bạn nhỏ ngủ tới khi bạn làm một việc tốt trong ngày.') : '';
    return (x.s === 'con' ? L('Bạn nhỏ ngủ tới khi bạn làm một việc tốt trong ngày.') + ' ' : '') + L(x.s === 'khung' ? 'Mua một lần, dùng mãi. Đổi khung lúc nào cũng được.' : 'Mua một lần, dùng mãi. Trả lại được trong {n} giờ.', { n: rule.back });
  }
  function panel(d, f) {
    if (d && d.gift && !f && (!sel || rule.gifts.indexOf(sel) >= 0)) return '<div class="vg-p"><b>🎁 ' + L('Quà cho bạn') + '</b><p>' + L('Cây đã nảy mầm! Chọn một món để trang trí, không tốn Hạt.') + '</p>' + grid(rule.gifts.map(function (k) { return card(d, k, { sub: ' ' }); })) + (sel ? '<button class="btn" data-vggift' + dis() + '>' + L('Nhận món này') + '</button>' : '') + '</div>';
    if (!sel) return '<p class="vg-p vg-hint">' + L('Bấm vào một món để xem thử ngay trên vườn.') + '</p>';
    var p = sel, a = part(p), it = rule.items[p], have = it && d && d.own.indexOf(p) >= 0, h = '<div class="vg-p vg-fix"><div class="vg-ph"><b>' + esc(title(p)) + (have || a[0] === 'an' || why(d, p) ? '' : ' <small>' + L('đang xem thử') + '</small>') + '</b><button class="vg-x" data-vgsel="" aria-label="' + esc(L('Đóng')) + '">✕</button></div>', txt = about(d, p), w = why(d, p), c = price(d, p);
    if (txt) h += '<p>' + txt + '</p>';
    if (!own) return h + '<button class="btn" data-vglogin>' + L('Đăng nhập để mua') + '</button></div>';
    if (!d) return h + '</div>';
    if (have) {
      var on = d.on.indexOf(p) >= 0;
      h += '<button class="btn' + (on ? ' sec' : '') + '" data-vgwear="' + (on ? '' : 1) + '"' + dis() + '>' + L(it.s === 'khung' ? (on ? 'Bỏ khung' : 'Dùng khung này') : on ? 'Cất vào kho' : 'Bày ra') + '</button>';
      if (d.back.indexOf(p) >= 0) h += '<button class="lnk" data-vgback' + dis() + '>' + L('Trả lại, nhận lại đủ {n} Hạt', { n: num(c) }) + '</button>';
      return h + '</div>';
    }
    if (a[0] === 'con' && rule.kinds[a[1]].no) w = ' ';
    if (w) h += w === ' ' ? '' : '<p class="vg-w">' + w + '</p>' + (a[0] === 'an' ? '<button class="btn" data-vgtab="ao">' + L('Tới ao cá') + '</button>' : '');
    else if (d.pot && d.pot.p === p || pay) h += pot(d, p, c);
    else {
      if (c > d.gold) h += '<p class="vg-w">' + L('Còn thiếu {n} Hạt. Có thêm Hạt bằng cách:', { n: num(c - d.gold) }) + '</p><div class="vg-kiem"><button data-vgmore="give"><i>🎁</i>' + L('Cho một món') + '</button><button data-vgmore="moi"><i>👋</i>' + L('Mời bạn mới') + '</button>' + (gameUp() ? '<button data-vgmore="game"><i>🎮</i>' + L('Chơi game') + '</button>' : '') + '</div>'; else h += '<button class="btn" data-vgbuy' + dis() + '>' + L(f ? 'Mua cho cả gia đình, {n} Hạt' : a[0] === 'con' ? (rule.kinds[a[1]].at ? 'Đón về {n} Hạt' : 'Thả {n} Hạt') : 'Mua {n} Hạt', { n: num(c) }) + '</button>';
      if (f && !d.pot && c >= 50) h += '<button class="btn sec" data-vgpot>' + L('Góp chung với cả gia đình') + '</button>';
    }
    if (a[0] === 'con' && count(d, a[1])) h += '<button class="lnk" data-vgfree' + dis() + '>' + L(sure === p ? 'Bấm lần nữa để thả đi. Không nhận lại Hạt.' : 'Thả một con về thiên nhiên') + '</button>';
    return h + '</div>';
  }
  /* App mở bên trong game thì khép app lại là về sảnh game */
  function gameUp() { try { return window.parent !== window && window.parent.document.querySelector('#yk-full [data-ykclose]'); } catch (e) { return null; } }
  function dis() { return busy ? ' disabled' : ''; }
  function pot(d, p, c) {
    var s = d.pot ? potSum(d) : 0, r = c - s, l = [20, 50, 100, 200].filter(function (n) { return n < r && n <= d.gold; }); if (r <= d.gold) l.push(r);
    return '<p>' + L('Cả gia đình đã góp {a} trên {b} Hạt', { a: num(s), b: num(c) }) + '. ' + L('Đủ Hạt là món đồ về vườn ngay.') + '</p><i class="vg-br"><u style="width:' + Math.round(s / c * 100) + '%"></u></i><div class="vg-ch">' + l.map(function (n) { return '<button data-vgchip="' + n + '"' + dis() + '>' + L(n === r ? 'Góp nốt {n}' : 'Góp {n}', { n: num(n) }) + '</button>'; }).join('') + '</div>' + (d.pot ? '<button class="lnk" data-vgunpot' + dis() + '>' + L('Thôi góp, trả Hạt cho mọi người') + '</button>' : '');
  }
  Y.V.vuon = function () {
    var f = where(), c, d; if (Y.arg === 'f' && f === '-') return '<h1 class="ct-h1">' + L('Vườn gia đình') + '</h1><p>' + L('Bạn chưa có nhóm gia đình. Mở mục Gia đình và gieo Cây Gia Đình trước nhé.') + '</p><button class="btn" data-go="famstart">' + L('Mở mục Gia đình') + '</button>';
    c = cell(f); d = c.d; setTimeout(function () { load(f); }, 0);
    var h = '<div class="vg-top"><h1 class="ct-h1">' + L(f ? 'Vườn gia đình' : 'Vườn của tôi') + '</h1>' + (d ? '<span class="vg-gold">🌱 ' + hat(d.gold) + '</span>' : '') + '</div>';
    if (!rule || (own && !d)) return h + '<p class="ct-lead">' + L(err ? 'Chưa tải được cửa hàng.' : 'Đang tải…') + '</p>' + (err ? '<button class="btn" data-vgre>' + L('Thử lại') + '</button>' : '');
    var o = preview(d), view = f ? CAY.view(o) : CAYTOI.view(o);
    h += '<div class="vg-st">' + stage('shop' + f, view, o) + '</div>' + (d && d.pot && d.pot.p !== sel ? '<button class="vg-gift" data-vgsel="' + d.pot.p + '"><i>' + D.icon(iconOf(d.pot.p)) + '</i><span><b>' + esc(L('Cả gia đình đang góp mua {x}', { x: title(d.pot.p) })) + '</b>' + L('Cả gia đình đã góp {a} trên {b} Hạt', { a: num(potSum(d)), b: num(price(d, d.pot.p)) }) + '</span></button>' : '') + panel(d, f);
    h += '<div class="vg-tabs" role="tablist">' + TABS.map(function (t) { return '<button role="tab" aria-selected="' + (tab === t[0]) + '" data-vgtab="' + t[0] + '">' + L(t[1]) + '</button>'; }).join('') + '</div>';
    return h + '<div class="vg-list' + (sel ? ' pad' : '') + '">' + { do: tabDo, ao: tabAo, ga: tabGa, an: tabAn, khung: tabKhung }[tab](d) + '</div><p class="vg-m">' + L('Cây không mua được bằng Hạt, cây chỉ lớn nhờ việc tốt.') + '</p>';
  };

  /* ------------------------------------------------------------ bấm */
  function side() { return tab === 'ao' ? 1 : tab === 'ga' ? 0 : tab === 'an' ? null : .5; }
  /* Đang xem thử ao, con vật thì kéo khung nhìn tới đúng chỗ đó */
  function look(p) { if (p != null) setTimeout(function () { var e = $('.vg-st .vg-sc'); if (e && e.scrollWidth > e.clientWidth) slide(e, p); }, 0); } /* sau khi settle() đặt lại chỗ cũ */
  function wallet() { try { X.topWin().nvdWallet(); } catch (e) {} }
  function opId() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12); }
  async function send(f, path, b, ok) {
    if (busy) return; busy = true; if (Y.view === 'vuon') redraw(); var u = own, r = null;
    try { r = await A.post('/garden/' + path, Object.assign(f ? { fid: f } : {}, b)); if (u === me()) take(f, r); }
    catch (e) { Y.toast(e.status ? L('Chưa làm được: {x}', { x: L(e.message) }) : L('Mất mạng, bạn thử lại nhé. Hạt không bị trừ hai lần.')); if (e.status) { ops = {}; cell(f).at = 0; load(f, true); } }
    busy = false; if (r) { ops = {}; ok && ok(r); } if (Y.view === 'vuon') redraw(); else tell(f); return r;
  }
  function buy(f, p, n) {
    var k = f + p + (n || ''), op = ops[k] || (ops[k] = opId()), a = part(p), b = { p: p, op: op }; if (n) b.n = n;
    return send(f, 'buy', b, function (r) {
      wallet(); if (n && r.pot) return Y.toast(L('Đã góp {n} Hạt. Cảm ơn bạn!', { n: num(n) }));
      pay = false; if (a[0] === 'dao' || p === 'nuoc' || p === 'goi-ao') sel = '';
      Y.toast(p === 'goi-ao' && !n ? L('Ao đầu tiên đã xong, cá vàng đang bơi.') : n ? L('Đủ Hạt rồi! {x} đã về vườn gia đình.', { x: title(p) }) : a[0] === 'dao' ? L('Bác thợ đang đào ao, còn {x} nữa là xong.', { x: left(r) }) : a[0] === 'an' ? L('Đã thêm {n} miếng vào kho.', { n: rule.foods[a[1]].n }) : p === 'nuoc' ? L('Ao đã có {a} m² nước.', { a: r.ao.w }) : rule.items[p] && r.on.indexOf(p) < 0 ? L('{x} đã nằm trong kho. Cất bớt một món rồi bày ra nhé.', { x: title(p) }) : L('{x} đã về vườn của bạn.', { x: title(p) }));
    });
  }
  /* Mở cửa hàng: bắt đầu từ mục đầu, không giữ món đang xem của lần trước hay của vườn kia */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-go="vuon"]'); if (b) { sel = ''; tab = 'do'; pay = false; sure = ''; } }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-vgsel],[data-vgtab],[data-vgmore],[data-vgto],[data-vgbuy],[data-vgpot],[data-vgchip],[data-vgunpot],[data-vgwear],[data-vgback],[data-vggift],[data-vgfree],[data-vgfeed],[data-vgact],[data-vglogin],[data-vgre]'); if (!b) return;
    var s = b.dataset, f = where(), d = cell(f).d, p = sel;
    if ('vgto' in s) { var e2 = b.closest('.vg-view').querySelector('.vg-sc'), to = s.vgto === 'l' ? 0 : 1; return slide(e2, Math.abs(e2.scrollLeft - at(e2, to)) < 8 ? .5 : to); } /* đang ở đó rồi thì về lại cây */
    if ('vgsel' in s) {
      sel = s.vgsel === sel ? '' : s.vgsel; pay = false; sure = ''; if (sel) { var a = part(sel); if (s.go) tab = a[0] === 'dao' || sel === 'goi-ao' || sel === 'nuoc' || a[0] === 'con' && rule.kinds[a[1]].m ? 'ao' : 'do'; }
      if (Y.view !== 'vuon') return; redraw(); if (sel) look(side()); return;
    }
    if ('vgmore' in s) { if (s.vgmore === 'give') return CHONHAN.form('give', 'item'); if (s.vgmore === 'moi') return X.open('refer'); var g = gameUp(); return g && g.click(); }
    if ('vgtab' in s) { tab = s.vgtab; sel = ''; pay = false; sure = ''; redraw(); look(side()); return; }
    if ('vglogin' in s) return X.needLogin(L('Đăng nhập để có khu vườn của bạn. Chỉ mất một phút.'));
    if ('vgre' in s) { cell(f).at = 0; return load(f, true); }
    if ('vgpot' in s) { pay = true; return redraw(); }
    if (busy || !own) return;
    if ('vgfeed' in s) return send(s.vgfeed, 'feed', s.ngon ? { ngon: true } : {}, function (r) { var x = r.did; Y.toast(L('Đã cho {n} con ăn.', { n: x.fed }) + (x.eggs ? ' ' + L('Có thêm {n} quả trứng!', { n: x.eggs }) : '') + (x.wait ? ' ' + L('Còn {n} con chưa no, bạn mua thêm thức ăn nhé.', { n: x.wait }) : '')); });
    if ('vgact' in s) return send(f, 'act', { k: s.vgact }, function () { Y.toast(L({ ap: 'Gà con đã nở!', xen: 'Đã xén xong, có len rồi.', dan: 'Khăn đã đan xong, nằm trong kho.' }[s.vgact])); });
    if (!p) return;
    if ('vgbuy' in s) return buy(f, p);
    if ('vgchip' in s) return buy(f, p, +s.vgchip);
    if ('vgunpot' in s) return send(f, 'unpot', {}, function () { pay = false; wallet(); Y.toast(L('Đã trả Hạt lại cho mọi người.')); });
    if ('vgwear' in s) return send(f, 'wear', { p: p, on: !!s.vgwear });
    if ('vgback' in s) return send(f, 'back', { p: p }, function () { sel = ''; wallet(); Y.toast(L('Đã trả lại, Hạt đã về ví.')); });
    if ('vggift' in s) return send('', 'gift', { p: p }, function () { Y.toast(L('{x} đã về vườn của bạn.', { x: title(p) })); });
    if ('vgfree' in s) {
      if (sure !== p) { sure = p; return redraw(); } sure = '';
      var l = d.an.filter(function (x) { return x.k === part(p)[1]; }).sort(function (x, z) { return x.n - z.n; })[0]; /* thả con nhỏ nhất */
      return l && send(f, 'act', { k: 'tha', i: l.i }, function () { Y.toast(L('Đã thả về thiên nhiên.')); });
    }
  });
  window.VUON = { of: of, bar: bar, stage: stage, load: load, sig: function (f) { return JSON.stringify(of(f)); }, frame: function (f, px) { return D.frame(D.frameOf(of(f)), px); } };
  document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="vuon.css">');
})();
