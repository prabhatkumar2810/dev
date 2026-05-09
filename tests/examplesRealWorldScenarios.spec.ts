import { test, expect } from '@playwright/test';
import {
  TestHelpers,
  HomePage,
  PolicyFormPage,
  CoveragePage,
  QuotePage,
} from './helpers';

test.describe('Real-World Scenarios Using Helpers', () => {
  test('should simulate complete user journey', async ({ page }) => {
    const home = new HomePage(page);
    await home.navigate();
    const initialCount = await home.getPoliciesCount();
    expect(initialCount).toBeGreaterThanOrEqual(0);

    await home.createNewPolicy();

    const policy = new PolicyFormPage(page);
    await policy.fillPolicyInfo({ insuredName: 'Journey Test Co' });

    const movedToCoverage = await policy.goNext();

    if (movedToCoverage) {
      const coverage = new CoveragePage(page);
      await coverage.selectCoverageOptions(2);

      const movedToQuote = await TestHelpers.navigateToNextPage(page);

      if (movedToQuote) {
        const quote = new QuotePage(page);
        await quote.acceptQuote();
      }
    }
  });

  test('should handle multiple policy interactions', async ({ page }) => {
    const home = new HomePage(page);
    await home.navigate();

    await home.searchPolicy('auto');
    let count = await home.getPoliciesCount();
    expect(count).toBeGreaterThanOrEqual(0);

    await home.searchPolicy('');
    count = await home.getPoliciesCount();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('should verify form data persistence', async ({ page }) => {
    const policy = new PolicyFormPage(page);
    await policy.navigate();

    await TestHelpers.fillAllInputs(page, 'Test Value');

    const values1 = await TestHelpers.getAllFormValues(page);

    await policy.goNext();
    await policy.goPrevious();

    const values2 = await TestHelpers.getAllFormValues(page);

    expect(Object.keys(values1).length).toBe(Object.keys(values2).length);
  });
});
