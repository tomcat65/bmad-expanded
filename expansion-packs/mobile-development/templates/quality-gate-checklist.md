# Quality Gate Checklist Template

## Quality Gate Information

**Story**: [epic].[story] - [story_title]  
**Quality Gate Type**: [Code Quality | Testing | Platform Compliance | Performance | Accessibility | Security]  
**Responsible Agent**: [agent_id]  
**Validation Date**: [YYYY-MM-DD HH:MM:SS]  
**Gate Status**: [Pass | Fail | Partial | Not Applicable]  
**Validator**: [validator_name_or_automated_system]  

## Code Quality Gates

### Static Analysis Gate
- [ ] **Code Compilation**: Code compiles without errors
- [ ] **Static Analysis Tools**: All static analysis checks pass
  - [ ] Platform-specific linter (SwiftLint for iOS, detekt for Android)
  - [ ] Security analysis (CodeQL, SonarQube, or equivalent)
  - [ ] Dependency vulnerability scan
- [ ] **Code Complexity**: Cyclomatic complexity within acceptable limits
- [ ] **Code Duplication**: No significant code duplication detected
- [ ] **Dead Code**: No unreachable or unused code

**Results**:
- Static Analysis Score: [score/100]
- Issues Found: [number] (Critical: [x], Major: [y], Minor: [z])
- Resolution Required: [Yes/No]

### Coding Standards Gate
- [ ] **Platform Conventions**: Follows platform-specific coding conventions
  - [ ] Swift Style Guide compliance (iOS)
  - [ ] Kotlin Coding Conventions compliance (Android)
- [ ] **Naming Conventions**: Variables, methods, classes follow naming standards
- [ ] **Code Formatting**: Consistent code formatting applied
- [ ] **Comment Standards**: Appropriate code comments and documentation
- [ ] **API Documentation**: Public APIs properly documented

**Results**:
- Coding Standards Score: [score/100]
- Convention Violations: [number]
- Documentation Coverage: [percentage]%

### Architecture Compliance Gate
- [ ] **Design Patterns**: Proper use of established design patterns
- [ ] **Separation of Concerns**: Clear separation between layers
- [ ] **Dependency Injection**: Proper dependency management
- [ ] **SOLID Principles**: Adherence to SOLID principles
- [ ] **Platform Architecture**: Follows platform-specific architecture guidelines
  - [ ] iOS: MVC/MVVM/VIPER patterns appropriately used
  - [ ] Android: MVVM/MVI patterns appropriately used

**Results**:
- Architecture Compliance Score: [score/100]
- Architecture Violations: [number]
- Refactoring Recommendations: [list_if_any]

## Testing Quality Gates

### Unit Testing Gate
- [ ] **Test Coverage**: Minimum coverage threshold met
  - [ ] Line Coverage: ≥ [threshold]% (Actual: [actual]%)
  - [ ] Branch Coverage: ≥ [threshold]% (Actual: [actual]%)
  - [ ] Function Coverage: ≥ [threshold]% (Actual: [actual]%)
- [ ] **Test Quality**: Tests are meaningful and effective
  - [ ] Tests follow Given-When-Then structure
  - [ ] Tests have descriptive names
  - [ ] Tests are independent and can run in any order
  - [ ] Tests cover edge cases and error conditions
- [ ] **Test Performance**: Unit tests run efficiently
  - [ ] All unit tests complete in < [time_limit] seconds
  - [ ] No flaky or intermittent test failures

**Results**:
- Overall Test Coverage: [percentage]%
- Number of Unit Tests: [count]
- Test Execution Time: [time] seconds
- Test Reliability: [percentage]% (pass rate over last 10 runs)

### Integration Testing Gate
- [ ] **API Integration**: All API integrations tested
- [ ] **Database Integration**: Data persistence and retrieval tested
- [ ] **Third-party Services**: External service integrations tested
- [ ] **Cross-component Testing**: Component interactions tested
- [ ] **Error Handling**: Integration error scenarios tested

**Results**:
- Integration Tests Count: [number]
- Integration Test Coverage: [percentage]%
- Integration Test Pass Rate: [percentage]%

### UI Testing Gate
- [ ] **Critical User Flows**: All critical paths covered by UI tests
- [ ] **Happy Path Testing**: Primary use cases tested end-to-end
- [ ] **Error Scenario Testing**: Error states and recovery tested
- [ ] **Cross-Device Testing**: Tests validated on multiple device configurations
- [ ] **Platform-Specific UI Testing**:
  - [ ] iOS: XCUITest implementation and execution
  - [ ] Android: Espresso test implementation and execution

**Results**:
- UI Tests Count: [number]
- Critical Flows Covered: [percentage]%
- UI Test Pass Rate: [percentage]%
- Device Configurations Tested: [list]

## Platform Compliance Gates

### iOS Compliance Gate
- [ ] **Human Interface Guidelines**: Full HIG compliance verified
  - [ ] Navigation patterns follow iOS conventions
  - [ ] Visual design adheres to iOS standards
  - [ ] Interaction patterns match iOS expectations
  - [ ] Typography and color usage appropriate
