// Captures full-page and section screenshots with headless Chrome.
// Usage: node scripts/screenshots.mjs [url] [outDir]
import puppeteer from 'puppeteer-core'
import { mkdir } from 'node:fs/promises'

const url = process.argv[2] || 'http://localhost:5173/'
const out = process.argv[3] || 'report-assets'
await mkdir(out, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})
const sizes = [['desktop', 1440, 900], ['tablet', 820, 1100], ['mobile', 390, 844]]
for (const [name, width, height] of sizes) {
  const page = await browser.newPage()
  await page.setViewport({ width, height, deviceScaleFactor: name === 'mobile' ? 2 : 1, isMobile: name === 'mobile', hasTouch: name === 'mobile' })
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await page.goto(url, { waitUntil: 'networkidle0' })
  // scroll through so lazy images load
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)) }
    window.scrollTo(0, 0)
  })
  await new Promise((r) => setTimeout(r, 800))
  await page.screenshot({ path: `${out}/full-${name}.png`, fullPage: true })
  await page.screenshot({ path: `${out}/viewport-${name}.png` })
  if (name === 'desktop' || name === 'mobile') {
    await page.addStyleTag({ content: 'header{visibility:hidden!important}' })
    for (const id of ['about', 'events', 'gallery', 'highlights', 'season-3', 'community', 'contact']) {
      const el = await page.$(`#${id}`)
      if (el) await el.screenshot({ path: `${out}/section-${id}-${name}.png` })
    }
  }
  await page.close()
}
await browser.close()
console.log('done')
