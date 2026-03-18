import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async changeLanguage(language: string): Promise<void> {
    await this.page.getByRole('button', { name: 'Language selector' }).click();
    await this.page.getByRole('link', { name: language }).click();
  }

  async navigateToCategory(category: string): Promise<void> {
    await this.page.getByRole('link', { name: category }).click();
  }

  async navigateToSubcategory(category: string, subcategory: string): Promise<void> {
    await this.page.getByRole('link', { name: category }).hover();
    await this.page.getByRole('link', { name: subcategory }).click();
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async searchProduct(query: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Search' }).fill(query);
    await this.page.getByRole('button', { name: 'Search' }).click();
  }
}