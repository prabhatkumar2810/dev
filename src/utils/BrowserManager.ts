import { Browser, BrowserContext, Page, chromium, firefox, webkit } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export class BrowserManager {
  private static browser: Browser;
  private static context: BrowserContext;
  private static page: Page;

  /**
   * Initialize browser
   */
  static async initBrowser(): Promise<Browser> {
    const browserType = process.env.BROWSER || 'chromium';
    const headless = process.env.HEADLESS === 'false' ? false : true;
    const slowMo = parseInt(process.env.SLOW_MO || '0');

    let browser: Browser;

    switch (browserType.toLowerCase()) {
      case 'firefox':
        browser = await firefox.launch({
          headless,
          slowMo
        });
        break;
      case 'webkit':
        browser = await webkit.launch({
          headless,
          slowMo
        });
        break;
      case 'chromium':
      default:
        browser = await chromium.launch({
          headless,
          slowMo
        });
    }

    this.browser = browser;
    return browser;
  }

  /**
   * Create a new context
   */
  static async createContext(): Promise<BrowserContext> {
    if (!this.browser) {
      await this.initBrowser();
    }
    this.context = await this.browser.newContext();
    return this.context;
  }

  /**
   * Create a new page
   */
  static async createPage(): Promise<Page> {
    if (!this.context) {
      await this.createContext();
    }
    this.page = await this.context.newPage();
    return this.page;
  }

  /**
   * Get current page
   */
  static getPage(): Page {
    return this.page;
  }

  /**
   * Close page
   */
  static async closePage(): Promise<void> {
    if (this.page) {
      await this.page.close();
    }
  }

  /**
   * Close context
   */
  static async closeContext(): Promise<void> {
    if (this.context) {
      await this.context.close();
    }
  }

  /**
   * Close browser
   */
  static async closeBrowser(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
    }
  }

  /**
   * Cleanup all resources
   */
  static async cleanup(): Promise<void> {
    await this.closePage();
    await this.closeContext();
    await this.closeBrowser();
  }
}
