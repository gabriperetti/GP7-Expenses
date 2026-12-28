// The app always runs from one complete saved version, so old and new files can never mix.
// Made by make-sw.py: FILES holds the fingerprint of every file. An update is used only when all of them match;
// otherwise the phone keeps its current version and tries again the next time the app opens.
// Other apps can live on the same web address, so only touch caches starting with PREFIX.
const PREFIX = 'spending-en-', VERSION = 'aba00cddde', SHELL = PREFIX + VERSION;
const FILES = {
  './': 'f790adf2dc917464caa6fde4c32a29a470ee1edb3c2bdc2e518d758f65e6a66d',
  'app.css': '9cb3e0c4c2dbd88518ebf1893671f1a53aa82d4f75ae53eaba1af3af232490c1',
  'app.js': '7a0257e9b300225f47f2f0654f2815ad79e9ee0893aca77c44170d387ad3a71c',
  'core.js': '6fc5728f3848105b6c58a7bda692841d8cf22833c3a6b23da3086e7190be9d4e',
  'lang.js': 'bdb9d53672eb7d52eb5d1a25c523460e6a0d812bc4032801bed5401433e63efb',
  'icons.js': '56475a191c9c6a703e7e093715a637fd3d69fdc704a08f268aadcc39d33cbf08',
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
