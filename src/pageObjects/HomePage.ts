import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Locators
  private searchInput = 'input[placeholder="Search"]';
  private searchButton = 'button:has-text("Search")';
  private results = '.search-results';
  private header = 'h1';
  private navigationMenu = 'nav';
  private loginButton = 'a:has-text("Login")';
  private signupButton = 'a:has-text("Sign Up")';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to home page
   */
  async navigate(): Promise<void> {
    const baseUrl = process.env.BASE_URL || 'https://example.com';
    await this.goto(baseUrl);
  }

  /**
   * Verify home page is loaded
   */
  async verifyPageLoaded(): Promise<boolean> {
    return this.isVisible(this.header);
  }

  /**
   * Search for a term
   */
  async search(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
  }

  /**
   * Get search results
   */
  async getSearchResults(): Promise<boolean> {
    return this.isVisible(this.results);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Click new submission button
   */
  async clickNewSubmission(): Promise<void> {
    await this.click('button:has-text("New Submission")');
  }

  /**
   * Click signup button
   */
  async clickSignup(): Promise<void> {
    await this.click(this.signupButton);
  }

  /**
   * Verify navigation menu is visible
   */
  async isNavigationVisible(): Promise<boolean> {
    return this.isVisible(this.navigationMenu);
  }

  /**
   * Get page header text
   */
  async getHeaderText(): Promise<string | null> {
    return this.getText(this.header);
  }
}
