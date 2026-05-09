import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pageObjects/LoginPage';
import { PageObjectFactory } from '../pageObjects/PageObjectFactory';
import { AssertionUtils } from '../utils/AssertionUtils';

/**
 * Login Page Step Definitions
 */

When(
  'I enter email {string} and password {string}',
  async function (this: any, email: string, password: string) {
    const loginPage = PageObjectFactory.createLoginPage(this.page);
    await loginPage.login(email, password);
  }
);

When('I enter email {string}', async function (this: any, email: string) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  await loginPage.enterEmail(email);
});

When('I enter password {string}', async function (this: any, password: string) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  await loginPage.enterPassword(password);
});

When('I click the login button', async function (this: any) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  await loginPage.clickLoginButton();
});

When('I click the remember me checkbox', async function (this: any) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  await loginPage.clickRememberMe();
});

When('I click the forgot password link', async function (this: any) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  await loginPage.clickForgotPassword();
});

Then('I should see an error message', async function (this: any) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  const isErrorVisible = await loginPage.isErrorVisible();
  if (!isErrorVisible) {
    throw new Error('Error message is not visible');
  }
});

Then('I should see error message {string}', async function (this: any, expectedError: string) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  const errorMessage = await loginPage.getErrorMessage();
  if (!errorMessage || !errorMessage.includes(expectedError)) {
    throw new Error(
      `Expected error message "${expectedError}", but got "${errorMessage}"`
    );
  }
});

Then('I should not see an error message', async function (this: any) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  const isErrorVisible = await loginPage.isErrorVisible();
  if (isErrorVisible) {
    throw new Error('Error message should not be visible');
  }
});
