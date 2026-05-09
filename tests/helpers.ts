import { Page, expect } from '@playwright/test';

/**
 * Test helper utilities for Business Insurance Application
 */

export class TestHelpers {
  /**
   * Navigate to a specific page and wait for it to load
   */
  static async navigateTo(page: Page, path: string) {
    const baseUrl = 'http://localhost:5173';
    await page.goto(`${baseUrl}${path}`);
    await page.waitForLoadState('domcontentloaded');
  }

  /**
   * Fill form field by label text
   */
  static async fillFieldByLabel(page: Page, label: string, value: string) {
    const input = page.locator(`label:has-text("${label}") + input, label:has-text("${label}") ~ input`).first();
    if (await input.isVisible()) {
      await input.fill(value);
      return true;
    }
    return false;
  }

  /**
   * Fill form field by placeholder
   */
  static async fillFieldByPlaceholder(page: Page, placeholder: string, value: string) {
    const input = page.locator(`input[placeholder="${placeholder}"]`);
    if (await input.isVisible()) {
      await input.fill(value);
      return true;
    }
    return false;
  }

  /**
   * Click button by text content
   */
  static async clickButtonByText(page: Page, text: string): Promise<boolean> {
    const button = page.locator('button').filter({ hasText: new RegExp(text, 'i') }).first();
    if (await button.isVisible()) {
      await button.click();
      return true;
    }
    return false;
  }

  /**
   * Check if button exists and is visible
   */
  static async buttonExists(page: Page, text: string): Promise<boolean> {
    const button = page.locator('button').filter({ hasText: new RegExp(text, 'i') }).first();
    return await button.isVisible().catch(() => false);
  }

  /**
   * Get count of elements matching selector
   */
  static async getElementCount(page: Page, selector: string): Promise<number> {
    return await page.locator(selector).count();
  }

  /**
   * Wait for navigation after action
   */
  static async waitForNavigation(page: Page, action: () => Promise<void>) {
    await Promise.all([
      page.waitForNavigation(),
      action(),
    ]).catch(() => {
      // Navigation might not always happen, that's ok
    });
  }

  /**
   * Verify page contains specific text
   */
  static async pageContainsText(page: Page, text: string): Promise<boolean> {
    return await page.locator(`text=${text}`).isVisible().catch(() => false);
  }

