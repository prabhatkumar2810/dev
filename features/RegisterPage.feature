Feature: User Registration
  As a new user
  I want to register for an account
  So that I can access the application

  Scenario: Successful registration with valid data
    Given I navigate to the register page
    When I fill the registration form with the following data:
      | firstName      | John                |
      | lastName       | Doe                 |
      | email          | john@example.com    |
      | password       | SecurePass123!      |
      | confirmPassword| SecurePass123!      |
    And I agree to terms
    And I click the register button
    Then I should see a success message

  Scenario: Register page loads correctly
    Given I navigate to the register page
    Then I should be on the register page

  Scenario: Registration with mismatched passwords
    Given I navigate to the register page
    When I fill the registration form with the following data:
      | firstName      | Jane                |
      | lastName       | Smith               |
      | email          | jane@example.com    |
      | password       | SecurePass123!      |
      | confirmPassword| DifferentPass123!   |
    And I click the register button
    Then I should see an error message
