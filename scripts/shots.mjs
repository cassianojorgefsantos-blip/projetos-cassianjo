import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'

mkdirSync('shots', { recursive: true })
const srv = spawn('npx', ['vite', 'preview', '--port', '4391', '--strictPort', '--bypass-lock'], { stdio: 'ignore' })
for (let i=0;i<40;i++){ try{ await fetch('http://localhost:4391/'); break }catch{ await new Promise((r)=>setTimeout(r,500)) } }
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const pages = { home: '/', case: '/projetos/barbearia-mare-alta/' }
const problems = []
for (const w of [390, 768, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w === 1440 ? 900 : 844 }, deviceScaleFactor: 1, isMobile: w < 800, hasTouch: w < 800 })
  for (const [name, path] of Object.entries(pages)) {
    const page = await ctx.newPage()
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`${name}@${w} console: ${m.text()}`) })
    await page.goto('http://localhost:4391' + path, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')))
    await page.waitForTimeout(2800)
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {})
    // força todas as revelações e rola para carregar imagens lazy
    const h = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < h; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120) }
    await page.waitForTimeout(2500)
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.addStyleTag({ content: '.js [data-reveal]{opacity:1!important;transform:none!important}.js .media[data-clip]{clip-path:none!important}' })
    await page.waitForTimeout(600)
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (over > 0) problems.push(`${name}@${w}: rolagem horizontal ${over}px`)
    await page.screenshot({ path: `shots/${name}-${w}.png`, fullPage: true })
    await page.close()
  }
  await ctx.close()
}
if (process.env.SHARE) {
  const c = await browser.newContext({ viewport: { width: 1200, height: 630 } })
  const pg = await c.newPage()
  await pg.goto('http://localhost:4391/', { waitUntil: 'networkidle' })
  await pg.addStyleTag({ content: '.nav,.hero-top,.marquee,.cursor{display:none!important}' })
  await pg.waitForTimeout(4500)
  await pg.screenshot({ path: 'public/share.jpg', type: 'jpeg', quality: 85 })
}
await browser.close()
srv.kill()
console.log(problems.length ? problems.join('\n') : 'sem problemas')
