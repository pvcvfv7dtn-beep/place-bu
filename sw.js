// Service worker de Place BU : affiche les notifications envoyées par le robot.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { corps: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.titre || "Place BU", {
    body: d.corps || "", icon: "icon-192.png?v=3", badge: "icon-192.png?v=3", data: { url: d.url || "./" }, tag: d.titre || "place-bu",
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((ws) => {
    const url = e.notification.data?.url || "./";
    for (const w of ws) if ("focus" in w) { if (/[?&]presence=1/.test(url)) w.postMessage({ presence: true }); if (/[?&]garder=1/.test(url)) w.postMessage({ garder: true }); return w.focus(); }
    return self.clients.openWindow(url);
  }));
});
