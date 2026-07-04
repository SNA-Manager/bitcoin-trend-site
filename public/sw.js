// 최소 서비스워커: 지금은 오프라인 캐싱 없이, "설치 가능한 앱"이 되기 위한 최소 조건만 만족시킨다.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // 지금은 그냥 네트워크 요청을 그대로 통과시킨다 (오프라인 캐싱은 다음 단계 숙제).
});
