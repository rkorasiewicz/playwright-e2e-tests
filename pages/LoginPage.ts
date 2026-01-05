import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class LoginPage extends BasePage {
  readonly usernameInput = this.page.locator('[data-test="username"]');
  readonly passwordInput = this.page.locator('[data-test="password"]');
  readonly loginBtn = this.page.locator('[data-test="login-button"]');
  readonly errorMsg = this.page.locator('[data-test="error"]');

  async login(user: string, pass: string) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginBtn.click();
  }

  async verifyLoggedOut() {
    await expect(this.loginBtn).toBeVisible();
  }
}