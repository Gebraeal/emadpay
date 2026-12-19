// عماد باي — دايماً أحدث نسخة من النت (من غير كاش المتصفح ولا كاش GitHub القديم)، والنسخة المحفوظة لو مفيش نت
const CACHE = "emadpay-v23";
const FILES = ["./", "index.html", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;   // السحابة نفسها ما بتتخزنش
  e.respondWith(fetch(u.href, { cache: "no-cache" }).then((r) => {   // no-cache = اسأل GitHub كل مرة (مش نسخة قديمة)
    const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
});
