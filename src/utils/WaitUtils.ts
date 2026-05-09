import { Page } from '@playwright/test';

export class WaitUtils {
  /**
   * Wait for an element to appear
   */
  static async waitForElement(
    page: Page,
    selector: string,
    timeout: number = 30000
  ): Promise<void> {
    await page.waitForSelector(selector, { timeout });
  }

  /**
   * Wait for element to be hidden
   */
  static async waitForElementHidden(
    page: Page,
    selector: string,
    timeout: number = 30000
  ): Promise<void> {
    await page.waitForSelector(selector, { state: 'hidden', timeout });
  }

  /**
   * Wait for a specific function condition
   */
  static async waitForFunction(
    page: Page,
    predicate: string | (() => boolean | Promise<boolean>),
    timeout: number = 30000
  ): Promise<void> {
    await page.waitForFunction(predicate, { timeout });
  }

  /**
   * Wait for navigation
   */
  static async waitForNavigation(page: Page, timeout: number = 30000): Promise<void> {
    await page.waitForNavigation({ timeout });
  }

  /**
   * Wait for URL to contain
   */
  static async waitForUrlToContain(
    page: Page,
    substring: string,
    timeout: number = 30000
  ): Promise<void> {
    await page.waitForURL(new RegExp(substring), { timeout });
  }

  /**
   * Sleep for specified milliseconds
   */
  static async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
