import { test } from '../fixtures/pageFixtures';

test.describe('Purchase Poster', () => {
  test('Search for poster, select third result and purchase', async ({ page, homePage, productPage, cartPage }) => {
    await page.goto('/');
    await homePage.searchProduct('poster');
    // Seleccionar el tercer resultado (nth(2) ya que es 0-based)
    await page.locator('.product-item').nth(2).click();
    await productPage.addToCart(1);
    await productPage.proceedToCheckout();
    await cartPage.proceedToCheckout();
    await cartPage.confirmOrder();
  });
});