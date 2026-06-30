/**
 * sw.js — minimal offline service worker for the Snake spoke.
 * Strategy: cache-first for the fixed app shell (all files are static and versioned
 * by CACHE_NAME). Bump the version string to ship an update.
 */
const CACHE_NAME = 'snake-v1';
const APP_SHELL = [
    './',
    './index.html',
    './snake-loader.js',
    './SnakeGame.js',
    './SnakeGame.css',
    './manifest.webmanifest',
    './icon.svg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(
            keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    event.respondWith(
        caches.match(event.request).then((cached) =>
            cached || fetch(event.request).catch(() => caches.match('./index.html'))
        )
    );
});
