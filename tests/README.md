# Playwright Test Suite

This directory contains end-to-end (E2E) tests for the Business Insurance Application using Playwright.

## Installation

To install Playwright and dependencies, run:

```bash
npm install -D @playwright/test
```

Or if using pnpm:

```bash
pnpm add -D @playwright/test
```

## Running Tests

### Run all tests:
```bash
npx playwright test
```

### Run tests in UI mode (interactive):
```bash
npx playwright test --ui
```

### Run tests in debug mode:
```bash
npx playwright test --debug
```

### Run specific test file:
```bash
npx playwright test tests/app.spec.ts
```

### Run tests matching a pattern:
```bash
npx playwright test --grep "Home Page"
```

### Run tests for specific browser:
```bash
npx playwright test --project=chromium
```

### Run on all browsers:
```bash
npx playwright test --project=chromium --project=firefox --project=webkit
```

## Test Structure

The test suite is organized into the following categories:

### 1. **Home Page Tests**
   - Loading and header verification
   - Policy statistics display
   - Search functionality
   - Policy records listing
   - Navigation to new policy creation
   - Search filtering

### 2. **Policy Information Page Tests**
   - Navigation to policy page
   - Form fields validation
   - Form filling
   - Navigation buttons (Next/Previous)

### 3. **Coverage Page Tests**
   - Page navigation
   - Coverage options display
   - Selecting coverage options

### 4. **Vehicle Page Tests**
   - Page navigation
   - Vehicle information form
   - Adding vehicle details

### 5. **Quote Page Tests**
   - Page navigation
   - Quote summary display
   - Quote action buttons

### 6. **Payment Binding Page Tests**
   - Page navigation
   - Payment form/binding information
   - Payment submission

### 7. **Success Page Tests**
   - Page navigation
   - Success message display
   - Return to home functionality

### 8. **Navigation and Layout Tests**
   - Layout consistency across pages
   - Console error detection
   - Page navigation flow

### 9. **Responsive Design Tests**
   - Mobile (375x667) viewport
   - Tablet (768x1024) viewport
   - Desktop (1920x1080) viewport

### 10. **Error Handling Tests**
   - Invalid route handling
   - Navigation error recovery

### 11. **Performance Tests**
   - Page load time
   - Resource loading validation

### 12. **User Interactions Tests**
   - Button clicks
   - Form inputs
   - Dropdown selections

## Configuration

The Playwright configuration (`playwright.config.ts`) includes:

- **Test directory**: `./tests`
- **Base URL**: `http://localhost:5173`
- **Browsers**: Chromium, Firefox, WebKit
- **Mobile devices**: Pixel 5, iPhone 12
- **Web server**: Automatically starts dev server on port 5173
- **Reporters**: HTML report generation
- **Trace**: Collected on first retry for failed tests

## Environment Setup

Before running tests, ensure:

1. **Node.js** is installed (v14 or higher)
2. **npm** or **pnpm** is available
3. **Dev server** is not already running on port 5173
4. Application dependencies are installed:
   ```bash
   npm install
   ```

## Quick Start

1. Install Playwright:
   ```bash
   npm install -D @playwright/test
   ```

2. Run tests:
   ```bash
   npx playwright test
   ```

3. View test report:
   ```bash
   npx playwright show-report
   ```

## Debugging

### View test traces:
```bash
npx playwright show-trace trace.zip
```

### Run in headed mode (see browser):
```bash
npx playwright test --headed
```

### Run single test interactively:
```bash
npx playwright test --debug tests/app.spec.ts
```

## CI/CD Integration

For continuous integration, add to your CI configuration:

```bash
npm install -D @playwright/test
npx playwright install --with-deps
npx playwright test
```

The `playwright.config.ts` automatically adjusts for CI:
- Retries tests on failure
- Runs in single worker mode
- Sets `forbidOnly` to prevent accidental `test.only()` commits

## Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

Reports include:
- Test results summary
- Pass/fail status
- Execution time
- Screenshots and traces for failed tests

## Best Practices

1. **Selectors**: Tests use flexible selectors (hasText, class names) to be resilient to DOM changes
2. **Waits**: Proper wait strategies are used (`waitForLoadState`, `waitForURL`, `waitForTimeout`)
3. **Error handling**: Tests gracefully handle optional elements
4. **Parallel execution**: Tests run in parallel for faster execution
5. **Test isolation**: Each test is independent and can run in any order

## Extending Tests

To add more tests:

1. Create or modify files in `tests/` directory
2. Use the same test structure as `app.spec.ts`
3. Follow the naming convention: `describe()` for grouping, `test()` for individual tests
4. Use proper selectors and wait strategies

Example:

```typescript
test('should do something specific', async ({ page }) => {
  await page.goto(BASE_URL);
  // Your test code here
  expect(result).toBe(expected);
});
```

## Troubleshooting

### Tests timeout
- Increase timeout in `playwright.config.ts`
- Check if dev server is running properly
- Verify base URL is correct

### Selectors not found
- Use Playwright Inspector to debug: `npx playwright test --debug`
- Check if elements are present in DOM
- Verify wait strategies are appropriate

### Tests fail on CI but pass locally
- Ensure dependencies are installed on CI
- Check browser compatibility
- Verify environment variables
- Check network conditions

## Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Test API Reference](https://playwright.dev/docs/api/class-test)
- [Selector Guide](https://playwright.dev/docs/selectors)
- [Best Practices](https://playwright.dev/docs/best-practices)
