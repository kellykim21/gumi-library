/* 패스스루 서비스워커: 캐시하지 않고 그대로 네트워크로 넘깁니다.
   홈 화면 앱(standalone) 설치 인식만 돕고, 파일이 예전 것에 묶이지 않게 합니다. */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function () {
  /* 아무것도 가로채지 않음 */
});
