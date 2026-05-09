Feature: Home Page Functionality
  As a user
  I want to interact with the home page
  So that I can navigate and search

  Scenario: Verify home page loads successfully
    Given I navigate to the home page
    Then I should be on the home page
    And the navigation menu should be visible

  Scenario: Search functionality
    Given I navigate to the home page
    When I search for "automation"
    Then I should see search results

  Scenario: Navigate to login from home page
    Given I navigate to the home page
    When I click on the login button
    Then I should be on the login page
