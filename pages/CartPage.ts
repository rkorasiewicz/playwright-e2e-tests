import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class CartPage extends BasePage {
  readonly cartItems = this.page.locator('[data-test="inventory-item"]');
  readonly removeBtn = this.page.getByRole('button', {name: 'Remove'})

  async removeItem() {
    const initialCount = await this.cartItems.count();
    await this.removeBtn.first().click();
    await expect(this.cartItems).toHaveCount(initialCount - 1);
  }
}