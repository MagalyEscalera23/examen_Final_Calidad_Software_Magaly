import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async increaseQuantity(productIndex: number, quantity: number): Promise<void> {
    const quantityInput = this.page.locator('.cart-item').nth(productIndex).getByRole('spinbutton');
    await quantityInput.fill(quantity.toString());
  }

  async removeProduct(productIndex: number): Promise<void> {
    await this.page.locator('.cart-item').nth(productIndex).getByRole('button', { name: 'Remove' }).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Proceed to checkout' }).click();
  }

  async getTotalPrice(): Promise<string> {
    return await this.page.locator('.cart-total').textContent() || '';
  }

  async confirmOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Place order' }).click();
  }
}