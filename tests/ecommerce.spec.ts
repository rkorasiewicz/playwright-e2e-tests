import { test, expect } from '../fixtures/page-fixtures';
import { BasePage } from '../pages/BasePage';

test.describe('SauceDemo E-commerce user journey', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Login & Session persistence', async ({ loginPage, page }) => {
    // Validation case: Login with empty fields 
    await loginPage.login('', '');
    await expect(loginPage.errorMsg).toContainText('Username is required');

    // Valid Login
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);

    // Session persistence (Refresh)
    await page.reload();
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('Scenario 3, 4 & 5: Discovery & Adding to Cart', async ({ loginPage, catalogPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    // Path A: Filter by Price
    await catalogPage.filterByPriceLowToHigh();
    
    // Path B: Open Details
    await catalogPage.openProductDetails('Sauce Labs Onesie');
    
    // Add to Cart and verify badge
    await catalogPage.page.click('[data-test="add-to-cart"]');
    await expect(catalogPage.cartBadge).toHaveText('1');
  });

  test('Scenario 6: Cart Mutations', async ({ loginPage, catalogPage, cartPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    
    await catalogPage.addItemToCart(0);
    await catalogPage.navigate('/cart.html');
    
    // Remove item and verify totals/count
    await cartPage.removeItem();
  });
});