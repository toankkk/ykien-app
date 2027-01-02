/* Chỉ để nhận thông báo "có báo cáo mới" cho trang Duyệt bài. Không lưu trang, không đụng tới app Zoyume. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (_) { /* gói lạ: vẫn phải hiện một thông báo */ }
  e.waitUntil(self.registration.showNotification(d.title || 'Duyệt bài Zoyume', { body: d.body || 'Có báo cáo mới chờ bạn xem.', tag: d.tag || 'duyet-bai', renotify: true, icon: '../choi-thu/app-icon/icon-192.png', badge: '../choi-thu/app-icon/icon-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(cs => {
    if (!cs[0]) return clients.openWindow(self.registration.scope);
    cs[0].postMessage('mo');
    return cs[0].focus().catch(() => {});
  }));
});
