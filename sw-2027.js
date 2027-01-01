// 2027 獨立版 Service Worker v21（My Nirvanic Trip v78｜弱網防卡死＋不與主程式搶連線＋支援離線 PDF.js 快取｜繞過 10 分鐘 HTTP 快取）
const CACHE_NAME = 'travel-app-2027-v21';
const FONT_CACHE_NAME = 'travel-app-2027-fonts-v21';
const HTML_NETWORK_TIMEOUT_MS = 2500;


const CORE_ASSETS = [
    './',
    './index.html',
    './manifest-2027.json'
];


const OPTIONAL_OFFLINE_ASSETS = [
    // 互動式 HTML／SVG 捷運地圖（含已內建曼谷 ＋ 預設 4 國與 20 國共 50 組預留檔名，未上傳會自動略過）
    './bkk-mrt-map.html', './tokyo-mrt-map.html', './osaka-mrt-map.html', './kyoto-mrt-map.html',
    './sapporo-mrt-map.html', './fukuoka-mrt-map.html', './okinawa-mrt-map.html', './nagoya-mrt-map.html',
    './seoul-mrt-map.html', './busan-mrt-map.html', './daegu-mrt-map.html', './hk-mrt-map.html',
    './singapore-mrt-map.html', './hanoi-mrt-map.html', './hcmc-mrt-map.html', './kl-mrt-map.html',
    './macau-mrt-map.html', './jakarta-mrt-map.html', './manila-mrt-map.html', './nyc-mrt-map.html',
    './sf-mrt-map.html', './la-mrt-map.html', './chicago-mrt-map.html', './dc-mrt-map.html',
    './boston-mrt-map.html', './toronto-mrt-map.html', './vancouver-mrt-map.html', './montreal-mrt-map.html',
    './sydney-mrt-map.html', './melbourne-mrt-map.html', './auckland-mrt-map.html', './london-mrt-map.html',
    './paris-mrt-map.html', './lyon-mrt-map.html', './rome-mrt-map.html', './milan-mrt-map.html',
    './naples-mrt-map.html', './berlin-mrt-map.html', './munich-mrt-map.html', './frankfurt-mrt-map.html',
    './hamburg-mrt-map.html', './lausanne-mrt-map.html', './zurich-mrt-map.html', './madrid-mrt-map.html',
    './barcelona-mrt-map.html', './amsterdam-mrt-map.html', './rotterdam-mrt-map.html', './istanbul-mrt-map.html',
    './ankara-mrt-map.html', './dubai-mrt-map.html',
    // PWA 主圖示與桌面圖示（其餘各國官方地鐵圖由使用者自行下載後本機離線匯入）
    './app_icon.png',
    './icon-192.png',
    // 主畫面與開場背景底圖（含雙風格與 4 款主題各自 4 組內建底圖）
    './背景圖.png',
    './pattern1.png',
    './bg_mag.png',
    './pattern1_mag.png',
    './bg_mag_green.png', './bg_mag_green_2.png', './bg_mag_green_3.png', './bg_mag_green_4.png',
    './pattern1_mag_green.png', './pattern1_mag_green_2.png', './pattern1_mag_green_3.png', './pattern1_mag_green_4.png',
    './bg_mag_milktea.png', './bg_mag_milktea_2.png', './bg_mag_milktea_3.png', './bg_mag_milktea_4.png',
    './pattern1_mag_milktea.png', './pattern1_mag_milktea_2.png', './pattern1_mag_milktea_3.png', './pattern1_mag_milktea_4.png',
    './bg_cute_soda.png', './bg_cute_soda_2.png', './bg_cute_soda_3.png', './bg_cute_soda_4.png',
    './pattern1_cute_soda.png', './pattern1_cute_soda_2.png', './pattern1_cute_soda_3.png', './pattern1_cute_soda_4.png',
    './bg_cute_pudding.png', './bg_cute_pudding_2.png', './bg_cute_pudding_3.png', './bg_cute_pudding_4.png',
    './pattern1_cute_pudding.png', './pattern1_cute_pudding_2.png', './pattern1_cute_pudding_3.png', './pattern1_cute_pudding_4.png',
    // 開場 5 組中央 Icon（含 APP 主圖示）與頁首 Icon（含泰／日／韓／港雙風格國旗圖示與備用無空白檔名）
    './icon.png', './icon_2.png', './icon_3.png', './icon_4.png',
    './icon_mag.png', './icon_mag_2.png', './icon_mag_3.png', './icon_mag_4.png',
    './airplane1.png',
    './airplane1_mag.png',
    './header_left.png',
    './header_left_mag.png',
    './header_left_th.png', './header_left_th_mag.png',
    './header_left_jp.png', './header_left_jp_mag.png',
    './header_left_kr.png', './header_left_kr_mag.png',
    './header_left_hk.png', './header_left_hk_mag.png',
    './TH flag.png',
    './th_flag.png',
    './th_flag_mag.png',
    './JP flag.png',
    './jp_flag.png',
    './jp_flag_mag.png',
    './KR flag.png',
    './kr_flag.png',
    './kr_flag_mag.png',
    './HK flag.png',
    './hk_flag.png',
    './hk_flag_mag.png',
    // 底部導航 15 頁雙風格 Icon
    './airplane.png',
    './airplane_mag.png',
    './hotel.png',
    './hotel_mag.png',
    './liti.png',
    './liti_mag.png',
    './train.png',
    './train_mag.png',
    './ticket.png',
    './ticket_mag.png',
    './man.png',
    './man_mag.png',
    './shoppingbag.png',
    './shoppingbag_mag.png',
    './note.png',
    './note_mag.png',
    './SOS.png',
    './sos_mag.png',
    './currency.png',
    './currency_mag.png',
    './expenses.png',
    './expenses_mag.png',
    './packing.png',
    './packing_mag.png',
    './trips.png',
    './trips_mag.png',
    './settings.png',
    './settings_mag.png',
    // 全部音效檔（離線＋零延遲播放）
    './opening.mp3',
    './bgm.mp3',
    './click.mp3',
    './flights.mp3',
    './hotel.mp3',
    './itinerary.mp3',
    './mrt.mp3',
    './tickets.mp3',
    './translate.mp3',
    './phrases.mp3',
    './shopping.mp3',
    './notes.mp3',
    './emergency.mp3',
    './currency.mp3',
    './expenses.mp3',
    './packing.mp3',
    './trips.mp3',
    './settings.mp3'
];


