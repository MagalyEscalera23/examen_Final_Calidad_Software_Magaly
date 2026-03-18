import { test } from '../fixtures/pageFixtures';

test.describe('Purchase Multiple Items', () => {
  test('Purchase 8 varied items with quantities', async ({ page, homePage, productPage, cartPage }) => {
    await page.goto('/');
    // Navegar a diferentes categorías para seleccionar artículos variados
    const categories = ['Clothes', 'Accessories', 'Art'];
    let itemCount = 0;
    for (const category of categories) {
      await homePage.navigateToCategory(category);
      // Asumir que hay productos; seleccionar los primeros
      const products = await page.locator('.product-item').all();
      for (let i = 0; i < Math.min(3, products.length) && itemCount < 8; i++, itemCount++) {
        await products[i].click();
        const quantity = Math.floor(Math.random() * 5) + 1;
        await productPage.addToCart(quantity);
        await productPage.continueShopping();
        await page.goBack(); // Volver a la categoría
      }
    }
    await productPage.proceedToCheckout();
    await cartPage.proceedToCheckout();
    await cartPage.confirmOrder();
  });
});