- [ ] **App Store Guidelines**: Compliance with App Store Review Guidelines
  - [ ] Content policy compliance
  - [ ] Functionality requirements met
  - [ ] Metadata requirements satisfied
  - [ ] Age rating appropriateness verified
- [ ] **iOS Technical Standards**:
  - [ ] iOS version compatibility verified
  - [ ] Memory usage within acceptable limits
  - [ ] Battery usage optimized
  - [ ] Network usage efficient

**iOS Compliance Results**:
- HIG Compliance Score: [score/100]
- App Store Readiness: [Ready/Needs Work/Not Applicable]
- Technical Standards Met: [count]/[total]

### Android Compliance Gate
- [ ] **Material Design Guidelines**: Full Material Design compliance verified
  - [ ] Material Design 3 components used appropriately
  - [ ] Color system follows Material guidelines
  - [ ] Typography system implemented correctly
  - [ ] Motion and interaction patterns appropriate
- [ ] **Google Play Policies**: Compliance with Google Play Developer Policy
  - [ ] Content policy compliance
  - [ ] Technical requirements met
  - [ ] Privacy policy requirements satisfied
  - [ ] Target API level compliance
- [ ] **Android Technical Standards**:
  - [ ] Android API level compatibility verified
  - [ ] Performance optimized for target devices
  - [ ] Battery optimization implemented
  - [ ] Background processing compliant

**Android Compliance Results**:
- Material Design Score: [score/100]
- Google Play Readiness: [Ready/Needs Work/Not Applicable]
- Technical Standards Met: [count]/[total]

## Accessibility Compliance Gates

### General Accessibility Gate
- [ ] **WCAG 2.1 AA Compliance**: Meets accessibility standards
  - [ ] Color contrast ratios meet requirements (4.5:1 minimum)
  - [ ] Text scaling support implemented
  - [ ] Keyboard navigation supported (where applicable)
  - [ ] Focus management implemented properly
- [ ] **Screen Reader Support**: Full screen reader compatibility
  - [ ] All interactive elements have appropriate labels
  - [ ] Content structure is logical and navigable
  - [ ] Images have appropriate alternative text
  - [ ] Error messages are clearly announced

**Accessibility Results**:
- WCAG Compliance Score: [score/100]
- Screen Reader Compatibility: [percentage]%
- Accessibility Issues Found: [number]

### Platform-Specific Accessibility
- [ ] **iOS Accessibility**:
  - [ ] VoiceOver fully functional
  - [ ] Voice Control navigation implemented
  - [ ] Dynamic Type scaling supported
  - [ ] Accessibility traits properly assigned
- [ ] **Android Accessibility**:
  - [ ] TalkBack fully functional
  - [ ] Switch Access navigation implemented
  - [ ] Large text scaling supported
  - [ ] Content descriptions provided

**Platform Accessibility Results**:
- iOS Accessibility Score: [score/100] (if applicable)
- Android Accessibility Score: [score/100] (if applicable)
- Assistive Technology Compatibility: [percentage]%

## Performance Quality Gates

### App Performance Gate
- [ ] **Launch Performance**: App startup times meet targets
  - [ ] Cold start: < 2 seconds (Actual: [time])
  - [ ] Warm start: < 1 second (Actual: [time])
  - [ ] Hot start: < 500ms (Actual: [time])
- [ ] **Runtime Performance**: App responsiveness meets standards
  - [ ] UI rendering: 60 FPS maintained (Actual: [fps])
  - [ ] Animation smoothness: No dropped frames
  - [ ] Memory usage: Within platform limits (Actual: [memory])
  - [ ] CPU usage: Optimized for target devices

**Performance Results**:
- Launch Performance Score: [score/100]
- Runtime Performance Score: [score/100]
- Performance Regression: [Yes/No]

### Network Performance Gate
- [ ] **Network Efficiency**: Optimized network usage
  - [ ] Appropriate caching strategies implemented
  - [ ] Request/response optimization applied
  - [ ] Offline capability implemented (where applicable)
  - [ ] Network error handling robust
- [ ] **Data Usage**: Data consumption optimized
  - [ ] Image optimization implemented
  - [ ] Compression used where appropriate
  - [ ] Background data usage minimized

**Network Performance Results**:
- Network Efficiency Score: [score/100]
- Data Usage Optimization: [percentage]%
- Offline Capability: [Implemented/Not Applicable]

## Security Quality Gates

### Data Security Gate
- [ ] **Data Protection**: Sensitive data properly protected
  - [ ] Data encryption at rest and in transit
  - [ ] Secure storage implementation (Keychain/Keystore)
  - [ ] Personal data handling compliance
  - [ ] Authentication and authorization implemented
- [ ] **Input Validation**: All user inputs properly validated
  - [ ] SQL injection prevention
  - [ ] Cross-site scripting prevention
  - [ ] Buffer overflow prevention
  - [ ] Data sanitization implemented

