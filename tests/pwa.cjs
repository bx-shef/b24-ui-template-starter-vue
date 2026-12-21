const assert = require('node:assert/strict')
const { createServer } = require('node:http')
const { cp, mkdir, mkdtemp, readFile, rm, writeFile } = require('node:fs/promises')
const { resolve, join, extname, relative, dirname } = require('node:path')
const { execFileSync } = require('node:child_process')
const { chromium } = require('playwright')

const output = resolve(process.argv[2] || 'dist')
const configured = process.argv.includes('--configured')
const scratch = resolve('.npm-cache')
const types = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png', '.svg': 'image/svg+xml' }
const fileName = 'данные версии.txt'
const asset = '/' + encodeURIComponent(fileName)
let root
const assetCookies = []
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost')
    const pathname = decodeURIComponent(url.pathname)
    const file = join(root, pathname.endsWith('/') ? pathname + 'index.html' : pathname)
    if (relative(root, file).startsWith('..')) throw new Error('invalid path')
    if (pathname === '/' + fileName) assetCookies.push(request.headers.cookie || '')
    const body = await readFile(file)
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'text/plain; charset=utf-8', Vary: 'Origin' })
    response.end(body)
  } catch {
    response.writeHead(404)
    response.end()
  }
})

function buildWorker(version) {
  return writeFile(join(root, fileName), version).then(() =>
    execFileSync(process.execPath, [resolve('scripts/pwa.mjs'), 'dist'], { cwd: dirname(root) })
  )
}

