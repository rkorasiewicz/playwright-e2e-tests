import { BasePage } from './BasePage';

export class CatalogPage extends BasePage {
  readonly sortDropdown = this.page.locator('[data-test="product-sort-container"]');
  readonly inventoryItems = this.page.locator('[data-test="inventory-item"]');
  readonly cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');

  async filterByPriceLowToHigh() {
    await this.sortDropdown.selectOption('lohi');
  }

  async addItemToCart(index: number = 0) {
    await this.inventoryItems.nth(index).getByRole('button').click(); 
  }

  async openProductDetails(name: string) {
    await this.page.click(`text=${name}`);
  }
}