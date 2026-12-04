import { test, expect } from '../../src/fixtures';
test.use({ storageState: { cookies: [], origins: [] } });

test(
  'standard user can log in and see the products page',
  { tag: '@smoke' },
  async ({ page, credentials, loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
    await expect(inventoryPage.title()).toBeVisible();
    await expect(page).toHaveURL('/inventory.html');
  },
);
