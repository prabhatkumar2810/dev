import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  // Locators
  private firstNameInput = 'input[name="firstName"]';
  private lastNameInput = 'input[name="lastName"]';
  private emailInput = 'input[type="email"]';
  private passwordInput = 'input[type="password"]';
  private confirmPasswordInput = 'input[name="confirmPassword"]';
  private agreeCheckbox = 'input[type="checkbox"]';
  private registerButton = 'button:has-text("Register")';
  private successMessage = '.success-message';
  private errorMessages = '.error-message';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to register page
   */
  async navigate(): Promise<void> {
    const baseUrl = process.env.BASE_URL || 'https://example.com';
    await this.goto(`${baseUrl}/register`);
  }

  /**
   * Verify register page is loaded
   */
  async verifyPageLoaded(): Promise<boolean> {
    return this.isVisible(this.firstNameInput);
  }

  /**
   * Fill registration form
   */
  async fillRegistrationForm(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    confirmPassword: string
  ): Promise<void> {
    await this.fill(this.firstNameInput, firstName);
    await this.fill(this.lastNameInput, lastName);
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.fill(this.confirmPasswordInput, confirmPassword);
  }

  /**
   * Check agree to terms checkbox
   */
  async agreeToTerms(): Promise<void> {
    await this.click(this.agreeCheckbox);
  }

  /**
   * Click register button
   */
  async clickRegisterButton(): Promise<void> {
    await this.click(this.registerButton);
  }

  /**
   * Complete registration
   */
  async register(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    confirmPassword: string
  ): Promise<void> {
    await this.fillRegistrationForm(firstName, lastName, email, password, confirmPassword);
    await this.agreeToTerms();
    await this.clickRegisterButton();
  }

  /**
   * Get success message
   */
  async getSuccessMessage(): Promise<string | null> {
    return this.getText(this.successMessage);
  }

  /**
   * Is success message visible
   */
  async isSuccessVisible(): Promise<boolean> {
    return this.isVisible(this.successMessage);
  }

  /**
   * Get error messages
   */
  async getErrorMessages(): Promise<string[]> {
    return this.getAllText(this.errorMessages);
  }

  /**
   * Is error visible
   */
  async isErrorVisible(): Promise<boolean> {
    return this.isVisible(this.errorMessages);
  }
}
