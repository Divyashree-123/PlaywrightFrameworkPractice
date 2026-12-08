import { env } from '../../src/config/env';
import { test, expect } from '../../src/fixtures';

test.describe('Standard user session', () => {
  test(
    'logged-in user can open the inventory page directly',
    { tag: '@smoke' },
    async ({ page, context, inventoryPage }) => {
      await page.goto('/inventory.html');
      await expect(inventoryPage.title()).toBeVisible();
      await expect(page).toHaveURL('/inventory.html');

      const session = (await context.cookies()).find(
        (c: { name: string }) => c.name === 'session-username',
      );
      expect(session?.value).toBe(env.SAUCE_USERNAME);
    },
  );
});

test.describe('Problem user session', () => {
  test.use({ storageState: 'playwright/.auth/problem_user.json' });

  test(
    'logged-in problem user can open the inventory page directly',
    { tag: '@smoke' },
    async ({ page, context, inventoryPage }) => {
      await page.goto('/inventory.html');
      await expect(inventoryPage.title()).toBeVisible();
      await expect(page).toHaveURL('/inventory.html');

      const session = (await context.cookies()).find(
        (c: { name: string }) => c.name === 'session-username',
      );
      expect(session?.value).toBe(env.SAUCE_PROBLEM_USER);
    },
  );
});

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test(
    'should display the cart badge when an item is added to the cart',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await expect(inventoryPage.cartBadge()).toHaveText('1');
    },
  );

  test(
    'should not display the cart badge when an item is removed to the cart',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.clickCartIcon();
      await inventoryPage.removeFromCart('Sauce Labs Backpack');
      await expect(inventoryPage.cartBadge()).toHaveCount(0);
    },
  );
});
