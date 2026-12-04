import { Page } from '@playwright/test';
import { loginLocators } from '../locators/login.locators';

export class LoginPage {
  constructor(private readonly page: Page) {}
  async open(): Promise<void> {
    await this.page.goto('/');
  }
  async login(username: string, password: string): Promise<void> {
    await loginLocators.username(this.page).fill(username);
    await loginLocators.password(this.page).fill(password);
    await loginLocators.loginButton(this.page).click();
  }
}
