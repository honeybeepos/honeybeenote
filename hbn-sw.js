/* hbn-sw.js — HoneyBeeNote কাস্টমারের ফোনে নোটিফিকেশন (অ্যাপ বন্ধ থাকলেও)
   এই ফাইলটা index.html-এর পাশেই (honeybeenote repo-র একদম ওপরে) থাকবে। */
importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"
);
firebase.initializeApp({
  apiKey: "AIzaSyD6qmuWkNUrskMIBHq8Z_AQ0N_WT1DL8Is",
  authDomain: "honeybee-984dd.firebaseapp.com",
  projectId: "honeybee-984dd",
  storageBucket: "honeybee-984dd.firebasestorage.app",
  messagingSenderId: "610211112501",
  appId: "1:610211112501:web:9ea40b9060d425e85b737c"
});
const messaging = firebase.messaging();

// সার্ভার শুধু data পাঠায়, নোটিফিকেশন আমরা নিজেরা আঁকি
messaging.onBackgroundMessage(function (payload) {
  const d = (payload && payload.data) || {};
  return self.registration.showNotification(d.title || "HoneyBeeNote", {
    body: d.body || "",
    tag: d.tag || undefined,
    renotify: !!d.tag,
    data: { link: d.link || self.registration.scope }
  });
});

// নোটিফিকেশনে চাপলে HoneyBeeNote খোলে (খোলা থাকলে সেটাই সামনে আনে)
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const link = (event.notification.data && event.notification.data.link) || self.registration.scope;
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (const c of list) {
        if (c.url.indexOf(self.registration.scope) === 0 && "focus" in c) return c.focus();
      }
      return clients.openWindow ? clients.openWindow(link) : null;
    })
  );
});
