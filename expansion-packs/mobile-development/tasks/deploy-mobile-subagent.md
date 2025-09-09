# Deploy Mobile Subagent Task

## Purpose
Deploy the appropriate specialized mobile development agent based on task analysis and requirements.

## Task Instructions

### 1. Task Analysis
Analyze the incoming task or user story to determine:
- **Platform Requirements**: iOS native, Android native, cross-platform, or platform-agnostic
- **Specialization Needed**: UI/UX design, performance optimization, store optimization, etc.
- **Complexity Level**: Single agent task vs. multi-agent coordination required
- **Dependencies**: Integration requirements with other agents or external systems

### 2. Agent Deployment Decision Matrix

Use this decision matrix to determine which agent(s) to deploy:

**Single Platform Tasks:**
- iOS-specific features → Deploy `ios-specialist`
- Android-specific features → Deploy `android-specialist`
- iOS performance issues → Deploy `ios-specialist` + `performance-tuner`
- Android performance issues → Deploy `android-specialist` + `performance-tuner`

**Cross-Platform Tasks:**
- React Native development → Deploy `react-native-specialist` (if available)
- Flutter development → Deploy `flutter-specialist` (if available)
- Cross-platform UI/UX → Deploy `mobile-ux-designer` + platform specialists
- Cross-platform performance → Deploy `performance-tuner` + platform specialists

**Specialized Tasks:**
- UI/UX design and prototyping → Deploy `mobile-ux-designer`
- Performance optimization → Deploy `performance-tuner`
- App store preparation → Deploy `app-store-optimizer`
- Accessibility implementation → Deploy `mobile-ux-designer` + platform specialists

**Complex Integration Tasks:**
- API integration → Deploy platform specialists + coordinate with backend agents
- Third-party SDK integration → Deploy relevant platform specialists
- Complex feature implementation → Deploy multiple specialists with coordination

### 3. Deployment Process

#### Step 1: Validate Task Requirements
- [ ] Task description is clear and actionable
- [ ] Platform requirements are identified
- [ ] Specialization needs are assessed
- [ ] Dependencies are mapped
- [ ] Context requirements are estimated

#### Step 2: Select Appropriate Agents
- [ ] Primary agent identified based on task type
- [ ] Supporting agents identified for complex tasks
- [ ] Agent collaboration requirements planned
- [ ] Handoff points defined

#### Step 3: Initialize Todowrite Tracking
- [ ] Create task tracking entry in Todowrite tool
- [ ] Set up agent status monitoring
- [ ] Configure dependency mapping
- [ ] Initialize quality gate checkpoints

#### Step 4: Deploy and Brief Agents
- [ ] Deploy primary agent with clear task briefing
- [ ] Deploy supporting agents with collaboration requirements
- [ ] Establish communication protocols
- [ ] Set up progress reporting schedule

### 4. Agent Deployment Commands

**Single Agent Deployment:**
```
*deploy ios-specialist [task_description]
*deploy android-specialist [task_description]  
*deploy mobile-ux [task_description]
*deploy performance-tuner [task_description]
*deploy store-optimizer [task_description]
```

**Multi-Agent Deployment:**
```
*deploy-coordination [primary_agent] [supporting_agents] [task_description]
```

**Example Deployments:**
```
*deploy ios-specialist "Implement SwiftUI navigation with tab bar controller"
*deploy android-specialist "Create Material Design 3 bottom navigation component"
*deploy mobile-ux "Design onboarding flow for cross-platform mobile app"
*deploy performance-tuner "Optimize app startup time on both iOS and Android"
*deploy store-optimizer "Prepare app for iOS App Store and Google Play submission"
```

### 5. Quality Gate Setup

For each deployed agent, establish quality gates:
- [ ] **Code Quality Gate**: Static analysis, coding standards, documentation
- [ ] **Testing Gate**: Unit tests written, integration tests planned, coverage targets
- [ ] **TDD Compliance Gate**: Red-Green-Refactor methodology followed
- [ ] **Platform Compliance Gate**: iOS HIG or Material Design adherence
- [ ] **Performance Gate**: Performance benchmarks met
- [ ] **Accessibility Gate**: Accessibility standards compliance
- [ ] **Integration Gate**: Cross-agent compatibility verified

### 6. Monitoring and Coordination Setup

Establish monitoring for deployed agents:
- [ ] **Status Reporting**: 30-minute status update schedule
- [ ] **Progress Tracking**: Real-time progress updates in Todowrite
- [ ] **Dependency Monitoring**: Cross-agent dependency tracking
- [ ] **Context Usage Tracking**: Monitor context limit usage
- [ ] **Quality Gate Monitoring**: Automated quality gate validation
- [ ] **Issue Escalation**: Clear escalation paths for blockers

### 7. Handoff Preparation

For tasks requiring multiple agents:
- [ ] **Handoff Points Defined**: Clear transition points between agents
- [ ] **Context Transfer Planned**: Information required for handoffs
- [ ] **Quality Validation**: Validation requirements before handoff
- [ ] **Documentation Requirements**: Handoff documentation standards

### 8. Success Criteria

Task deployment is successful when:
- [ ] Appropriate agent(s) selected based on task requirements
- [ ] Todowrite tool properly initialized with task tracking
- [ ] Quality gates established and monitoring active
- [ ] Communication protocols established
- [ ] Progress reporting functional
- [ ] Handoff points planned (if applicable)
- [ ] Escalation paths clear

### 9. Common Deployment Scenarios

**Scenario 1: Single Platform Feature**
- Task: "Implement push notifications for iOS"
- Deployment: `ios-specialist`
- Quality Gates: iOS compliance, testing, performance
- Monitoring: Standard single-agent monitoring

**Scenario 2: Cross-Platform UI Component**
- Task: "Create login form for both iOS and Android"
- Deployment: `mobile-ux-designer` → `ios-specialist` + `android-specialist`
- Quality Gates: Design consistency, platform compliance, accessibility
- Monitoring: Multi-agent coordination with design handoff

**Scenario 3: Performance Optimization**
- Task: "Improve app startup time on both platforms"
- Deployment: `performance-tuner` + `ios-specialist` + `android-specialist`
- Quality Gates: Performance benchmarks, platform-specific optimizations
- Monitoring: Performance metrics tracking with platform coordination

**Scenario 4: Store Submission Preparation**
- Task: "Prepare app for store submission"
- Deployment: `app-store-optimizer` + platform specialists as needed
- Quality Gates: Store compliance, metadata optimization, submission readiness
- Monitoring: Compliance tracking with submission timeline

### 10. Troubleshooting

**Agent Selection Issues:**
- If task requirements are unclear → Request task clarification
- If multiple agents seem appropriate → Deploy primary agent first, add support as needed
- If no clear agent match → Escalate to mobile-dev-lead for guidance

**Deployment Failures:**
- Agent not responding → Verify agent availability and context limits
- Quality gates failing → Review gate requirements and provide additional context
- Communication issues → Restart communication protocols and verify agent briefing

This task ensures systematic and effective deployment of specialized mobile development agents with proper coordination, monitoring, and quality assurance.
