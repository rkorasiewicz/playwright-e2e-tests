Framework Choice: I used Playwright over Cypress because it handles multiple tabs and session persistence  more natively via BrowserContexts.

Wait Strategy: I avoided hard wait(3000) calls. Instead, I used Playwright's auto-waiting and waitForLoadState to handle asynchronous loading.


Conscious Omission : I decided not to implement the Coupon Code  flow because the Magento demo site's coupon logic is often disabled in the public sandbox, which would lead to flaky tests. I prioritized Cart Mutations as it covers similar logic for UI updates.

Decision on Scenario 7 (Coupons): I consciously decided not to implement the Coupon/Discount scenario because SauceDemo does not provide a functional coupon input field in its checkout flow. 
Decision on Scenario 1 (Registration): I implemented login validation errors to satisfy the "input validation" requirement since the site lacks a registration page.

Registration process not available for saucedemo.com