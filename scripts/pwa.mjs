import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve, relative, sep } from 'node:path'
import project from '../project.config.json' with { type: 'json' }

const output = resolve(process.argv[2] || '')
if (!process.argv[2] || !['dist', '.output/public'].includes(relative(process.cwd(), output).split(sep).join('/'))) {
  throw new Error('Expected dist or .output/public')
}

async function list(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map(entry => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? list(path) : [path]
  }))
  return nested.flat()
}

function assetPath(url) {
  if (!url.startsWith('/') || url.startsWith('//') || url.includes('..')) throw new Error('PWA icons must be local paths')
  return join(output, url.slice(1))
}

for (const icon of [project.assets.icon192, project.assets.icon512]) await readFile(assetPath(icon))
const manifest = {
  id: '/',
  name: project.title,
  short_name: project.pwa.shortName,
  description: project.description,
  lang: 'ru',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  theme_color: project.pwa.themeColor,
  background_color: project.pwa.backgroundColor,
  icons: [
    { src: project.assets.icon192, sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
    { src: project.assets.icon512, sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
  ]
}
await writeFile(join(output, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2))
await writeFile(join(output, 'pwa-register.js'), "if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(console.warn);\n")

const htmlFiles = (await list(output)).filter(file => file.endsWith('.html') && !file.endsWith('template-metrics.html'))
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8')
  if (!html.includes('href="/manifest.webmanifest"')) {
    await writeFile(file, html.replace('</head>', '<link rel="manifest" href="/manifest.webmanifest"><script defer src="/pwa-register.js"></script></head>'))
  }
}

const files = (await list(output))
  .filter(file => !file.endsWith('.map') && !file.endsWith('/sw.js') && !file.endsWith('\\sw.js'))
  .sort()
const urls = files.map(file => '/' + relative(output, file).split(sep).map(encodeURIComponent).join('/'))
const offlineRoutes = project.pwa.offlineRoutes.map(route => {
  if (!route.startsWith('/') || route.startsWith('//') || /[?#]/.test(route)) throw new Error('PWA offline routes must be local paths')
  return new URL(route, 'https://starter.invalid').pathname
})
const checksum = createHash('sha256').update(await readFile(new URL(import.meta.url)))
for (const file of files) checksum.update(relative(output, file)).update(await readFile(file))
const cacheName = 'starter-pwa-' + checksum.digest('hex').slice(0, 16)

await writeFile(join(output, 'sw.js'), `
const CACHE = ${JSON.stringify(cacheName)};
const FILES = ${JSON.stringify(urls)};
const ROUTES = ${JSON.stringify(offlineRoutes)};
const anonymous = path => new Request(new URL(path, self.location.origin), { credentials: 'omit', cache: 'reload' });
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try {
      for (const path of FILES) {
        const request = anonymous(path);
        const response = await fetch(request);
        const cacheControl = (response.headers.get('cache-control') || '').split(',').map(value => value.split('=')[0].trim().toLowerCase());
        const vary = (response.headers.get('vary') || '').split(',').map(value => value.trim().toLowerCase());
        if (!response.ok || response.redirected
          || cacheControl.includes('private') || cacheControl.includes('no-store')
          || vary.some(value => ['cookie', 'authorization', '*'].includes(value))) {
          throw new Error('PWA requires public static assets: ' + path);
        }
        await cache.put(request, response);
      }
    } catch (error) {
      await caches.delete(CACHE);
      throw error;
    }
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('starter-pwa-') && key !== CACHE)
    .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    const page = [url.pathname, url.pathname.replace(/\\/$/, '') + '/index.html']
      .find(path => path.endsWith('.html') && FILES.includes(path))
      || (ROUTES.includes(url.pathname) ? '/index.html' : undefined);
    if (page) {
      event.respondWith(caches.open(CACHE)
        .then(cache => cache.match(anonymous(page)))
        .then(response => response || fetch(event.request)));
    }
  } else if (FILES.includes(url.pathname)) {
    event.respondWith(caches.open(CACHE)
      .then(cache => cache.match(anonymous(url.pathname)))
      .then(response => response || fetch(event.request)));
  }
});
`)
console.log('PWA: precached ' + files.length + ' files in ' + output)
