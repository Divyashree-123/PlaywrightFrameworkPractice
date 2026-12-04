import { test as setUp, expect } from '../src/fixtures';

const authFile = 'playwright/.auth/user.json';

setUp(
  'standard user can log in and see the products page',
  { tag: '@smoke' },
  async ({ page, credentials, loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
    await expect(inventoryPage.title()).toBeVisible();
    await page.context().storageState({ path: authFile });
  },
);
