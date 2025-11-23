// Service Worker for Chama Wallet PWA
const CACHE_NAME = 'chama-wallet-v2.0.0';
const STATIC_CACHE = CACHE_NAME + '-static';
const DYNAMIC_CACHE = CACHE_NAME + '-dynamic';

// Assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/favicon.ico',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  // Add critical CSS and JS files that we know will exist
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker...');
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      console.log('[SW] Caching static assets...');
      return cache.addAll(STATIC_ASSETS);
    })
  );
  // Force activation
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith('chama-wallet-') && cacheName !== CACHE_NAME)
          .map((cacheName) => {
            console.log('[SW] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          })
      );
    })
  );
  // Take control of all clients immediately
  self.clients.claim();
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip cross-origin requests
  if (url.origin !== location.origin) {
    return;
  }

  // Handle different request types
  if (request.destination === 'document') {
    // HTML pages - Network first, cache fallback
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Cache successful responses
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(DYNAMIC_CACHE).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // Offline fallback
          return caches.match(request).then((cachedResponse) => {
            return cachedResponse || caches.match('/'); // Fallback to homepage
          });
        })
    );
  } else if (request.destination === 'image' || request.destination === 'style' || request.destination === 'script') {
    // Static assets - Cache first, network fallback
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        return cachedResponse || fetch(request).then((response) => {
          // Cache successful responses
          if (response.status === 200 && response.type === 'basic') {
            const responseClone = response.clone();
            caches.open(DYNAMIC_CACHE).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        });
      })
    );
  } else if (request.url.includes('/api/')) {
    // API requests - Network only (don't cache API calls)
    event.respondWith(fetch(request));
  } else {
    // Other requests - Network first, cache fallback
    event.respondWith(
      fetch(request).catch(() => {
        return caches.match(request);
      })
    );
  }
});

// Background sync for offline actions (if supported)
if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
  self.addEventListener('sync', (event) => {
    if (event.tag === 'background-sync') {
      event.waitUntil(doBackgroundSync());
    }
  });
}

// Handle push notifications
self.addEventListener('push', (event) => {
  let data = {};

  if (event.data) {
    data = event.data.json();
  }

  const options = {
    body: data.body || 'New notification from Chama Wallet',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: data.primaryKey || 0,
    },
    actions: [
      {
        action: 'explore',
        title: 'View Details',
      },
      {
        action: 'close',
        title: 'Close',
      },
    ],
  };

  event.waitUntil(self.registration.showNotification(data.title || 'Chama Wallet', options));
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/dashboard')
    );
  } else {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Background sync handler
async function doBackgroundSync() {
  console.log('[SW] Performing background sync...');
  try {
    // Check for pending offline actions
    const cache = await caches.open('offline-actions');
    const requests = await cache.keys();

    if (requests.length > 0) {
      console.log('[SW] Found', requests.length, 'offline actions to sync');

      // Try to sync each pending request
      for (const request of requests) {
        try {
          await fetch(request);
          await cache.delete(request);
          console.log('[SW] Successfully synced offline action');
        } catch (error) {
          console.error('[SW] Failed to sync offline action:', error);
        }
      }
    }
  } catch (error) {
    console.error('[SW] Background sync failed:', error);
  }
}

// Periodic cleanup (run every hour)
setInterval(() => {
  cleanupOldCaches();
}, 60 * 60 * 1000);

// Clean up old dynamic cache entries
async function cleanupOldCaches() {
  const cache = await caches.open(DYNAMIC_CACHE);
  const keys = await cache.keys();

  // Keep only the last 50 entries
  if (keys.length > 50) {
    const entriesToDelete = keys.slice(0, keys.length - 50);
    await Promise.all(entriesToDelete.map(key => cache.delete(key)));
    console.log('[SW] Cleaned up', entriesToDelete.length, 'old cache entries');
  }
}
