# Update Todowrite Task

## Purpose
Maintain real-time updates in the Todowrite tool to provide comprehensive visibility into mobile development agent activities, progress, and coordination.

## Task Instructions

### 1. Todowrite Tool Integration Overview

#### Core Todowrite Components
- **Agent Status Dashboard**: Real-time status of all active mobile development agents
- **Story Progress Tracker**: Overall story completion progress and milestones
- **Quality Gate Monitor**: Status of all quality gates across agents
- **Dependency Mapper**: Visual representation of inter-agent dependencies
- **Issue Tracker**: Active issues, blockers, and escalations
- **Handoff Coordinator**: Handoff planning, execution, and validation tracking
- **Context Usage Monitor**: Context limit tracking across all agents
- **Communication Log**: Persistent record of all agent communications

#### Update Frequency and Triggers
- **Automatic Updates**: Every 30 minutes during active work
- **Event-Driven Updates**: Immediate updates on significant events
- **Manual Updates**: On-demand updates for specific information
- **Scheduled Updates**: Daily summaries and weekly trend reports

### 2. Agent Status Dashboard Updates

#### Real-Time Agent Status Tracking
```markdown
## Agent Status Dashboard
Last Updated: [timestamp]
Story: [epic].[story] - [story_title]

### Active Agents Overview
| Agent | Status | Task | Progress | Context | Quality | Issues | ETA |
|-------|--------|------|----------|---------|---------|--------|-----|
| mobile-dev-lead | Coordinating | Monitor team progress | 100% | 45% | ✅ | 0 | Ongoing |
| ios-specialist | In Progress | SwiftUI navigation | 75% | 68% | 🟡 | 1 | 2h |
| android-specialist | Waiting | Material navigation | 0% | 35% | ✅ | 0 | 4h |
| mobile-ux-designer | Complete | Navigation designs | 100% | 25% | ✅ | 0 | Done |
| performance-tuner | Not Started | Performance testing | 0% | 15% | ✅ | 0 | 6h |
| app-store-optimizer | Not Started | Store preparation | 0% | 10% | ✅ | 0 | TBD |

### Status Legend
- ✅ Healthy/Passing
- 🟡 Warning/Attention Needed
- ❌ Critical/Failing
- ⏸️ Paused/Waiting
- 🔄 In Transition/Handoff
```

#### Agent Status Update Commands
```bash
# Agent status update commands
*update-agent-status [agent_id] [status] [progress] [context_usage]
*update-agent-task [agent_id] [current_task] [eta]
*update-agent-issues [agent_id] [issue_count] [issue_summary]
*update-quality-status [agent_id] [quality_gates_status]
```

### 3. Story Progress Tracking Updates

#### Story-Level Progress Dashboard
```markdown
## Story Progress Dashboard
Story: [epic].[story] - [story_title]
Overall Progress: [percentage]%
Status: [Planning | In Progress | Review | Testing | Complete]

### Progress Breakdown
- **Design Phase**: ✅ Complete (100%)
- **iOS Implementation**: 🟡 In Progress (75%)
- **Android Implementation**: ⏸️ Waiting (0%)
- **Performance Optimization**: ⏸️ Not Started (0%)
- **Testing & QA**: ⏸️ Not Started (0%)
- **Store Preparation**: ⏸️ Not Started (0%)

### Critical Path Analysis
**Next Blocking Task**: Complete iOS navigation implementation
**Estimated Story Completion**: [date and time]
**Risk Factors**: 
- iOS implementation complexity higher than estimated
- Android start delayed by iOS dependency

### Milestone Progress
- [ ] Design Complete ✅ (Done: 2024-01-15 10:00)
- [ ] iOS Implementation 🔄 (ETA: 2024-01-15 16:00)
- [ ] Android Implementation ⏸️ (ETA: 2024-01-15 20:00)
- [ ] Cross-Platform Integration ⏸️ (ETA: 2024-01-16 12:00)
- [ ] Performance Validation ⏸️ (ETA: 2024-01-16 16:00)
- [ ] Story Complete ⏸️ (ETA: 2024-01-16 18:00)
```

