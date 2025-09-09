# Monitor Agent Status Task

## Purpose
Continuously monitor the status, progress, and health of all deployed mobile development agents, maintaining real-time visibility and coordination.

## Task Instructions

### 1. Agent Status Collection

#### Automatic Status Collection
Set up automated status collection from all active agents:
- [ ] **30-minute interval status reports** from all deployed agents
- [ ] **Task completion notifications** immediate upon completion
- [ ] **Blocker alerts** immediate escalation when agents encounter issues
- [ ] **Context limit warnings** when agents approach context boundaries
- [ ] **Quality gate status updates** when gates pass or fail

#### Manual Status Queries
Use these commands to manually check agent status:
```
*status-all - Get current status from all active agents
*status [agent_id] - Get detailed status from specific agent
*health-check [agent_id] - Verify agent responsiveness and context health
*context-check [agent_id] - Check context usage and limits
*quality-gate-status [agent_id] - Check quality gate compliance
```

### 2. Todowrite Tool Integration

#### Real-Time Dashboard Maintenance
Maintain comprehensive dashboard in Todowrite tool:
- [ ] **Agent Status Board**: Real-time status of all deployed agents
- [ ] **Progress Tracking**: Percentage completion and milestone progress
- [ ] **Dependency Map**: Visual representation of inter-agent dependencies
- [ ] **Quality Gate Status**: Pass/fail status of all quality gates
- [ ] **Context Usage Tracking**: Monitor context limits across agents
- [ ] **Issue Tracker**: Active blockers and escalations

#### Dashboard Sections
```markdown
## Mobile Development Dashboard

### Active Agents Status
- [ ] ios-specialist: [Status] - [Current Task] - [Progress %]
- [ ] android-specialist: [Status] - [Current Task] - [Progress %]
- [ ] mobile-ux-designer: [Status] - [Current Task] - [Progress %]
- [ ] performance-tuner: [Status] - [Current Task] - [Progress %]
- [ ] app-store-optimizer: [Status] - [Current Task] - [Progress %]

### Current Story Progress
**Story**: [story_id] - [story_title]
**Overall Progress**: [percentage]%
**Critical Path**: [next_blocking_tasks]

### Quality Gates Status
- [ ] Code Quality: [Pass/Fail/Pending] - [Details]
- [ ] Testing Coverage: [Pass/Fail/Pending] - [Coverage %]
- [ ] TDD Compliance: [Pass/Fail/Pending] - [Methodology Status]
- [ ] Platform Compliance: [Pass/Fail/Pending] - [iOS/Android Status]
- [ ] Performance: [Pass/Fail/Pending] - [Benchmark Results]
- [ ] Accessibility: [Pass/Fail/Pending] - [Compliance Status]

### Dependencies & Handoffs
- [ ] [Agent A] → [Agent B]: [Handoff Description] - [Status]
- [ ] [Agent B] → [Agent C]: [Handoff Description] - [Status]

### Issues & Blockers
- [ ] [Agent]: [Issue Description] - [Escalation Level] - [Time]
- [ ] [Agent]: [Blocker] - [Waiting On] - [Impact]

### Context Usage Monitoring
- [ ] ios-specialist: [percentage]% context used
- [ ] android-specialist: [percentage]% context used
- [ ] mobile-ux-designer: [percentage]% context used
- [ ] performance-tuner: [percentage]% context used
- [ ] app-store-optimizer: [percentage]% context used
```

### 3. Status Monitoring Protocols

#### Normal Operation Monitoring
For agents in normal operation:
- [ ] **Status Verification**: Confirm agent is actively working
- [ ] **Progress Validation**: Verify progress aligns with estimates
- [ ] **Quality Compliance**: Check ongoing quality gate adherence
- [ ] **Communication Check**: Ensure agent is responsive to queries
- [ ] **Resource Monitoring**: Track context usage and efficiency

#### Blocker Detection and Response
When agents encounter blockers:
- [ ] **Immediate Alert**: Log blocker in dashboard with timestamp
- [ ] **Impact Assessment**: Determine impact on other agents and timeline
- [ ] **Resolution Strategy**: Identify resolution approach and resources needed
- [ ] **Escalation Decision**: Determine if escalation to external resources needed
- [ ] **Communication**: Notify affected agents and stakeholders

#### Quality Gate Monitoring
For quality gate compliance:
- [ ] **Gate Status Tracking**: Monitor pass/fail status of all gates
- [ ] **Failure Response**: Immediate notification and resolution planning
- [ ] **Compliance Trends**: Track quality trends across agents and stories
- [ ] **Improvement Identification**: Identify patterns for process improvement

### 4. Agent Health Monitoring

