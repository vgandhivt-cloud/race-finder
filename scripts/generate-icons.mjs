import { chromium } from 'playwright'
import { writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { join, dirname } from 'path'

const __dir = dirname(fileURLToPath(import.meta.url))
const PUBLIC = join(__dir, '../public')

const SIZES = [192, 512]
const APPLE = 180

const html = (size) => `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: ${size}px; height: ${size}px; background: #f97316; display: flex; align-items: center; justify-content: center; }
svg { width: ${size * 0.58}px; height: ${size * 0.58}px; }
</style>
</head>
<body>
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- runner figure -->
  <circle cx="14" cy="3.5" r="1.8" fill="white"/>
  <path d="M10 8.5 L13 7 L15.5 9.5 L18 8" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M13 7 L11.5 11.5 L9 14" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M15.5 9.5 L14.5 13 L16.5 16" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <!-- road lines -->
  <path d="M3 19 L21 19" stroke="white" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
  <path d="M11.5 19 L12.5 19" stroke="#f97316" stroke-width="1.5" stroke-linecap="round"/>
</svg>
</body>
</html>`

async function generate() {
  const browser = await chromium.launch()
  const ctx = await browser.newContext()

  for (const size of [...SIZES, APPLE]) {
    const page = await ctx.newPage()
    await page.setViewportSize({ width: size, height: size })
    await page.setContent(html(size), { waitUntil: 'load' })
    const buf = await page.screenshot({ type: 'png' })
    const name = size === APPLE ? 'apple-touch-icon.png' : `pwa-${size}x${size}.png`
    writeFileSync(join(PUBLIC, name), buf)
    console.log(`✓ ${name}`)
    await page.close()
  }

  await browser.close()
}

generate().catch(e => { console.error(e); process.exit(1) })
