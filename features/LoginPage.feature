Feature: Login Functionality
  As a user
  I want to login to the application
  So that I can access my account

  Scenario: Successful login with valid credentials
    Given I navigate to the login page
    When I enter email "user@example.com" and password "password123"
    Then I should not see an error message

  Scenario: Failed login with invalid credentials
    Given I navigate to the login page
    When I enter email "invalid@example.com" and password "wrongpassword"
    And I click the login button
    Then I should see an error message

  Scenario: Login page loads correctly
    Given I navigate to the login page
    Then I should be on the login page

  Scenario: Remember me functionality
    Given I navigate to the login page
    When I click the remember me checkbox
    And I enter email "user@example.com" and password "password123"
    And I click the login button
    Then I should not see an error message

  Scenario: Forgot password link
    Given I navigate to the login page
    When I click the forgot password link
    Then I should be on a password recovery page
