/* Minimal service worker for PWA installation and lifecycle only.
   The app intentionally fetches Quran text live and does not cache scripture. */
self.addEventListener('install', event => {
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
