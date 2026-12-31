import { expect, test } from '@playwright/test'

test('the skip link and Facebook button meet the WCAG text contrast minimum', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('bb-vol-popup-v1', '1'))
  await page.goto('/')
  const skip = page.locator('a[href="#main-content"]')
  await skip.focus()
  const facebook = page.getByRole('link', { name: 'Visit the Facebook Page' })

  for (const link of [skip, facebook]) {
    const contrast = await link.evaluate((element) => {
      function luminance(rgb: string) {
        const [r, g, b] = rgb.match(/\d+/g)!.map((value) => {
          const channel = Number(value) / 255
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
        })
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      const { color, backgroundColor } = getComputedStyle(element)
      const text = luminance(color)
      const background = luminance(backgroundColor)
      return (Math.max(text, background) + 0.05) / (Math.min(text, background) + 0.05)
    })
    expect(contrast).toBeGreaterThanOrEqual(4.5)
  }
})
