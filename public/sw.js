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

// 서버가 보낸 Push 메시지가 도착하면 앱이 꺼져 있어도 알림을 띄운다.
self.addEventListener("push", (event) => {
  let data = { title: "새 알림", body: "" };
  try {
    data = event.data.json();
  } catch {
    /* payload가 없거나 JSON이 아니면 기본값 사용 */
  }
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
    })
  );
});

// 알림을 누르면 사이트를 열어준다.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("/"));
});
