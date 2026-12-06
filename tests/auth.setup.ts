import { env } from '../src/config/env';
import { test as setUp, expect } from '../src/fixtures';

const roles = [
  {
    name: 'standardUser',
    username: env.SAUCE_USERNAME,
    authFile: 'playwright/.auth/user.json',
  },
  {
    name: 'problemUser',
    username: env.SAUCE_PROBLEM_USER,
    authFile: 'playwright/.auth/problem_user.json',
  },
];

for (const role of roles) {
  setUp(
    `authenticate as ${role.name} user`,
    { tag: '@smoke' },
    async ({ page, credentials, loginPage, inventoryPage }) => {
      await loginPage.open();
      await loginPage.login(role.username, credentials.password);
      await expect(inventoryPage.title()).toBeVisible();
      await page.context().storageState({ path: role.authFile });
    },
  );
}
