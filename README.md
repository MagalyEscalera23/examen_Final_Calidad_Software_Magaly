# PrestaShop Automation Framework

This is a professional automation testing framework using Playwright with TypeScript and Page Object Model (POM) for testing the PrestaShop demo site.

## Architecture

- **Scalability**: Organized folder structure separating pages, tests, fixtures, and utils.
- **Modularity**: BasePage with common methods, Playwright fixtures for automatic page instantiation.
- **CI/CD Ready**: Configured for parallel execution, retries, and HTML reports.

## Structure

- `pages/`: Page Object classes (BasePage, AuthPage, HomePage, ProductPage, CartPage)
- `tests/`: Test specifications
- `fixtures/`: Playwright test fixtures
- `utils/`: Helper utilities

## Setup

1. Install dependencies: `npm install`
2. Install browsers: `npx playwright install`
3. Run tests: `npm test`
4. View reports: `npm run report`

## Test Suites

- Authentication: Registration and login flows
- Purchases: Various purchase scenarios
- Language: Language switching and validation