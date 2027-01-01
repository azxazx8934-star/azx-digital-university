/* AZX DIGITAL UNIVERSITY — service worker (hors ligne).
 * - Pages : réseau d'abord (pour recevoir les nouveaux cours), cache en secours hors ligne.
 * - Fichiers statiques Next (_next/static) : cache d'abord (ils ont un nom unique par version).
 * - /api/* : jamais mis en cache ici (données privées ou dynamiques).
 */
const VERSION = "azx-v2";
const PAGES = `${VERSION}-pages`;
const STATIC = `${VERSION}-static`;
const OFFLINE_URLS = ["/", "/cours", "/cours/ordinateur-internet", "/wasm/azx_labo.wasm", "/programme", "/formation", "/cursus", "/carnet", "/ressources", "/actualites", "/parametres"];

/** Enregistre une page ET les fichiers (scripts, styles) dont elle a besoin pour marcher hors ligne. */
async function savePage(url) {
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) return;
  const pages = await caches.open(PAGES);
  const isHtml = (res.headers.get("Content-Type") || "").includes("text/html");
  await pages.put(url, res.clone());
  if (!isHtml) return;
  const files = new Set((await res.text()).match(/\/_next\/static\/[^"'\\\s)]+\.(?:js|css|woff2)/g) || []);
  const cache = await caches.open(STATIC);
  await Promise.all([...files].map(async (f) => (await cache.match(f)) || cache.add(f).catch(() => {})));
  // Les polices sont nommées dans les styles : sans elles, l'écriture change hors ligne.
  for (const css of [...files].filter((f) => f.endsWith(".css"))) {
    const text = await (await cache.match(css))?.text();
    const fonts = new Set((text || "").match(/[^("'/]+\.woff2/g) || []);
    await Promise.all([...fonts].map(async (n) => (await cache.match(`/_next/static/media/${n}`)) || cache.add(`/_next/static/media/${n}`).catch(() => {})));
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    Promise.all(OFFLINE_URLS.map((u) => savePage(u).catch(() => {}))).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "CACHE_URLS" && Array.isArray(event.data.urls)) {
    event.waitUntil(
      (async () => {
        let done = 0;
        for (const url of event.data.urls) {
          try {
            await savePage(url);
          } catch (e) {}
          done++;
          if (event.source) event.source.postMessage({ type: "CACHE_PROGRESS", done, total: event.data.urls.length });
        }
      })(),
    );
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(STATIC).then((c) => c.put(req, copy));
            return res;
          }),
      ),
    );
    return;
  }

  // Pages et données de navigation Next (RSC) : réseau d'abord, cache en secours.
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(PAGES).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreVary: true }).then(
          (hit) =>
            hit ||
            (req.mode === "navigate"
              ? caches.match("/")
              : new Response("Hors ligne", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } })),
        ),
      ),
  );
});
