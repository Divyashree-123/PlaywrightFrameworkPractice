import { type Page, type Locator } from '@playwright/test';

export const loginLocators = {
  username: (page: Page): Locator => {
    return page.getByRole('textbox', { name: 'Username' });
  },
  password: (page: Page): Locator => {
    return page.getByRole('textbox', { name: 'Password' });
  },
  loginButton: (page: Page): Locator => {
    return page.getByRole('button', { name: 'Login' });
  },
};
