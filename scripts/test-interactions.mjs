// Headless interaction checks. Usage: node scripts/test-interactions.mjs [url]
import puppeteer from 'puppeteer-core'
const url = process.argv[2] || 'http://localhost:5173/'
const results = []
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`) }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
// wait until window.scrollY stops changing (smooth scrolling finished)
async function settled(page) {
  let last = -1
  for (let i = 0; i < 40; i++) {
    await sleep(250)
    const y = await page.evaluate(() => Math.round(scrollY))
    if (y === last) return
    last = y
  }
}

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--hide-scrollbars'] })

async function fresh(width, height, mobile) {
  const page = await browser.newPage()
  const consoleErrors = []
  const failed = []
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()) })
  page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message))
  page.on('requestfailed', (r) => failed.push(r.url() + ' ' + (r.failure()?.errorText || '')))
  page.on('response', (r) => { if (r.status() >= 400) failed.push(r.url() + ' HTTP ' + r.status()) })
  await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile })
  await page.goto(url, { waitUntil: 'networkidle0' })
  return { page, consoleErrors, failed }
}

// ---------- Desktop ----------
{
  const { page, consoleErrors, failed } = await fresh(1440, 900, false)
  const title = await page.title()
  ok('Page title set', /Hunza Sports Gala/.test(title), title)
  ok('html lang=en', (await page.$eval('html', (e) => e.lang)) === 'en')
  ok('Skip link present', !!(await page.$('a[href="#main"]')))
  ok('Countdown rendered', !!(await page.$('[role="timer"]')))

  // Anchor links scroll
  for (const id of ['about', 'events', 'gallery', 'highlights', 'contact']) {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await settled(page)
    await page.evaluate((id) => document.querySelector(`header a[href="#${id}"]`).click(), id)
    await settled(page)
    const top = await page.evaluate((id) => Math.round(document.getElementById(id).getBoundingClientRect().top), id)
    ok(`Nav link #${id} scrolls to section`, top >= -5 && top < 140, `top=${top}px`)
  }
  for (const [label, sel] of [['Explore Events', 'events'], ['Watch Highlights', 'highlights']]) {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await settled(page)
    await page.evaluate((label) => [...document.querySelectorAll('#home a')].find((a) => a.textContent.includes(label)).click(), label)
    await settled(page)
    const top = await page.evaluate((id) => Math.round(document.getElementById(id).getBoundingClientRect().top), sel)
    ok(`Hero button "${label}" -> #${sel}`, top >= -5 && top < 140, `top=${top}px`)
  }

  // Lightbox
  await page.evaluate(() => document.getElementById('gallery').scrollIntoView({ behavior: 'instant' }))
  await sleep(500)
  const total = await page.$$eval('#gallery ul li button', (b) => b.length)
  const firstBtn = await page.$('#gallery ul li button')
  await firstBtn.focus()
  await page.keyboard.press('Enter')
  await sleep(500)
  ok('Lightbox opens', !!(await page.$('[role="dialog"]')))
  const counter = () => page.$eval('[role="dialog"] p[aria-live]', (e) => e.textContent.trim())
  ok('Lightbox starts at 1 / N', (await counter()) === `1 / ${total}`, await counter())
  ok('Focus moves into dialog', await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]')))
  await page.keyboard.press('ArrowRight'); await sleep(250)
  ok('ArrowRight -> 2 / N', (await counter()) === `2 / ${total}`)
  await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); await sleep(250)
  ok('ArrowLeft wraps to last', (await counter()) === `${total} / ${total}`, await counter())
  for (let i = 0; i < 6; i++) await page.keyboard.press('Tab')
  ok('Tab focus stays trapped in dialog', await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]')))
  await page.click('[aria-label="Next photo"]'); await sleep(250)
  ok('Next button works', (await counter()) === `1 / ${total}`)
  ok('Body scroll locked', (await page.evaluate(() => document.body.style.overflow)) === 'hidden')
  const imgOk = await page.$eval('[role="dialog"] img', (i) => i.complete && i.naturalWidth > 0)
  ok('Lightbox image loaded', imgOk)
  await page.keyboard.press('Escape'); await sleep(300)
  ok('Escape closes lightbox', !(await page.$('[role="dialog"]')))
  ok('Focus returns to thumbnail', await page.evaluate(() => document.activeElement?.closest('#gallery') !== null))
  // Filter
  await page.evaluate(() => [...document.querySelectorAll('#gallery [aria-pressed]')].find((b) => b.textContent === 'Tug of war').click())
  await sleep(300)
  const filtered = await page.$$eval('#gallery ul li', (l) => l.length)
  ok('Gallery filter "Tug of war" filters', filtered > 0 && filtered < total, `${filtered}/${total}`)
  await page.evaluate(() => [...document.querySelectorAll('#gallery [aria-pressed]')].find((b) => b.textContent === 'All').click())

  // Copy buttons
  await page.evaluate(() => document.getElementById('contact').scrollIntoView({ behavior: 'instant' }))
  await sleep(500)
  await page.evaluate(() => [...document.querySelectorAll('#contact button')][0].click())
  await sleep(300)
  ok('Copy button shows "Copied"', await page.evaluate(() => [...document.querySelectorAll('#contact button')][0].textContent.includes('Copied')))

  // Links
  const hrefs = await page.$$eval('a[href]', (a) => a.map((x) => x.getAttribute('href')))
  ok('tel: link present', hrefs.includes('tel:+923470916030'))
  ok('mailto: link present', hrefs.includes('mailto:Aliabadunited11@gmail.com'))
  ok('Facebook page link present', hrefs.includes('https://www.facebook.com/HunzaSportsGalaa'))
  ok('"See all reels" link present', hrefs.includes('https://www.facebook.com/HunzaSportsGalaa/reels/'))
  const ext = await page.$$eval('a[target="_blank"]', (a) => a.every((x) => /noopener/.test(x.rel)))
  ok('External links use rel=noopener', ext)
  const noAlt = await page.$$eval('img', (i) => i.filter((x) => !x.hasAttribute('alt')).length)
  ok('Every <img> has an alt attribute', noAlt === 0, `${noAlt} missing`)
  const broken = await page.evaluate(async () => {
    const imgs = [...document.images]
    imgs.forEach((i) => { i.loading = 'eager' })
    await new Promise((r) => setTimeout(r, 2500))
    return imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src)
  })
  ok('No broken images (all loaded eagerly)', broken.length === 0, broken.join(', '))
  const hscroll = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  ok('No horizontal scroll at 1440', hscroll <= 0, `diff=${hscroll}`)

  // Video facade -> iframe
  await page.evaluate(() => document.getElementById('highlights').scrollIntoView({ behavior: 'instant' }))
  await sleep(600)
  ok('No iframes before click (facade)', (await page.$$('iframe')).length === 0)
  await page.click('#highlights button[aria-label^="Play reel"]')
  await sleep(1500)
  const iframeSrc = await page.$eval('iframe', (f) => f.src).catch(() => null)
  ok('Reel click loads Facebook plugin iframe', !!iframeSrc && iframeSrc.startsWith('https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1115367038129331%2F'), iframeSrc)
  await sleep(6000)
  const frames = page.frames().filter((f) => f.url().includes('facebook.com'))
  console.log('INFO facebook frames:', frames.map((f) => f.url().slice(0, 140)))
  const bodyText = await Promise.all(frames.map((f) => f.evaluate(() => document.body?.innerText?.slice(0, 200)).catch((e) => 'ERR ' + e.message.slice(0, 60))))
  console.log('INFO facebook frame text:', JSON.stringify(bodyText))
  await (await page.$('#highlights [data-reel]')).screenshot({ path: 'report-assets/embed-test.png' })
  const fbFailed = failed.filter((u) => u.includes('facebook'))
  const otherFailed = failed.filter((u) => !u.includes('facebook'))
  ok('No failed requests (excluding Facebook embed)', otherFailed.length === 0, otherFailed.join(' | '))
  console.log('INFO facebook-related failed requests:', fbFailed.length, fbFailed.slice(0, 3))
  const otherErrors = consoleErrors.filter((e) => !/facebook|fbcdn|Failed to load resource/i.test(e))
  ok('No console errors (excluding Facebook embed)', otherErrors.length === 0, otherErrors.join(' | '))
  console.log('INFO console errors total:', consoleErrors.length, consoleErrors.slice(0, 4))
  await page.close()
}

