import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 375, height: 800 } })

for (const path of [
  '/service-details/business-permits-licensing',
  '/service-details/civil-registrar',
  '/government',
  '/statistics',
]) {
  test(`the wide table on ${path} is named and keyboard scrollable`, async ({ page }) => {
    await page.goto(path)
    const table = page.locator('main table').first()
    const region = table.locator('..')
    await expect(region).toHaveRole('region')
    await expect(region).toHaveAccessibleName(/\S/)
    await expect(region).toHaveAttribute('tabindex', '0')

    await page.keyboard.press('Tab')
    await region.focus()
    await expect(region).toBeFocused()
    await expect(region).toHaveCSS('outline-style', 'solid')
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
  })
}
