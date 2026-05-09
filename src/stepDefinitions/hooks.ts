import { Before, After, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { Page } from '@playwright/test';
import { BrowserManager } from '../utils/BrowserManager';

// Set timeout for cucumber steps
setDefaultTimeout(60 * 1000);

// Global variable to store page instance
let page: Page;

/**
 * Hook - runs before each scenario
 */
Before(async function () {
  // Initialize browser and create page
  await BrowserManager.initBrowser();
  const context = await BrowserManager.createContext();
  page = await BrowserManager.createPage();

  // Attach page to world so it can be used in step definitions
  this.page = page;
});

/**
 * Hook - runs after each scenario
 */
After(async function (scenario: any) {
  // Take screenshot on failure
  if (scenario.result.status === Status.FAILED) {
    const image = await page.screenshot({ fullPage: true });
    this.attach(image, 'image/png');
  }

  // Cleanup
  await BrowserManager.cleanup();
});

export { page };
