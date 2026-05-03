import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly title: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByText('Your Cart');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async getCartItem(productName: string) {
    // Locate the cart item container by its product text
    return this.page.getByTestId('inventory-item').filter({ hasText: productName });
  }

  async removeCartItem(productName: string) {
    const item = await this.getCartItem(productName);
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async gotoCheckout() {
    await this.checkoutButton.click();
  }
}
