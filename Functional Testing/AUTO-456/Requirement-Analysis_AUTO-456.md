# Requirement Analysis: AUTO-456
**Update Underwriting Referral Rule Vehicle Limit from 10 to 20 for Contractor Business Classification – Auto Policy**

---

## Context

### Business Goals
- Increase vehicle limit threshold for underwriting referral from 10 to 20 vehicles
- Enable contractor business classification to support larger fleet sizes without excessive referrals
- Implement effective from 06/01/2026 with full backward compatibility

### Epic / Story Information
- **JIRA**: AUTO-456
- **Type**: Story
- **Policy Type**: Auto only
- **Business Classification**: Contractor
- **Scope**: All states, all transaction types, internal and external users

### Key Dates
- **Policy Effective Date Threshold**: 06/01/2026
- **Release Date**: 07/01/2026
- **Backward Compatibility**: All policies effective before 06/01/2026 maintain 10-vehicle threshold

### Dependencies
- Quote Summary screen functionality
- Underwriting referral rule engine
- Referral message display system
- Vehicle count calculation logic across transaction types

---

## Story Breakdown

### INVEST Principles Analysis

| Principle | Assessment | Notes |
|-----------|-----------|-------|
| **Independent** | ✓ Pass | Change isolates to referral rule logic; no blocking dependencies |
| **Negotiable** | ✓ Pass | Threshold values (10→20) and effective date clearly specified |
| **Valuable** | ✓ Pass | Increases business viability for contractor segment with larger fleets |
| **Estimable** | ✓ Pass | Well-scoped technical change, clearly implementable |
| **Small** | ✓ Pass | Single rule parameter update, limited scope |
| **Testable** | ✓ Pass | Clear measurable criteria with specific vehicle count thresholds and dates |

**INVEST Status**: ✓ All principles met - story is well-formed for agile execution

### Acceptance Criteria Review

Story includes 6 explicit acceptance criteria covering:
- ✓ Threshold logic for new policies (06/01/2026+)
- ✓ Backward compatibility for legacy policies
- ✓ Message display validation
- ✓ User type coverage (Internal/External)
- ✓ Transaction type coverage (All types)
- ✓ State coverage (All states)

---

## Acceptance Criteria

| AC ID | Original Acceptance Criterion | Status |
|-------|------------------------------|--------|
| AC-1 | Validate that for Auto policies with Contractor business classification and policy effective date on or after 06/01/2026, the underwriting referral rule is triggered on the Quote Summary screen only when the number of vehicles exceeds 20. | Defined |
| AC-2 | Validate that for Auto policies with Contractor business classification and policy effective date prior to 06/01/2026, the existing underwriting referral rule continues to trigger when the number of vehicles exceeds 10. | Defined |
| AC-3 | Validate that the referral rule message is displayed correctly on the Quote Summary screen. | Defined* |
| AC-4 | Validate that the change is applicable for both Internal and External users. | Defined |
| AC-5 | Validate that the change is applicable for all transaction types. | Defined |
| AC-6 | Validate that the change is applicable for all states. | Defined |

*AC-3: Message text update requirement unclear - needs clarification

---

## Test Scenarios

### High-Level Test Matrix (4 Core Scenarios)

| Scenario ID | Scenario Name | Transaction Type | Policy Effective Date | State | Test Type | Test Objective | Expected Behavior | Priority | Traceability |
|---|---|---|---|---|---|---|---|---|---|
| TS-01 | Contractor Auto policy effective 06/01/2026 with 21 vehicles triggers referral | New Business | 06/01/2026 | CA | Functional | Verify threshold of 20 vehicles is enforced for new rule | Underwriting referral rule triggers on Quote Summary screen with message about exceeding vehicle limit | Critical | AC-1 |
| TS-02 | Contractor Auto policy effective 06/01/2026 with 20 vehicles does NOT trigger referral | New Business | 06/01/2026 | TX | Functional | Verify boundary condition at exactly 20 vehicles | No referral rule triggered; policy can proceed without underwriting review | Critical | AC-1 |
| TS-03 | Contractor Auto policy effective 05/31/2026 with 11 vehicles triggers old referral (backward compatibility) | New Business | 05/31/2026 | NY | Regression | Verify legacy 10-vehicle threshold remains for pre-06/01/2026 policies | Underwriting referral rule triggers using old 10-vehicle threshold; backward compatibility maintained | High | AC-2 |
| TS-04 | Contractor Auto policy effective 06/01/2026 displays correct referral message on Quote Summary | Policy Change | 06/01/2026 | FL | Functional | Verify referral message displays correctly on screen | Correct referral message displayed; message is readable and actionable for internal and external users | High | AC-3, AC-4 |

---

## Risk Analysis

### Identified Risks

| Risk | Category | Impact | Mitigation |
|------|----------|--------|-----------|
| Date boundary logic (06/01/2026 cutoff) may have edge case issues | Technical | High | Implement boundary value testing (19, 20, 21 vehicles; 05/31, 06/01, 06/02 dates) |
| Referral message text not specified for update | Business | Medium | Clarify expected message text with product team before development; consider user communication plan |
| Vehicle count calculation may vary across transaction types | Technical | Medium | Validate vehicle count logic in code review; test with each transaction type |
| External users may be confused by threshold change | UX | Low | Ensure clear referral message; document change in system release notes |
| State-specific business rules may interact with threshold logic | Business | Low | Verify no state-specific overrides exist for vehicle count rules |

