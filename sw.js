const offlineCache = 'jeedex-install-v1';
const offlinePage = new URL('offline.html', self.registration.scope).href;

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(offlineCache);
        await cache.add(offlinePage);
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
    if (event.request.mode !== 'navigate' || event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;
    event.respondWith(fetch(event.request).catch(async () => {
        return (await caches.match(offlinePage)) || Response.error();
    }));
});

self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil((async () => {
        const clients = await self.clients.matchAll({type:'window',includeUncontrolled:true});
        const existing = clients.find(client => new URL(client.url).origin === self.location.origin);
        if (existing) return existing.focus();
        return self.clients.openWindow(new URL('./#home', self.registration.scope).href);
    })());
});
