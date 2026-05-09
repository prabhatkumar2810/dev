
# Playwright + TypeScript + Cucumber BDD Automation Framework

A comprehensive test automation framework built with **Playwright**, **TypeScript**, and **Cucumber** using the **Page Object Model** pattern for scalable and maintainable test automation.

## 🎯 Features

- ✅ **Playwright**: Cross-sbrowser automation (Chrome, Firefox, Safari)
- ✅ **TypeScript**: Type-safe automation code
- ✅ **Cucumber BDD**: Human-readable feature files
- ✅ **Page Object Model**: Centralized element management
- ✅ **Reusable Components**: Base page and utility classes
- ✅ **Screenshots on Failure**: Automatic failure screenshots
- ✅ **HTML Reports**: Detailed test execution reports
- ✅ **Cross-platform**: Windows, macOS, Linux support

## 📁 Project Structure

```
PlaywrightAutomation/
├── src/
│   ├── pageObjects/           # Page Object Models
│   │   ├── BasePage.ts        # Base class with common methods
│   │   ├── HomePage.ts        # Home page object
│   │   ├── LoginPage.ts       # Login page object
│   │   └── PageObjectFactory.ts
│   ├── stepDefinitions/       # Cucumber step definitions
│   │   ├── hooks.ts           # Before/After hooks
│   │   ├── commonSteps.ts     # Common steps
│   │   ├── loginSteps.ts      # Login feature steps
│   │   └── homeSteps.ts       # Home page feature steps
│   └── utils/                 # Utility classes
│       ├── BrowserManager.ts  # Browser initialization
│       ├── WaitUtils.ts       # Wait helpers
│       └── AssertionUtils.ts  # Assertion helpers
├── features/                  # Feature files (Gherkin)
│   ├── HomePage.feature
│   └── LoginPage.feature
├── reports/                   # Test execution reports
├── config/                    # Configuration files
├── package.json              # Dependencies
├── tsconfig.json            # TypeScript config
├── cucumber.js              # Cucumber config
├── .env                     # Environment variables
└── .gitignore
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd PlaywrightAutomation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your application details:
   ```
   BASE_URL=https://your-app.com
   BROWSER=chromium
   HEADLESS=true
   SLOW_MO=0
   TIMEOUT=30000
   ```

### Running Tests

#### Run all tests
```bash
npm test
```

#### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

#### Run tests with debug logging
```bash
npm run test:debug
```

#### Run specific feature
```bash
npx cucumber-js features/LoginPage.feature
```

#### Run tests with specific tags
```bash
npx cucumber-js --tags "@smoke"
```

## 📝 Writing Tests

### 1. Create a Feature File

Create a new `.feature` file in the `features/` directory:

```gherkin
Feature: User Authentication
  As a user
  I want to login
  So that I can access my account

  Scenario: Valid login
    Given I navigate to the login page
    When I enter email "user@example.com" and password "password123"
    And I click the login button
    Then I should not see an error message
```

### 2. Create a Page Object

Create a page class extending `BasePage` in `src/pageObjects/`:

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  private myElement = '#my-element';

  constructor(page: Page) {
    super(page);
  }

  async clickMyElement(): Promise<void> {
    await this.click(this.myElement);
  }
}
```

### 3. Add Step Definitions

Create step definitions in `src/stepDefinitions/`:

```typescript
import { When } from '@cucumber/cucumber';
import { MyPage } from '../pageObjects/MyPage';
import { PageObjectFactory } from '../pageObjects/PageObjectFactory';

When('I click my element', async function (this: any) {
  const myPage = new MyPage(this.page);
  await myPage.clickMyElement();
});
```

## 🛠️ BasePage Methods

### Navigation
- `goto(url)` - Navigate to URL
- `getUrl()` - Get current URL
- `getTitle()` - Get page title
- `reload()` - Reload page
- `waitForNavigation()` - Wait for page navigation

### Element Interaction
- `click(selector)` - Click element
- `fill(selector, text)` - Fill input field
- `getText(selector)` - Get element text
- `getAttribute(selector, name)` - Get attribute value
- `selectByText(selector, text)` - Select dropdown option
- `selectByValue(selector, value)` - Select dropdown by value

### Element Verification
- `isVisible(selector)` - Check if visible
- `isElementPresent(selector)` - Check if exists
- `waitForElement(selector, timeout)` - Wait for element
- `getAllText(selector)` - Get all text content

### Browser Actions
- `scrollToElement(selector)` - Scroll to element
- `takeScreenshot(fileName)` - Take screenshot
- `acceptAlert()` - Accept dialog
- `dismissAlert()` - Dismiss dialog
- `wait(ms)` - Wait for milliseconds

## 📊 Test Reports

Test reports are automatically generated in the `reports/` directory:

```
reports/
├── cucumber-report.html    # HTML report
└── cucumber-report.json    # JSON report
```

View HTML report:
```bash
open reports/cucumber-report.html
```

## 🏷️ Using Tags in Tests

Tag your scenarios for selective execution:

```gherkin
@smoke @critical
Scenario: Valid login
  ...

@regression
Scenario: Invalid login
  ...
```

Run specific tags:
```bash
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@smoke and @critical"
npx cucumber-js --tags "not @skip"
```

## 🔍 Debugging

### Enable Debug Mode
```bash
npm run test:debug
```

### Browser DevTools
Set `HEADED=true` in `.env` and add `await page.pause()` in your step definition.

### Console Logging
```typescript
console.log('Debug message:', value);
```

## 📦 Utility Classes

### BrowserManager
```typescript
// Initialize browser
await BrowserManager.initBrowser();

// Create context and page
await BrowserManager.createContext();
const page = await BrowserManager.createPage();

// Cleanup
await BrowserManager.cleanup();
```

### WaitUtils
```typescript
// Wait for element
await WaitUtils.waitForElement(page, selector);

// Wait for URL
await WaitUtils.waitForUrlToContain(page, '/dashboard');

// Sleep
await WaitUtils.sleep(2000);
```

### AssertionUtils
```typescript
// Assert element visible
await AssertionUtils.assertElementVisible(page, selector);

// Assert text content
await AssertionUtils.assertElementContainsText(page, selector, 'text');

// Assert URL
await AssertionUtils.assertUrlContains(page, '/path');
```

## 🐛 Troubleshooting

### Timeout Issues
Increase timeout in `.env`:
```
TIMEOUT=60000
```

### Element Not Found
1. Verify selector is correct
2. Wait for element: `await this.waitForElement(selector)`
3. Check if element is in an iframe

### Browser Not Opening
- Ensure Playwright browsers are installed
- Run: `npx playwright install`

## 📚 Best Practices

1. **Keep selectors in one place** - Define all locators at the top of page objects
2. **Use meaningful step names** - Steps should describe what the user does
3. **One assertion per scenario** - Keep scenarios focused
4. **Avoid hard waits** - Use explicit waits instead of `wait()`
5. **Use Page Object Factory** - Centralize page object creation
6. **Tag scenarios** - Use tags for organization and selective runs
7. **Keep feature files simple** - Write Gherkin for non-technical stakeholders

## 🤝 Contributing

1. Create a new branch
2. Add your tests/features
3. Ensure tests pass
4. Create a pull request

## 📄 License

MIT License

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Happy Testing! 🎉**
