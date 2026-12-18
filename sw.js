const CACHE_NAME = 'glp1-brasil-v7';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-72.png',
  './icons/icon-96.png',
  './icons/icon-128.png',
  './icons/icon-144.png',
  './icons/icon-152.png',
  './icons/icon-192.png',
  './icons/icon-384.png',
  './icons/icon-512.png'
];

// Install - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Caching static assets');
      return cache.addAll(STATIC_ASSETS.map(url => new Request(url, {cache: 'reload'})));
    }).then(() => self.skipWaiting())
  );
});

// Activate - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch - network first for HTML, cache first for static assets
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip chrome-extension, data:, etc.
  if (!url.protocol.startsWith('http')) return;

  // HTML pages - network first, fallback to cache
  if (request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(networkFirst(request));
    return;
  }

  // Static assets - cache first, fallback to network
  if (STATIC_ASSETS.some(asset => url.pathname.endsWith(asset.replace('/', '')))) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Default - network first
  event.respondWith(networkFirst(request));
});

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;
    // Offline fallback for HTML
    if (request.headers.get('accept')?.includes('text/html')) {
      return caches.match('./index.html');
    }
    throw error;
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    throw error;
  }
}

// Background sync for future enhancements
self.addEventListener('sync', (event) => {
  if (event.tag === 'backup-sync') {
    event.waitUntil(doBackgroundBackup());
  }
});

async function doBackgroundBackup() {
  // Future: sync data to cloud if user enables
  console.log('[SW] Background sync triggered');
}

// Push notifications for dose reminders
self.addEventListener('push', (event) => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body || 'Hora da sua dose!',
    icon: './icons/icon-192.png',
    badge: './icons/icon-72.png',
    vibrate: [200, 100, 200],
    tag: 'dose-reminder',
    requireInteraction: true,
    actions: [
      { action: 'done', title: '✅ Já apliquei' },
      { action: 'snooze', title: '⏰ Lembrar em 1h' }
    ],
    data: { url: '/?tab=calendario' }
  };

  event.waitUntil(
    self.registration.showNotification(data.title || 'GLP-1 Brasil', options)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'done') {
    // Mark dose as done - would need to communicate with app
    event.waitUntil(
      self.clients.matchAll({ type: 'window' }).then(clients => {
        clients.forEach(client => client.postMessage({ type: 'DOSE_DONE' }));
      })
    );
  } else if (event.action === 'snooze') {
    // Schedule another notification in 1 hour
    setTimeout(() => {
      self.registration.showNotification('GLP-1 Brasil', {
        body: 'Lembrete: hora da dose (adiado 1h)',
        icon: './icons/icon-192.png',
        tag: 'dose-reminder-snooze'
      });
    }, 60 * 60 * 1000);
  } else {
    // Default click - open app
    event.waitUntil(
      self.clients.matchAll({ type: 'window' }).then(clients => {
        if (clients.length > 0) {
          clients[0].focus();
          clients[0].postMessage({ type: 'OPEN_TAB', tab: 'calendario' });
        } else {
          self.clients.openWindow('./?tab=calendario');
        }
      })
    );
  }
});

// Periodic background sync (if supported)
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'dose-check') {
    event.waitUntil(checkUpcomingDoses());
  }
});

async function checkUpcomingDoses() {
  // Future: check IndexedDB via client and show notifications
  console.log('[SW] Periodic dose check');
}