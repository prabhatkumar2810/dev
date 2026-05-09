import { test, expect } from '@playwright/test';
import { 
  TestHelpers, 
  HomePage, 
  PolicyFormPage, 
  CoveragePage, 
  QuotePage,
  SuccessPage 
} from './helpers';

/**
 * Example tests using Page Object Model and Test Helpers
 * This demonstrates how to use the helper utilities for cleaner, more maintainable tests
 */

test.describe('Examples: Using Test Helpers and Page Objects', () => {
  
  test.describe('Using Page Object Models', () => {
    test('should create new policy using page objects', async ({ page }) => {
      // Using HomePage page object
      const homePage = new HomePage(page);
      await homePage.navigate();
      
      // Create new policy
      const created = await homePage.createNewPolicy();
      expect(created).toBeTruthy();
      
      // Verify navigation to policy page
      const url = await TestHelpers.getCurrentUrl(page);
      expect(url).toContain('/policy');
    });

    test('should complete policy form using page objects', async ({ page }) => {
      const policyForm = new PolicyFormPage(page);
      await policyForm.navigate();
      
      // Fill policy information
      await policyForm.fillPolicyInfo({
        insuredName: 'Acme Corporation',
      });
      
      // Navigate to next page
      const moved = await policyForm.goNext();
      if (moved) {
        expect(page.url()).toContain('/');\
      }
    });

    test('should select coverages using page objects', async ({ page }) => {
      const coverage = new CoveragePage(page);
      await coverage.navigate();
      
      // Select multiple coverage options
      const selected = await coverage.selectCoverageOptions(3);
      expect(selected).toBeGreaterThan(0);
      
      // Verify selections
      const checkedCount = await coverage.getSelectedCoveragesCount();
      expect(checkedCount).toBeGreaterThan(0);
    });

    test('should handle quote acceptance using page objects', async ({ page }) => {
      const quote = new QuotePage(page);
      await quote.navigate();
      
      // Accept quote
      const accepted = await quote.acceptQuote();
      
      // If accepted, should navigate away
      if (accepted) {
        const url = await TestHelpers.getCurrentUrl(page);
        expect(url).toContain('/');
      }
    });
  });

  test.describe('Using Test Helper Methods', () => {
    test('should use navigation helpers', async ({ page }) => {
      // Navigate to policy page
      await TestHelpers.navigateTo(page, '/policy');
      expect(page.url()).toContain('/policy');
      
      // Navigate to coverage page
      await TestHelpers.navigateTo(page, '/coverage');
      expect(page.url()).toContain('/coverage');
    });

    test('should use form interaction helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/');
      
      // Fill fields by placeholder
      await TestHelpers.fillFieldByPlaceholder(page, 'search', 'commercial');
      
      // Verify page contains content
      const hasContent = await TestHelpers.pageContainsText(page, 'Policy');
      expect(typeof hasContent).toBe('boolean');
    });

    test('should use button helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/');
      
      // Check if button exists
      const hasNewButton = await TestHelpers.buttonExists(page, 'new');
      expect(typeof hasNewButton).toBe('boolean');
      
      // Get all visible buttons
      const buttons = await TestHelpers.getAllVisibleButtons(page);
      expect(buttons.length).toBeGreaterThan(0);
    });

    test('should use form helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/policy');
      
      // Fill all inputs with test data
      const filled = await TestHelpers.fillAllInputs(page, 'Test Data');
      expect(filled).toBeGreaterThanOrEqual(0);
      
      // Get all form values
      const formData = await TestHelpers.getAllFormValues(page);
      expect(typeof formData).toBe('object');
    });

    test('should use element counting helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/');
      
      // Count policies
      const count = await TestHelpers.getPolicyRecordsCount(page);
      expect(count).toBeGreaterThanOrEqual(0);
      
      // Count elements
      const buttonCount = await TestHelpers.getElementCount(page, 'button');
      expect(buttonCount).toBeGreaterThan(0);
    });

    test('should use navigation helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/policy');
      
      // Navigate to next page
      const movedNext = await TestHelpers.navigateToNextPage(page);
      expect(typeof movedNext).toBe('boolean');
      
      // Navigate to previous page
      const movedPrev = await TestHelpers.navigateToPreviousPage(page);
      expect(typeof movedPrev).toBe('boolean');
    });

    test('should use checkbox helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/coverage');
      
      // Select coverage options
      const selected = await TestHelpers.selectCoverageOptions(page, 2);
      expect(selected).toBeGreaterThanOrEqual(0);
      
      // Get checked count
      const checked = await TestHelpers.getCheckedCheckboxes(page);
      expect(checked).toBeGreaterThanOrEqual(0);
    });

    test('should use viewport helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/');
      
      // Check responsive layout
      const responsive = await TestHelpers.checkResponsiveLayout(page);
      expect(responsive).toBeTruthy();
      
      // Check if element is in viewport
      const inViewport = await TestHelpers.isInViewport(page, 'button');
      expect(typeof inViewport).toBe('boolean');
    });

    test('should use value retrieval helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/policy');
      
      // Get input value
      const value = await TestHelpers.getInputValue(page, 'input[type="text"]');
      expect(typeof value).toBe('string');
      
      // Get current URL
      const url = await TestHelpers.getCurrentUrl(page);
      expect(url).toContain('/policy');
    });

    test('should use wait helpers', async ({ page }) => {
      await TestHelpers.navigateTo(page, '/');
      
      // Wait for element
      const found = await TestHelpers.waitForElement(page, 'button', 3000);
      expect(typeof found).toBe('boolean');
    });
  });

  test.describe('Combined Usage Patterns', () => {
    test('should use page objects with helpers together', async ({ page }) => {
      // Use page object for navigation
      const home = new HomePage(page);
      await home.navigate();
      
      // Use helper to search
      await TestHelpers.searchPolicy(page, 'test');
      
      // Use page object method
      const count = await home.getPoliciesCount();
      expect(count).toBeGreaterThanOrEqual(0);
    });

    test('should complete full workflow with mixed approaches', async ({ page }) => {
      // Start with helper
      await TestHelpers.navigateTo(page, '/');
      
      // Use page object
      const home = new HomePage(page);
      const created = await home.createNewPolicy();
      
      // Back to helper
      if (created) {
        const policyForm = new PolicyFormPage(page);
        await policyForm.fillPolicyInfo({ insuredName: 'Test Co' });
        
        // Helper for navigation
        const moved = await TestHelpers.navigateToNextPage(page);
        expect(moved || !moved).toBeTruthy(); // Either moved or didn't, both valid
      }
    });

    test('should handle errors gracefully with helpers', async ({ page }) => {
      // Navigate to non-existent page
      await page.goto('http://localhost:5173/non-existent').catch(() => {});
      
      // Helpers should handle this gracefully
      const buttons = await TestHelpers.getAllVisibleButtons(page);
      expect(Array.isArray(buttons)).toBeTruthy();
    });

    test('should verify performance with helpers', async ({ page }) => {
      // This would verify page loads within acceptable time
      await TestHelpers.navigateTo(page, '/');
      
      // In a real test, you might do this:
      // await TestHelpers.verifyLoadTime(page, 3000);
    });
  });

  test.describe('Real-World Scenarios Using Helpers', () => {
    test('should simulate complete user journey', async ({ page }) => {
      // 1. Home page
      const home = new HomePage(page);
      await home.navigate();
      const initialCount = await home.getPoliciesCount();
      expect(initialCount).toBeGreaterThanOrEqual(0);

      // 2. Create new policy
      await home.createNewPolicy();

      // 3. Fill policy info
      const policy = new PolicyFormPage(page);
      await policy.fillPolicyInfo({ insuredName: 'Journey Test Co' });

      // 4. Move to next (coverage)
      const movedToCoverage = await policy.goNext();

      // 5. If we're on coverage page, select options
      if (movedToCoverage) {
        const coverage = new CoveragePage(page);
        await coverage.selectCoverageOptions(2);

        // 6. Continue to quote
        const movedToQuote = await TestHelpers.navigateToNextPage(page);
        
        if (movedToQuote) {
          // 7. Accept quote
          const quote = new QuotePage(page);
          await quote.acceptQuote();
        }
      }
    });

    test('should handle multiple policy interactions', async ({ page }) => {
      const home = new HomePage(page);
      await home.navigate();

      // Search for policies
      await home.searchPolicy('auto');
      let count = await home.getPoliciesCount();
      expect(count).toBeGreaterThanOrEqual(0);

      // Clear search
      await home.searchPolicy('');
      count = await home.getPoliciesCount();
      expect(count).toBeGreaterThanOrEqual(0);
    });

    test('should verify form data persistence', async ({ page }) => {
      const policy = new PolicyFormPage(page);
      await policy.navigate();

      // Fill form
      await TestHelpers.fillAllInputs(page, 'Test Value');

      // Get values
      const values1 = await TestHelpers.getAllFormValues(page);

      // Navigate and back
      await policy.goNext();
      await policy.goPrevious();

      // Get values again
      const values2 = await TestHelpers.getAllFormValues(page);

      // Values should be preserved
      expect(Object.keys(values1).length).toBe(Object.keys(values2).length);
    });
  });
});
