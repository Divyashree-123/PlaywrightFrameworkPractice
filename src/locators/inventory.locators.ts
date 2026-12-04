import { type Page, type Locator } from '@playwright/test';

export const inventoryLocators = {
  productTitle: (page: Page): Locator => {
    return page.getByText('Products');
  },
};
