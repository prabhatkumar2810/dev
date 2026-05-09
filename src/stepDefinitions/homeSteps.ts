import { Given, When, Then } from '@cucumber/cucumber';
import { HomePage } from '../pageObjects/HomePage';
import { PageObjectFactory } from '../pageObjects/PageObjectFactory';

/**
 * Home Page Step Definitions
 */

When('I search for {string}', async function (this: any, query: string) {
  const homePage = PageObjectFactory.createHomePage(this.page);
  await homePage.search(query);
});

Then('I should see search results', async function (this: any) {
  const homePage = PageObjectFactory.createHomePage(this.page);
  const resultsVisible = await homePage.getSearchResults();
  if (!resultsVisible) {
    throw new Error('Search results are not visible');
  }
});

Then('the navigation menu should be visible', async function (this: any) {
  const homePage = PageObjectFactory.createHomePage(this.page);
  const isVisible = await homePage.isNavigationVisible();
  if (!isVisible) {
    throw new Error('Navigation menu is not visible');
  }
});

When('I click on the login button', async function (this: any) {
  const homePage = PageObjectFactory.createHomePage(this.page);
  await homePage.clickLogin();
});

When('I click on the signup button', async function (this: any) {
  const homePage = PageObjectFactory.createHomePage(this.page);
  await homePage.clickSignup();
});

Then('I should see the header {string}', async function (this: any, expectedHeader: string) {
  const homePage = PageObjectFactory.createHomePage(this.page);
  const headerText = await homePage.getHeaderText();
  if (!headerText || !headerText.includes(expectedHeader)) {
    throw new Error(`Expected header "${expectedHeader}", but got "${headerText}"`);
  }
});