async function fetchWithSwTimeout(req, timeoutMs) {
    if (typeof AbortController === 'undefined') return fetch(req);
    const ctrl = new AbortController();
    const timer = setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, timeoutMs || 7000);
    try {
        return await fetch(req, { signal: ctrl.signal });
    } finally {
        clearTimeout(timer);
    }
}


async function cacheUrlsResilient(cache, urls, forceNoStore, concurrency) {
    let okCount = 0;
    const queue = [];
    const seen = new Set();
    for (const rawUrl of (urls || [])) {
        if (!rawUrl || typeof rawUrl !== 'string') continue;
        const cleanUrl = rawUrl.trim();
        if (!cleanUrl || seen.has(cleanUrl)) continue;
        seen.add(cleanUrl);
        queue.push(cleanUrl);
    }
    let cursor = 0;
    const workers = Math.min(Math.max(1, concurrency || 4), Math.max(1, queue.length));
    await Promise.all(Array.from({ length: workers }, async () => {
        while (cursor < queue.length) {
            const cleanUrl = queue[cursor++];
            try {
                const target = encodeURI(cleanUrl);
                const req = new Request(target, forceNoStore ? { cache: 'no-store' } : { cache: 'no-cache' });
                const res = await fetchWithSwTimeout(req, forceNoStore ? 9000 : 6500);
                if (res && res.ok && res.status === 200) {
                    await cache.put(target, res.clone());
                    okCount += 1;
                }
            } catch (e) {}
        }
    }));
    return okCount;
}


async function createRangeResponse(cachedRes, rangeHeader) {
    try {
        const buf = await cachedRes.arrayBuffer();
        const total = buf.byteLength;
        const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
        if (!match) return cachedRes;
        const start = match[1] ? parseInt(match[1], 10) : 0;
        const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
        if (isNaN(start) || isNaN(end) || start > end || start >= total) {
            return new Response(null, {
                status: 416,
                headers: { 'Content-Range': `bytes */${total}` }
            });
        }
        const slice = buf.slice(start, end + 1);
        const headers = new Headers(cachedRes.headers);
        headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
        headers.set('Content-Length', String(slice.byteLength));
        headers.set('Accept-Ranges', 'bytes');
        return new Response(slice, {
            status: 206,
            statusText: 'Partial Content',
            headers
        });
    } catch (e) {
        return cachedRes;
    }
}


// 安裝階段：僅預快取核心檔案（避免與主程式一鍵更新搶連線）；等待由主程式適時觸發 SKIP_WAITING
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(async (cache) => {
            await cacheUrlsResilient(cache, CORE_ASSETS, true, 3);
        })
    );
});


// 啟用階段：自動清除所有舊版 2027 快取（保留 2026 其他年份快取不干擾），並立即 clients.claim() 接管所有畫面
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(
            keys.filter((k) => k.startsWith('travel-app-2027-') && k !== CACHE_NAME && k !== FONT_CACHE_NAME)
                .map((k) => caches.delete(k))
        )).then(() => self.clients.claim())
    );
});


self.addEventListener('message', (event) => {
    const data = event.data || {};
    if (data.type === 'SKIP_WAITING') {
        self.skipWaiting();
        return;
    }
    if (data.type === 'PRECACHE_ALL') {
        const extraUrls = Array.isArray(data.urls) ? data.urls : [];
        const allUrls = CORE_ASSETS.concat(OPTIONAL_OFFLINE_ASSETS, extraUrls);
        event.waitUntil(
            caches.open(CACHE_NAME).then(async (cache) => {
                const count = await cacheUrlsResilient(cache, allUrls, Boolean(data.force));
                const keys = await cache.keys();
                if (event.ports && event.ports[0]) {
                    event.ports[0].postMessage({ ok: true, fetchedCount: count, totalCached: keys.length });
                }
            }).catch(() => {
                if (event.ports && event.ports[0]) {
                    event.ports[0].postMessage({ ok: false, fetchedCount: 0, totalCached: 0 });
                }
            })
        );
    }
});


