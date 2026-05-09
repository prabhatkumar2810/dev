import { Browser, BrowserContext, Page } from '@playwright/test';

export class BasePage {
  protected page!: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Get the current URL
   */
  async getUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Click on an element
   */
  async click(selector: string): Promise<void> {
    await this.page.click(selector);
  }

  /**
   * Fill text in an input field
   */
  async fill(selector: string, text: string): Promise<void> {
    await this.page.fill(selector, text);
  }

  /**
   * Get text content of an element
   */
  async getText(selector: string): Promise<string | null> {
    return this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   */
  async isVisible(selector: string): Promise<boolean> {
    return this.page.isVisible(selector);
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout: number = 30000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Scroll to element
   */
  async scrollToElement(selector: string): Promise<void> {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Select dropdown option by text
   */
  async selectByText(selector: string, text: string): Promise<void> {
    await this.page.selectOption(selector, { label: text });
  }

  /**
   * Select dropdown option by value
   */
  async selectByValue(selector: string, value: string): Promise<void> {
    await this.page.selectOption(selector, value);
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(fileName: string): Promise<void> {
    await this.page.screenshot({ path: `reports/${fileName}.png` });
  }

  /**
   * Get attribute value
   */
  async getAttribute(selector: string, attributeName: string): Promise<string | null> {
    return this.page.getAttribute(selector, attributeName);
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation(): Promise<void> {
    await this.page.waitForNavigation();
  }

  /**
   * Reload page
   */
  async reload(): Promise<void> {
    await this.page.reload();
  }

  /**
   * Accept alert/dialog
   */
  async acceptAlert(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept());
  }

  /**
   * Dismiss alert/dialog
   */
  async dismissAlert(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.dismiss());
  }

  /**
   * Wait for timeout (milliseconds)
   */
  async wait(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Get all text content matching selector
   */
  async getAllText(selector: string): Promise<string[]> {
    return this.page.locator(selector).allTextContents();
  }

  /**
   * Check element exists
   */
  async isElementPresent(selector: string): Promise<boolean> {
    try {
      await this.page.waitForSelector(selector, { timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
