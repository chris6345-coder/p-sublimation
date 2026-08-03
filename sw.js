/* P 승화 계산기 — 서비스워커 (앱 셸 오프라인 캐시) */
const CACHE = "p-subl-v12";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // 구글시트 등 외부 데이터는 항상 네트워크(캐시하지 않음 — 실시간 데이터)
  if (url.origin !== self.location.origin) return;

  // HTML 문서는 네트워크 우선: 온라인이면 항상 최신 코드,
  // 오프라인이면 캐시로 폴백 (코드 업데이트가 새로고침 한 번에 반영되도록)
  const isDoc =
    e.request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html");
  if (isDoc) {
    e.respondWith(
      fetch(e.request)
        .then((resp) => {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copy));
          return resp;
        })
        .catch(() =>
          caches.match(e.request).then((hit) => hit || caches.match("./index.html"))
        )
    );
    return;
  }

  // 정적 자산(아이콘·매니페스트 등): 캐시 우선, 없으면 네트워크
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request))
  );
});
