// The app always runs from one complete saved version, so old and new files can never mix.
// Made by make-sw.py: FILES holds the fingerprint of every file. An update is used only when all of them match;
// otherwise the phone keeps its current version and tries again the next time the app opens.
// Other apps can live on the same web address, so only touch caches starting with PREFIX.
const PREFIX = 'spending-en-', VERSION = '3940854b59', SHELL = PREFIX + VERSION;
const FILES = {
  './': 'f790adf2dc917464caa6fde4c32a29a470ee1edb3c2bdc2e518d758f65e6a66d',
  'app.css': 'b25759628b7c64c90c8f69b40aa5a3f3ae6bd00636d25088a8a7d007593ae27a',
  'app.js': 'cb0af25dbd4c15e402bf1a90e5aa40fd92e78e85cdc3dd5a4eb36c984bebc853',
  'core.js': 'c5b7cea952cb702d71eadd9312e87fb1bc3b712dfdbefc406dc822101d4a2dcc',
  'lang.js': 'ce157f32c55bc3b73bb41429168554632db6f76e7749fb8a170b6a6354ef79e7',
  'icons.js': 'd291e2fffecd4d05649c269623ee760eb4d0e5f634b6c1d63707ca2838868435',
  'icon-180.png': '874020ce9dc9d9ee55b911a96df77c38a7267d9dad90d12e1c42559dcb420832',
  'icon-192.png': '94bb7df35c843cb38903aad1b7a43416bdece940da6bdb56727ca95f83969424',
  'icon-512.png': '8d3147724a629bcc1401390460fa89ce1d2f8196e3ffc7c49ce4d8a12f36bbba',
  'manifest.webmanifest': 'f0a2d99530b0e286b0d520b305488e9348e7c5af1842fee600601105e722a144',
};
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
async function fetched([path, hash]) {
  const r = await fetch(new Request(path, { cache: 'reload' }));
  if (!r.ok || hex(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer())) !== hash) throw new Error('Incomplete update: ' + path);
  return [path, r];
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const all = await Promise.all(Object.entries(FILES).map(fetched));
  const cache = await caches.open(SHELL);
  await Promise.all(all.map(([path, r]) => cache.put(path, r)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== SHELL) await caches.delete(k);
  await self.clients.claim();
})()));
async function shell(req) {
  const cache = await caches.open(SHELL);
  return await cache.match(req.mode === 'navigate' ? './' : req, { ignoreSearch: true }) || fetch(req);
}
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && e.request.url.startsWith(self.registration.scope)) e.respondWith(shell(e.request));
});
