// The app always runs from one complete saved version, so old and new files can never mix.
// Made by make-sw.py: FILES holds the fingerprint of every file. An update is used only when all of them match;
// otherwise the phone keeps its current version and tries again the next time the app opens.
// Other apps can live on the same web address, so only touch caches starting with PREFIX.
const PREFIX = 'spending-en-', VERSION = '3de3b8c404', SHELL = PREFIX + VERSION;
const FILES = {
  './': 'f790adf2dc917464caa6fde4c32a29a470ee1edb3c2bdc2e518d758f65e6a66d',
  'app.css': '9eef172e129c250f72b6bcf005b1b8941efd20db11963ffa1b584bac91d0b57e',
  'app.js': '257127699e7006b55bcb2729b601df9ec0c40354a0c9696857d95006ff523c87',
  'core.js': '93cf9cf68406cb77c4175f9e6ede668096f7c6a3fda5e6bb7b291c50e90405b8',
  'lang.js': '764f86062ac2078eb49a23ffb03be1aca1dad851705c407a6410c5b22b3dab01',
  'icons.js': 'd97c1046b3f591c56537e86b89c011aa3d14e4e08b9c2c5c9c01902d9aed0f3b',
  'icon-180.png': '098d3217d94e790253d25fc22e220eb85dda6aed9297806f2ca55e162ed588bd',
  'icon-192.png': '1a2f881c0fcd3907402f8fe096102942f472c114ee5b5af3b47e11e74ce62e00',
  'icon-512.png': 'a021763b1152309846dcb6585cf11ff307169cb7e99cac9a46e66e05c38c84da',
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
