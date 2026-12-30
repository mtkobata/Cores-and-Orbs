/* Lets Orbs open without internet. The newest version always wins: the saved copy is only used when the network
   fails or takes too long. If a picture is added to the game, add it to ART. */
const BOX='orbs-1',ART=["/sfx/boss-down.mp3","/sfx/boss-warning.mp3","/sfx/clear.mp3","/sfx/coin.mp3","/art/anime/boss.png","/art/anime/bossarm.png","/art/anime/cargo_land.png","/art/anime/cargo_sea.png","/art/anime/crab.png","/art/anime/enemy1.png","/art/anime/enemy2.png","/art/anime/enemy3.png","/art/anime/icon_cannon.png","/art/anime/icon_coin.png","/art/anime/icon_engine.png","/art/anime/icon_gem.png","/art/anime/icon_missile.png","/art/anime/icon_shield.png","/art/anime/noct.png","/art/anime/noctpod.png","/art/anime/scorp.png","/art/anime/scorppod.png","/art/anime/ship1.png","/art/anime/ship2.png","/art/anime/ship3.png","/art/anime/ship4.png","/art/anime/ship5.png","/art/anime/ship6.png","/art/hangar.jpg","/art/icon_coin.png","/art/icon_gem.png","/art/world/city.webp","/art/world/cloud1.webp","/art/world/cloud2.webp","/art/world/cloud3.webp","/art/world/desert.webp","/art/world/ocean.webp"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(async c=>{
 // The page and the game file it asks for are saved together. One missing picture must not stop the rest.
 const r=await fetch('/',{cache:'no-cache'});if(!r.ok)throw new Error('page '+r.status);const js=((await r.clone().text()).match(/\/game\.js\?v=\w+/)||[])[0];if(js)await c.add(js);await c.put('/',r);
 await Promise.all([...ART,'/manifest.webmanifest','/icon-192.png'].map(u=>c.add(u).catch(()=>{})))}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==BOX).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range')||u.pathname==='/sw.js')return;
 const page=q.mode==='navigate';if(page&&u.pathname!=='/')return;const key=page?'/':q,game=u.pathname==='/game.js'&&u.searchParams.has('v');
 e.respondWith((async()=>{const c=await caches.open(BOX),old=await c.match(key);if(old&&game)return old;
  const net=fetch(q).then(async r=>{if(r.ok&&!r.redirected){await c.put(key,r.clone());if(game)for(const k of await c.keys()){const o=new URL(k.url);if(o.pathname==='/game.js'&&o.search!==u.search)await c.delete(k)}}return r});
  if(!old)return net;net.catch(()=>{});e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.then(r=>r.ok?r:old),new Promise(k=>setTimeout(k,4000,old))]).catch(()=>old)})())});
