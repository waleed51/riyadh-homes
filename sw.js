// Keeps the page and photos on the phone so it opens at once, receives shared links and pictures, and shows notifications.
const V='13',SHELL='shell-'+V,PH='photos',BASE=new URL('./',location).pathname;
const FILES=['./','app.css?v='+V,'main.js?v='+V,'core.js?v='+V,'shell.js?v='+V,'shell.css?v='+V,'tour.js?v='+V,'setup.js?v='+V,'icon.svg','i18n.js?v='+V,'logic.js?v='+V,'en.js?v='+V,'cover.js?v='+V,'geo.json','app.webmanifest','icon-192.png','vendor/photoswipe.css','fonts/readex-pro-arabic-wght-normal.woff2','fonts/readex-pro-latin-wght-normal.woff2','vendor/leaflet.js','vendor/leaflet.css','vendor/photoswipe.js'];
addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==SHELL&&x!==PH&&x!=='share').map(x=>caches.delete(x)))).then(()=>clients.claim())));
async function photo(req){const c=await caches.open(PH),u=new URL(req.url),k=u.origin+u.pathname,h=await c.match(k);if(h)return h;const r=await fetch(req.url,{mode:'cors',credentials:'omit'});if(r.ok){await c.put(k,r.clone());const all=await c.keys();if(all.length>600)for(const x of all.slice(0,100))c.delete(x)}return r}
async function page(e){const c=await caches.open(SHELL),h=await c.match('./'),n=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});if(!h)return n;e.waitUntil(n.catch(()=>{}));return Promise.race([n.catch(()=>h),new Promise(r=>setTimeout(()=>r(h),700))])}
async function share(e){const f=await e.request.formData(),c=await caches.open('share'),i=f.get('image');await c.put('meta',Response.json([f.get('title'),f.get('text'),f.get('url')].filter(Boolean).join(' ')));if(i&&i.size)await c.put('image',new Response(i,{headers:{'Content-Type':i.type}}));return Response.redirect('./#shared',303)}
addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.origin===location.origin&&u.pathname===BASE+'share')return e.respondWith(share(e));
  if(e.request.method!=='GET')return;
  if(u.pathname.includes('/storage/v1/object/sign/photos/'))return e.respondWith(photo(e.request).catch(()=>fetch(e.request)));
  if(u.origin!==location.origin||!u.pathname.startsWith(BASE)||/\/admin\./.test(u.pathname))return;
  if(e.request.mode==='navigate')return e.respondWith(page(e));
  e.respondWith(caches.open(SHELL).then(c=>c.match(e.request)).then(h=>h||fetch(e.request)))});
addEventListener('push',e=>{const d=e.data?.json()||{};e.waitUntil(Promise.all([registration.showNotification(d.title||'شقق الرياض',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:'new',renotify:true,dir:d.lang==='en'?'ltr':'rtl',lang:d.lang||'ar',data:{url:d.url||'#list/new'}}),d.n&&navigator.setAppBadge?.(d.n)]))});
addEventListener('notificationclick',e=>{e.notification.close();const u=new URL('./'+e.notification.data.url,registration.scope).href;e.waitUntil(clients.matchAll({type:'window'}).then(async a=>{const w=a.find(x=>!/admin/.test(x.url));if(w){await w.focus();w.postMessage({go:e.notification.data.url})}else await clients.openWindow(u)}))});
