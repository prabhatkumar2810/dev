import { test, expect } from '@playwright/test';
import testData from './testData.json';

test.describe('Policy Form Submission', () => {
  const BASE_URL = testData.baseUrl;
  const policy = testData.policyForm;
  const buttons = testData.buttons;
  const messages = testData.messages;

  test.beforeEach(async ({ page }) => {
    // Launch the website
    await page.goto(BASE_URL);
    await page.waitForLoadState('domcontentloaded');
  });

  test('should complete policy form with all required details', async ({ page }) => {
    // Step 1: Click on 'New Submission' button to navigate to /policy page
    const newSubmissionButton = page.locator('button').filter({ hasText: /new submission|new policy|create/i }).first();
    await expect(newSubmissionButton).toBeVisible();
    await newSubmissionButton.click();
    await page.waitForTimeout(500);
    
    // Wait for navigation to /policy page
    await page.waitForURL('**/policy');
    expect(page.url()).toContain('/policy');
    await page.waitForLoadState('domcontentloaded');

    // Step 2: Select policy type from combobox
    const policyTypeLabel = page.locator('label').filter({ hasText: /policy type/i });
    const policyTypeCombo = policyTypeLabel.locator('..').locator('select, [role="combobox"]').first();
    
    if (await policyTypeCombo.isVisible()) {
      const selectElement = policyTypeCombo.locator('select').first();
      if (await selectElement.isVisible()) {
        await selectElement.selectOption({ label: policy.policyType });
      } else {
        await policyTypeCombo.click();
        await page.locator('option, [role="option"]').filter({ hasText: new RegExp(policy.policyType, 'i') }).first().click();
      }
      await page.waitForTimeout(300);
    }

    // Step 3: Select a future date from 'Effective Date' Date picker
    const effectiveDateLabel = page.locator('label').filter({ hasText: /effective date/i });
    const effectiveDateInput = effectiveDateLabel.locator('..').locator('input[type="date"], input[type="text"]').first();
    
    if (await effectiveDateInput.isVisible()) {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + policy.effectiveDateOffsetDays);
      const formattedDate = futureDate.toISOString().split('T')[0];
      await effectiveDateInput.fill(formattedDate);
      await page.waitForTimeout(300);
    }

    // Step 4: Select 'Contractor' from Business Classification combobox
    const businessClassLabel = page.locator('label').filter({ hasText: /business classification/i });
    const businessClassCombo = businessClassLabel.locator('..').locator('select, [role="combobox"]').first();
    
    if (await businessClassCombo.isVisible()) {
      const selectElement = businessClassCombo.locator('select').first();
      if (await selectElement.isVisible()) {
        await selectElement.selectOption({ label: policy.businessClassification });
      } else {
        await businessClassCombo.click();
        await page.locator('option, [role="option"]').filter({ hasText: new RegExp(policy.businessClassification, 'i') }).first().click();
      }
      await page.waitForTimeout(300);
    }

    // Step 5: Select 'CA' from Predominant State combobox
    const stateLabel = page.locator('label').filter({ hasText: /predominant state/i });
    const stateCombo = stateLabel.locator('..').locator('select, [role="combobox"]').first();
    
    if (await stateCombo.isVisible()) {
      const selectElement = stateCombo.locator('select').first();
      if (await selectElement.isVisible()) {
        await selectElement.selectOption({ label: policy.predominantState });
      } else {
        await stateCombo.click();
        await page.locator('option, [role="option"]').filter({ hasText: new RegExp(policy.predominantState, 'i') }).first().click();
      }
      await page.waitForTimeout(300);
    }

    // Step 6: Enter 'Avinash Test' in Insured Name textbox
    const insuredNameLabel = page.locator('label').filter({ hasText: /insured name/i });
    const insuredNameInput = insuredNameLabel.locator('..').locator('input[type="text"]').first();
    
    if (await insuredNameInput.isVisible()) {
      await insuredNameInput.fill(policy.insuredName);
    } else {
      const nameInputByPlaceholder = page.locator('input[placeholder*="insured" i], input[placeholder*="name" i]').first();
      if (await nameInputByPlaceholder.isVisible()) {
        await nameInputByPlaceholder.fill(policy.insuredName);
      }
    }
    await page.waitForTimeout(300);

    // Step 7: Select 'Partnership' from Legal Entity combobox
    const legalEntityLabel = page.locator('label').filter({ hasText: /legal entity/i });
    const legalEntityCombo = legalEntityLabel.locator('..').locator('select, [role="combobox"]').first();
    
    if (await legalEntityCombo.isVisible()) {
      const selectElement = legalEntityCombo.locator('select').first();
      if (await selectElement.isVisible()) {
        await selectElement.selectOption({ label: policy.legalEntity });
      } else {
        await legalEntityCombo.click();
        await page.locator('option, [role="option"]').filter({ hasText: new RegExp(policy.legalEntity, 'i') }).first().click();
      }
      await page.waitForTimeout(300);
    }

    // Step 8: Enter data for Mailing Address
    const mailingAddressLabel = page.locator('label').filter({ hasText: /mailing address|street address/i });
    const mailingAddressInput = mailingAddressLabel.locator('..').locator('input[type="text"]').first();
    
    if (await mailingAddressInput.isVisible()) {
      await mailingAddressInput.fill(policy.mailingAddress.street);
    }
    await page.waitForTimeout(300);

    const cityInput = page.locator('input[placeholder*="city" i], label:has-text("City") ~ input').first();
    if (await cityInput.isVisible()) {
      await cityInput.fill(policy.mailingAddress.city);
    }
    await page.waitForTimeout(300);

    const zipInput = page.locator('input[placeholder*="zip" i], label:has-text("ZIP") ~ input').first();
    if (await zipInput.isVisible()) {
      await zipInput.fill(policy.mailingAddress.zip);
    }
    await page.waitForTimeout(300);

    // Step 9: Enter Year Business Established
    const yearEstablishedLabel = page.locator('label').filter({ hasText: /year.*established|established.*year|business.*year/i });
    const yearEstablishedInput = yearEstablishedLabel.locator('..').locator('input[type="text"], input[type="number"]').first();
    
    if (await yearEstablishedInput.isVisible()) {
      await yearEstablishedInput.fill(policy.yearEstablished);
    }
    await page.waitForTimeout(300);

    // Step 10: Click on 'Continue to Coverage' button
    const continueCoverageButton = page.locator('button').filter({ hasText: new RegExp(buttons.continueToCoverage, 'i') }).first();
    await expect(continueCoverageButton).toBeVisible();
    await continueCoverageButton.click();
    await page.waitForTimeout(500);

    // Step 11: Click 'Continue to Vehicle' on Coverage page
    await page.waitForURL('**/coverage');
    const continueToVehicleButton = page.locator('button').filter({ hasText: new RegExp(buttons.continueToVehicle, 'i') }).first();
    await expect(continueToVehicleButton).toBeVisible();
    await continueToVehicleButton.click();
    await page.waitForTimeout(500);
    await page.waitForURL('**/vehicle');

    // Step 12: Add multiple vehicles using the 'Add Vehicle' button
    for (const vehicle of policy.vehicles) {
      const addVehicleButton = page.locator('button').filter({ hasText: new RegExp(buttons.addVehicle, 'i') }).first();
      await expect(addVehicleButton).toBeVisible();
      await addVehicleButton.click();
      await page.waitForTimeout(500);

      const yearInput = page.locator('label').filter({ hasText: /year/i }).locator('..').locator('input, select').first();
      if (await yearInput.isVisible()) {
        await yearInput.fill(vehicle.year);
      }

      const makeInput = page.locator('label').filter({ hasText: /make/i }).locator('..').locator('input, select').first();
      if (await makeInput.isVisible()) {
        await makeInput.fill(vehicle.make);
      }

      const modelInput = page.locator('label').filter({ hasText: /model/i }).locator('..').locator('input, select').first();
      if (await modelInput.isVisible()) {
        await modelInput.fill(vehicle.model);
      }

      const vinInput = page.locator('label').filter({ hasText: /vin/i }).locator('..').locator('input').first();
      if (await vinInput.isVisible()) {
        await vinInput.fill(vehicle.vin);
      }
      await page.waitForTimeout(300);

      const addVehicleConfirmButton = page.locator('button').filter({ hasText: new RegExp(buttons.addVehicle, 'i') }).last();
      await expect(addVehicleConfirmButton).toBeVisible();
      await addVehicleConfirmButton.click();
      await page.waitForTimeout(500);
    }

    // Step 13: Continue from Vehicle page
    const continueFromVehicleButton = page.locator('button').filter({ hasText: new RegExp(buttons.continueFromVehicle, 'i') }).first();
    await expect(continueFromVehicleButton).toBeVisible();
    await continueFromVehicleButton.click();
    await page.waitForTimeout(500);

    // Step 14: Confirm Rate request screen appears
    const confirmAndRateButton = page.locator('button').filter({ hasText: new RegExp(buttons.confirmAndRate, 'i') }).first();
    await expect(confirmAndRateButton).toBeVisible();
    await confirmAndRateButton.click();
    await page.waitForTimeout(1000);

    // Step 15: Proceed to Quote
    const proceedToQuoteButton = page.locator('button').filter({ hasText: new RegExp(buttons.proceedToQuote, 'i') }).first();
    await expect(proceedToQuoteButton).toBeVisible();
    await proceedToQuoteButton.click();
    await page.waitForTimeout(1000);

    // Step 16: Wait for Quote Summary screen to appear
    const quoteSummaryHeader = page.locator('text=' + messages.quoteSummaryHeader);
    await expect(quoteSummaryHeader).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(500);

    // Step 17: Click 'Proceed to Payment & Binding'
    const proceedToPaymentButton = page.locator('button').filter({ hasText: new RegExp(buttons.proceedToPaymentBinding, 'i') }).first();
    await expect(proceedToPaymentButton).toBeVisible();
    await proceedToPaymentButton.click();
    await page.waitForTimeout(1000);

    // Step 18: Select Brokerage option on Payment & Binding screen
    const brokerageOption = page.locator('h3').filter({ hasText: /Brokerage/i }).first();
    if (await brokerageOption.isVisible()) {
      await brokerageOption.click();
    }
    await page.waitForTimeout(5000);

    // Step 19: Click 'Pay In Full'
    await page.locator('//button/div/span[text()=\'Pay in Full\']/').click();
    
    await page.waitForTimeout(5000);

    // Step 20: Click 'Issue Policy'
    const issuePolicyButton = page.locator('button').filter({ hasText: new RegExp(buttons.issuePolicy, 'i') }).first();
    await expect(issuePolicyButton).toBeVisible();
    await issuePolicyButton.click();
    await page.waitForTimeout(1000);

    // Step 21: Verify policy issuance success text
    const successMessage = page.locator(`text=${messages.policyIssuedSuccess}`);
    await expect(successMessage).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(500);
  });
});
