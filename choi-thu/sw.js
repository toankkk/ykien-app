/* Service worker cho app Nhanh và Đúng (Nhanh và Đúng 2026).
   Trang (HTML, JS) và questions.json: lấy mạng trước, mất mạng thì dùng bản đã lưu, nên sửa game trên GitHub là app tự nhận bản mới.
   Ảnh, icon: lấy bản đã lưu trước cho nhanh. Đổi số phiên bản dưới đây khi đổi nhiều ảnh. */
const CACHE = 'nvd-app-v91';
const CORE = [
  './', './index.html', './questions.json', './ykien/index.html', './manifest.webmanifest', './mxh-api.js', './khao-sat.js', './mau-cu.js', './ykien/mxh.js', './ykien/mxh.css', './ykien/gia-pha.js', './ykien/gia-dinh-chung.js', './ykien/hop-thu.js', './ykien/nut-trong.js', './socket.io.min.js', './nhom.js', './chieu-man.js', './cua-hang-game.js', './cua-hang-game.css', './hoi-dap.js', './nhom.css', './man-hinh.css', './nen.js', './ngon-ngu.js', './ngon-ngu-en.js', './questions-en.json', './img/logo-en.webp', './img/logo-text-en.webp', './icon.js', './tien-ich.js', './ky-hieu.js',
  './app-icon/logo.svg', './app-icon/icon-192.png', './app-icon/icon-512.png', './app-icon/apple-touch-icon.png',
   "img/ans-blue.webp",  "img/ans-green.webp",  "img/av-earth.webp",  "img/av-galaxy.webp",  "img/av-normal.webp",  "img/av-sun.webp",  "img/av-universe.webp",  "img/avatar-empty.webp",  "img/bg-game.webp",  "img/bg-home.webp",  "img/bg-load.webp",  "img/booster-count.webp",  "img/btn-advanced.webp",  "img/btn-chat.webp",  "img/btn-gold.webp",  "img/btn-green-slant.webp",  "img/btn-green.webp",  "img/btn-lientiep.webp",  "img/btn-rank.webp",  "img/btn-round.webp",  "img/btn-square.webp",  "img/btn-team.webp",  "img/btn-yellow.webp",  "img/camera.webp",  "img/checkbox.webp",  "img/close.webp",  "img/crown.webp",  "img/decor.webp",  "img/desavatar.webp",  "img/fail.webp",  "img/gold.webp",  "img/heart.webp",  "img/hex-blue.webp",  "img/hex-red.webp",  "img/i5050.webp",  "img/ico-chat.webp",  "img/ico-event.webp",  "img/ico-rank-big.webp",  "img/ico-rank.webp",  "img/ico-shop.webp",  "img/ico-user.webp",  "img/ico-vip.webp",  "img/isave.webp",  "img/lock.webp",  "img/logo-home.webp",  "img/logo-text.webp",  "img/logo.webp",  "img/namebar.webp",  "img/notice.webp",  "img/ok.webp",  "img/pbar-fill.webp",  "img/pbar-frame.webp",  "img/popup-head.webp",  "img/popup.webp",  "img/qframe.webp",  "img/quantity.webp",  "img/r1.webp",  "img/r2.webp",  "img/r3.webp",  "img/rank-base.webp",  "img/rank-title.webp",  "img/rn.webp",  "img/row-blue.webp",  "img/row-vip.webp",  "img/score.webp",  "img/scorebox.webp",  "img/scroll.webp",  "img/setting.webp",  "img/star.webp",  "img/status.webp",  "img/tab-green.webp",  "img/tab-normal.webp",  "img/tab-off.webp",  "img/tab-player.webp",  "img/tab-top.webp",  "img/tabc.webp",  "img/tabl.webp",  "img/tabr.webp",  "img/time.webp",  "img/topbar.webp",  "img/txt-lientiep.webp",
  './ykien/vuon-ve.js', './ykien/vuon.js', './ykien/vuon.css', './ykien/mon-an.js', './ykien/noi-o.js', './ykien/an-gi.js', './ykien/cho-nhan.js', './ykien/ship.js', './ykien/suy-nghi-cau.js', './ykien/suy-nghi.js', './ykien/hom-nay.js', './ykien/luu.js', './ykien/tien.js', './ykien/tien.css', './ykien/quy.js', './ykien/quy.css', './ykien/tin-tuc.js', './ykien/dong-tin.js', './ykien/giao-dien.css', './ykien/phong-cach.js', './ykien/phong-cach.css', './ykien/nha-dau-nha.js', './ykien/nha-dau-nha.css', './ykien/khung-game.js', './ykien/khung-game.css', './ykien/giao-viec.js', './ykien/cong-viec.js', './ykien/cong-viec.css', './ykien/uoc-mo.js', './ykien/cay-ve.js', './ykien/cay.js', './ykien/cay.css', './ykien/cay-toi-ve.js', './ykien/cay-toi.js', './ykien/cay-toi.css', './ykien/nhiem-vu.js', './ykien/trai-dat.js', './ykien/trai-dat-ve.js', './ykien/trai-dat.css',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nvd-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !isFont) return; // máy chủ khác (Firebase, AI...) đi thẳng mạng
  const fresh = req.mode === 'navigate' || /\.(html|json|webmanifest|js|css)$/.test(url.pathname) || url.pathname.endsWith('/');
  if (same && fresh) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; })
      .catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  })));
});

/* Thông báo đẩy của mạng xã hội Zoyume (người thân cảm ơn, bình luận, nhắn tin) */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Zoyume', {
    body: d.body || '', tag: d.tag || 'ykien', renotify: true, icon: 'app-icon/icon-192.png', badge: 'app-icon/icon-192.png',
    data: { go: d.go || (String(d.tag || '').startsWith('msg') ? 'msgs' : 'notifs') } // go: mở chỗ nào, xem goPush trong ykien/mxh.js
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const go = (e.notification.data && e.notification.data.go) || 'notifs';
  const url = new URL('./index.html?mxh=' + encodeURIComponent(go), self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    // App đang mở: đưa lên trước và mở đúng chỗ, không tải lại trang (tải lại là mất ván game đang chơi)
    const c = cs.find(x => x.frameType === 'top-level' && x.url.startsWith(self.registration.scope));
    if (!c) return clients.openWindow(url);
    c.postMessage({ mxhGo: go });
    return c.focus().catch(() => {});
  }));
});
