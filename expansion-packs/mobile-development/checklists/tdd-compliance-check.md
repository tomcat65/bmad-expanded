# TDD Compliance Check

## Overview
This checklist ensures strict adherence to Test-Driven Development (TDD) methodology throughout mobile development work, validating the Red-Green-Refactor cycle and TDD best practices.

## TDD Methodology Validation

### Story**: [epic].[story] - [story_title]  
**Agent**: [agent_id]  
**Feature/Component**: [feature_or_component_being_developed]  
**TDD Cycle**: [Red | Green | Refactor]  
**Validation Date**: [YYYY-MM-DD HH:MM:SS]  
**Validator**: [validator_name]  

## Red Phase Compliance

### Test-First Development
- [ ] **Tests Written First**: Tests written before any implementation code
- [ ] **Failing Tests Confirmed**: Tests run and confirmed to fail for the right reason
- [ ] **No Implementation Code**: No production code written yet for this feature
- [ ] **Test Focus**: Tests focus on single, specific behavior or requirement
- [ ] **Minimal Test Code**: Tests contain only code necessary to make them fail

### Test Quality in Red Phase
- [ ] **Clear Test Names**: Test names clearly describe the behavior being tested
  - [ ] Example: `test_userLoginWithValidCredentials_shouldReturnSuccessToken()`
  - [ ] Follows pattern: `test_[scenario]_should[expectedBehavior]()`
- [ ] **Single Assertion**: Each test focuses on one specific assertion
- [ ] **Descriptive Failure Messages**: Tests provide clear failure messages
- [ ] **Test Independence**: Tests can run independently in any order
- [ ] **No Test Dependencies**: Tests don't depend on other tests or external state

### Platform-Specific Red Phase

#### iOS Red Phase Compliance
- [ ] **XCTest Framework**: Tests written using XCTest framework
- [ ] **Swift Test Conventions**: Follow Swift testing naming conventions
- [ ] **iOS Test Structure**: Proper Given-When-Then structure in iOS context
```swift
func test_userTapsLoginButton_withValidCredentials_shouldNavigateToHomeScreen() {
    // Given: User has valid credentials
    let validCredentials = UserCredentials(username: "test", password: "password")
    
    // When: User taps login button
    loginViewController.login(with: validCredentials)
    
    // Then: Should navigate to home screen
    XCTAssertTrue(navigationController.topViewController is HomeViewController)
}
```

#### Android Red Phase Compliance
- [ ] **JUnit Framework**: Tests written using JUnit framework
- [ ] **Kotlin Test Conventions**: Follow Kotlin testing naming conventions
- [ ] **Android Test Structure**: Proper Given-When-Then structure in Android context
```kotlin
@Test
fun `user taps login button with valid credentials should navigate to home screen`() {
    // Given: User has valid credentials
    val validCredentials = UserCredentials("test", "password")
    
    // When: User taps login button
    loginViewModel.login(validCredentials)
    
    // Then: Should navigate to home screen
    assertEquals(NavigationState.Home, loginViewModel.navigationState.value)
}
```

### Red Phase Validation Results
**Tests Written**: [number_of_tests] new failing tests  
**Failure Confirmation**: [Yes/No] - All tests confirmed failing  
**Failure Reasons**: [correct_failure_reasons_documented]  
**Red Phase Duration**: [time_spent_in_red_phase]  

## Green Phase Compliance

### Minimal Implementation
- [ ] **Simplest Solution**: Implementation uses simplest approach to make tests pass
- [ ] **No Over-Engineering**: No unnecessary complexity or premature optimization
- [ ] **Test-Driven Implementation**: Implementation guided solely by failing tests
- [ ] **Single Responsibility**: Implementation focuses on single responsibility
- [ ] **No Extra Features**: No features implemented beyond what tests require

### Implementation Quality in Green Phase
- [ ] **All Tests Pass**: All previously failing tests now pass
- [ ] **No Regression**: All existing tests continue to pass
- [ ] **Code Compiles**: Implementation compiles without warnings or errors
- [ ] **Minimal Code Changes**: Only necessary code added to make tests pass
- [ ] **Platform Best Practices**: Follows platform-specific implementation patterns

### Platform-Specific Green Phase

#### iOS Green Phase Compliance
- [ ] **Swift Implementation**: Clean, idiomatic Swift code
- [ ] **iOS Patterns**: Uses appropriate iOS design patterns (delegate, target-action, etc.)
- [ ] **Memory Management**: Proper memory management with ARC
- [ ] **iOS Lifecycle**: Respects iOS view controller and app lifecycle
```swift
class LoginViewController: UIViewController {
    @IBAction func loginButtonTapped(_ sender: UIButton) {
        // Minimal implementation to make test pass
        let homeViewController = HomeViewController()
        navigationController?.pushViewController(homeViewController, animated: true)
    }
}
```

