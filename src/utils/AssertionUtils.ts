import { Page } from '@playwright/test';

export class AssertionUtils {
  /**
   * Assert element is visible
   */
  static async assertElementVisible(page: Page, selector: string): Promise<void> {
    const isVisible = await page.isVisible(selector);
    if (!isVisible) {
      throw new Error(`Element with selector "${selector}" is not visible`);
    }
  }

  /**
   * Assert element is not visible
   */
  static async assertElementNotVisible(page: Page, selector: string): Promise<void> {
    const isVisible = await page.isVisible(selector);
    if (isVisible) {
      throw new Error(`Element with selector "${selector}" should not be visible`);
    }
  }

  /**
   * Assert element contains text
   */
  static async assertElementContainsText(
    page: Page,
    selector: string,
    text: string
  ): Promise<void> {
    const content = await page.textContent(selector);
    if (!content || !content.includes(text)) {
      throw new Error(
        `Element with selector "${selector}" does not contain text "${text}". Current text: "${content}"`
      );
    }
  }

  /**
   * Assert page title
   */
  static async assertPageTitle(page: Page, expectedTitle: string): Promise<void> {
    const title = await page.title();
    if (title !== expectedTitle) {
      throw new Error(`Page title is "${title}", expected "${expectedTitle}"`);
    }
  }

  /**
   * Assert page URL contains
   */
  static async assertUrlContains(page: Page, substring: string): Promise<void> {
    const url = page.url();
    if (!url.includes(substring)) {
      throw new Error(`Page URL "${url}" does not contain "${substring}"`);
    }
  }

  /**
   * Assert element count
   */
  static async assertElementCount(
    page: Page,
    selector: string,
    expectedCount: number
  ): Promise<void> {
    const count = await page.locator(selector).count();
    if (count !== expectedCount) {
      throw new Error(
        `Expected ${expectedCount} elements with selector "${selector}", found ${count}`
      );
    }
  }

  /**
   * Assert element attribute value
   */
  static async assertElementAttribute(
    page: Page,
    selector: string,
    attribute: string,
    expectedValue: string
  ): Promise<void> {
    const value = await page.getAttribute(selector, attribute);
    if (value !== expectedValue) {
      throw new Error(
        `Element attribute "${attribute}" is "${value}", expected "${expectedValue}"`
      );
    }
  }
}
