// Service worker: menyimpan seluruh aset aplikasi (kode, MapLibre, data peta)
// agar game bisa dibuka tanpa internet setelah kunjungan pertama (ADR-0010).
// Daftar aset dan versi diisi otomatis oleh scripts/build-client.mjs.
//
// Audit F1: aset diunduh dengan cache: 'reload' agar cache HTTP browser (misalnya
// GitHub Pages: max-age=600) tidak memasukkan file versi lama ke cache versi baru,
// dan respons hanya diambil dari cache versi aktif.
// Save pemain ada di IndexedDB, bukan di cache ini: pembaruan tidak menyentuh save.
const VERSION = 'cc53abecddd8';
const ASSETS = ["./","./ATTRIBUTION.md","./LICENSE-fflate.txt","./LICENSE-maplibre-gl.txt","./LICENSE-pmtiles.txt","./build-info.json","./data/countries-50m.geojson","./data/countries-50m.manifest.json","./index.html","./main.js","./maplibre-gl-worker.mjs","./maplibre-gl.css","./sim.worker.js"];
// Awalan cache per kanal: "pe-assets-" (stabil) atau "pe-uji-assets-" (build uji).
// Pembersihan cache lama hanya menyentuh awalan kanal sendiri.
const PREFIX = 'pe-uji-assets-';
const CACHE = `${PREFIX}${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // Paket peta (pack/) tidak di-cache di sini: disimpan sendiri oleh pengunduh paket di IndexedDB,
  // dengan verifikasi hash dan dukungan melanjutkan unduhan (ADR-0015).
  if (url.pathname.includes('/pack/')) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      try {
        return await fetch(req);
      } catch (err) {
        // Offline dan alamat halaman sedikit berbeda (misalnya tanpa "/" di akhir): pakai index.
        if (req.mode === 'navigate') {
          const index = await cache.match('./index.html');
          if (index) return index;
        }
        throw err;
      }
    })(),
  );
});