self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;


    const url = new URL(req.url);


    // 1. Google Fonts 與 PDF.js 渲染引擎／字型表：離線快取（Stale-While-Revalidate）
    if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com' || (url.origin === 'https://cdn.jsdelivr.net' && url.pathname.includes('/pdfjs-dist@'))) {
        event.respondWith(
            caches.open(FONT_CACHE_NAME).then(async (cache) => {
                const cached = await cache.match(req);
                const networkPromise = fetch(req).then((res) => {
                    if (res && (res.ok || res.type === 'opaque')) {
                        cache.put(req, res.clone()).catch(() => {});
                    }
                    return res;
                }).catch(() => null);
                return cached || (await networkPromise) || new Response('', { status: 504 });
            })
        );
        return;
    }


    // 嚴格僅攔截目前 2027 資料夾範圍內的資源，絕不干擾同網域其他版本（如 2026 版）或外部匯率／語音服務
    if (url.origin !== self.location.origin) return;
    const scopeUrl = new URL(self.registration.scope);
    if (!url.pathname.startsWith(scopeUrl.pathname)) return;


    // 1.5 自動檢查更新 (_vcheck) 或主程式手動離線同步 (_sync)：直接透傳不走 SW 快取，避免搶寫快取與連線衝突
    if (url.searchParams.has('_vcheck') || url.searchParams.has('_sync')) {
        event.respondWith(fetch(req, { cache: 'no-store' }));
        return;
    }


    // 2. HTML 主頁面導航：僅攔截主程式首頁（/ 或 /index.html），嚴格排除 iframe、獨立 .html 互動地圖（如 bkk-mrt-map.html）、.pdf 與靜態資源
    const lowerPath = url.pathname.toLowerCase();
    const isMainIndexNav = (url.pathname === scopeUrl.pathname || lowerPath.endsWith('/index.html'));
    const isStaticAsset = /\.(pdf|png|jpe?g|webp|gif|svg|ico|mp3|wav|ogg|m4a|json|js|css|txt|zip|woff2?)$/i.test(lowerPath);
    if (!isStaticAsset && req.destination !== 'iframe' && (isMainIndexNav || ((req.mode === 'navigate' || req.destination === 'document') && !lowerPath.endsWith('.html') && !lowerPath.endsWith('.htm')))) {
        event.respondWith(
            caches.open(CACHE_NAME).then(async (cache) => {
                const cached =
                    (await cache.match(req, { ignoreSearch: true })) ||
                    (await cache.match('./index.html')) ||
                    (await cache.match('./'));

                const freshReq = new Request('./index.html', { cache: 'no-store', credentials: 'same-origin' });
                const networkPromise = fetch(freshReq).then((netRes) => {
                    if (netRes && netRes.ok) {
                        cache.put('./index.html', netRes.clone()).catch(() => {});
                        cache.put('./', netRes.clone()).catch(() => {});
                        return netRes;
                    }
                    return null;
                }).catch(() => null);

                if (cached) {
                    const timeoutFallback = new Promise((resolve) => {
                        setTimeout(() => resolve('__TIMEOUT__'), HTML_NETWORK_TIMEOUT_MS);
                    });
                    const winner = await Promise.race([networkPromise, timeoutFallback]);
                    if (winner && winner !== '__TIMEOUT__') {
                        return winner;
                    }
                    event.waitUntil(networkPromise);
                    return cached;
                }

                const live = await networkPromise;
                return live || new Response('離線模式下找不到快取頁面，請先連網開啟一次並點擊「更新最新版並離線保存」。', {
                    status: 503,
                    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                });
            })
        );
        return;
    }


    // 3. 本地圖片、音效、設定檔：快取優先（離線與弱網秒開，並支援 iOS/Android 音訊 Range 206 請求）
    event.respondWith(
        caches.open(CACHE_NAME).then(async (cache) => {
            const rangeHeader = req.headers.get('range');
            const cached = await cache.match(req, { ignoreSearch: true });
            if (cached) {
                if (!rangeHeader) {
                    fetch(new Request(req.url, { cache: 'no-cache' })).then((fresh) => {
                        if (fresh && fresh.ok && fresh.status === 200) {
                            cache.put(req, fresh.clone()).catch(() => {});
                        }
                    }).catch(() => {});
                }
                return rangeHeader ? createRangeResponse(cached.clone(), rangeHeader) : cached;
            }
            try {
                const netRes = await fetch(req);
                if (netRes && netRes.ok && netRes.status === 200) {
                    cache.put(req, netRes.clone()).catch(() => {});
                }
                return netRes;
            } catch (e) {
                return new Response('', { status: 404 });
            }
        })
    );
});
