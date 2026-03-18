import { test } from '../fixtures/pageFixtures';

test.describe('Language Tests', () => {
  test('Change site language and validate key texts', async ({ page, homePage }) => {
    await page.goto('/');
    await homePage.changeLanguage('Français');
    // Validar que algunos textos cambiaron, por ejemplo, el título de la página o elementos específicos
    const title = await homePage.getPageTitle();
    // Asumir lógica de validación
  });
});