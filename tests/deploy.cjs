const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const base = process.env.TEST_BASE_URL

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage()
    for (const path of ['/mock-first', '/mock-first/', '/mock-first/index.html']) {
      const response = await page.request.get(base + path, { maxRedirects: 0 })
      assert.equal(response.status(), 200, path)
      const html = await response.text()
      assert.match(html, /<title>Памятка приёмной/)
      assert.match(html, /rel="canonical" href="https?:\/\/[^"]+\/mock-first"/)
      assert.match(html, /property="og:url" content="https?:\/\/[^"]+\/mock-first"/)
    }
    const asset = await page.request.get(base + '/assets/missing.js')
    assert.equal(asset.status(), 404)
    assert.doesNotMatch(await asset.text(), /id="app"/)
    assert.equal((await page.goto(base + '/intake')).status(), 404)
    await page.getByText('Страница не найдена', { exact: true }).waitFor()
    await page.getByRole('link', { name: 'На главную', exact: true }).click()
    await page.waitForURL(base + '/')
    if (process.argv.includes('--pwa')) {
      await page.waitForFunction(() => navigator.serviceWorker.controller !== null)
      await page.context().setOffline(true)
      for (const path of ['/mock-first', '/mock-first/']) {
        const response = await page.goto(base + path)
        assert.equal(response.fromServiceWorker(), true)
        assert.equal(response.status(), 200)
        await page.locator('#intake-progress').waitFor()
      }
    }
  } finally {
    await browser.close()
  }
}

run().catch(error => { console.error(error); process.exitCode = 1 })
