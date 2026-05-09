import { Given, When, Then } from '@cucumber/cucumber';
import { PageObjectFactory } from '../pageObjects/PageObjectFactory';
import { AssertionUtils } from '../utils/AssertionUtils';

const policyData = {
  policyType: 'Commercial Auto',
  effectiveDateOffsetDays: 30,
  businessClassification: 'Contractor',
  predominantState: 'CA',
  insuredName: 'Avinash Test',
  legalEntity: 'Partnership',
  mailingAddress: {
    street: '123 Main Street',
    city: 'San Francisco',
    zip: '94102'
  },
  yearEstablished: '2010',
  vehicles: [
    { year: '2022', make: 'Toyota', model: 'Camry', vin: '1HGCM82633A004352' },
    { year: '2021', make: 'Ford', model: 'F-150', vin: '1FTFW1E50MFB12345' },
    { year: '2020', make: 'Honda', model: 'Civic', vin: '2HGFG3B55DH503239' },
    { year: '2023', make: 'Nissan', model: 'Altima', vin: '1N4AL3AP5JC123456' },
    { year: '2019', make: 'Chevrolet', model: 'Silverado', vin: '3GCUKREC1FG123456' },
    { year: '2018', make: 'BMW', model: 'X5', vin: '5UXKR0C50F0P12345' },
    { year: '2017', make: 'Audi', model: 'A4', vin: 'WAUEFAFL1CN123456' },
    { year: '2016', make: 'Subaru', model: 'Outback', vin: '4S4BRBCC8F3201234' },
    { year: '2015', make: 'Mazda', model: 'CX-5', vin: 'JM3KE2CY8F0501234' },
    { year: '2014', make: 'Kia', model: 'Sorento', vin: '5XYKTDA26EG123456' }
  ]
};

Given('the business insurance application is open', async function () {
  const baseUrl = process.env.BASE_URL || 'http://localhost:5173';
  await this.page.goto(baseUrl);
  await this.page.waitForLoadState('domcontentloaded');
});

When('I start a new policy submission', async function () {
  const homePage = PageObjectFactory.createHomePage(this.page);
  await homePage.clickNewSubmission();
});

When('I complete the policy form', async function () {
  const policyPage = PageObjectFactory.createPolicyPage(this.page);
  await policyPage.fillPolicyType(policyData.policyType);
  await policyPage.fillEffectiveDate(policyData.effectiveDateOffsetDays);
  await policyPage.fillBusinessClassification(policyData.businessClassification);
  await policyPage.fillPredominantState(policyData.predominantState);
  await policyPage.fillInsuredName(policyData.insuredName);
  await policyPage.fillLegalEntity(policyData.legalEntity);
  await policyPage.fillMailingAddress(
    policyData.mailingAddress.street,
    policyData.mailingAddress.city,
    policyData.mailingAddress.zip
  );
  await policyPage.fillYearEstablished(policyData.yearEstablished);
});

When('I continue to the coverage page', async function () {
  const policyPage = PageObjectFactory.createPolicyPage(this.page);
  await policyPage.clickContinueToCoverage();
});

When('I continue to the vehicle page', async function () {
  const coveragePage = PageObjectFactory.createCoveragePage(this.page);
  await coveragePage.clickContinueToVehicle();
});

When('I add multiple vehicles to the policy', async function () {
  const vehiclePage = PageObjectFactory.createVehiclePage(this.page);
  for (const vehicle of policyData.vehicles) {
    await vehiclePage.clickAddVehicle();
    await vehiclePage.fillVehicleDetails(vehicle);
    await vehiclePage.clickAddVehicleConfirm();
  }
});

When('I continue from the vehicle page', async function () {
  const vehiclePage = PageObjectFactory.createVehiclePage(this.page);
  await vehiclePage.clickContinue();
});

When('I confirm and rate the quote', async function () {
  const quotePage = PageObjectFactory.createQuotePage(this.page);
  await quotePage.clickConfirmAndRate();
});

When('I proceed to the quote summary', async function () {
  const quotePage = PageObjectFactory.createQuotePage(this.page);
  await quotePage.clickProceedToQuote();
  await quotePage.waitForQuoteSummary();
});

When('I proceed to payment and binding', async function () {
  const quotePage = PageObjectFactory.createQuotePage(this.page);
  await quotePage.clickProceedToPaymentBinding();
});

When('I complete payment and issue the policy', async function () {
  const paymentPage = PageObjectFactory.createPaymentBindingPage(this.page);
  await paymentPage.selectBrokerageOption();
  await paymentPage.clickPayInFull();
  await paymentPage.clickIssuePolicy();
});

Then('I should see the policy issued successfully', async function () {
  const paymentPage = PageObjectFactory.createPaymentBindingPage(this.page);
  await paymentPage.waitForPolicyIssuedMessage();
  await AssertionUtils.assertElementContainsText(this.page, 'body', 'Policy Issued Successfully!');
});
