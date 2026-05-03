import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByText('Products');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async addToCart(productName: string) {
    // Navigate to the product card using its text, then click its Add to cart button
    const productCard = this.page.getByTestId('inventory-item').filter({ hasText: productName });
    await productCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(productName: string) {
    const productCard = this.page.getByTestId('inventory-item').filter({ hasText: productName });
    await productCard.getByRole('button', { name: 'Remove' }).click();
  }

  async openProductDetails(productName: string) {
    await this.page.getByText(productName).click();
  }

  async gotoCart() {
    await this.cartLink.click();
  }
}
