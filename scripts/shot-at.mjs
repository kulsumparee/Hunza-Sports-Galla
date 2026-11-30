// Usage: node scripts/shot-at.mjs <selector> <width> <out.png> [scrollY offset]
import puppeteer from 'puppeteer-core'
const [sel, width, out, dy = '0'] = process.argv.slice(2)
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--hide-scrollbars'] })
const p = await b.newPage()
const w = Number(width)
await p.setViewport({ width: w, height: w < 500 ? 844 : 900, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 })
await p.goto(process.env.URL || 'http://localhost:5173/', { waitUntil: 'networkidle0' })
await p.evaluate((s, dy) => { const el = document.querySelector(s); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + Number(dy), behavior: 'instant' }) }, sel, dy)
await new Promise((r) => setTimeout(r, 1500))
await p.screenshot({ path: out })
await b.close()
