import { expect, test } from '@playwright/test'

test('links in paragraphs, lists and Markdown tables are underlined at rest', async ({ page }) => {
  for (const path of ['/government/officials', '/legislative', '/accessibility']) {
    await page.goto(path)
    const links = page.locator('main p a')
    await expect(links.first()).toBeVisible()
    for (const link of await links.all()) {
      await expect(link).toHaveCSS('text-decoration-line', 'underline')
    }
  }
  await page.goto('/service-details/civil-registrar')
  await expect(page.locator('main li a').first()).toHaveCSS('text-decoration-line', 'underline')
  await expect(page.locator('main td a').first()).toHaveCSS('text-decoration-line', 'underline')
})

test('navigation, buttons and cards keep their default decoration', async ({ page }) => {
  await page.goto('/government')
  await expect(page.locator('nav a').first()).toHaveCSS('text-decoration-line', 'none')
  await expect(page.getByRole('link', { name: 'See all elected officials' })).toHaveCSS(
    'text-decoration-line',
    'none',
  )
  await expect(page.locator('main a:has(h3)').first()).toHaveCSS('text-decoration-line', 'none')
  await page.goto('/budget')
  await expect(page.locator('main li a').first()).toHaveCSS('text-decoration-line', 'none')
})
