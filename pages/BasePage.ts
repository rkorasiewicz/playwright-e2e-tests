import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly acceptCookiesBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.acceptCookiesBtn = page.locator('button[data-role="accept-consent"]');
  }

  async navigate(path: string = '/') {
    await this.page.goto(path);
  }
}