// ---------- Mobile ----------
{
  const { page, consoleErrors, failed } = await fresh(390, 844, true)
  const hs = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  ok('No horizontal scroll at 390', hs <= 0, `diff=${hs}`)
  const menuVisible = () => page.$eval('#mobile-menu', (m) => getComputedStyle(m).display !== 'none')
  ok('Mobile menu closed initially', !(await menuVisible()))
  ok('Toggle aria-expanded=false initially', (await page.$eval('button[aria-controls="mobile-menu"]', (b) => b.getAttribute('aria-expanded'))) === 'false')
  await page.tap('button[aria-controls="mobile-menu"]'); await sleep(300)
  ok('Mobile menu opens', await menuVisible())
  ok('aria-expanded=true when open', (await page.$eval('button[aria-controls="mobile-menu"]', (b) => b.getAttribute('aria-expanded'))) === 'true')
  await page.keyboard.press('Escape'); await sleep(300)
  ok('Escape closes mobile menu', !(await menuVisible()))
  await page.tap('button[aria-controls="mobile-menu"]'); await sleep(300)
  await page.evaluate(() => document.querySelector('#mobile-menu a[href="#gallery"]').click()); await settled(page)
  ok('Menu closes after choosing a link', !(await menuVisible()))
  const top = await page.evaluate(() => Math.round(document.getElementById('gallery').getBoundingClientRect().top))
  ok('Mobile menu link scrolls to #gallery', top >= -5 && top < 120, `top=${top}`)
  // Lightbox swipe
  await page.evaluate(() => document.querySelector('#gallery ul li button').click()); await sleep(400)
  const c1 = await page.$eval('[role="dialog"] p[aria-live]', (e) => e.textContent.trim())
  const cdp = await page.createCDPSession()
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 300, y: 400 }] })
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 200, y: 402 }] })
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 80, y: 404 }] })
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await sleep(400)
  const c2 = await page.$eval('[role="dialog"] p[aria-live]', (e) => e.textContent.trim())
  ok('Lightbox swipe left goes next', c1 !== c2, `${c1} -> ${c2}`)
  await page.tap('[aria-label="Close photo viewer"]'); await sleep(300)
  ok('Close button closes lightbox', !(await page.$('[role="dialog"]')))
  const otherFailed = failed.filter((u) => !u.includes('facebook'))
  ok('Mobile: no failed requests', otherFailed.length === 0, otherFailed.join(' | '))
  ok('Mobile: no console errors', consoleErrors.length === 0, consoleErrors.join(' | '))
  await page.close()
}

// ---------- Reduced motion ----------
{
  const page = await browser.newPage()
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await page.setViewport({ width: 1200, height: 800 })
  await page.goto(url, { waitUntil: 'networkidle0' })
  const op = await page.evaluate(() => getComputedStyle(document.querySelector('.reveal')).opacity)
  ok('prefers-reduced-motion: reveal content visible immediately', op === '1', `opacity=${op}`)
  await page.close()
}

// ---------- Countdown hides after the date ----------
{
  const page = await browser.newPage()
  await page.evaluateOnNewDocument(() => {
    const fake = new Date('2026-11-08T10:00:00+05:00').getTime()
    const RealDate = Date
    // eslint-disable-next-line no-global-assign
    Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(fake) } static now() { return fake } }
  })
  await page.setViewport({ width: 1200, height: 800 })
  await page.goto(url, { waitUntil: 'networkidle0' })
  ok('Countdown strip hidden once 7 November has passed', !(await page.$('[role="timer"]')))
  await page.close()
}

await browser.close()
const failedCount = results.filter((r) => !r.pass).length
console.log(`\n${results.length - failedCount}/${results.length} checks passed`)
process.exit(failedCount ? 1 : 0)
