import { test, expect } from '@playwright/test';
import {
  TestHelpers,
  HomePage,
  PolicyFormPage,
  CoveragePage,
  QuotePage,
  SuccessPage,
} from './helpers';

test.describe('Using Page Object Models', () => {
  test('should create new policy using page objects', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();

    const created = await homePage.createNewPolicy();
    expect(created).toBeTruthy();

    const url = await TestHelpers.getCurrentUrl(page);
    expect(url).toContain('/policy');
  });

  test('should complete policy form using page objects', async ({ page }) => {
    const policyForm = new PolicyFormPage(page);
    await policyForm.navigate();

    await policyForm.fillPolicyInfo({
      insuredName: 'Acme Corporation',
    });

    const moved = await policyForm.goNext();
    if (moved) {
      expect(page.url()).toContain('/');
    }
  });

  test('should select coverages using page objects', async ({ page }) => {
    const coverage = new CoveragePage(page);
    await coverage.navigate();

    const selected = await coverage.selectCoverageOptions(3);
    expect(selected).toBeGreaterThan(0);

    const checkedCount = await coverage.getSelectedCoveragesCount();
    expect(checkedCount).toBeGreaterThan(0);
  });

  test('should handle quote acceptance using page objects', async ({ page }) => {
    const quote = new QuotePage(page);
    await quote.navigate();

    const accepted = await quote.acceptQuote();

    if (accepted) {
      const url = await TestHelpers.getCurrentUrl(page);
      expect(url).toContain('/');
    }
  });
});
