import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { testData } from '../utils/test-data';

test.describe('Checkout Flows', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    
    await loginPage.goto();
    const { username, password } = testData.users.standard;
    await loginPage.login(username, password);

    // Pre-condition: Add an item and go to checkout
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.gotoCart();
    await cartPage.gotoCheckout();
  });

  test('Successful purchase flow (end-to-end)', async ({ page }) => {
    // 1. Fill information
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continueCheckout();
    
    // 2. Verify we are on the overview page
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    // 3. Verify total price calculation is present
    await expect(checkoutPage.summarySubtotalLabel).toBeVisible();
    await expect(checkoutPage.summaryTaxLabel).toBeVisible();
    await expect(checkoutPage.summaryTotalLabel).toBeVisible();
    
    // 4. Finish checkout
    await checkoutPage.finishCheckout();
    
    // 5. Verify completion
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(checkoutPage.completeHeader).toBeVisible();
  });

  test('Checkout form validation (missing required fields)', async () => {
    // 1. Leave fields empty and continue
    await checkoutPage.continueCheckout();
    
    // 2. Assert error message
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
    
    // 3. Fill first name, leave others empty
    await checkoutPage.firstNameInput.fill('John');
    await checkoutPage.continueCheckout();
    await expect(checkoutPage.errorMessage).toContainText('Error: Last Name is required');
    
    // 4. Fill last name, leave postal code empty
    await checkoutPage.lastNameInput.fill('Doe');
    await checkoutPage.continueCheckout();
    await expect(checkoutPage.errorMessage).toContainText('Error: Postal Code is required');
  });

  test('Cancel checkout and return safely', async ({ page }) => {
    // 1. Click cancel on the first checkout step
    await checkoutPage.cancelCheckout();
    
    // 2. Verify returned to cart
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(cartPage.title).toBeVisible();
    
    // 3. Go back to checkout, fill info, and cancel on the second step
    await cartPage.gotoCheckout();
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continueCheckout();
    
    // 4. Cancel from the overview page
    await checkoutPage.cancelCheckout();
    
    // 5. Verify returned to inventory (saucedemo cancel on step 2 goes to inventory)
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.title).toBeVisible();
  });
});
