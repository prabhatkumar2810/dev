import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface PolicyDetails {
  policyType: string;
  effectiveDateOffsetDays: number;
  businessClassification: string;
  predominantState: string;
  insuredName: string;
  legalEntity: string;
  mailingAddress: {
    street: string;
    city: string;
    zip: string;
  };
  yearEstablished: string;
}

export class PolicyPage extends BasePage {
  private newSubmissionButton = 'button:has-text("New Submission")';
  private continueButton = 'button:has-text("Continue to Coverage")';

  constructor(page: Page) {
    super(page);
  }

  async clickNewSubmission(): Promise<void> {
    await this.page.click(this.newSubmissionButton);
  }

  async fillPolicyType(value: string): Promise<void> {
    const selectElement = this.page.locator('label:has-text("Policy Type")').locator('..').locator('select').first();
    if (await selectElement.count() > 0 && await selectElement.isVisible()) {
      await selectElement.selectOption({ label: value });
      return;
    }

    const combo = this.page.locator('label:has-text("Policy Type")').locator('..').locator('[role="combobox"]').first();
    if (await combo.count() > 0 && await combo.isVisible()) {
      await combo.click();
      await this.page.locator('option:has-text("' + value + '") , [role="option"]:has-text("' + value + '")').first().click();
    }
  }

  async fillEffectiveDate(daysInFuture: number): Promise<void> {
    const input = this.page.locator('label:has-text("Effective Date")').locator('..').locator('input[type="date"], input[type="text"]').first();
    if (await input.count() > 0 && await input.isVisible()) {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + daysInFuture);
      const formattedDate = futureDate.toISOString().split('T')[0];
      await input.fill(formattedDate);
    }
  }

  async fillBusinessClassification(value: string): Promise<void> {
    const selectElement = this.page.locator('label:has-text("Business Classification")').locator('..').locator('select').first();
    if (await selectElement.count() > 0 && await selectElement.isVisible()) {
      await selectElement.selectOption({ label: value });
      return;
    }

    const combo = this.page.locator('label:has-text("Business Classification")').locator('..').locator('[role="combobox"]').first();
    if (await combo.count() > 0 && await combo.isVisible()) {
      await combo.click();
      await this.page.locator('option:has-text("' + value + '") , [role="option"]:has-text("' + value + '")').first().click();
    }
  }

  async fillPredominantState(value: string): Promise<void> {
    const selectElement = this.page.locator('label:has-text("Predominant State")').locator('..').locator('select').first();
    if (await selectElement.count() > 0 && await selectElement.isVisible()) {
      await selectElement.selectOption({ label: value });
      return;
    }

    const combo = this.page.locator('label:has-text("Predominant State")').locator('..').locator('[role="combobox"]').first();
    if (await combo.count() > 0 && await combo.isVisible()) {
      await combo.click();
      await this.page.locator('option:has-text("' + value + '") , [role="option"]:has-text("' + value + '")').first().click();
    }
  }

  async fillInsuredName(value: string): Promise<void> {
    const input = this.page.locator('label:has-text("Insured Name")').locator('..').locator('input[type="text"]').first();
    if (await input.count() > 0 && await input.isVisible()) {
      await input.fill(value);
      return;
    }

    const placeholderInput = this.page.locator('input[placeholder*="insured" i], input[placeholder*="name" i]').first();
    if (await placeholderInput.count() > 0 && await placeholderInput.isVisible()) {
      await placeholderInput.fill(value);
    }
  }

  async fillLegalEntity(value: string): Promise<void> {
    const selectElement = this.page.locator('label:has-text("Legal Entity")').locator('..').locator('select').first();
    if (await selectElement.count() > 0 && await selectElement.isVisible()) {
      await selectElement.selectOption({ label: value });
      return;
    }

    const combo = this.page.locator('label:has-text("Legal Entity")').locator('..').locator('[role="combobox"]').first();
    if (await combo.count() > 0 && await combo.isVisible()) {
      await combo.click();
      await this.page.locator('option:has-text("' + value + '") , [role="option"]:has-text("' + value + '")').first().click();
    }
  }

  async fillMailingAddress(street: string, city: string, zip: string): Promise<void> {
    const streetInput = this.page.locator('label:has-text("Mailing Address"), label:has-text("Street Address")').locator('..').locator('input[type="text"]').first();
    if (await streetInput.count() > 0 && await streetInput.isVisible()) {
      await streetInput.fill(street);
    }

    const cityInput = this.page.locator('input[placeholder*="city" i], label:has-text("City") ~ input').first();
    if (await cityInput.count() > 0 && await cityInput.isVisible()) {
      await cityInput.fill(city);
    }

    const zipInput = this.page.locator('input[placeholder*="zip" i], label:has-text("ZIP") ~ input').first();
    if (await zipInput.count() > 0 && await zipInput.isVisible()) {
      await zipInput.fill(zip);
    }
  }

  async fillYearEstablished(value: string): Promise<void> {
    const input = this.page.locator('label:has-text("Year Business Established"), label:has-text("Business Established")').locator('..').locator('input[type="text"], input[type="number"]').first();
    if (await input.count() > 0 && await input.isVisible()) {
      await input.fill(value);
    }
  }

  async clickContinueToCoverage(): Promise<void> {
    await this.page.click(this.continueButton);
  }
}
