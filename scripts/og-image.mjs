// Renders scripts/og-image.html to public/og-image.jpg (1200x630) with headless Chrome.
import puppeteer from 'puppeteer-core'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] })
const p = await b.newPage()
await p.setViewport({ width: 1200, height: 630 })
await p.goto(pathToFileURL(path.resolve('scripts/og-image.html')).href, { waitUntil: 'networkidle0' })
await p.evaluate(() => document.fonts.ready)
await p.screenshot({ path: 'public/og-image.jpg', type: 'jpeg', quality: 88 })
await b.close()
console.log('public/og-image.jpg written')
