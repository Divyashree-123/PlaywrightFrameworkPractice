import { test, expect } from '@playwright/test';
import { env } from '../../src/config/env';

test('standard user can log in and see the products page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Username' }).fill(env.SAUCE_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(env.SAUCE_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Products')).toBeVisible();
  await expect(page).toHaveURL('/inventory.html');
});
