import { test, expect } from '../fixtures/base.js';

test('opens the trial page', async ({ page }) => {
  await page.goto(new URL('../../index.html', import.meta.url).href);
  await expect(page).toHaveTitle('Merge queue trial');
});
