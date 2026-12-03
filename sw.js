// 바탕화면 아이콘 설치용 서비스 워커 (화면은 항상 최신으로 받음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => new Response(
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<p style="font-size:22px;padding:24px;font-family:sans-serif">인터넷 연결을 확인한 뒤 다시 열어 주세요.</p>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
  }
});
