import { Locator, Page } from '@playwright/test';
import { inventoryLocators } from '../locators/inventory.locators';

export class InventoryPage {
  constructor(private readonly page: Page) {}
  title(): Locator {
    return inventoryLocators.productTitle(this.page);
  }
  cartBadge(): Locator {
    return inventoryLocators.cartBadge(this.page);
  }
  clickCartIcon(): Promise<void> {
    return inventoryLocators.addToCartIcon(this.page).click();
  }
  addToCart(productName: string): Promise<void> {
    return inventoryLocators.addToCartButton(this.page, productName).click();
  }
  removeFromCart(productName: string): Promise<void> {
    return inventoryLocators.removefromCartButton(this.page, productName).click();
  }
}
