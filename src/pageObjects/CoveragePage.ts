import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CoveragePage extends BasePage {
  private continueButton = 'button:has-text("Continue to Vehicle")';

  constructor(page: Page) {
    super(page);
  }

  async clickContinueToVehicle(): Promise<void> {
    await this.page.click(this.continueButton);
  }
}
