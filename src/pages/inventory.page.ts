import { Locator, Page } from '@playwright/test';
import { inventoryLocators } from '../locators/inventory.locators';

export class InventoryPage {
  constructor(private readonly page: Page) {}
  title(): Locator {
    return inventoryLocators.productTitle(this.page);
  }
}
