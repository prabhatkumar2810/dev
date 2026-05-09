import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';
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
}
