import { test, expect } from '../../src/fixtures';

test(
  'logged-in user can open the inventory page directly',
  { tag: '@smoke' },
  async ({ page, inventoryPage }) => {
    await page.goto('/inventory.html');
    await expect(inventoryPage.title()).toBeVisible();
    await expect(page).toHaveURL('/inventory.html');
  },
);
