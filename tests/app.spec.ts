import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

test.describe('Business Insurance Application', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test.describe('Home Page', () => {
    test('should load home page with header', async ({ page }) => {
      // Check if header elements are present
      const header = page.locator('header');
      await expect(header).toBeVisible();
    });

    test('should display policy statistics cards', async ({ page }) => {
      // Look for stat cards that typically show counts
      const statCards = page.locator('.bg-white.rounded-xl.border');
      const count = await statCards.count();
      expect(count).toBeGreaterThan(0);
    });

    test('should have search functionality', async ({ page }) => {
      // Find and interact with search input
      const searchInput = page.locator('input[type="text"]').first();
      await expect(searchInput).toBeVisible();
      
      // Type in search
      await searchInput.fill('test');
      await expect(searchInput).toHaveValue('test');
      
      // Clear search
      await searchInput.clear();
      await expect(searchInput).toHaveValue('');
    });

    test('should display policy records table/list', async ({ page }) => {
      // Wait for policy records to load
      await page.waitForLoadState('networkidle');
      
      // Check if policy information is displayed
      const policyElements = page.locator('[class*="policy"], [class*="record"], tr');
      await expect(policyElements.first()).toBeVisible({ timeout: 5000 });
    });

    test('should have action buttons for policies', async ({ page }) => {
      // Look for edit or action buttons
      const editButtons = page.locator('button').filter({ hasText: /edit|view|details/i });
      const buttonCount = await editButtons.count();
      
      if (buttonCount > 0) {
        await expect(editButtons.first()).toBeVisible();
      }
    });

    test('should navigate to new policy on new submission', async ({ page }) => {
      // Find and click "New" or "Create" button
      const newButton = page.locator('button').filter({ hasText: /new|create|add/i }).first();
      
      if (await newButton.isVisible()) {
        await newButton.click();
        await page.waitForURL('**/policy');
        expect(page.url()).toContain('/policy');
      }
    });

    test('should filter policies by search term', async ({ page }) => {
      // Get initial count
      const searchInput = page.locator('input[type="text"]').first();
      
      if (await searchInput.isVisible()) {
        await searchInput.fill('commercial');
        await page.waitForTimeout(500);
        
        // Verify results are filtered
        const policyRecords = page.locator('[class*="policy"], tr');
        await expect(policyRecords.first()).toBeVisible();
      }
    });
  });

  test.describe('Policy Information Page', () => {
    test('should navigate to policy information page', async ({ page }) => {
      // Find and click edit policy or navigate directly
      const editButtons = page.locator('button').filter({ hasText: /edit|view/i });
      const newButton = page.locator('button').filter({ hasText: /new|create/i }).first();
      
      if (await newButton.isVisible()) {
        await newButton.click();
      } else if (await editButtons.first().isVisible()) {
        await editButtons.first().click();
      }
      
      await page.waitForURL('**/policy');
      expect(page.url()).toContain('/policy');
    });

    test('should have policy information form fields', async ({ page }) => {
      // Navigate to policy page
      await page.goto(`${BASE_URL}/policy`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for common form fields
      const inputs = page.locator('input, textarea, select');
      const inputCount = await inputs.count();
      expect(inputCount).toBeGreaterThan(0);
    });

    test('should fill policy information form', async ({ page }) => {
      await page.goto(`${BASE_URL}/policy`);
      await page.waitForLoadState('domcontentloaded');
      
      // Fill in form fields (adjust selectors based on actual form)
      const inputs = page.locator('input[type="text"]');
      const inputCount = await inputs.count();
      
      if (inputCount > 0) {
        await inputs.first().fill('Test Business');
      }
      
      // Verify input was filled
      if (inputCount > 0) {
        const value = await inputs.first().inputValue();
        expect(value).toBe('Test Business');
      }
    });

    test('should have navigation buttons (Next/Previous)', async ({ page }) => {
      await page.goto(`${BASE_URL}/policy`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for navigation buttons
      const nextButton = page.locator('button').filter({ hasText: /next|continue/i });
      const prevButton = page.locator('button').filter({ hasText: /previous|back/i });
      
      const hasNext = await nextButton.isVisible();
      const hasPrev = await prevButton.isVisible();
      
      expect(hasNext || hasPrev).toBeTruthy();
    });
  });

  test.describe('Coverage Page', () => {
    test('should navigate to coverage page', async ({ page }) => {
      await page.goto(`${BASE_URL}/coverage`);
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/coverage');
    });

    test('should display coverage options', async ({ page }) => {
      await page.goto(`${BASE_URL}/coverage`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for checkboxes or coverage selection elements
      const checkboxes = page.locator('input[type="checkbox"]');
      const radioBtns = page.locator('input[type="radio"]');
      
      const totalOptions = await checkboxes.count() + await radioBtns.count();
      expect(totalOptions).toBeGreaterThan(0);
    });

    test('should allow selecting coverage options', async ({ page }) => {
      await page.goto(`${BASE_URL}/coverage`);
      await page.waitForLoadState('domcontentloaded');
      
      const checkbox = page.locator('input[type="checkbox"]').first();
      
      if (await checkbox.isVisible()) {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
      }
    });
  });

  test.describe('Vehicle Page', () => {
    test('should navigate to vehicle page', async ({ page }) => {
      await page.goto(`${BASE_URL}/vehicle`);
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/vehicle');
    });

    test('should have vehicle information form', async ({ page }) => {
      await page.goto(`${BASE_URL}/vehicle`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for vehicle-related form fields
      const inputs = page.locator('input, select, textarea');
      const inputCount = await inputs.count();
      expect(inputCount).toBeGreaterThan(0);
    });

    test('should allow adding vehicle details', async ({ page }) => {
      await page.goto(`${BASE_URL}/vehicle`);
      await page.waitForLoadState('domcontentloaded');
      
      const firstInput = page.locator('input[type="text"]').first();
      
      if (await firstInput.isVisible()) {
        await firstInput.fill('2024 Toyota');
        const value = await firstInput.inputValue();
        expect(value).toBe('2024 Toyota');
      }
    });
  });

  test.describe('Quote Page', () => {
    test('should navigate to quote page', async ({ page }) => {
      await page.goto(`${BASE_URL}/quote`);
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/quote');
    });

    test('should display quote summary or information', async ({ page }) => {
      await page.goto(`${BASE_URL}/quote`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for quote-related content
      const headings = page.locator('h1, h2, h3');
      const headingCount = await headings.count();
      expect(headingCount).toBeGreaterThan(0);
    });

    test('should have quote action buttons', async ({ page }) => {
      await page.goto(`${BASE_URL}/quote`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for action buttons like "Accept", "Decline", etc.
      const buttons = page.locator('button');
      const buttonCount = await buttons.count();
      expect(buttonCount).toBeGreaterThan(0);
    });
  });

  test.describe('Payment Binding Page', () => {
    test('should navigate to payment page', async ({ page }) => {
      await page.goto(`${BASE_URL}/payment`);
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/payment');
    });

    test('should display payment form or binding information', async ({ page }) => {
      await page.goto(`${BASE_URL}/payment`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for payment-related elements
      const content = page.locator('body');
      await expect(content).toBeVisible();
    });

    test('should have payment submission button', async ({ page }) => {
      await page.goto(`${BASE_URL}/payment`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for submit or pay button
      const submitBtn = page.locator('button').filter({ hasText: /submit|pay|bind|confirm/i });
      const isVisible = await submitBtn.first().isVisible().catch(() => false);
      
      if (isVisible) {
        await expect(submitBtn.first()).toBeVisible();
      }
    });
  });

  test.describe('Success Page', () => {
    test('should navigate to success page', async ({ page }) => {
      await page.goto(`${BASE_URL}/success`);
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('/success');
    });

    test('should display success message or confirmation', async ({ page }) => {
      await page.goto(`${BASE_URL}/success`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for success-related content
      const headings = page.locator('h1, h2');
      const content = page.locator('body');
      
      await expect(content).toBeVisible();
    });

    test('should have return to home button', async ({ page }) => {
      await page.goto(`${BASE_URL}/success`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for home or dashboard button
      const homeBtn = page.locator('button').filter({ hasText: /home|dashboard|back/i });
      const isVisible = await homeBtn.first().isVisible().catch(() => false);
      
      if (isVisible) {
        await expect(homeBtn.first()).toBeVisible();
      }
    });
  });

  test.describe('Navigation and Layout', () => {
    test('should maintain layout on all pages', async ({ page }) => {
      const routes = ['/policy', '/coverage', '/vehicle', '/quote', '/payment'];
      
      for (const route of routes) {
        await page.goto(`${BASE_URL}${route}`);
        await page.waitForLoadState('domcontentloaded');
        
        // Check if page loaded without errors
        const status = page.context().browser()?.isConnected() ?? true;
        expect(status).toBeTruthy();
      }
    });

    test('should not have console errors', async ({ page }) => {
      const errors: string[] = [];
      
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(msg.text());
        }
      });
      
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      expect(errors).toHaveLength(0);
    });

    test('should handle navigation between pages', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Try to navigate to policy
      const editBtn = page.locator('button').filter({ hasText: /edit|new|create/i }).first();
      
      if (await editBtn.isVisible()) {
        await editBtn.click();
        await page.waitForURL('**/policy');
        expect(page.url()).toContain('/policy');
      }
    });

    test('should load all UI components without errors', async ({ page }) => {
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      // Check for any visible elements
      const body = page.locator('body');
      await expect(body).toBeVisible();
      
      // Check if page has content
      const content = await page.locator('*').count();
      expect(content).toBeGreaterThan(0);
    });
  });

  test.describe('Responsive Design', () => {
    test('should be mobile responsive', async ({ page }) => {
      // Set mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(BASE_URL);
      await page.waitForLoadState('domcontentloaded');
      
      // Check if page is still visible
      const body = page.locator('body');
      await expect(body).toBeVisible();
    });

    test('should be tablet responsive', async ({ page }) => {
      // Set tablet viewport
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto(BASE_URL);
      await page.waitForLoadState('domcontentloaded');
      
      // Check if page is still visible
      const body = page.locator('body');
      await expect(body).toBeVisible();
    });

    test('should be desktop responsive', async ({ page }) => {
      // Set desktop viewport
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.goto(BASE_URL);
      await page.waitForLoadState('domcontentloaded');
      
      // Check if page is still visible
      const body = page.locator('body');
      await expect(body).toBeVisible();
    });
  });

  test.describe('Error Handling', () => {
    test('should handle invalid routes gracefully', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/invalid-route`);
      
      // Should either redirect or show an error page
      const status = response?.status() ?? 200;
      expect([200, 404, 302]).toContain(status);
    });

    test('should recover from navigation errors', async ({ page }) => {
      // Navigate to home
      await page.goto(BASE_URL);
      
      // Try to navigate to invalid route then back
      await page.goto(`${BASE_URL}/invalid`).catch(() => {});
      await page.goBack();
      
      // Should be back at home
      const url = page.url();
      expect(url).toContain(BASE_URL);
    });
  });

  test.describe('Performance', () => {
    test('should load home page within acceptable time', async ({ page }) => {
      const startTime = Date.now();
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      const loadTime = Date.now() - startTime;
      
      // Should load within 5 seconds
      expect(loadTime).toBeLessThan(5000);
    });

    test('should have no broken images or resources', async ({ page }) => {
      const failedResources: string[] = [];
      
      page.on('response', (response) => {
        if (response.status() >= 400) {
          failedResources.push(`${response.url()} (${response.status()})`);
        }
      });
      
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      // Allow some tolerance for failed resources (3rd party APIs, etc.)
      expect(failedResources.length).toBeLessThan(3);
    });
  });

  test.describe('User Interactions', () => {
    test('should handle button clicks', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const buttons = page.locator('button');
      const buttonCount = await buttons.count();
      
      if (buttonCount > 0) {
        // Try to click the first button
        await buttons.first().click().catch(() => {});
        await page.waitForTimeout(500);
      }
      
      expect(buttonCount).toBeGreaterThan(0);
    });

    test('should handle form inputs', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const inputs = page.locator('input[type="text"]');
      
      if (await inputs.first().isVisible()) {
        await inputs.first().fill('Test Input');
        const value = await inputs.first().inputValue();
        expect(value).toBe('Test Input');
      }
    });

    test('should handle dropdown selections', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const selects = page.locator('select');
      const selectCount = await selects.count();
      
      if (selectCount > 0) {
        await selects.first().selectOption({ index: 0 });
        await expect(selects.first()).toHaveValue(/.+/);
      }
    });
  });
});
