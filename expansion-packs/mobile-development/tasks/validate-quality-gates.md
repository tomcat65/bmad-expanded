# Validate Quality Gates Task

## Purpose
Systematically validate that all quality gates are met before allowing work progression, handoffs, or story completion.

## Task Instructions

### 1. Quality Gate Categories

#### Code Quality Gates
- **Static Analysis Gate**: Code quality analysis and standards compliance
- **Code Review Gate**: Peer review completion and approval
- **Documentation Gate**: Code documentation completeness
- **Architecture Compliance Gate**: Adherence to project architecture patterns

#### Testing Quality Gates
- **Unit Test Coverage Gate**: Minimum test coverage achieved
- **Integration Test Gate**: All integration tests passing
- **UI Test Gate**: Critical user flow testing completed
- **Performance Test Gate**: Performance benchmarks met

#### Platform Compliance Gates
- **iOS Compliance Gate**: Apple Human Interface Guidelines adherence
- **Android Compliance Gate**: Material Design guidelines adherence
- **Accessibility Gate**: WCAG 2.1 AA compliance verified
- **Store Compliance Gate**: App store submission requirements met

#### TDD Methodology Gates
- **Red Phase Gate**: Tests written and failing appropriately
- **Green Phase Gate**: Implementation passes tests with minimal code
- **Refactor Phase Gate**: Code optimized while maintaining test passage

### 2. Quality Gate Validation Process

#### Step 1: Pre-Validation Assessment
- [ ] Identify applicable quality gates for current work
- [ ] Gather required evidence and metrics
- [ ] Verify validation tools and processes are available
- [ ] Confirm validation criteria and thresholds
- [ ] Schedule validation activities with appropriate timelines

#### Step 2: Automated Validation
```bash
# Example validation commands
*validate-static-analysis [component_path]
*validate-test-coverage [minimum_percentage]
*validate-performance-benchmarks [benchmark_targets]
*validate-accessibility-compliance [wcag_level]
*validate-platform-compliance [ios|android]
```

#### Step 3: Manual Validation
- [ ] **Code Review Validation**: Confirm peer review completed and approved
- [ ] **Architecture Review**: Validate architectural decisions and patterns
- [ ] **UX Review**: Confirm user experience meets design requirements
- [ ] **Security Review**: Validate security requirements and best practices

#### Step 4: Documentation Validation
- [ ] **Technical Documentation**: API docs, architecture docs updated
- [ ] **Test Documentation**: Test plans and results documented
- [ ] **User Documentation**: User-facing changes documented
- [ ] **Process Documentation**: Any process changes documented

### 3. Platform-Specific Quality Gate Validation

#### iOS Quality Gate Validation
```markdown
## iOS Quality Gates Checklist

### iOS Code Quality
- [ ] Swift coding standards compliance verified
- [ ] SwiftUI/UIKit best practices followed
- [ ] iOS architecture patterns implemented correctly
- [ ] Memory management optimized (no retain cycles)
- [ ] Xcode static analyzer warnings resolved

### iOS Testing
- [ ] XCTest unit tests written and passing
- [ ] XCUITest UI tests covering critical flows
- [ ] Code coverage meets minimum threshold (80%)
- [ ] Performance tested with Instruments
- [ ] Device testing completed on target iOS versions

### iOS Compliance
- [ ] Human Interface Guidelines compliance verified
- [ ] App Store Review Guidelines compliance confirmed
- [ ] iOS accessibility standards met (VoiceOver, Dynamic Type)
- [ ] iOS privacy requirements implemented
- [ ] iOS security best practices followed

### iOS Performance
- [ ] App launch time targets met
- [ ] 60 FPS maintained for animations
- [ ] Memory usage within iOS guidelines
- [ ] Energy impact optimized
- [ ] Network usage optimized
```

#### Android Quality Gate Validation
```markdown
## Android Quality Gates Checklist

### Android Code Quality
- [ ] Kotlin coding standards compliance verified
- [ ] Jetpack Compose/Views best practices followed
- [ ] Android architecture patterns implemented correctly
- [ ] Proper lifecycle management implemented
- [ ] Android lint warnings resolved

### Android Testing
- [ ] JUnit unit tests written and passing
- [ ] Espresso UI tests covering critical flows
- [ ] Code coverage meets minimum threshold (80%)
- [ ] Performance tested with Android Profiler
- [ ] Device testing completed on target API levels

### Android Compliance
- [ ] Material Design guidelines compliance verified
- [ ] Google Play policies compliance confirmed
- [ ] Android accessibility standards met (TalkBack, large text)
- [ ] Android privacy requirements implemented
- [ ] Android security best practices followed

### Android Performance
- [ ] App launch time targets met
- [ ] Smooth scrolling and animations maintained
- [ ] Memory usage optimized
- [ ] Battery usage optimized
- [ ] Network usage optimized
```

### 4. Quality Gate Validation Commands

#### Code Quality Validation
```bash
*validate-code-quality [platform] [component]
  - Runs static analysis
  - Checks coding standards compliance
  - Validates architecture patterns
  - Confirms documentation completeness

*validate-code-review [pull_request_id]
  - Confirms review completion
  - Validates reviewer approval
  - Checks review feedback resolution
  - Confirms review checklist completion
```

#### Testing Validation
```bash
*validate-test-coverage [component] [minimum_percentage]
  - Runs test coverage analysis
  - Validates coverage meets threshold
  - Identifies untested code paths
  - Generates coverage report

*validate-test-quality [test_suite]
  - Analyzes test effectiveness
  - Validates test naming conventions
  - Checks test independence
  - Confirms edge case coverage
```