#### Story Progress Update Commands
```bash
# Story progress update commands
*update-story-progress [story_id] [overall_percentage]
*update-milestone [milestone_id] [status] [completion_time]
*update-critical-path [next_blocking_task] [estimated_completion]
*update-story-risks [risk_description] [mitigation_plan]
```

### 4. Quality Gate Monitoring Updates

#### Quality Gate Status Dashboard
```markdown
## Quality Gate Status Dashboard
Story: [epic].[story] - [story_title]
Last Updated: [timestamp]

### Quality Gate Overview
| Gate Category | Status | Agent | Last Check | Next Check | Score |
|---------------|--------|-------|------------|------------|-------|
| Code Quality | ✅ Pass | ios-specialist | 14:30 | On Change | 95% |
| Unit Testing | 🟡 Warning | ios-specialist | 14:25 | On Change | 78% |
| iOS Compliance | ❌ Fail | ios-specialist | 13:45 | Immediate | 60% |
| Android Compliance | ⏸️ Pending | android-specialist | N/A | On Start | N/A |
| Performance | ⏸️ Pending | performance-tuner | N/A | On Complete | N/A |
| Accessibility | ✅ Pass | mobile-ux-designer | 10:30 | On UI Change | 88% |

### Failed Gates Detail
**iOS Compliance Failure (Critical)**:
- Issue: Navigation implementation doesn't follow HIG guidelines
- Impact: App Store submission risk
- Owner: ios-specialist
- Resolution Plan: Refactor navigation to use standard iOS patterns
- ETA: 2 hours
- Support Needed: UX designer consultation

### Quality Trends
- **This Sprint**: 85% first-time pass rate (↓ from 92% last sprint)
- **Improvement Needed**: iOS compliance consistency
- **Strengths**: Code quality and accessibility compliance
```

#### Quality Gate Update Commands
```bash
# Quality gate update commands
*update-quality-gate [gate_id] [status] [score] [last_validated]
*report-quality-failure [gate_id] [failure_details] [resolution_plan]
*update-quality-trend [trend_analysis] [improvement_recommendations]
*validate-all-quality-gates [story_id]
```

### 5. Dependency Mapping Updates

#### Visual Dependency Dashboard
```markdown
## Agent Dependencies Dashboard
Story: [epic].[story] - [story_title]
Dependency Status: [Healthy | Blocked | Critical]

### Current Dependencies
```
mobile-ux-designer (COMPLETE) 
    ↓ [Design Handoff]
ios-specialist (IN PROGRESS) 
    ↓ [Implementation Reference]
android-specialist (WAITING)
    ↓ [Platform Integration]
performance-tuner (WAITING)
    ↓ [Optimization Results]
app-store-optimizer (WAITING)
```

### Dependency Details
1. **UX → iOS**: ✅ Complete
   - Deliverable: iOS design specifications
   - Status: Delivered 2024-01-15 09:00
   - Quality: Approved by ios-specialist

2. **iOS → Android**: 🔄 In Progress  
   - Deliverable: Implementation reference and patterns
   - Status: 75% complete, ETA 2h
   - Blocker: None

3. **iOS/Android → Performance**: ⏸️ Waiting
   - Deliverable: Implementation complete for optimization
   - Status: Waiting for iOS completion
   - ETA: Start in 2h

4. **Performance → Store**: ⏸️ Waiting
   - Deliverable: Performance validated implementation
   - Status: Waiting for performance optimization
   - ETA: Start in 6h

### Blocking Analysis
**Critical Path**: UX → iOS → Android → Performance → Store
**Current Blocker**: iOS implementation (75% complete)
**Risk Factors**: None currently identified
```

#### Dependency Update Commands
```bash
# Dependency update commands
*update-dependency [from_agent] [to_agent] [status] [deliverable]
*map-dependencies [story_id] [dependency_chain]
*identify-blockers [story_id]
*update-critical-path [critical_path_analysis]
```

### 6. Issue and Escalation Tracking

