/* Burç Pusulası — servis çalışanı: uygulama olarak kurulabilmesi ve bildirim için gerekli. */
const ONBELLEK = "burc-pusulasi-v1";
const DOSYALAR = ["./", "./index.html", "./stil.css", "./uygulama.js", "./veri.js", "./manifest.json",
  "./ikon-192.png", "./ikon-512.png", "./ikon-maskable-512.png", "./ikon-bildirim.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(ONBELLEK).then((c) => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", (e) => {
  e.respondWith(fetch(e.request).then((r) => { const k = r.clone(); caches.open(ONBELLEK).then((c) => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request)));
});
// bildirime dokununca uygulamayı aç
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((l) => {
    for (const c of l) { if ("focus" in c) return c.focus(); }
    return self.clients.openWindow("./index.html");
  }));
});
