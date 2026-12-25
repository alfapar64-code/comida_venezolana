const CACHE_PREFIX = "recetario-venezuela-";
const CACHE_NAME = "recetario-venezuela-v3";

const ARCHIVOS_BASE = [
  "./",
  "./index.html",
  "./lista.html",
  "./receta.html",
  "./recetas-datos.js",
  "./buscador-datos.js",
  "./seguridad.js",
  "./guardia.js",
  "./manifest.json",
  "./logo.jpg?v=2",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        ARCHIVOS_BASE.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => null)
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Nunca interceptar Firebase, Firestore, Google APIs ni orígenes externos
  if (url.origin !== self.location.origin) return;

  // Nunca cachear panel admin ni dispensador de pruebas
  if (url.pathname.endsWith("/admin.html") || url.pathname.endsWith("/prueba.html")) {
    return;
  }

  // No interceptar peticiones Range ni archivos multimedia de audio/video (necesario para Safari/iOS y evitar cachear videos)
  if (req.headers.has("range") || url.pathname.endsWith(".mp3") || url.pathname.endsWith(".mp4")) {
    return;
  }

  // Network-first para documentos HTML y scripts JS (actualizaciones inmediatas con respaldo offline)
  const esDocumentoOScript =
    req.mode === "navigate" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".json");

  if (esDocumentoOScript) {
    event.respondWith(
      fetch(req.url, { cache: "no-cache" })
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copia = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copia));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  // Cache-first con respaldo de red para imágenes y recursos estáticos
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copia = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copia));
        }
        return res;
      });
    })
  );
});
