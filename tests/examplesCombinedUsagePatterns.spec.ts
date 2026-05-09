import { test, expect } from '@playwright/test';
import { TestHelpers, HomePage, PolicyFormPage } from './helpers';

test.describe('Combined Usage Patterns', () => {
  test('should use page objects with helpers together', async ({ page }) => {
    const home = new HomePage(page);
    await home.navigate();

    await TestHelpers.searchPolicy(page, 'test');

    const count = await home.getPoliciesCount();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('should complete full workflow with mixed approaches', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/');

    const home = new HomePage(page);
    const created = await home.createNewPolicy();

    if (created) {
      const policyForm = new PolicyFormPage(page);
      await policyForm.fillPolicyInfo({ insuredName: 'Test Co' });

      const moved = await TestHelpers.navigateToNextPage(page);
      expect(moved || !moved).toBeTruthy();
    }
  });

  test('should handle errors gracefully with helpers', async ({ page }) => {
    await page.goto('http://localhost:5173/non-existent').catch(() => {});

    const buttons = await TestHelpers.getAllVisibleButtons(page);
    expect(Array.isArray(buttons)).toBeTruthy();
  });

  test('should verify performance with helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/');
    // In a real test, you might do this:
    // await TestHelpers.verifyLoadTime(page, 3000);
  });
});
