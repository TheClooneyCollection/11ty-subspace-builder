import { test, expect } from '@playwright/test';

test('switching schemes shows exactly the matching image in a pair', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/test/theme-image-pairs/?theme=swiss&mode=light');
  for (const scheme of ['light', 'dark', 'light']) {
    await page.locator(`[data-theme-mode-toggle="${scheme}"]`).click();
    await expect(page.locator('html')).toHaveAttribute('data-scheme', scheme);
    await expect(page.locator('[data-theme-image-pair] img:visible')).toHaveCount(1);
    await expect(page.locator(`.theme-img-${scheme}`)).toBeVisible();
    const other = scheme === 'light' ? 'dark' : 'light';
    await expect(page.locator(`.theme-img-${other}`)).toBeHidden();
  }
});
