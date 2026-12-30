/* AUTO-GENERATED DARIPADA src/features/mobile-app/sw-template.js OLEH scripts/build-frontend.mjs */
const BUILD_VERSION = "v20261230055028";
const SHELL_CACHE = "etutor-shell-" + BUILD_VERSION;

const CORE_SHELL_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./animations.js",
  "./config.js"
];

const OPTIONAL_SHELL_ASSETS = [
  "./favicon.svg",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      return cache.addAll(CORE_SHELL_ASSETS).then(function () {
        return Promise.allSettled(
          OPTIONAL_SHELL_ASSETS.map(function (assetUrl) {
            return cache.add(assetUrl);
          })
        );
      });
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== SHELL_CACHE) {
            return caches.delete(key);
          }
          return Promise.resolve(false);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isBypassedRequest(url) {
  const path = url.pathname || "";
  if (path.indexOf("/api") === 0 || path.indexOf("/auth/") !== -1 || path.indexOf("/v1/") === 0) {
    return true;
  }
  return false;
}

function createOfflineResponse() {
  return new Response(
    "<!DOCTYPE html><html lang=\"ms\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Luar Talian | eTutor.my</title></head><body><h1>Luar Talian</h1><p>Halaman ini tidak tersedia tanpa sambungan internet.</p></body></html>",
    {
      status: 503,
      statusText: "Service Unavailable",
      headers: { "Content-Type": "text/html; charset=utf-8" }
    }
  );
}

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (!req || req.method !== "GET") return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }
  if (url.origin !== self.location.origin || isBypassedRequest(url)) {
    return;
  }

  const isRootShellPath = url.pathname === "/" || url.pathname === "/index.html";
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (networkRes) {
        if (networkRes && networkRes.ok && networkRes.type === "basic" && isRootShellPath) {
          const copy = networkRes.clone();
          caches.open(SHELL_CACHE).then(function (cache) {
            cache.put("./index.html", copy);
          }).catch(function () {});
        }
        return networkRes;
      }).catch(function () {
        return caches.match(req).then(function (exactCached) {
          if (exactCached) return exactCached;
          if (isRootShellPath) {
            return caches.match("./index.html").then(function (indexCached) {
              return indexCached || caches.match("./");
            });
          }
          return null;
        }).then(function (resolved) {
          return resolved || createOfflineResponse();
        });
      })
    );
    return;
  }

  const isCodeAsset = /\.(css|js)$/i.test(url.pathname);
  if (isCodeAsset) {
    event.respondWith(
      fetch(req).then(function (networkRes) {
        if (networkRes && networkRes.ok && networkRes.type === "basic") {
          const copy = networkRes.clone();
          caches.open(SHELL_CACHE).then(function (cache) { cache.put(req, copy); }).catch(function () {});
        }
        return networkRes;
      }).catch(function () {
        return caches.match(req).then(function (matched) {
          return matched || caches.match(req, { ignoreSearch: true });
        }).then(function (resolved) {
          return resolved || Response.error();
        });
      })
    );
    return;
  }

  const extMatch = /\.(svg|png|webmanifest|ico|woff2?)$/i.test(url.pathname);
  if (!extMatch) return;

  const cachedPromise = caches.match(req);
  let cacheUpdatePromise = Promise.resolve();
  const networkPromise = fetch(req).then(function (networkRes) {
    if (networkRes && networkRes.ok && networkRes.type === "basic") {
      const copy = networkRes.clone();
      cacheUpdatePromise = caches.open(SHELL_CACHE).then(function (cache) {
        return cache.put(req, copy);
      }).catch(function () {});
    }
    return networkRes;
  });

  event.waitUntil(
    networkPromise.then(function () {
      return cacheUpdatePromise;
    }).catch(function () {})
  );
  event.respondWith(
    cachedPromise.then(function (cached) {
      if (cached) return cached;
      return networkPromise.catch(function () {
        return Response.error();
      });
    })
  );
});
