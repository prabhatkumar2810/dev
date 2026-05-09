import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class QuotePage extends BasePage {
  private quoteSummaryHeader = 'text=Quote Summary';
  private confirmAndRateButton = 'button:has-text("Confirm & Rate")';
  private proceedToQuoteButton = 'button:has-text("Proceed to Quote")';
  private proceedToPaymentBindingButton = 'button:has-text("Proceed to Payment & Binding")';

  constructor(page: Page) {
    super(page);
  }

  async waitForQuoteSummary(): Promise<void> {
    await this.page.waitForSelector(this.quoteSummaryHeader, { timeout: 15000 });
  }

  async clickConfirmAndRate(): Promise<void> {
    await this.page.click(this.confirmAndRateButton);
  }

  async clickProceedToQuote(): Promise<void> {
    await this.page.click(this.proceedToQuoteButton);
  }

  async clickProceedToPaymentBinding(): Promise<void> {
    await this.page.click(this.proceedToPaymentBindingButton);
  }
}
