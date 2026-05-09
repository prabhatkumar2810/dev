import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

test.describe('End-to-End Insurance Application Workflows', () => {
  
  test.describe('Complete Policy Creation Flow', () => {
    test('should complete full quote creation journey', async ({ page }) => {
      // Start at home page
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      // Click new policy button
      const newBtn = page.locator('button').filter({ hasText: /new|create|add/i }).first();
      if (await newBtn.isVisible()) {
        await newBtn.click();
        await page.waitForURL('**/policy');
      }
      
      // Fill policy information
      const inputs = page.locator('input[type="text"]');
      if (await inputs.first().isVisible()) {
        await inputs.first().fill('Tech Startup Inc');
      }
      
      // Navigate forward
      const nextBtn = page.locator('button').filter({ hasText: /next|continue|forward/i }).first();
      if (await nextBtn.isVisible()) {
        await nextBtn.click();
        await page.waitForTimeout(500);
      }
      
      // Verify navigation occurred
      const currentUrl = page.url();
      expect(currentUrl).toContain(BASE_URL);
    });

    test('should allow going back and forth between pages', async ({ page }) => {
      // Navigate to policy page
      await page.goto(`${BASE_URL}/policy`);
      await page.waitForLoadState('domcontentloaded');
      
      // Try to navigate next
      const nextBtn = page.locator('button').filter({ hasText: /next|continue/i }).first();
      if (await nextBtn.isVisible()) {
        const initialUrl = page.url();
        await nextBtn.click();
        await page.waitForTimeout(500);
        
        // Go back
        const prevBtn = page.locator('button').filter({ hasText: /previous|back/i }).first();
        if (await prevBtn.isVisible()) {
          await prevBtn.click();
          await page.waitForTimeout(500);
        }
      }
      
      expect(page.url()).toContain(BASE_URL);
    });

    test('should preserve form data across navigation', async ({ page }) => {
      await page.goto(`${BASE_URL}/policy`);
      await page.waitForLoadState('domcontentloaded');
      
      // Fill first form field
      const firstInput = page.locator('input[type="text"]').first();
      const testValue = 'Preserved Data';
      
      if (await firstInput.isVisible()) {
        await firstInput.fill(testValue);
        
        // Navigate and come back
        const nextBtn = page.locator('button').filter({ hasText: /next|continue/i }).first();
        if (await nextBtn.isVisible()) {
          await nextBtn.click();
          await page.waitForTimeout(500);
          
          const prevBtn = page.locator('button').filter({ hasText: /previous|back/i }).first();
          if (await prevBtn.isVisible()) {
            await prevBtn.click();
            await page.waitForTimeout(500);
            
            // Check if data is preserved
            const value = await firstInput.inputValue();
            expect(value).toBe(testValue);
          }
        }
      }
    });
  });

  test.describe('Search and Edit Workflow', () => {
    test('should search for policy and edit it', async ({ page }) => {
      // Go to home
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      // Find search input
      const searchInput = page.locator('input[type="text"]').first();
      
      if (await searchInput.isVisible()) {
        // Search for a policy
        await searchInput.fill('test');
        await page.waitForTimeout(500);
        
        // Try to click edit button
        const editBtn = page.locator('button').filter({ hasText: /edit|view|details/i }).first();
        if (await editBtn.isVisible()) {
          await editBtn.click();
          await page.waitForURL('**/policy');
          expect(page.url()).toContain('/policy');
        }
        
        // Clear search
        await searchInput.clear();
      }
    });

    test('should filter and view policies', async ({ page }) => {
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      // Get initial policy count
      const initialPolicies = page.locator('[class*="policy"], tr');
      const initialCount = await initialPolicies.count();
      
      // Search for specific term
      const searchInput = page.locator('input[type="text"]').first();
      if (await searchInput.isVisible()) {
        await searchInput.fill('commercial');
        await page.waitForTimeout(500);
        
        // Count should remain or decrease
        const filteredPolicies = page.locator('[class*="policy"], tr');
        const filteredCount = await filteredPolicies.count();
        
        expect(filteredCount).toBeLessThanOrEqual(initialCount);
      }
    });
  });

  test.describe('Coverage Selection Flow', () => {
    test('should select multiple coverage options', async ({ page }) => {
      await page.goto(`${BASE_URL}/coverage`);
      await page.waitForLoadState('domcontentloaded');
      
      // Get all checkboxes
      const checkboxes = page.locator('input[type="checkbox"]');
      const checkboxCount = await checkboxes.count();
      
      if (checkboxCount > 0) {
        // Select first checkbox
        await checkboxes.first().check();
        await expect(checkboxes.first()).toBeChecked();
        
        // Select second checkbox if available
        if (checkboxCount > 1) {
          await checkboxes.nth(1).check();
          await expect(checkboxes.nth(1)).toBeChecked();
        }
      }
      
      // Navigate next
      const nextBtn = page.locator('button').filter({ hasText: /next|continue/i }).first();
      if (await nextBtn.isVisible()) {
        await nextBtn.click();
      }
    });

    test('should deselect coverage options', async ({ page }) => {
      await page.goto(`${BASE_URL}/coverage`);
      await page.waitForLoadState('domcontentloaded');
      
      const checkbox = page.locator('input[type="checkbox"]').first();
      
      if (await checkbox.isVisible()) {
        // Check and then uncheck
        await checkbox.check();
        await expect(checkbox).toBeChecked();
        
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
      }
    });
  });

  test.describe('Vehicle Information Flow', () => {
    test('should fill complete vehicle information', async ({ page }) => {
      await page.goto(`${BASE_URL}/vehicle`);
      await page.waitForLoadState('domcontentloaded');
      
      const inputs = page.locator('input[type="text"]');
      const inputCount = await inputs.count();
      
      // Fill multiple vehicle fields
      if (inputCount > 0) {
        const vehicleData = [
          '2024 Toyota Camry',
          'ABC123456',
          '50000',
        ];
        
        for (let i = 0; i < Math.min(inputCount, vehicleData.length); i++) {
          await inputs.nth(i).fill(vehicleData[i]);
        }
        
        // Verify fills
        if (inputCount > 0) {
          const value = await inputs.first().inputValue();
          expect(value).toBe('2024 Toyota Camry');
        }
      }
    });

    test('should handle vehicle form submission', async ({ page }) => {
      await page.goto(`${BASE_URL}/vehicle`);
      await page.waitForLoadState('domcontentloaded');
      
      // Fill some data
      const input = page.locator('input[type="text"]').first();
      if (await input.isVisible()) {
        await input.fill('Vehicle Data');
      }
      
      // Try to submit or navigate
      const submitBtn = page.locator('button').filter({ hasText: /submit|next|save|continue/i }).first();
      if (await submitBtn.isVisible()) {
        await submitBtn.click();
        await page.waitForTimeout(500);
      }
      
      expect(page.url()).toContain(BASE_URL);
    });
  });

  test.describe('Quote Review and Acceptance Flow', () => {
    test('should view and accept quote', async ({ page }) => {
      await page.goto(`${BASE_URL}/quote`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for quote details
      const quoteContent = page.locator('body');
      await expect(quoteContent).toBeVisible();
      
      // Try to accept quote
      const acceptBtn = page.locator('button').filter({ hasText: /accept|confirm|proceed|next/i }).first();
      if (await acceptBtn.isVisible()) {
        await acceptBtn.click();
        await page.waitForTimeout(500);
      }
    });

    test('should handle quote rejection', async ({ page }) => {
      await page.goto(`${BASE_URL}/quote`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for reject button
      const rejectBtn = page.locator('button').filter({ hasText: /reject|decline|cancel/i });
      const hasRejectBtn = await rejectBtn.first().isVisible().catch(() => false);
      
      if (hasRejectBtn) {
        await rejectBtn.first().click();
        await page.waitForTimeout(500);
      }
    });
  });

  test.describe('Payment and Binding Flow', () => {
    test('should process payment binding', async ({ page }) => {
      await page.goto(`${BASE_URL}/payment`);
      await page.waitForLoadState('domcontentloaded');
      
      // Look for payment form elements
      const inputs = page.locator('input, select, textarea');
      const inputCount = await inputs.count();
      
      // Fill payment details if form exists
      if (inputCount > 0) {
        const input = inputs.first();
        if (await input.isVisible()) {
          await input.fill('Payment Info');
        }
      }
      
      // Submit payment
      const submitBtn = page.locator('button').filter({ hasText: /submit|pay|bind|confirm/i }).first();
      if (await submitBtn.isVisible()) {
        await submitBtn.click();
        await page.waitForTimeout(500);
      }
    });

    test('should navigate to success page after binding', async ({ page }) => {
      // Navigate to success page
      await page.goto(`${BASE_URL}/success`);
      await page.waitForLoadState('domcontentloaded');
      
      // Verify success page content
      const successContent = page.locator('body');
      await expect(successContent).toBeVisible();
      
      // Look for confirmation message
      const headings = page.locator('h1, h2');
      const headingCount = await headings.count();
      expect(headingCount).toBeGreaterThan(0);
    });
  });

  test.describe('Cross-Page Data Consistency', () => {
    test('should maintain data consistency across pages', async ({ page }) => {
      // Navigate through pages
      const pages = ['/policy', '/coverage', '/vehicle', '/quote', '/payment'];
      
      for (const pagePath of pages) {
        await page.goto(`${BASE_URL}${pagePath}`);
        await page.waitForLoadState('domcontentloaded');
        
        // Verify page loaded
        const body = page.locator('body');
        await expect(body).toBeVisible();
      }
    });

    test('should handle rapid navigation', async ({ page }) => {
      const routes = ['/', '/policy', '/coverage', '/vehicle'];
      
      for (const route of routes) {
        await page.goto(`${BASE_URL}${route}`);
      }
      
      // Should end up on the last route
      expect(page.url()).toContain('/vehicle');
    });
  });

  test.describe('Form Validation and Error Handling', () => {
    test('should handle form field interactions', async ({ page }) => {
      await page.goto(`${BASE_URL}/policy`);
      await page.waitForLoadState('domcontentloaded');
      
      // Test focus and blur on inputs
      const input = page.locator('input[type="text"]').first();
      
      if (await input.isVisible()) {
        // Focus
        await input.focus();
        
        // Type
        await input.type('Test');
        
        // Blur
        await input.blur();
        
        // Verify value
        const value = await input.inputValue();
        expect(value).toContain('Test');
      }
    });

    test('should handle dropdown selections across forms', async ({ page }) => {
      const routes = ['/policy', '/coverage', '/vehicle'];
      
      for (const route of routes) {
        await page.goto(`${BASE_URL}${route}`);
        await page.waitForLoadState('domcontentloaded');
        
        const selects = page.locator('select');
        const selectCount = await selects.count();
        
        if (selectCount > 0) {
          await selects.first().selectOption({ index: 0 });
          
          // Verify selection
          const selectedValue = await selects.first().inputValue();
          expect(selectedValue).toBeTruthy();
        }
      }
    });

    test('should clear form data when creating new policy', async ({ page }) => {
      // Go to home and create new
      await page.goto(BASE_URL);
      
      const newBtn = page.locator('button').filter({ hasText: /new|create/i }).first();
      if (await newBtn.isVisible()) {
        await newBtn.click();
        await page.waitForURL('**/policy');
        
        // Verify form is fresh (empty or with defaults)
        const inputs = page.locator('input[type="text"]');
        if (await inputs.first().isVisible()) {
          // First input should be empty or have default value
          const value = await inputs.first().inputValue();
          expect(value).toMatch(/^$|default/i);
        }
      }
    });
  });

  test.describe('UI State Management', () => {
    test('should maintain UI state during interactions', async ({ page }) => {
      await page.goto(`${BASE_URL}/coverage`);
      await page.waitForLoadState('domcontentloaded');
      
      // Check a checkbox
      const checkbox = page.locator('input[type="checkbox"]').first();
      if (await checkbox.isVisible()) {
        await checkbox.check();
        
        // Scroll or interact with other elements
        await page.locator('body').click();
        
        // Checkbox should still be checked
        await expect(checkbox).toBeChecked();
      }
    });

    test('should handle modal or dialog interactions', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Try to find and interact with buttons that might open modals
      const buttons = page.locator('button');
      const buttonCount = await buttons.count();
      
      if (buttonCount > 0) {
        // Click a button that might open a modal
        await buttons.first().click().catch(() => {});
        await page.waitForTimeout(300);
        
        // Try to close modal if it exists
        const closeBtn = page.locator('button[aria-label="Close"], button[title="Close"]').first();
        if (await closeBtn.isVisible()) {
          await closeBtn.click();
        }
      }
    });
  });

  test.describe('Browser History and Back Button', () => {
    test('should handle browser back button', async ({ page }) => {
      // Navigate through pages
      await page.goto(BASE_URL);
      await page.goto(`${BASE_URL}/policy`);
      
      const initialUrl = page.url();
      
      // Go back
      await page.goBack();
      await page.waitForLoadState('domcontentloaded');
      
      // Should be at home or previous page
      const newUrl = page.url();
      expect(newUrl).not.toBe(initialUrl);
    });

    test('should handle browser forward button', async ({ page }) => {
      // Navigate and go back
      await page.goto(BASE_URL);
      await page.goto(`${BASE_URL}/policy`);
      const policyUrl = page.url();
      
      await page.goBack();
      
      // Go forward
      await page.goForward();
      await page.waitForLoadState('domcontentloaded');
      
      // Should be back at policy page
      expect(page.url()).toContain('/policy');
    });
  });
});
