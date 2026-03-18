import { test } from '../fixtures/pageFixtures';
import { generateRandomEmail } from '../utils/helpers';

test.describe('Authentication Tests', () => {
  test('Complete registration and login flow', async ({ page, authPage }) => {
    await page.goto('/');
    await authPage.goToSignIn();

    const email = generateRandomEmail();
    await authPage.createAccount(email);

    await authPage.fillRegistrationForm({
      firstName: 'John',
      lastName: 'Doe',
      password: 'TestPass123!',
      birthdate: { day: '15', month: '5', year: '1990' },
    });

    await authPage.login({ email, password: 'TestPass123!' });
    await authPage.isLoggedIn();
  });
});