#### Android Green Phase Compliance
- [ ] **Kotlin Implementation**: Clean, idiomatic Kotlin code
- [ ] **Android Patterns**: Uses appropriate Android patterns (ViewModel, Repository, etc.)
- [ ] **Lifecycle Awareness**: Respects Android component lifecycle
- [ ] **Thread Safety**: Proper handling of background/main thread operations
```kotlin
class LoginViewModel(private val repository: AuthRepository) : ViewModel() {
    private val _navigationState = MutableLiveData<NavigationState>()
    val navigationState: LiveData<NavigationState> = _navigationState
    
    fun login(credentials: UserCredentials) {
        // Minimal implementation to make test pass
        _navigationState.value = NavigationState.Home
    }
}
```

### Green Phase Validation Results
**All Tests Passing**: [Yes/No] - [number_passing]/[number_total]  
**No Regression**: [Yes/No] - All existing tests still pass  
**Implementation Size**: [lines_of_code] lines added  
**Green Phase Duration**: [time_spent_in_green_phase]  

## Refactor Phase Compliance

### Code Improvement Without Behavior Change
- [ ] **Behavior Preservation**: All tests continue to pass after refactoring
- [ ] **Code Quality Improvement**: Code structure, readability, or performance improved
- [ ] **Design Pattern Implementation**: Appropriate design patterns introduced
- [ ] **Code Duplication Removal**: Duplicate code eliminated through refactoring
- [ ] **Naming Improvement**: Variable, method, and class names improved

### Refactoring Safety
- [ ] **Continuous Test Execution**: Tests run frequently during refactoring
- [ ] **Small Incremental Changes**: Refactoring done in small, safe steps
- [ ] **Version Control**: Regular commits during refactoring process
- [ ] **Rollback Capability**: Ability to rollback if refactoring introduces issues
- [ ] **Performance Validation**: Performance not degraded by refactoring

### Platform-Specific Refactoring

#### iOS Refactoring Compliance
- [ ] **Swift Optimization**: Code optimized for Swift language features
- [ ] **iOS Architecture**: Refactored to follow iOS architectural patterns
- [ ] **Memory Optimization**: Memory usage optimized without affecting functionality
- [ ] **iOS Performance**: UI responsiveness and app performance maintained
```swift
// Before refactoring (Green phase)
@IBAction func loginButtonTapped(_ sender: UIButton) {
    let homeViewController = HomeViewController()
    navigationController?.pushViewController(homeViewController, animated: true)
}

// After refactoring
@IBAction func loginButtonTapped(_ sender: UIButton) {
    coordinator.navigateToHome()
}
```

#### Android Refactoring Compliance
- [ ] **Kotlin Optimization**: Code optimized for Kotlin language features
- [ ] **Android Architecture**: Refactored to follow Android architectural patterns
- [ ] **Resource Optimization**: Resource usage optimized without affecting functionality
- [ ] **Android Performance**: App responsiveness and performance maintained
```kotlin
// Before refactoring (Green phase)
fun login(credentials: UserCredentials) {
    _navigationState.value = NavigationState.Home
}

// After refactoring
fun login(credentials: UserCredentials) {
    viewModelScope.launch {
        val result = authRepository.authenticate(credentials)
        if (result.isSuccess) {
            _navigationState.value = NavigationState.Home
        }
    }
}
```

### Refactor Phase Validation Results
**All Tests Still Pass**: [Yes/No] - [number_passing]/[number_total]  
**Code Quality Improved**: [Yes/No] - [specific_improvements_made]  
**Performance Impact**: [None/Improved/Degraded] - [performance_metrics]  
**Refactor Phase Duration**: [time_spent_in_refactor_phase]  

## TDD Cycle Quality Assessment

### Cycle Completeness
- [ ] **Full Red-Green-Refactor**: Complete cycle executed for each feature increment
- [ ] **Appropriate Cycle Size**: Each cycle focused on small, manageable increment
- [ ] **Clear Phase Boundaries**: Clear distinction between Red, Green, and Refactor phases
- [ ] **Documentation**: Each phase properly documented and validated
- [ ] **Time Management**: Reasonable time spent in each phase

### Test Coverage and Quality
- [ ] **Comprehensive Coverage**: Tests cover all new functionality
- [ ] **Edge Case Testing**: Edge cases and error conditions tested
- [ ] **Integration Testing**: Integration points covered by tests
- [ ] **Regression Prevention**: Tests prevent regression of existing functionality
- [ ] **Test Maintainability**: Tests are maintainable and readable

### Code Quality Evolution
- [ ] **Incremental Improvement**: Code quality improves with each TDD cycle
- [ ] **Technical Debt Management**: Technical debt addressed during refactoring
- [ ] **Architecture Evolution**: System architecture evolves cleanly
- [ ] **Pattern Consistency**: Consistent patterns emerge through TDD process

## Platform-Specific TDD Compliance

