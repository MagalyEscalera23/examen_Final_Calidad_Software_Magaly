import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export interface UserCredentials {
  email: string;
  password: string;
}

export class AuthPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goToSignIn(): Promise<void> {
    await this.page.getByRole('link', { name: 'Sign in' }).click();
  }

  async createAccount(email: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Email' }).fill(email);
    await this.page.getByRole('button', { name: 'Create account' }).click();
  }

  async fillRegistrationForm(userData: {
    firstName: string;
    lastName: string;
    password: string;
    birthdate: { day: string; month: string; year: string };
  }): Promise<void> {
    await this.page.getByRole('textbox', { name: 'First name' }).fill(userData.firstName);
    await this.page.getByRole('textbox', { name: 'Last name' }).fill(userData.lastName);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(userData.password);
    await this.page.getByRole('combobox', { name: 'Day' }).selectOption(userData.birthdate.day);
    await this.page.getByRole('combobox', { name: 'Month' }).selectOption(userData.birthdate.month);
    await this.page.getByRole('combobox', { name: 'Year' }).selectOption(userData.birthdate.year);
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async login(credentials: UserCredentials): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Email' }).fill(credentials.email);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(credentials.password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.page.getByRole('link', { name: 'Sign out' }).isVisible();
  }
}