async function run() {
  await mkdir(scratch, { recursive: true })
  const temporary = await mkdtemp(join(scratch, 'pwa-'))
  root = join(temporary, 'dist')
  let browser
  try {
    await cp(output, root, { recursive: true })
    await buildWorker('version 1')
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    const base = 'http://127.0.0.1:' + server.address().port
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
    const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'], viewport: { width: 320, height: 844 } })
    await context.addCookies([{ name: 'test-private', value: 'dummy', url: base }])
    const analytics = []
    await context.route('https://mc.yandex.ru/**', route => { analytics.push('metrika'); return route.fulfill({ contentType: 'text/javascript', body: '' }) })
    await context.route('https://www.googletagmanager.com/**', route => { analytics.push('ga4'); return route.abort() })
    await context.addInitScript(() => {
      if (window.top !== window) return
      if (localStorage.getItem('template:anonymous-analytics:v2') === null) {
        localStorage.setItem('template:anonymous-analytics', 'on')
        localStorage.setItem('template:anonymous-analytics:v2', 'G-OLD:987:on')
      }
    })
    let page = await context.newPage()
    await page.goto(base)
    await page.getByRole('button', { name: 'Скопировать команды' }).waitFor()
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null)
    const manifest = await (await context.request.get(base + '/manifest.webmanifest')).json()
    assert.equal(manifest.display, 'standalone')
    assert.deepEqual(manifest.icons.map(icon => icon.sizes), ['192x192', '512x512'])
    for (const icon of manifest.icons) assert.equal((await context.request.get(base + icon.src)).status(), 200)
    assert.deepEqual(analytics, [])
    assert.equal(await page.locator('iframe[title="Анонимная статистика демо"]').count(), 0)
    if (configured) {
      assert.equal(await page.title(), 'Проверка пользовательской конфигурации')
      assert.equal(await page.locator('meta[name="description"]').getAttribute('content'), 'Описание проверочной конфигурации')
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://example.org/')
      assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'), 'https://example.org/og.png')
      assert.equal(JSON.parse(await page.locator('script[type="application/ld+json"]').textContent()).url, 'https://example.org/')
      assert.ok((await (await context.request.get(base + '/robots.txt')).text()).includes('https://example.org/sitemap.xml'))
      assert.ok((await (await context.request.get(base + '/sitemap.xml')).text()).includes('<loc>https://example.org/</loc>'))
      assert.equal(await page.locator('.starter-brand img').getAttribute('src'), '/icon-192.png')
      assert.equal(await page.getByRole('button', { name: 'О шаблоне' }).count(), 0)
      assert.equal(await page.locator('.starter-header [aria-label="GitHub"]').count(), 0)
      assert.equal(await page.locator('.starter-header').getByRole('button', { name: /Шаблоны Vue|Starter — шаблоны/ }).count(), 0)
      assert.equal(await page.getByRole('link', { name: 'Создать форк', exact: true }).count(), 0)
      await page.getByRole('heading', { name: 'Тестовый разработчик' }).waitFor()
      assert.equal(await page.getByText('Пустая колонка').count(), 0)
      await page.getByRole('button', { name: 'Документация проекта' }).click()
      await page.getByRole('menuitem', { name: 'Справка проекта' }).waitFor()
      await page.keyboard.press('Escape')
      const metricRequest = page.waitForRequest(request => request.url().startsWith('https://mc.yandex.ru/'))
      await page.getByRole('button', { name: /Разрешить статистику посещений/ }).click()
      await page.locator('iframe[title="Анонимная статистика демо"]').waitFor({ state: 'attached' })
      await (await metricRequest).response()
      assert.ok(analytics.includes('metrika'))
      assert.ok(!analytics.includes('ga4'))
      const other = await context.newPage()
      await other.goto(base)
      await other.locator('iframe[title="Анонимная статистика демо"]').waitFor({ state: 'attached' })
      await page.getByRole('button', { name: 'Отключить статистику' }).click()
      await other.locator('iframe[title="Анонимная статистика демо"]').waitFor({ state: 'detached' })
      await other.close()
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    }
    const first = await page.evaluate(() => caches.keys())
    assert.equal(first.filter(name => name.startsWith('starter-pwa-')).length, 1)
    assert.equal(await page.evaluate(path => fetch(path).then(response => response.text()), asset), 'version 1')
    assert.ok(assetCookies.length > 0 && assetCookies.every(cookie => !cookie))
    await context.setOffline(true)
    const navigation = await page.reload()
    assert.equal(navigation.status(), 200)
    assert.ok(navigation.fromServiceWorker())
    await page.getByRole('button', { name: 'Скопировать команды' }).click()
    await page.getByRole('button', { name: 'Скопировано', exact: true }).waitFor()
    assert.equal(await page.evaluate(path => fetch(path).then(response => response.text()), asset), 'version 1')
    await page.goto(base + '/mock-first')
    await page.getByRole('heading', { name: 'От запроса до первой консультации' }).waitFor()
    await page.goto(base + '/')
    await page.getByRole('button', { name: 'Скопировать команды' }).waitFor()
    await context.setOffline(false)
    await buildWorker('version 2')
    await page.evaluate(async () => (await navigator.serviceWorker.ready).update())
    await page.waitForFunction(async () => Boolean((await navigator.serviceWorker.getRegistration()).waiting))
    assert.equal(await page.evaluate(path => fetch(path).then(response => response.text()), asset), 'version 1')
    await page.close()
    await new Promise(resolve => setTimeout(resolve, 500))
    page = await context.newPage()
    await page.goto(base)
    await page.waitForFunction(async old => {
      const names = await caches.keys()
      return navigator.serviceWorker.controller && !names.includes(old) && names.filter(name => name.startsWith('starter-pwa-')).length === 1
    }, first.find(name => name.startsWith('starter-pwa-')))
    await context.setOffline(true)
    assert.equal(await page.evaluate(path => fetch(path).then(response => response.text()), asset), 'version 2')
    await page.reload()
    await page.getByRole('button', { name: 'Скопировать команды' }).waitFor()
    await context.close()
    console.log('PASS: configured shell, anonymous precache, offline and cache update')
  } finally {
    await browser?.close()
    if (server.listening) await new Promise(resolve => server.close(resolve))
    if (dirname(temporary) === scratch) await rm(temporary, { recursive: true, force: true })
  }
}

run().catch(error => { console.error(error); process.exit(1) })