### iOS TDD Compliance Summary
- [ ] **XCTest Integration**: Full integration with XCTest framework
- [ ] **iOS Testing Patterns**: Follows iOS-specific testing patterns
- [ ] **UI Testing Integration**: UI tests follow TDD principles where applicable
- [ ] **Performance Testing**: Performance requirements tested where applicable
- [ ] **Accessibility Testing**: Accessibility requirements driven by tests

**iOS TDD Metrics**:
- Test Coverage: [percentage]%
- XCTest Tests: [number] unit tests
- XCUITest Tests: [number] UI tests
- Average Cycle Time: [time] minutes

### Android TDD Compliance Summary
- [ ] **JUnit Integration**: Full integration with JUnit framework
- [ ] **Android Testing Patterns**: Follows Android-specific testing patterns
- [ ] **Instrumentation Testing**: Instrumented tests follow TDD principles where applicable
- [ ] **Performance Testing**: Performance requirements tested where applicable
- [ ] **Accessibility Testing**: Accessibility requirements driven by tests

**Android TDD Metrics**:
- Test Coverage: [percentage]%
- JUnit Tests: [number] unit tests
- Espresso Tests: [number] instrumented tests
- Average Cycle Time: [time] minutes

## TDD Anti-Pattern Detection

### Common TDD Violations
- [ ] **No Tests First**: ❌ Implementation written before tests
- [ ] **Tests After Implementation**: ❌ Tests written to fit existing implementation
- [ ] **Skipping Red Phase**: ❌ Tests passing immediately when written
- [ ] **Skipping Refactor**: ❌ No refactoring performed after getting tests to pass
- [ ] **Over-Implementation**: ❌ More functionality implemented than tests require
- [ ] **Test Dependence**: ❌ Tests depend on other tests or external state
- [ ] **Poor Test Names**: ❌ Test names don't clearly describe behavior

### Quality Concerns
- [ ] **Low Test Coverage**: Test coverage below minimum threshold
- [ ] **Flaky Tests**: Tests that intermittently fail
- [ ] **Slow Tests**: Unit tests taking too long to execute
- [ ] **Complex Tests**: Tests that are difficult to understand or maintain
- [ ] **Test Smells**: Tests that exhibit code smells or anti-patterns

## TDD Compliance Score

### Overall TDD Compliance
**Red Phase Score**: [score/100]  
**Green Phase Score**: [score/100]  
**Refactor Phase Score**: [score/100]  
**Overall TDD Score**: [score/100]  

### Compliance Categories
- **Methodology Adherence**: [score/100]
- **Test Quality**: [score/100]
- **Code Quality**: [score/100]
- **Platform Integration**: [score/100]

### Areas for Improvement
1. **Improvement Area**: [specific_area_needing_improvement]
   - **Current Score**: [score/100]
   - **Target Score**: [target_score/100]
   - **Improvement Actions**: [specific_actions_to_improve]
   - **Timeline**: [improvement_timeline]

2. **Improvement Area**: [specific_area_needing_improvement]
   - **Current Score**: [score/100]
   - **Target Score**: [target_score/100]
   - **Improvement Actions**: [specific_actions_to_improve]
   - **Timeline**: [improvement_timeline]

## TDD Compliance Approval

### Validation Summary
- **TDD Methodology Followed**: [Yes/No/Partially]
- **Quality Standards Met**: [Yes/No/Partially]
- **Platform Best Practices**: [Yes/No/Partially]
- **Ready for Handoff**: [Yes/No]

### Required Actions (if any)
- [ ] **Action 1**: [specific_action_required_for_compliance]
- [ ] **Action 2**: [specific_action_required_for_compliance]
- [ ] **Action 3**: [specific_action_required_for_compliance]

### Approval Status
- **TDD Compliance**: [Approved | Needs Improvement | Rejected]
- **Validator**: [validator_name]
- **Validation Date**: [YYYY-MM-DD HH:MM:SS]
- **Next Review**: [next_review_date_if_applicable]

---

## Usage Guidelines

### For Development Agents
1. **Use Throughout Development**: Check compliance during each TDD cycle
2. **Self-Assessment**: Regularly assess your own TDD compliance
3. **Continuous Improvement**: Use feedback to improve TDD practices
4. **Documentation**: Document TDD decisions and learnings

### For Tech Lead
1. **Regular Reviews**: Conduct regular TDD compliance reviews
2. **Trend Monitoring**: Monitor TDD compliance trends across agents
3. **Training Identification**: Identify training needs based on compliance gaps
4. **Process Improvement**: Improve TDD processes based on compliance results

### For Quality Assurance
1. **Validation Support**: Support TDD compliance validation
2. **Pattern Recognition**: Identify common TDD compliance patterns
3. **Best Practice Sharing**: Share TDD best practices across team
4. **Continuous Learning**: Learn from TDD compliance results

This checklist ensures rigorous adherence to TDD methodology, promoting high code quality, comprehensive testing, and maintainable mobile applications.
