Feature: Complete Example Test Suite
  As a QA Engineer
  I want to demonstrate all framework capabilities
  So that I can understand how to use the framework

  @smoke @critical
  Scenario: Complete user flow - Registration and Login
    # Navigate to register page
    Given I navigate to the register page
    
    # Verify page loaded
    Then I should be on the register page
    
    # Fill registration form
    When I fill the registration form with the following data:
      | firstName      | Jane                 |
      | lastName       | Smith                |
      | email          | jane.smith@test.com  |
      | password       | SecurePass123!       |
      | confirmPassword| SecurePass123!       |
    
    # Agree to terms and register
    And I agree to terms
    And I click the register button
    
    # Verify success
    Then I should see a success message
    
    # Wait a moment for page redirect
    When I wait for 2000 milliseconds
    
    # Now login
    Given I navigate to the login page
    And I should be on the login page
    
    # Enter credentials
    When I enter email "jane.smith@test.com" and password "SecurePass123!"
    And I click the login button
    
    # Verify logged in
    Then I should not see an error message

  @smoke
  Scenario: Search functionality on home page
    Given I navigate to the home page
    Then I should be on the home page
    And the navigation menu should be visible
    
    When I search for "automation testing"
    Then I should see search results

  @regression
  Scenario: Failed login with invalid password
    Given I navigate to the login page
    When I enter email "user@example.com"
    And I enter password "InvalidPassword123"
    And I click the login button
    Then I should see an error message

  @regression @negative
  Scenario: Remember me functionality
    Given I navigate to the login page
    When I click the remember me checkbox
    And I enter email "remembereduser@test.com" and password "Pass123!"
    And I click the login button
    Then I should not see an error message

  @smoke
  Scenario Outline: Login with multiple user credentials
    Given I navigate to the login page
    When I enter email "<email>" and password "<password>"
    And I click the login button
    Then I verify page title contains "<pageTitle>"
    
    Examples:
      | email                  | password         | pageTitle    |
      | valid.user@example.com | ValidPass123!    | Dashboard    |
      | admin@example.com      | AdminPass123!    | Dashboard    |
      | test@example.com       | TestPass123!     | Dashboard    |

  @skip
  Scenario: Forgotten password flow
    Given I navigate to the login page
    When I click the forgot password link
    Then I wait for 1000 milliseconds
    # TODO: Complete forgot password flow

  @ui
  Scenario: Home page navigation links
    Given I navigate to the home page
    Then the navigation menu should be visible
    When I click on the login button
    Then I should be on the login page

  @ui
  Scenario: Verify home page elements
    Given I navigate to the home page
    Then I should be on the home page
    And I verify element "nav" is visible
    And I verify element "footer" is visible