#### Issue Tracker Dashboard
```markdown
## Issue Tracker Dashboard
Story: [epic].[story] - [story_title]
Active Issues: [count]
Critical Issues: [count]

### Active Issues
| ID | Severity | Agent | Issue | Impact | Status | ETA |
|----|----------|-------|-------|--------|--------|-----|
| I001 | High | ios-specialist | HIG compliance failure | Store risk | In Progress | 2h |
| I002 | Medium | ios-specialist | Unit test coverage low | Quality risk | In Progress | 1h |
| I003 | Low | android-specialist | Dev env setup | Delay risk | Resolved | Done |

### Issue Details

#### I001 - iOS HIG Compliance Failure (High)
- **Reporter**: ios-specialist
- **Reported**: 2024-01-15 13:45
- **Description**: Navigation bar implementation doesn't follow Human Interface Guidelines
- **Impact**: Risk of App Store rejection
- **Root Cause**: Misunderstanding of HIG navigation requirements
- **Resolution Strategy**: Refactor navigation to use standard iOS UINavigationController
- **Resources Needed**: UX designer consultation for design validation
- **ETA**: 2 hours
- **Escalation Level**: Tech Lead
- **Status**: In Progress - iOS specialist working on refactor

### Escalation Queue
**Pending Escalations**: 0
**Resolved Today**: 1
**Average Resolution Time**: 45 minutes
```

#### Issue Tracking Update Commands
```bash
# Issue tracking update commands
*report-issue [agent_id] [severity] [issue_description] [impact]
*update-issue [issue_id] [status] [progress] [eta]
*escalate-issue [issue_id] [escalation_level] [urgency]
*resolve-issue [issue_id] [resolution_summary] [lessons_learned]
```

### 7. Handoff Coordination Updates

#### Handoff Status Dashboard
```markdown
## Handoff Coordination Dashboard
Story: [epic].[story] - [story_title]

### Active Handoffs
| ID | Type | From | To | Status | Readiness | Scheduled | ETA |
|----|------|------|----|---------|---------|-----------|----|
| H001 | Design→Dev | mobile-ux-designer | ios-specialist | ✅ Complete | 100% | 09:00 | Done |
| H002 | iOS→Android | ios-specialist | android-specialist | 🔄 Preparing | 75% | 16:00 | 2h |
| H003 | Dev→Perf | ios-specialist | performance-tuner | ⏸️ Pending | 0% | TBD | 6h |

### Handoff Details

#### H002 - iOS to Android Implementation Handoff
- **Handoff Type**: Cross-platform implementation reference
- **Preparation Status**: 75% complete
- **Readiness Checklist**:
  - [x] iOS implementation complete for reference components
  - [x] Code documentation updated
  - [ ] iOS testing complete (in progress)
  - [ ] Cross-platform design consistency validated
  - [ ] Handoff package prepared

- **Deliverables Ready**:
  - [x] iOS implementation code and patterns
  - [x] iOS architectural decisions documentation
  - [ ] iOS testing results and coverage report
  - [ ] Cross-platform integration guidelines

- **Scheduled Time**: 2024-01-15 16:00
- **Estimated Duration**: 30 minutes
- **Support Required**: mobile-dev-lead oversight, mobile-ux-designer consultation
```

#### Handoff Update Commands
```bash
# Handoff coordination update commands
*schedule-handoff [from_agent] [to_agent] [handoff_type] [scheduled_time]
*update-handoff-readiness [handoff_id] [readiness_percentage] [checklist_status]
*execute-handoff [handoff_id] [execution_status] [issues]
*complete-handoff [handoff_id] [completion_time] [success_validation]
```

### 8. Context Usage Monitoring

#### Context Usage Dashboard
```markdown
## Context Usage Monitoring
Global Context Health: [Healthy | Warning | Critical]

### Agent Context Status
| Agent | Usage | Status | Efficiency | Refresh Needed | Action |
|-------|--------|--------|------------|----------------|--------|
| mobile-dev-lead | 45% | ✅ Healthy | High | No | Continue |
| ios-specialist | 68% | 🟡 Warning | Medium | 8h | Monitor |
| android-specialist | 35% | ✅ Healthy | High | No | Continue |
| mobile-ux-designer | 25% | ✅ Healthy | High | No | Continue |
| performance-tuner | 15% | ✅ Healthy | High | No | Continue |
| app-store-optimizer | 10% | ✅ Healthy | High | No | Continue |

### Context Efficiency Analysis
- **High Efficiency Agents**: mobile-dev-lead, android-specialist, mobile-ux-designer
- **Medium Efficiency**: ios-specialist (complex implementation requiring more context)
- **Optimization Opportunities**: None currently identified

### Context Refresh Planning
- **Next Refresh Needed**: ios-specialist in ~8 hours
- **Refresh Strategy**: Preserve core implementation context, refresh support material
- **No Urgent Refreshes**: All agents operating within safe limits
```