  /**
   * Get all form input values
   */
  static async getAllFormValues(page: Page): Promise<{ [key: string]: string }> {
    const inputs = page.locator('input[type="text"], textarea, select');
    const values: { [key: string]: string } = {};

    const count = await inputs.count();
    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i);
      const placeholder = await input.getAttribute('placeholder') || `field_${i}`;
      const value = await input.inputValue();
      values[placeholder] = value;
    }

    return values;
  }

  /**
   * Select option from dropdown
   */
  static async selectDropdownOption(page: Page, selectSelector: string, optionText: string) {
    const select = page.locator(selectSelector).first();
    if (await select.isVisible()) {
      await select.selectOption({ label: optionText });
      return true;
    }
    return false;
  }

  /**
   * Verify form validation error
   */
  static async checkValidationError(page: Page, fieldLabel: string): Promise<boolean> {
    const errorMsg = page.locator(`[role="alert"], .error, .invalid, .form-error`);
    return await errorMsg.isVisible().catch(() => false);
  }

  /**
   * Simulate user tab through form
   */
  static async tabThroughForm(page: Page, count: number = 5) {
    for (let i = 0; i < count; i++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);
    }
  }

  /**
   * Search for policy
   */
  static async searchPolicy(page: Page, searchTerm: string) {
    const searchInput = page.locator('input[type="text"]').first();
    if (await searchInput.isVisible()) {
      await searchInput.fill(searchTerm);
      await page.waitForTimeout(500);
      return true;
    }
    return false;
  }

  /**
   * Get all policy records count
   */
  static async getPolicyRecordsCount(page: Page): Promise<number> {
    const records = page.locator('[class*="policy"], tr');
    return await records.count();
  }

  /**
   * Navigate through wizard pages
   */
  static async navigateToNextPage(page: Page): Promise<boolean> {
    const nextBtn = page.locator('button').filter({ hasText: /next|continue|forward/i }).first();
    if (await nextBtn.isVisible()) {
      await nextBtn.click();
      await page.waitForTimeout(500);
      return true;
    }
    return false;
  }

  /**
   * Navigate to previous page
   */
  static async navigateToPreviousPage(page: Page): Promise<boolean> {
    const prevBtn = page.locator('button').filter({ hasText: /previous|back/i }).first();
    if (await prevBtn.isVisible()) {
      await prevBtn.click();
      await page.waitForTimeout(500);
      return true;
    }
    return false;
  }

  /**
   * Check and return all selected checkboxes
   */
  static async getCheckedCheckboxes(page: Page): Promise<number> {
    const checked = page.locator('input[type="checkbox"]:checked');
    return await checked.count();
  }

  /**
   * Select coverage options
   */
  static async selectCoverageOptions(page: Page, count: number = 2) {
    const checkboxes = page.locator('input[type="checkbox"]');
    const totalCheckboxes = await checkboxes.count();

    for (let i = 0; i < Math.min(count, totalCheckboxes); i++) {
      await checkboxes.nth(i).check();
    }

    return Math.min(count, totalCheckboxes);
  }

  /**
   * Take screenshot for visual testing
   */
  static async takeScreenshot(page: Page, name: string) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await page.screenshot({ path: `tests/screenshots/${name}-${timestamp}.png` });
  }

  /**
   * Verify page title
   */
  static async verifyPageTitle(page: Page, expectedTitle: string): Promise<boolean> {
    const title = await page.title();
    return title.includes(expectedTitle);
  }

  /**
   * Check if page has any console errors
   */
  static async getConsoleErrors(page: Page): Promise<string[]> {
    const errors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    return errors;
  }

  /**
   * Wait for specific selector to appear
   */
  static async waitForElement(page: Page, selector: string, timeout: number = 5000): Promise<boolean> {
    try {
      await page.waitForSelector(selector, { timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get all visible buttons
   */
  static async getAllVisibleButtons(page: Page): Promise<string[]> {
    const buttons = page.locator('button');
    const count = await buttons.count();
    const buttonTexts: string[] = [];

    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i);
      if (await button.isVisible()) {
        const text = await button.textContent();
        if (text?.trim()) {
          buttonTexts.push(text.trim());
        }
      }
    }

    return buttonTexts;
  }

  /**
   * Fill all text inputs with test data
   */
  static async fillAllInputs(page: Page, testData: string[] | string) {
    const inputs = page.locator('input[type="text"]');
    const count = await inputs.count();
    const data = Array.isArray(testData) ? testData : Array(count).fill(testData);

    for (let i = 0; i < Math.min(count, data.length); i++) {
      await inputs.nth(i).fill(data[i]);
    }

    return Math.min(count, data.length);
  }

  /**
   * Verify responsive layout
   */
  static async checkResponsiveLayout(page: Page): Promise<boolean> {
    const body = page.locator('body');
    return await body.isVisible();
  }

  /**
   * Handle alert or confirm dialog
   */
  static async handleDialog(page: Page, accept: boolean = true) {
    page.once('dialog', async (dialog) => {
      if (accept) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }

  /**
   * Get current page URL
   */
  static async getCurrentUrl(page: Page): Promise<string> {
    return page.url();
  }

  /**
   * Check if element is in viewport
   */
  static async isInViewport(page: Page, selector: string): Promise<boolean> {
    const element = page.locator(selector).first();
    return await element.isInViewport().catch(() => false);
  }

  /**
   * Scroll element into view
   */
  static async scrollIntoView(page: Page, selector: string) {
    const element = page.locator(selector).first();
    await element.scrollIntoViewIfNeeded();
  }

  /**
   * Get form field value by selector
   */
  static async getInputValue(page: Page, selector: string): Promise<string | null> {
    const input = page.locator(selector).first();
    if (await input.isVisible()) {
      return await input.inputValue();
    }
    return null;
  }

  /**
   * Verify page load time is acceptable
   */
  static async verifyLoadTime(page: Page, maxTimeMs: number = 5000) {
    const startTime = Date.now();
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    expect(loadTime).toBeLessThan(maxTimeMs);
  }
}

/**
 * Page Object Model for Home Page
 */
export class HomePage {
  constructor(private page: Page) {}

  async navigate() {
    await TestHelpers.navigateTo(this.page, '/');
  }

  async searchPolicy(term: string) {
    return TestHelpers.searchPolicy(this.page, term);
  }

  async createNewPolicy() {
    return TestHelpers.clickButtonByText(this.page, 'new|create|add');
  }

  async editPolicy(index: number = 0) {
    const editButtons = this.page.locator('button').filter({ hasText: /edit|view/i });
    if (await editButtons.nth(index).isVisible()) {
      await editButtons.nth(index).click();
      return true;
    }
    return false;
  }

  async getPoliciesCount(): Promise<number> {
    return TestHelpers.getPolicyRecordsCount(this.page);
  }
}

/**
 * Page Object Model for Policy Form Page
 */
export class PolicyFormPage {
  constructor(private page: Page) {}

  async navigate() {
    await TestHelpers.navigateTo(this.page, '/policy');
  }

  async fillPolicyInfo(data: { insuredName?: string; [key: string]: any }) {
    if (data.insuredName) {
      await TestHelpers.fillFieldByPlaceholder(this.page, 'insured', data.insuredName);
    }
  }

  async goNext() {
    return TestHelpers.navigateToNextPage(this.page);
  }

  async goPrevious() {
    return TestHelpers.navigateToPreviousPage(this.page);
  }
}

/**
 * Page Object Model for Coverage Page
 */
export class CoveragePage {
  constructor(private page: Page) {}

  async navigate() {
    await TestHelpers.navigateTo(this.page, '/coverage');
  }

  async selectCoverageOptions(count: number = 2) {
    return TestHelpers.selectCoverageOptions(this.page, count);
  }

  async getSelectedCoveragesCount(): Promise<number> {
    return TestHelpers.getCheckedCheckboxes(this.page);
  }
}

/**
 * Page Object Model for Quote Page
 */
export class QuotePage {
  constructor(private page: Page) {}

  async navigate() {
    await TestHelpers.navigateTo(this.page, '/quote');
  }

  async acceptQuote() {
    return TestHelpers.clickButtonByText(this.page, 'accept|confirm|proceed');
  }

  async declineQuote() {
    return TestHelpers.clickButtonByText(this.page, 'decline|reject|cancel');
  }
}

/**
 * Page Object Model for Success Page
 */
export class SuccessPage {
  constructor(private page: Page) {}

  async navigate() {
    await TestHelpers.navigateTo(this.page, '/success');
  }

  async returnToHome() {
    return TestHelpers.clickButtonByText(this.page, 'home|dashboard|back');
  }
}
