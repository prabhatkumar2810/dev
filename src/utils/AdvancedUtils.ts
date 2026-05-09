import { Page, Cookie } from '@playwright/test';

/// <reference lib="dom" />

/**
 * Advanced test utilities for Playwright automation
 */

export class AdvancedUtils {
  /**
   * Execute JavaScript in page context
   */
  static async executeScript(page: Page, script: string, args?: any[]): Promise<any> {
    return page.evaluate(script, args);
  }

  /**
   * Get all console messages
   */
  static async captureConsoleMessages(page: Page): Promise<string[]> {
    const messages: string[] = [];
    page.on('console', (msg) => messages.push(msg.text()));
    return messages;
  }

  /**
   * Get all network requests
   */
  static async captureNetworkRequests(page: Page, callback: () => Promise<void>): Promise<any[]> {
    const requests: any[] = [];
    page.on('request', (request) => {
      requests.push({
        url: request.url(),
        method: request.method(),
        headers: request.headers(),
      });
    });

    await callback();
    return requests;
  }

  /**
   * Check network response status
   */
  static async captureResponses(
    page: Page,
    callback: () => Promise<void>
  ): Promise<Array<{ url: string; status: number }>> {
    const responses: Array<{ url: string; status: number }> = [];
    page.on('response', (response) => {
      responses.push({
        url: response.url(),
        status: response.status(),
      });
    });

    await callback();
    return responses;
  }

  /**
   * Set viewport size
   */
  static async setViewport(page: Page, width: number, height: number): Promise<void> {
    await page.setViewportSize({ width, height });
  }

  /**
   * Get viewport size
   */
  static async getViewport(page: Page): Promise<{ width: number; height: number } | null> {
    return page.viewportSize();
  }

  /**
   * Add custom headers
   */
  static async setExtraHTTPHeaders(page: Page, headers: Record<string, string>): Promise<void> {
    await page.setExtraHTTPHeaders(headers);
  }

  /**
   * Set user agent
   */
  static async setUserAgent(page: Page, userAgent: string): Promise<void> {
    await page.context()?.addInitScript((ua) => {
      Object.defineProperty((window as any).navigator, 'userAgent', {
        get: () => ua,
      });
    }, userAgent);
  }

  /**
   * Handle file upload
   */
  static async uploadFile(page: Page, inputSelector: string, filePath: string): Promise<void> {
    await page.locator(inputSelector).setInputFiles(filePath);
  }

  /**
   * Get table data
   */
  static async getTableData(
    page: Page,
    tableSelector: string
  ): Promise<Array<Array<string>>> {
    const data = await page.locator(`${tableSelector} tbody tr`).evaluateAll((rows) =>
      rows.map((row) => {
        const cells = row.querySelectorAll('td');
        return Array.from(cells).map((cell) => (cell as Element).textContent?.trim() || '');
      })
    );

    return data;
  }

  /**
   * Get all form data
   */
  static async getFormData(page: Page, formSelector: string): Promise<Record<string, any>> {
    return page.locator(formSelector).evaluate((form: any) => {
      const formData = new FormData(form);
      const data: Record<string, any> = {};
      formData.forEach((value: any, key: string) => {
        data[key] = value;
      });
      return data;
    });
  }

  /**
   * Intercept and mock API response
   */
  static async mockApiResponse(
    page: Page,
    urlPattern: string | RegExp,
    responseData: any
  ): Promise<void> {
    // Alternative: fulfill with mock data
    await page.route(urlPattern, (route) => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(responseData),
      });
    });
  }

  /**
   * Wait for specific API response
   */
  static async waitForApiResponse(
    page: Page,
    urlPattern: string | RegExp,
    timeout: number = 30000
  ): Promise<any> {
    const responsePromise = page.waitForResponse((response) => {
      if (typeof urlPattern === 'string') {
        return response.url().includes(urlPattern);
      }
      return urlPattern.test(response.url());
    });

    return responsePromise;
  }

  /**
   * Clear storage (localStorage, sessionStorage)
   */
  static async clearStorage(page: Page): Promise<void> {
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
  }

  /**
   * Get all cookies
   */
  static async getAllCookies(page: Page): Promise<Cookie[]> {
    return page.context()?.cookies() || [];
  }

  /**
   * Add cookie
   */
  static async addCookie(page: Page, cookie: Cookie): Promise<void> {
    await page.context()?.addCookies([cookie]);
  }

  /**
   * Clear cookies
   */
  static async clearCookies(page: Page): Promise<void> {
    await page.context()?.clearCookies();
  }

  /**
   * Check element position
   */
  static async getElementPosition(
    page: Page,
    selector: string
  ): Promise<{ x: number; y: number; width: number; height: number } | null> {
    return page.locator(selector).boundingBox();
  }

  /**
   * Hover over element
   */
  static async hoverElement(page: Page, selector: string): Promise<void> {
    await page.locator(selector).hover();
  }

  /**
   * Right click element
   */
  static async rightClickElement(page: Page, selector: string): Promise<void> {
    await page.locator(selector).click({ button: 'right' });
  }

  /**
   * Double click element
   */
  static async doubleClickElement(page: Page, selector: string): Promise<void> {
    await page.locator(selector).dblclick();
  }

  /**
   * Press keyboard key
   */
  static async pressKey(page: Page, key: string): Promise<void> {
    await page.keyboard.press(key);
  }

  /**
   * Type text with delay
   */
  static async typeWithDelay(page: Page, selector: string, text: string, delay: number = 50): Promise<void> {
    await page.locator(selector).type(text, { delay });
  }

  /**
   * Get computed style
   */
  static async getComputedStyle(
    page: Page,
    selector: string,
    property: string
  ): Promise<string | null> {
    return page.locator(selector).evaluate(
      (element, prop) => (element as HTMLElement).ownerDocument.defaultView?.getComputedStyle(element).getPropertyValue(prop) || null,
      property
    );
  }

  /**
   * Get element HTML
   */
  static async getElementHTML(page: Page, selector: string): Promise<string | null> {
    return page.locator(selector).evaluate((el) => el.innerHTML);
  }

  /**
   * Get element outer HTML
   */
  static async getElementOuterHTML(page: Page, selector: string): Promise<string | null> {
    return page.locator(selector).evaluate((el) => el.outerHTML);
  }

  /**
   * Check if element has class
   */
  static async hasClass(page: Page, selector: string, className: string): Promise<boolean> {
    return page.locator(selector).evaluate(
      (el, cls) => el.classList.contains(cls),
      className
    );
  }

  /**
   * Get element classes
   */
  static async getClasses(page: Page, selector: string): Promise<string[]> {
    return page.locator(selector).evaluate((el) => Array.from(el.classList));
  }
}