**Security Results**:
- Data Security Score: [score/100]
- Security Vulnerabilities Found: [number] (Critical: [x], High: [y], Medium: [z])
- Compliance with Security Standards: [percentage]%

### Privacy Compliance Gate
- [ ] **Privacy Requirements**: Privacy regulations compliance
  - [ ] Privacy policy implementation
  - [ ] User consent mechanisms
  - [ ] Data collection transparency
  - [ ] Right to deletion implementation (where applicable)
- [ ] **Platform Privacy**: Platform-specific privacy compliance
  - [ ] iOS: App Tracking Transparency compliance
  - [ ] Android: Privacy-preserving API usage

**Privacy Results**:
- Privacy Compliance Score: [score/100]
- Privacy Policy Updated: [Yes/No]
- Consent Mechanisms: [Implemented/Not Applicable]

## Cross-Platform Quality Gates

### Feature Parity Gate
- [ ] **Functional Parity**: Core functionality consistent across platforms
  - [ ] Feature completeness matches specifications
  - [ ] Business logic consistency verified
  - [ ] User experience equivalence maintained
  - [ ] Data synchronization working properly
- [ ] **Design Consistency**: Visual and interaction consistency
  - [ ] Brand consistency maintained
  - [ ] Platform-appropriate adaptations implemented
  - [ ] Navigation patterns consistent but platform-appropriate

**Cross-Platform Results**:
- Feature Parity Score: [score/100]
- Design Consistency Score: [score/100]
- Platform Adaptation Quality: [score/100]

## Quality Gate Summary

### Overall Quality Status
- **Total Gates Evaluated**: [number]
- **Gates Passed**: [number] ([percentage]%)
- **Gates Failed**: [number] ([percentage]%)
- **Gates Partial**: [number] ([percentage]%)
- **Overall Quality Score**: [score/100]

### Critical Issues Requiring Resolution
1. **Issue**: [description]
   - **Severity**: [Critical/High/Medium/Low]
   - **Impact**: [impact_on_quality_or_timeline]
   - **Resolution Required**: [Yes/No]
   - **Owner**: [responsible_agent]
   - **ETA**: [estimated_resolution_time]

2. **Issue**: [description]
   - **Severity**: [Critical/High/Medium/Low]
   - **Impact**: [impact_on_quality_or_timeline]
   - **Resolution Required**: [Yes/No]
   - **Owner**: [responsible_agent]
   - **ETA**: [estimated_resolution_time]

### Recommendations for Improvement
1. **Recommendation**: [improvement_suggestion]
   - **Benefit**: [expected_improvement]
   - **Effort**: [implementation_effort_estimate]
   - **Priority**: [High/Medium/Low]

2. **Recommendation**: [improvement_suggestion]
   - **Benefit**: [expected_improvement]
   - **Effort**: [implementation_effort_estimate]
   - **Priority**: [High/Medium/Low]

## Quality Gate Approval

### Validation Results
- [ ] **All Critical Gates Passed**: No critical failures blocking progress
- [ ] **Acceptable Quality Level**: Overall quality meets minimum standards
- [ ] **Risk Assessment Complete**: Quality risks identified and mitigated
- [ ] **Documentation Updated**: Quality validation results documented

### Approval Decision
- **Gate Status**: [Approved | Rejected | Conditional Approval]
- **Conditions (if applicable)**: [specific_conditions_for_conditional_approval]
- **Next Quality Gate**: [next_scheduled_quality_validation]
- **Continuous Monitoring**: [ongoing_quality_monitoring_requirements]

### Sign-off
- **Quality Validator**: [validator_name]
- **Validation Date**: [YYYY-MM-DD HH:MM:SS]
- **Tech Lead Approval**: [mobile-dev-lead] - [approval_timestamp]
- **Agent Acknowledgment**: [responsible_agent] - [acknowledgment_timestamp]

---

## Usage Instructions

### For Quality Validators
1. **Complete All Applicable Sections**: Skip sections that don't apply to current work
2. **Provide Specific Evidence**: Include concrete metrics and results
3. **Document Issues Clearly**: Provide actionable information for resolution
4. **Make Clear Decisions**: Provide unambiguous pass/fail/conditional decisions

### For Development Agents
1. **Review Before Validation**: Self-assess using this checklist before formal validation
2. **Prepare Evidence**: Gather all necessary evidence and metrics
3. **Address Issues Promptly**: Resolve identified issues before re-validation
4. **Learn from Results**: Use validation feedback to improve future work

### For Tech Lead
1. **Monitor Quality Trends**: Track quality gate performance over time
2. **Identify Improvement Opportunities**: Use results to improve processes
3. **Ensure Consistent Standards**: Maintain consistent quality standards across agents
4. **Support Issue Resolution**: Provide resources and guidance for issue resolution

This checklist ensures comprehensive quality validation across all aspects of mobile development work, maintaining high standards and continuous improvement.