#### Context Usage Monitoring
Track context limits to prevent agent failures:
```
Context Usage Thresholds:
- Green: 0-70% context used
- Yellow: 71-85% context used (Warning)
- Red: 86-95% context used (Critical)
- Emergency: 96%+ context used (Immediate refresh needed)
```

#### Performance Monitoring
Monitor agent performance indicators:
- [ ] **Response Time**: Time to respond to status queries
- [ ] **Task Completion Rate**: Rate of task completion vs. estimates
- [ ] **Quality Gate Pass Rate**: Percentage of gates passed on first attempt
- [ ] **Communication Frequency**: Adherence to reporting schedule
- [ ] **Error Rate**: Frequency of errors or failed operations

#### Health Status Categories
```
Agent Health Status:
- Healthy: Normal operation, good performance, within limits
- Warning: Approaching limits, minor performance issues
- Critical: Near context limits, performance degraded
- Failed: Non-responsive, context limit exceeded, critical errors
```

### 5. Coordination and Communication

#### Inter-Agent Communication Monitoring
Track communication between agents:
- [ ] **Handoff Status**: Monitor planned and active handoffs
- [ ] **Dependency Resolution**: Track dependency blocking/unblocking
- [ ] **Information Sharing**: Ensure required information is shared
- [ ] **Conflict Detection**: Identify conflicting work or requirements

#### Escalation Management
Manage issue escalation process:
```
Escalation Levels:
1. Auto-Resolve: Agent can resolve independently
2. Tech Lead: Requires mobile-dev-lead intervention
3. Platform Expert: Requires specialized platform knowledge
4. External: Requires external resources or stakeholder decision
5. Critical: Blocks entire story progress
```

### 6. Status Report Generation

#### Automated Status Reports
Generate regular status reports:
- [ ] **Hourly Summary**: Brief status update for active monitoring
- [ ] **Daily Summary**: Comprehensive progress and health report
- [ ] **Story Completion Report**: Detailed report upon story completion
- [ ] **Weekly Trend Report**: Analysis of agent performance trends

#### Status Report Template
```markdown
## Mobile Development Status Report
**Generated**: [timestamp]
**Story**: [story_id] - [story_title]
**Overall Progress**: [percentage]%

### Agent Status Summary
| Agent | Status | Progress | Context | Quality Gates | Issues |
|-------|--------|----------|---------|---------------|--------|
| ios-specialist | [status] | [%] | [%] | [pass/fail] | [count] |
| android-specialist | [status] | [%] | [%] | [pass/fail] | [count] |
| mobile-ux-designer | [status] | [%] | [%] | [pass/fail] | [count] |
| performance-tuner | [status] | [%] | [%] | [pass/fail] | [count] |
| app-store-optimizer | [status] | [%] | [%] | [pass/fail] | [count] |

### Critical Issues
- [Issue 1]: [Description] - [Impact] - [Resolution Status]
- [Issue 2]: [Description] - [Impact] - [Resolution Status]

### Upcoming Handoffs
- [Agent A] → [Agent B]: [Expected Date] - [Readiness Status]

### Quality Gate Status
- Code Quality: [status] - [details]
- Testing: [status] - [coverage percentage]
- Performance: [status] - [benchmark results]
- Compliance: [status] - [platform adherence]

### Recommendations
- [Recommendation 1]: [Action needed]
- [Recommendation 2]: [Priority level]
```

### 7. Proactive Monitoring Actions

#### Preventive Measures
Take proactive steps to prevent issues:
- [ ] **Context Refresh Planning**: Plan agent context refreshes before limits
- [ ] **Workload Balancing**: Redistribute work if agents become overloaded
- [ ] **Quality Trend Analysis**: Identify and address quality degradation early
- [ ] **Performance Optimization**: Optimize agent workflows for efficiency

#### Continuous Improvement
Use monitoring data for improvement:
- [ ] **Pattern Recognition**: Identify common issues and resolution patterns
- [ ] **Process Optimization**: Improve workflows based on monitoring insights
- [ ] **Agent Training**: Provide additional context or instructions to agents
- [ ] **Tool Enhancement**: Improve monitoring tools and dashboards

### 8. Troubleshooting

#### Common Monitoring Issues
- **Agent Not Responding**: Check context limits, restart communication
- **Status Updates Missing**: Verify reporting schedule, check agent health
- **Quality Gates Failing**: Investigate root cause, provide additional guidance
- **Dashboard Not Updating**: Verify Todowrite integration, refresh connections

#### Emergency Procedures
- **Agent Failure**: Immediate replacement with fresh agent instance
- **Critical Blocker**: Escalate to appropriate expertise level immediately
- **Context Overflow**: Emergency context refresh with state preservation
- **Quality Crisis**: Stop work, investigate, implement corrective measures

This task ensures comprehensive monitoring and coordination of all mobile development agents, maintaining visibility, quality, and progress toward story completion.
