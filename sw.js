const C="bekav-1",A=["./","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("bekav-")&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url),put=x=>{if(x&&(x.ok||x.type==="opaque")){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
if(u.origin===location.origin){const net=fetch(r).then(put);e.waitUntil(net.catch(()=>{}));e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==="navigate"?caches.match("./"):null)||net)))}
else if(/(^|\.)(gstatic|googleapis)\.com$/.test(u.hostname)&&/firebasejs|css2|\/s\//.test(u.pathname))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(put)))});
