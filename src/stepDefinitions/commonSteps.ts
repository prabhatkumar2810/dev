import { Given, When, Then, ICustomWorld } from '@cucumber/cucumber';
import { HomePage } from '../pageObjects/HomePage';
import { LoginPage } from '../pageObjects/LoginPage';
import { PageObjectFactory } from '../pageObjects/PageObjectFactory';
import { AssertionUtils } from '../utils/AssertionUtils';
import { WaitUtils } from '../utils/WaitUtils';

/**
 * Common Step Definitions
 */

Given('I navigate to the home page', async function (this: any) {
  const homePage = PageObjectFactory.createHomePage(this.page);
  await homePage.navigate();
});

Given('I navigate to the login page', async function (this: any) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  await loginPage.navigate();
});

When('I wait for {int} milliseconds', async function (this: any, ms: number) {
  await WaitUtils.sleep(ms);
});

Then('I should be on the home page', async function (this: any) {
  const homePage = PageObjectFactory.createHomePage(this.page);
  const isLoaded = await homePage.verifyPageLoaded();
  if (!isLoaded) {
    throw new Error('Home page is not loaded');
  }
});

Then('I should be on the login page', async function (this: any) {
  const loginPage = PageObjectFactory.createLoginPage(this.page);
  const isLoaded = await loginPage.verifyPageLoaded();
  if (!isLoaded) {
    throw new Error('Login page is not loaded');
  }
});

Then('I verify element {string} is visible', async function (this: any, selector: string) {
  await AssertionUtils.assertElementVisible(this.page, selector);
});

Then('I verify page title contains {string}', async function (this: any, expectedText: string) {
  const title = await this.page.title();
  if (!title.includes(expectedText)) {
    throw new Error(`Page title does not contain "${expectedText}". Current title: "${title}"`);
  }
});
