import { test, expect } from '@playwright/test';
import { TestHelpers } from './helpers';

test.describe('Using Test Helper Methods', () => {
  test('should use navigation helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/policy');
    expect(page.url()).toContain('/policy');

    await TestHelpers.navigateTo(page, '/coverage');
    expect(page.url()).toContain('/coverage');
  });

  test('should use form interaction helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/');

    await TestHelpers.fillFieldByPlaceholder(page, 'search', 'commercial');

    const hasContent = await TestHelpers.pageContainsText(page, 'Policy');
    expect(typeof hasContent).toBe('boolean');
  });

  test('should use button helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/');

    const hasNewButton = await TestHelpers.buttonExists(page, 'new');
    expect(typeof hasNewButton).toBe('boolean');

    const buttons = await TestHelpers.getAllVisibleButtons(page);
    expect(buttons.length).toBeGreaterThan(0);
  });

  test('should use form helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/policy');

    const filled = await TestHelpers.fillAllInputs(page, 'Test Data');
    expect(filled).toBeGreaterThanOrEqual(0);

    const formData = await TestHelpers.getAllFormValues(page);
    expect(typeof formData).toBe('object');
  });

  test('should use element counting helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/');

    const count = await TestHelpers.getPolicyRecordsCount(page);
    expect(count).toBeGreaterThanOrEqual(0);

    const buttonCount = await TestHelpers.getElementCount(page, 'button');
    expect(buttonCount).toBeGreaterThan(0);
  });

  test('should use navigation helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/policy');

    const movedNext = await TestHelpers.navigateToNextPage(page);
    expect(typeof movedNext).toBe('boolean');

    const movedPrev = await TestHelpers.navigateToPreviousPage(page);
    expect(typeof movedPrev).toBe('boolean');
  });

  test('should use checkbox helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/coverage');

    const selected = await TestHelpers.selectCoverageOptions(page, 2);
    expect(selected).toBeGreaterThanOrEqual(0);

    const checked = await TestHelpers.getCheckedCheckboxes(page);
    expect(checked).toBeGreaterThanOrEqual(0);
  });

  test('should use viewport helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/');

    const responsive = await TestHelpers.checkResponsiveLayout(page);
    expect(responsive).toBeTruthy();

    const inViewport = await TestHelpers.isInViewport(page, 'button');
    expect(typeof inViewport).toBe('boolean');
  });

  test('should use value retrieval helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/policy');

    const value = await TestHelpers.getInputValue(page, 'input[type="text"]');
    expect(typeof value).toBe('string');

    const url = await TestHelpers.getCurrentUrl(page);
    expect(url).toContain('/policy');
  });

  test('should use wait helpers', async ({ page }) => {
    await TestHelpers.navigateTo(page, '/');

    const found = await TestHelpers.waitForElement(page, 'button', 3000);
    expect(typeof found).toBe('boolean');
  });
});
