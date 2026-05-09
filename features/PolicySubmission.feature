Feature: Policy submission workflow
  As a business insurance user
  I want to create a new commercial auto policy and complete quote, payment, and issuance
  So that the policy is processed from submission through issuance

  Scenario: End-to-end policy submission and issuance
    Given the business insurance application is open
    When I start a new policy submission
    And I complete the policy form
    And I continue to the coverage page
    And I continue to the vehicle page
    And I add multiple vehicles to the policy
    And I continue from the vehicle page
    And I confirm and rate the quote
    And I proceed to the quote summary
    And I proceed to payment and binding
    And I complete payment and issue the policy
    Then I should see the policy issued successfully