### Testing Gaps (High-Level Scope)

- **Transaction Type Coverage**: Only New Business and Policy Change tested; Coverage Change, Renewal not included
- **State Coverage**: Only 4 sample states (CA, TX, NY, FL); full nationwide validation deferred
- **Edge Cases**: Message content not fully verified
- **Performance**: No performance/volume testing for large fleet scenarios
- **Integration**: No integration testing with other underwriting rules

---

## Test Ideas

### Additional Testing Approaches

1. **Boundary Testing**: 
   - Test with exactly 20 vehicles (boundary)
   - Test with 19 and 21 vehicles (off-by-one)
   - Test date boundaries (05/31, 06/01, 06/02)

2. **Regression Testing**:
   - Run full quote workflow for policies with 1-30 vehicles
   - Verify other underwriting rules are not affected

3. **User Acceptance Testing**:
   - External user workflow to confirm referral behavior
   - Message clarity and actionability review

4. **Data Testing**:
   - Policies with vehicle counts at thresholds (10, 20)
   - Mixed effective dates before/after 06/01/2026

5. **Message Testing**:
   - Verify updated message displays correctly (if message text is updated)
   - Localization/language variant testing if applicable

---

## Open Questions

| Question | Asker | Status |
|----------|-------|--------|
| What is the exact text of the updated referral message? Should it say "more than 20 vehicles" instead of "more than 10"? | QA | **PENDING** |
| Is the referral message the ONLY text that needs updating, or are there other system messages/reports affected? | QA | **PENDING** |
| Should the change apply retroactively to existing policies created before 06/01/2026? | QA | **PENDING** |
| Are there state-specific override rules for vehicle limits that would prevent this change? | QA | **PENDING** |
| What is the expected performance impact of this rule change? | QA | **PENDING** |

---

## Assumptions

| # | Assumption | Basis |
|---|-----------|-------|
| 1 | Applicable to Auto policies only | Story description |
| 2 | Applicable to Business Classification = Contractor only | Story description |
| 3 | Threshold applies to policies with effective date ≥ 06/01/2026 | Acceptance Criteria AC-1 |
| 4 | Backward compatibility required for policies before 06/01/2026 | Acceptance Criteria AC-2 |
| 5 | "Exceeds" means > 20 (not ≥ 20); i.e., 20 vehicles does NOT trigger | AC-1 wording "exceeds 20" |
| 6 | Vehicle count is calculated at Quote Summary screen time, not policy binding time | Description states "triggered on Quote Summary screen" |
| 7 | Rule applies consistently across all U.S. states | AC-6 |
| 8 | Internal and External users see the same referral behavior | AC-4 |
| 9 | All transaction types (New Business, Policy Change, Coverage Change, Renewal) are in scope | AC-5 |
| 10 | Release date (07/01/2026) is after effective date (06/01/2026); gap is expected | Release schedule |

---

## Quality Score

### Scoring Breakdown

| Dimension | Score | Max | Details |
|-----------|-------|-----|---------|
| **Completeness** | 1.5 | 2 | Acceptance criteria defined; message text requirement ambiguous; all main scenarios covered |
| **Testability** | 2.0 | 2 | Clear thresholds (10→20), specific dates (06/01/2026), measurable outcomes; easily automated |
| **Clarity** | 1.5 | 2 | Well-written story; ambiguity around message text and update scope; assumptions well-documented |
| **Risk Coverage** | 1.5 | 2 | Core paths covered; boundary testing and integration gaps identified |
| **Agile Alignment** | 2.0 | 2 | Story meets all INVEST principles; independently valuable; well-scoped for sprint |

### Overall Quality Score: **8.5/10**

**Assessment**: Strong requirement with clear business value and good acceptance criteria. Minor ambiguities around message text update requirements and edge case handling should be clarified before development begins.

---

## Traceability Matrix

| Test Scenario | AC-1 | AC-2 | AC-3 | AC-4 | AC-5 | AC-6 |
|---|---|---|---|---|---|---|
| TS-01 (21 vehicles, 06/01/2026) | ✓ | | | | ✓* | ✓* |
| TS-02 (20 vehicles, 06/01/2026) | ✓ | | | | ✓* | ✓* |
| TS-03 (11 vehicles, 05/31/2026) | | ✓ | | | ✓* | ✓* |
| TS-04 (Message display) | | | ✓ | ✓ | ✓* | ✓* |

*Partial coverage (sample transaction types and states; full coverage requires medium or deep analysis)

---

## Next Steps

### Before Development
- [ ] Clarify exact referral message text and confirm update requirement
- [ ] Confirm message is the only change needed (no reports/exports affected)
- [ ] Verify no state-specific vehicle limit overrides exist
- [ ] Code review of date boundary logic implementation
- [ ] Review integration with other underwriting rules

### Before Test Execution
- [ ] Finalize test data strategy (vehicle count ranges, effective dates)
- [ ] Set up test environment with policies spanning before/after 06/01/2026
- [ ] Prepare test case documentation with step-by-step scenarios
- [ ] Confirm UAT timeline relative to 07/01/2026 release date

### After Test Execution
- [ ] Update system documentation and release notes
- [ ] Prepare user communication about threshold change
- [ ] Validate backward compatibility in production
- [ ] Monitor referral rule metrics post-deployment

---

**Analysis Date**: May 9, 2026  
**Analysis Depth**: High-Level  
**Status**: Pending User Approval
