import { expect, test } from '@playwright/test'

// The whole page, header and info bar included, must fit a phone screen (#65).
// mobile-overflow.spec.ts looks inside <main> only.
const paths = [
  '/',
  '/services',
  '/government',
  '/legislative',
  '/lgus',
  '/barangays',
  '/statistics',
  '/budget',
  '/projects',
  '/news',
  '/contact',
  '/faq',
  '/accessibility',
  '/privacy',
  '/terms',
  '/sitemap',
  '/fil/services',
  '/ceb/services',
]

for (const width of [320, 360, 375, 390, 412]) {
  test(`no page scrolls sideways on a ${width}px screen`, async ({ page }) => {
    test.setTimeout(120_000)
    await page.addInitScript(() => {
      localStorage.setItem('bb-vol-popup-v1', '1')
      // Without values the info bar shows "--" and is narrower than what visitors see.
      const rates = { USD: 58.12, GBP: 78.34, SAR: 15.49, AED: 15.83, JPY: 0.37, CAD: 42.1, AUD: 38.5 }
      localStorage.setItem('infobar_exchange_rates', JSON.stringify({ at: Date.now(), data: rates }))
      localStorage.setItem('infobar_weather', JSON.stringify({ at: Date.now(), data: 24 }))
    })
    await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort())
    await page.setViewportSize({ width, height: 800 })

    const tooWide: string[] = []
    for (const pathname of paths) {
      const response = await page.goto(pathname)
      expect(response?.status(), pathname).toBe(200)
      const clock = page.getByLabel('Philippine Date and Time')
      await expect(clock).toContainText(/\d{4}.*\d:\d\d [AP]M/)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      if (overflow > 0) tooWide.push(`${pathname}: ${overflow}px too wide`)
    }
    expect(tooWide).toEqual([])
  })
}
