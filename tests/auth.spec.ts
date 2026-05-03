import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { testData } from '../utils/test-data';

test.describe('Authentication Flows', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test('Successful login', async ({ page }) => {
    const { username, password } = testData.users.standard;
    await loginPage.login(username, password);
    
    // Assert successful redirect to inventory
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.title).toBeVisible();
  });

  test('Login failure with invalid credentials', async () => {
    const { username, password } = testData.users.invalid;
    await loginPage.login(username, password);
    
    // Assert error message appearance
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('Locked user cannot log in', async () => {
    const { username, password } = testData.users.lockedOut;
    await loginPage.login(username, password);
    
    // Assert error message appearance
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

  test('Access protected route without login', async ({ page }) => {
    // Attempt to navigate directly to inventory page without login
    await page.goto('/inventory.html');
    
    // Should be redirected or show an error on login page
    await expect(page).toHaveURL(/.*(?!inventory.html).*/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('You can only access \'/inventory.html\' when you are logged in.');
  });

  test('Error handling and recovery (fail login then succeed)', async ({ page }) => {
    // 1. Fail login
    const invalidUser = testData.users.invalid;
    await loginPage.login(invalidUser.username, invalidUser.password);
    await expect(loginPage.errorMessage).toBeVisible();

    // 2. Clear fields and succeed
    const validUser = testData.users.standard;
    await loginPage.usernameInput.clear();
    await loginPage.passwordInput.clear();
    
    // The close button for error clears it, or we just fill again
    await loginPage.login(validUser.username, validUser.password);
    
    // 3. Assert success
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.title).toBeVisible();
  });
});
