/* Service worker mínimo para que la web se pueda instalar como app.
   No guarda nada en caché: todo se pide siempre a la red, así los cambios de la web llegan al momento. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
