// FantaNBA: riceve le notifiche e, al tocco, apre l'app sulla scheda giusta. Non conserva pagine in memoria.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.titolo || 'FantaNBA', {
    body: d.testo || '', icon: 'icon-192.png?v=2', tag: d.tag || undefined, data: { vai: d.vai || '' },
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const vai = (e.notification.data && e.notification.data.vai) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(lista => {
    const aperta = lista.find(c => c.url.startsWith(self.registration.scope));
    if (aperta) {
      if (vai) aperta.postMessage({ fantaVai: vai });
      return aperta.focus();
    }
    return self.clients.openWindow(self.registration.scope + (vai ? '?vai=' + encodeURIComponent(vai) : ''));
  }));
});
