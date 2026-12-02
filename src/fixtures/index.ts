import { test as base, expect } from '@playwright/test';
import { env } from '../../src/config/env';

type Credentials = {
  username: string;
  password: string;
};

type Fixture = {
  credentials: Credentials;
};

export const test = base.extend<Fixture>({
  // eslint-disable-next-line no-empty-pattern
  credentials: async ({}, use) => {
    await use({
      username: env.SAUCE_USERNAME,
      password: env.SAUCE_PASSWORD,
    });
  },
});

export { expect };
