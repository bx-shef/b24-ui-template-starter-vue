const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173'

async function verify(browser, width, colorScheme) {
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 900 },
    colorScheme,
    permissions: ['clipboard-read', 'clipboard-write']
  })
  try {
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    async function visit(path) {
      const response = await page.goto(base + path)
      assert.equal(response.status(), 200, path)
      await page.locator('#app:has(*)').waitFor({ state: 'attached' })
    }
    await visit('/')
    await page.getByRole('button', { name: 'Скопировать команды' }).click()
    await page.getByRole('status').filter({ hasText: 'Скопировано.' }).waitFor()
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    assert.ok(copied.startsWith('git clone https://github.com/bx-shef/'))
    assert.ok(copied.includes('npm ci\nnpm run dev'))
    await page.getByRole('tab', { name: 'Пример Vue' }).click()
    await page.getByRole('button', { name: 'Скопировать пример' }).waitFor()
    assert.equal(await page.locator('html').getAttribute('lang'), 'ru')
    assert.ok(await page.title())
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await page.keyboard.press('Tab')
    assert.ok(await page.evaluate(() => document.activeElement !== document.body))
    await page.getByRole('button', { name: 'Шаблоны Vue' }).click()
    await page.getByRole('menuitem', { name: 'Chat Vue' }).waitFor()
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('#features [data-slot=features] > li').count(), 6)
    const fork = page.getByRole('link', { name: 'Создать форк', exact: true })
    assert.equal(await fork.getAttribute('href'), 'https://github.com/bx-shef/b24-ui-template-starter-vue/fork')
    assert.equal(await fork.getAttribute('target'), '_blank')
    await visit('/mock-first')
    await page.getByRole('button', { name: 'Шаблоны Vue' }).click()
    await page.getByRole('menuitemcheckbox', { name: 'Starter Vue' }).click()
    await page.waitForURL(base + '/')
    assert.deepEqual(errors, [])
    console.log('PASS', width, colorScheme)
  } finally {
    await context.close()
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    for (const width of [390, 1440]) {
      for (const theme of ['light', 'dark']) await verify(browser, width, theme)
    }
  } finally {
    await browser.close()
  }
}

run().catch(error => { console.error(error); process.exitCode = 1 })
