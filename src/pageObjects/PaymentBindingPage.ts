import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PaymentBindingPage extends BasePage {
  private brokerageOption = 'label:has-text("Brokerage")';
  private payInFullButton = 'span:has-text("Pay In Full")';
  private issuePolicyButton = 'button:has-text("Issue Policy")';
  private successMessage = 'text=Policy Issued Successfully!';

  constructor(page: Page) {
    super(page);
  }

  async selectBrokerageOption(): Promise<void> {
    const brokerageLabel = this.page.locator('//button//h3[text()="Brokerage"]').first();
    if (await brokerageLabel.isVisible()) {
      const checkboxOrRadio = brokerageLabel.locator('h3[text="Brokerage"],input[type="checkbox"], input[type="radio"]').first();
      if (await checkboxOrRadio.count() > 0 && await checkboxOrRadio.isVisible()) {
        await checkboxOrRadio.check();
      } else {
        await brokerageLabel.click();
      }
    }
  }

  async clickPayInFull(): Promise<void> {
    await this.page.click(this.payInFullButton);
  }

  async clickIssuePolicy(): Promise<void> {
    await this.page.click(this.issuePolicyButton);
  }

  async waitForPolicyIssuedMessage(): Promise<void> {
    await this.page.waitForSelector(this.successMessage, { timeout: 15000 });
  }
}
