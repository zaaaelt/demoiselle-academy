// Service worker minimal : rend l'app installable sur téléphone. Les données viennent toujours du réseau.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
