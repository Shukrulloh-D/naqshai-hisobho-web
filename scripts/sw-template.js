// Service worker: сайт открывается без интернета. Версию и список файлов подставляет scripts/build-sw.mjs.
const VERSION = '__VERSION__'
const FILES = [/* __FILES__ */]
const PREFIX = 'naqshai-hisobho-'
const CACHE = PREFIX + VERSION
const NETWORK_TIMEOUT = 4000

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: 'no-cache' })))))
})

// Новая версия включается, когда закрыты вкладки со старой, поэтому файлы разных сборок не смешиваются.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin) return
  if (request.mode === 'navigate') event.respondWith(page(request, url))
  // Файлы сборки, шрифты и справочник: сначала из памяти устройства, это быстрее.
  else if (/^\/(_next\/static|fonts|icons|data)\//.test(url.pathname)) event.respondWith(cacheFirst(request))
  else event.respondWith(networkFirst(request, () => fromCache(request)))
})

const fromCache = async (request) => (await caches.open(CACHE)).match(request, { ignoreSearch: true })

async function cacheFirst(request) {
  return (await fromCache(request)) ?? fetch(request)
}

// Страницы: свежая из сети, а без нее сохраненная. Счета без своей копии открывает общая страница справочника.
function page(request, url) {
  return networkFirst(request, async () => {
    const saved = await fromCache(url.pathname.endsWith('/') ? request : `${url.pathname}/`)
    return saved ?? fromCache(url.pathname.startsWith('/account') ? '/accounts/' : '/')
  })
}

async function networkFirst(request, fallback) {
  const network = fetch(request)
  try {
    // Плохая связь: если есть сохраненная копия, долго не ждем.
    return await Promise.race([
      network,
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NETWORK_TIMEOUT)),
    ])
  } catch {
    network.catch(() => {})
    return (await fallback()) ?? network
  }
}
