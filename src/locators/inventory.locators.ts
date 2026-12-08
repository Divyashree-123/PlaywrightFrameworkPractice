import { type Page, type Locator } from '@playwright/test';

const productItem = (page: Page, productName: string): Locator => {
  return page.getByTestId('inventory-item').filter({
    has: page.getByTestId('inventory-item-name').getByText(productName, { exact: true }),
  });
};
export const inventoryLocators = {
  productTitle: (page: Page): Locator => {
    return page.getByText('Products');
  },

  addToCartButton: (page: Page, productName: string): Locator => {
    return productItem(page, productName).getByRole('button', { name: 'Add to cart' });
  },
  removefromCartButton: (page: Page, productName: string): Locator => {
    return productItem(page, productName).getByRole('button', { name: 'Remove' });
  },
  addToCartIcon: (page: Page): Locator => {
    return page.getByTestId('shopping-cart-link');
  },

  cartBadge: (page: Page): Locator => {
    return page.getByTestId('shopping-cart-badge');
  },
};
