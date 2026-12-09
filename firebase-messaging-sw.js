// No caching of authenticated business data. FCM displays notification payloads.
self.addEventListener('notificationclick',e=>{if(e.notification.tag!=='gh-foreground')return;e.stopImmediatePropagation();e.notification.close();e.waitUntil(self.clients.openWindow(new URL('./index.html',self.location.href).href));});
importScripts('./config.js');
if(self.GH_CONFIG.firebase.projectId){
  importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
  firebase.initializeApp(self.GH_CONFIG.firebase);firebase.messaging();
}
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
