import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { RegisterPage } from '../pageObjects/RegisterPage';
import { PageObjectFactory } from '../pageObjects/PageObjectFactory';

/**
 * Register Page Step Definitions
 */

Given('I navigate to the register page', async function (this: any) {
  const registerPage = PageObjectFactory.createRegisterPage(this.page);
  await registerPage.navigate();
});

Then('I should be on the register page', async function (this: any) {
  const registerPage = PageObjectFactory.createRegisterPage(this.page);
  const isLoaded = await registerPage.verifyPageLoaded();
  if (!isLoaded) {
    throw new Error('Register page is not loaded');
  }
});

When(
  'I fill the registration form with the following data:',
  async function (this: any, dataTable: DataTable) {
    const registerPage = PageObjectFactory.createRegisterPage(this.page);
    const data = dataTable.rowsHash();

    await registerPage.fillRegistrationForm(
      data['firstName'],
      data['lastName'],
      data['email'],
      data['password'],
      data['confirmPassword']
    );
  }
);

When('I agree to terms', async function (this: any) {
  const registerPage = PageObjectFactory.createRegisterPage(this.page);
  await registerPage.agreeToTerms();
});

When('I click the register button', async function (this: any) {
  const registerPage = PageObjectFactory.createRegisterPage(this.page);
  await registerPage.clickRegisterButton();
});

Then('I should see a success message', async function (this: any) {
  const registerPage = PageObjectFactory.createRegisterPage(this.page);
  const isSuccessVisible = await registerPage.isSuccessVisible();
  if (!isSuccessVisible) {
    throw new Error('Success message is not visible');
  }
});

Then('I should see an error message on register', async function (this: any) {
  const registerPage = PageObjectFactory.createRegisterPage(this.page);
  const isErrorVisible = await registerPage.isErrorVisible();
  if (!isErrorVisible) {
    throw new Error('Error message is not visible');
  }
});
