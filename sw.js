/* 奇點・精神修煉 20261213ver — service worker（純文字封裝版）
   策略：
   - 核心檔案（頁面、Three.js、manifest、SVG 圖示）安裝時預先快取，可離線開啟。
   - AI 語音為依聲音分包的文字檔 assets/voice-<key>.js（base64），
     只快取「實際選用過」的聲音包（cache-first），不會一次下載六包。
   - HTML 採 network-first，部署新版後重新整理即可取得，離線時退回快取。
   更新版本時請同步更改下方快取名稱。
   快取清理只刪除 singularity- 前綴的舊快取，不影響同網域其他專案。 */
'use strict';
const CORE_CACHE = 'singularity-core-20261213ver-v4';
const VOICE_CACHE = 'singularity-voice-20261213ver-v4';
const CORE_ASSETS = [
  './',
  './index.html',
  './assets/three.min.js',
  './assets/manifest.webmanifest',
  './assets/icon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('singularity-') && k !== CORE_CACHE && k !== VOICE_CACHE)
            .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 本站不發出跨來源請求
  if (req.headers.has('range')) return; // 媒體 Range 請求交給瀏覽器，避免快取 206

  // AI 語音包（純文字 base64）：cache-first，只保存選用過的聲音包
  if (/\/assets\/voice-(arbor|breeze|ember|juniper|maple|sol)\.js$/.test(url.pathname)) {
    event.respondWith(
      caches.open(VOICE_CACHE).then(async cache => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })
    );
    return;
  }

  // 頁面導覽：network-first，離線退回快取的 index.html
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CORE_CACHE).then(cache => cache.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 其他同源靜態檔（Three.js、圖示、manifest）：stale-while-revalidate
  event.respondWith(
    caches.open(CORE_CACHE).then(async cache => {
      const hit = await cache.match(req);
      const network = fetch(req).then(res => {
        if (res.ok) cache.put(req, res.clone());
        return res;
      }).catch(() => hit);
      return hit || network;
    })
  );
});
