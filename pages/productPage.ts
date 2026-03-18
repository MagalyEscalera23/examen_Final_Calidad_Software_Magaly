import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class ProductPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async selectProduct(productName: string): Promise<void> {
    await this.page.getByRole('link', { name: productName }).click();
  }

  async addToCart(quantity: number = 1): Promise<void> {
    if (quantity > 1) {
      await this.page.getByRole('spinbutton', { name: 'Quantity' }).fill(quantity.toString());
    }
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }

  async continueShopping(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue shopping' }).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Proceed to checkout' }).click();
  }

  async getProductPrice(): Promise<string> {
    return await this.page.locator('.current-price').textContent() || '';
  }
}