#### Context Monitoring Update Commands
```bash
# Context monitoring update commands
*update-context-usage [agent_id] [usage_percentage] [efficiency_rating]
*plan-context-refresh [agent_id] [estimated_refresh_time] [strategy]
*optimize-context [agent_id] [optimization_suggestions]
*monitor-context-trends [trend_analysis] [recommendations]
```

### 9. Communication Log Updates

#### Communication History Dashboard
```markdown
## Communication Log
Story: [epic].[story] - [story_title]
Total Communications Today: [count]
Last Communication: [timestamp]

### Recent Communications (Last 4 Hours)
| Time | Type | From | To | Subject | Status |
|------|------|------|----|---------|---------| 
| 14:30 | Status | ios-specialist | mobile-dev-lead | Progress update | ✅ Read |
| 14:15 | Issue | ios-specialist | mobile-dev-lead | HIG compliance failure | 🔄 Resolving |
| 13:45 | Coordination | mobile-ux-designer | ios-specialist | Design clarification | ✅ Resolved |
| 13:30 | Handoff | mobile-ux-designer | ios-specialist | Design handoff | ✅ Complete |

### Communication Summary
- **Status Updates**: 12 (all current)
- **Issue Reports**: 3 (1 active, 2 resolved)
- **Coordination Requests**: 5 (all resolved)
- **Handoff Communications**: 2 (1 complete, 1 pending)

### Communication Effectiveness
- **Average Response Time**: 15 minutes
- **Resolution Rate**: 95%
- **Communication Quality**: High
- **Escalation Rate**: 5% (within acceptable range)
```

#### Communication Log Update Commands
```bash
# Communication log update commands
*log-communication [type] [from_agent] [to_agent] [subject] [content]
*update-communication-status [communication_id] [status] [response_time]
*generate-communication-summary [time_period] [summary_type]
*analyze-communication-effectiveness [metrics] [recommendations]
```

### 10. Automated Todowrite Updates

#### Automated Update Triggers
```yaml
# Automated update configuration
automated_updates:
  agent_status:
    frequency: every_30_minutes
    triggers: [task_completion, status_change, issue_occurrence]
    
  story_progress:
    frequency: on_milestone_completion
    triggers: [task_completion, quality_gate_change, timeline_update]
    
  quality_gates:
    frequency: on_validation
    triggers: [gate_execution, gate_failure, gate_recovery]
    
  dependencies:
    frequency: on_dependency_change
    triggers: [handoff_initiation, blocker_resolution, timeline_shift]
    
  issues:
    frequency: real_time
    triggers: [issue_creation, status_change, resolution, escalation]
```

#### Integration with Agent Workflows
```markdown
## Workflow Integration Points

### Agent Action → Todowrite Update Mapping
1. **Task Completion** → Update progress, check dependencies, update timeline
2. **Quality Gate Validation** → Update gate status, identify issues, update story health
3. **Issue Detection** → Create issue record, notify relevant agents, update risk assessment
4. **Handoff Initiation** → Update handoff status, prepare coordination, notify recipients
5. **Context Warning** → Update context status, plan refresh, optimize usage
6. **Communication** → Log communication, track responses, measure effectiveness

### Update Validation and Consistency
- **Data Validation**: Ensure all updates are valid and consistent
- **Conflict Resolution**: Handle conflicting updates from multiple agents
- **Audit Trail**: Maintain complete audit trail of all updates
- **Rollback Capability**: Ability to rollback incorrect updates
```

This task ensures comprehensive, real-time visibility into all aspects of the mobile development process, enabling effective coordination, early issue detection, and data-driven decision making.
