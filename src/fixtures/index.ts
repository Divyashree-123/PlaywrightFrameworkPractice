import { test as base, expect } from '@playwright/test';
import { env } from '../../src/config/env';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

type Credentials = {
  username: string;
  password: string;
};

type Fixture = {
  credentials: Credentials;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<Fixture>({
  // eslint-disable-next-line no-empty-pattern
  credentials: async ({}, use) => {
    await use({
      username: env.SAUCE_USERNAME,
      password: env.SAUCE_PASSWORD,
    });
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect };
