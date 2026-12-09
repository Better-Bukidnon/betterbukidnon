import { expect, test } from '@playwright/test'

// Nothing inside <main> may be wider than a phone screen, or the whole page scrolls sideways (#31).
for (const width of [375, 412]) {
  test(`no sitemap page is wider than a ${width}px screen`, async ({ page, request }) => {
    test.setTimeout(180_000)
    const sitemap = await (await request.get('/sitemap.xml')).text()
    // English pages only, and one page per directory profile template: they share layouts.
    const templates = new Map<string, string>()
    for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const { pathname } = new URL(loc)
      if (/^\/(fil|ceb)(\/|$)/.test(pathname)) continue
      const template = pathname.replace(/^\/(lgus|barangays)\/.+/, '/$1/*')
      if (!templates.has(template)) templates.set(template, pathname)
    }
    const paths = [...templates.values()]
    expect(paths.length).toBeGreaterThan(0)

    await page.addInitScript(() => localStorage.setItem('bb-vol-popup-v1', '1'))
    // Map tiles, feeds and web fonts are not part of the layout under test.
    await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort())
    await page.setViewportSize({ width, height: 800 })

    const tooWide: string[] = []
    for (const pathname of paths) {
      await page.goto(pathname)
      const overflow = await page.evaluate(() => {
        const main = document.querySelector('main')
        return main ? main.scrollWidth - main.clientWidth : 0
      })
      if (overflow > 0) tooWide.push(`${pathname}: ${overflow}px too wide`)
    }
    expect(tooWide).toEqual([])
  })
}
