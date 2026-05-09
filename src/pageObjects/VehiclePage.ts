import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface VehicleDetails {
  year: string;
  make: string;
  model: string;
  vin: string;
}

export class VehiclePage extends BasePage {
  private addVehicleButton = 'button:has-text("Add Vehicle")';
  private continueButton = 'button:has-text("Continue")';

  constructor(page: Page) {
    super(page);
  }

  async clickAddVehicle(): Promise<void> {
    await this.page.click(this.addVehicleButton);
  }

  async fillVehicleDetails(vehicle: VehicleDetails): Promise<void> {
    const yearInput = this.page.locator('label:has-text("Year")').locator('..').locator('input, select').first();
    if (await yearInput.count() > 0 && await yearInput.isVisible()) {
      await yearInput.fill(vehicle.year);
    }

    const makeInput = this.page.locator('label:has-text("Make")').locator('..').locator('input, select').first();
    if (await makeInput.count() > 0 && await makeInput.isVisible()) {
      await makeInput.fill(vehicle.make);
    }

    const modelInput = this.page.locator('label:has-text("Model")').locator('..').locator('input, select').first();
    if (await modelInput.count() > 0 && await modelInput.isVisible()) {
      await modelInput.fill(vehicle.model);
    }

    const vinInput = this.page.locator('label:has-text("VIN")').locator('..').locator('input').first();
    if (await vinInput.count() > 0 && await vinInput.isVisible()) {
      await vinInput.fill(vehicle.vin);
    }
  }

  async clickAddVehicleConfirm(): Promise<void> {
    const buttons = this.page.locator('button:has-text("Add Vehicle")');
    const visibleButton = buttons.filter({ hasText: /Add Vehicle/i }).last();
    await visibleButton.click();
  }

  async clickContinue(): Promise<void> {
    await this.page.click(this.continueButton);
  }
}
