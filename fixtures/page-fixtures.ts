import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CatalogPage } from '../pages/CatalogPage';
import { CartPage } from '../pages/CartPage';

type MyFixtures = {
  loginPage: LoginPage;
  catalogPage: CatalogPage;
  cartPage: CartPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => await use(new LoginPage(page)),
  catalogPage: async ({ page }, use) => await use(new CatalogPage(page)),
  cartPage: async ({ page }, use) => await use(new CartPage(page)),
});

export { expect } from '@playwright/test';