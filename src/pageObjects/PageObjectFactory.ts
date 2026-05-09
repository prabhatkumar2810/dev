import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';
import { PolicyPage } from './PolicyPage';
import { CoveragePage } from './CoveragePage';
import { VehiclePage } from './VehiclePage';
import { QuotePage } from './QuotePage';
import { PaymentBindingPage } from './PaymentBindingPage';
import { Page } from '@playwright/test';

/**
 * Factory for creating page objects
 * This centralizes page object instantiation
 */
export class PageObjectFactory {
  static createHomePage(page: Page): HomePage {
    return new HomePage(page);
  }

  static createLoginPage(page: Page): LoginPage {
    return new LoginPage(page);
  }

  static createRegisterPage(page: Page): RegisterPage {
    return new RegisterPage(page);
  }

  static createPolicyPage(page: Page): PolicyPage {
    return new PolicyPage(page);
  }

  static createCoveragePage(page: Page): CoveragePage {
    return new CoveragePage(page);
  }

  static createVehiclePage(page: Page): VehiclePage {
    return new VehiclePage(page);
  }

  static createQuotePage(page: Page): QuotePage {
    return new QuotePage(page);
  }

  static createPaymentBindingPage(page: Page): PaymentBindingPage {
    return new PaymentBindingPage(page);
  }
}
