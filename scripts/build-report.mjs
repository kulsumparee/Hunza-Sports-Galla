// Renders report-assets/report.html to Hunza_Sports_Galaa_Website_Report.pdf with headless Chrome.
import puppeteer from 'puppeteer-core'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] })
const p = await b.newPage()
await p.goto(pathToFileURL(path.resolve('report-assets/report.html')).href, { waitUntil: 'networkidle0' })
await p.evaluate(() => document.fonts.ready)
await p.pdf({ path: 'Hunza_Sports_Galaa_Website_Report.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: '<div style="font-size:7.5pt;color:#7a8799;width:100%;padding:0 15mm;display:flex;justify-content:space-between;font-family:Arial"><span>Hunza Sports Gala: Website Report</span><span class="pageNumber"></span></div>',
  margin: { top: '16mm', bottom: '18mm', left: '15mm', right: '15mm' } })
await b.close()
console.log('PDF written')
