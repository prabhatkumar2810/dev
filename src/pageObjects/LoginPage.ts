import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Locators
  private emailInput = 'input[type="email"]';
  private passwordInput = 'input[type="password"]';
  private loginButton = 'button:has-text("Login")';
  private errorMessage = '.error-message';
  private rememberMeCheckbox = 'input[type="checkbox"]';
  private forgotPasswordLink = 'a:has-text("Forgot Password")';
  private signupLink = 'a:has-text("Sign Up")';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigate(): Promise<void> {
    const baseUrl = process.env.BASE_URL || 'https://example.com';
    await this.goto(`${baseUrl}/login`);
  }

  /**
   * Verify login page is loaded
   */
  async verifyPageLoaded(): Promise<boolean> {
    return this.isVisible(this.emailInput);
  }

  /**
   * Enter email
   */
  async enterEmail(email: string): Promise<void> {
    await this.fill(this.emailInput, email);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Login with credentials
   */
  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string | null> {
    return this.getText(this.errorMessage);
  }

  /**
   * Is error visible
   */
  async isErrorVisible(): Promise<boolean> {
    return this.isVisible(this.errorMessage);
  }

  /**
   * Click remember me checkbox
   */
  async clickRememberMe(): Promise<void> {
    await this.click(this.rememberMeCheckbox);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword(): Promise<void> {
    await this.click(this.forgotPasswordLink);
  }

  /**
   * Click signup link
   */
  async clickSignup(): Promise<void> {
    await this.click(this.signupLink);
  }
}
