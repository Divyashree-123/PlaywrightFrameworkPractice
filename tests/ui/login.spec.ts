import { test, expect } from '../../src/fixtures';

test(
  'standard user can log in and see the products page',
  { tag: '@smoke' },
  async ({ page, credentials }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Username' }).fill(credentials.username);
    await page.getByRole('textbox', { name: 'Password' }).fill(credentials.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Products')).toBeVisible();
    await expect(page).toHaveURL('/inventory.html');
  },
);
