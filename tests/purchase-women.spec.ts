import { test } from '../fixtures/pageFixtures';

test.describe('Purchase Women Clothes', () => {
  test('Navigate to Clothes > Women and purchase an item', async ({ page, homePage, productPage, cartPage }) => {
    await page.goto('/');
    await homePage.navigateToSubcategory('Clothes', 'Women');
    // Seleccionar el primer producto disponible
    await page.locator('.product-item').first().click();
    await productPage.addToCart(1);
    await productPage.proceedToCheckout();
    await cartPage.proceedToCheckout();
    await cartPage.confirmOrder();
  });
});