#### Platform Compliance Validation
```bash
*validate-ios-compliance [component]
  - Checks HIG compliance
  - Validates App Store guidelines
  - Confirms accessibility implementation
  - Validates iOS-specific requirements

*validate-android-compliance [component]
  - Checks Material Design compliance
  - Validates Google Play policies
  - Confirms accessibility implementation
  - Validates Android-specific requirements
```

#### Performance Validation
```bash
*validate-performance [platform] [benchmark_suite]
  - Runs performance benchmark tests
  - Compares against performance targets
  - Identifies performance regressions
  - Generates performance report
```

### 5. Quality Gate Failure Response

#### Failure Investigation Process
1. **Immediate Assessment**: Determine severity and impact of failure
2. **Root Cause Analysis**: Identify underlying cause of quality gate failure
3. **Impact Analysis**: Assess impact on timeline and other agents
4. **Resolution Planning**: Develop plan to address quality gate failure
5. **Resource Allocation**: Assign appropriate resources to resolution
6. **Timeline Adjustment**: Update timelines if necessary

#### Failure Resolution Workflow
```markdown
## Quality Gate Failure Resolution

### Step 1: Failure Documentation
- Gate Failed: [specific_quality_gate]
- Failure Details: [detailed_failure_description]
- Impact Assessment: [impact_on_story_and_timeline]
- Root Cause: [identified_or_suspected_cause]

### Step 2: Resolution Strategy
- Resolution Approach: [planned_resolution_method]
- Resources Required: [additional_help_or_tools_needed]
- Timeline Estimate: [estimated_time_to_resolution]
- Risk Mitigation: [steps_to_prevent_recurrence]

### Step 3: Resolution Execution
- [ ] Resolution work initiated
- [ ] Progress monitored and tracked
- [ ] Additional resources engaged if needed
- [ ] Quality gate re-validation scheduled

### Step 4: Validation and Learning
- [ ] Quality gate re-validated and passed
- [ ] Root cause documented for future prevention
- [ ] Process improvements identified and implemented
- [ ] Knowledge shared with team
```

### 6. Quality Gate Automation

#### Automated Gate Validation
```yaml
# Quality Gate Automation Configuration
quality_gates:
  code_quality:
    static_analysis: automated
    coding_standards: automated
    documentation_check: automated
    
  testing:
    unit_test_coverage: automated
    integration_tests: automated
    performance_tests: automated
    
  platform_compliance:
    ios_guidelines: semi_automated
    android_guidelines: semi_automated
    accessibility: semi_automated
    
  security:
    dependency_scan: automated
    code_security_scan: automated
    privacy_compliance: manual
```

#### Integration with CI/CD
- **Pre-commit Hooks**: Automated validation before code commit
- **Build Pipeline**: Quality gates integrated into build process
- **Deployment Gates**: Quality validation before deployment
- **Monitoring Integration**: Continuous quality monitoring post-deployment

### 7. Quality Gate Reporting

#### Quality Gate Status Dashboard
```markdown
## Quality Gate Dashboard
Story: [epic].[story] - [story_title]
Last Updated: [timestamp]

### Overall Quality Status: [PASS | FAIL | IN_PROGRESS]

| Quality Gate | Status | Score | Last Validated | Next Validation |
|--------------|--------|-------|----------------|-----------------|
| Code Quality | ✅ PASS | 95% | 2024-01-15 14:30 | On Code Change |
| Unit Testing | ✅ PASS | 87% | 2024-01-15 14:25 | On Code Change |
| Integration Testing | 🟡 IN_PROGRESS | 75% | 2024-01-15 12:00 | 2024-01-15 16:00 |
| iOS Compliance | ❌ FAIL | 60% | 2024-01-15 13:45 | Immediate |
| Android Compliance | ✅ PASS | 92% | 2024-01-15 14:00 | On Feature Complete |
| Performance | 🟡 PENDING | N/A | Never | 2024-01-15 17:00 |
| Accessibility | ✅ PASS | 88% | 2024-01-15 10:30 | On UI Changes |

### Failed Gates Details
**iOS Compliance Failure:**
- Issue: Navigation bar implementation doesn't follow HIG
- Impact: App Store submission risk
- Resolution: Update navigation to use standard iOS patterns
- ETA: 2 hours
- Owner: ios-specialist
```

#### Quality Metrics Tracking
- **Gate Pass Rate**: Percentage of gates passed on first attempt
- **Resolution Time**: Average time to resolve gate failures
- **Quality Trends**: Quality improvement or degradation trends
- **Agent Performance**: Quality gate performance by agent
- **Story Quality**: Overall quality metrics per story

### 8. Continuous Quality Improvement

#### Quality Gate Evolution
- **Threshold Adjustment**: Adjust quality thresholds based on team capability
- **New Gate Addition**: Add new quality gates as standards evolve
- **Process Optimization**: Streamline validation processes for efficiency
- **Tool Integration**: Integrate new tools for better validation

#### Learning and Adaptation
- **Failure Pattern Analysis**: Identify common failure patterns
- **Process Improvement**: Improve processes based on validation insights
- **Training Needs**: Identify training needs based on quality gaps
- **Best Practice Sharing**: Share quality best practices across agents

This task ensures systematic, thorough validation of quality standards, maintaining high code quality, platform compliance, and user experience throughout the mobile development process.
