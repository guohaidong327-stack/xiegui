// 鞋柜研究所识图缓存：vectors.bin 秒开(后台更新)，其余走网络保证数据新鲜
const CACHE='xiegui-ai-v2';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||!(url.pathname.endsWith('/vectors.bin')||url.pathname.includes('/thumbs/')||url.pathname.includes('/packs/')))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const hit=await cache.match(e.request);
  const net=fetch(e.request).then(r=>{if(r.ok)cache.put(e.request,r.clone());return r;}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit;} // 先秒开缓存，后台更新到最新向量
  const r=await net;return r||hit||Response.error();
 })());
});
