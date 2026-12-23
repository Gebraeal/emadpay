// عماد باي — دايماً أحدث نسخة من النت (من غير كاش المتصفح ولا كاش GitHub القديم)، والنسخة المحفوظة لو مفيش نت
const CACHE = "emadpay-v36";
const FILES = ["./", "index.html", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;   // السحابة نفسها ما بتتخزنش
  const saved = () => caches.match(e.request).then((r) => r || caches.match("index.html"));
  const net = fetch(u.href, { cache: "no-cache" }).then((r) => {   // no-cache = اسأل GitHub كل مرة (مش نسخة قديمة)
    if (!r.ok) return r;
    const copy = r.clone(); return caches.open(CACHE).then((c) => c.put(e.request, copy)).then(() => r, () => r);
  });
  e.waitUntil(net.catch(() => {}));
  // النت بطيء (أكتر من 2.5 ثانية) ← افتح بالمحفوظ بدل شاشة فاضية، والنسخة الجديدة بتتحفظ للمرة الجاية
  const slow = new Promise((ok) => setTimeout(ok, 2500)).then(saved).then((r) => r || net);
  e.respondWith(Promise.race([net, slow]).catch(saved));
});
