# Agent Communication Protocol

## Purpose
Define standardized communication protocols for mobile development agents to ensure efficient coordination, clear handoffs, and effective collaboration.

## Communication Framework

### 1. Communication Hierarchy

```
mobile-dev-lead (Tech Lead)
├── ios-specialist
├── android-specialist  
├── mobile-ux-designer
├── performance-tuner
└── app-store-optimizer
```

**Communication Rules:**
- All agents report to mobile-dev-lead
- Cross-agent communication goes through mobile-dev-lead coordination
- Emergency communications can be direct with immediate tech lead notification
- Handoffs require mobile-dev-lead validation

### 2. Communication Types

#### Status Communications
**Purpose**: Regular progress updates and health monitoring
**Frequency**: Every 30 minutes + task completion
**Format**: Structured status report
**Recipients**: mobile-dev-lead (primary), collaborating agents (as needed)

#### Coordination Communications
**Purpose**: Work coordination, dependency management, handoff preparation
**Frequency**: As needed, immediately when dependencies arise
**Format**: Coordination request with specific action items
**Recipients**: mobile-dev-lead + relevant agents

#### Issue Escalation Communications
**Purpose**: Blocker reporting, help requests, critical issue alerts
**Frequency**: Immediate when issues arise
**Format**: Structured escalation report with urgency level
**Recipients**: mobile-dev-lead (immediate), affected agents (notification)

#### Handoff Communications
**Purpose**: Work transition between agents
**Frequency**: At defined handoff points
**Format**: Structured handoff package with validation
**Recipients**: source agent, target agent, mobile-dev-lead (oversight)

## Communication Formats

### 1. Status Update Format

```markdown
**AGENT STATUS UPDATE**
Agent: [agent_id]
Timestamp: [YYYY-MM-DD HH:MM:SS]
Status: [Active | Waiting | Blocked | Complete]
Progress: [percentage]%

Current Work: [brief_description]
Completed Since Last Update: [completed_tasks]
Next Actions: [planned_next_steps]
Context Usage: [percentage]%
Issues: [none | brief_issue_description]

Quality Gates: [status_of_current_quality_gates]
Dependencies: [waiting_on | blocking_others]
ETA: [estimated_completion_time]
```

### 2. Coordination Request Format

```markdown
**COORDINATION REQUEST**
From: [requesting_agent]
To: [target_agent] (cc: mobile-dev-lead)
Type: [Information Request | Dependency Resolution | Resource Sharing | Timeline Coordination]
Priority: [High | Medium | Low]
Timestamp: [YYYY-MM-DD HH:MM:SS]

Request: [specific_coordination_needed]
Context: [background_information]
Impact: [impact_if_not_coordinated]
Deadline: [when_coordination_needed_by]
Success Criteria: [how_to_know_coordination_is_successful]

Proposed Solution: [suggested_approach]
Alternative Options: [backup_options_if_available]
```

### 3. Issue Escalation Format

```markdown
**ISSUE ESCALATION**
From: [reporting_agent]
To: mobile-dev-lead
Urgency: [Critical | High | Medium | Low]
Category: [Technical | Resource | Process | Communication | External]
Timestamp: [YYYY-MM-DD HH:MM:SS]

Issue Summary: [brief_issue_description]
Detailed Description: [comprehensive_issue_details]
Impact Assessment: [impact_on_timeline_quality_other_agents]
Root Cause Analysis: [suspected_or_identified_root_cause]

Attempted Resolutions: [what_has_been_tried]
Proposed Solutions: [suggested_resolution_approaches]
Resources Needed: [help_or_resources_required]
Timeline Impact: [effect_on_story_completion]

Affected Agents: [other_agents_impacted]
Workaround Available: [temporary_solution_if_any]
Escalation Level Requested: [Tech Lead | Platform Expert | External | Critical]
```

### 4. Handoff Package Format

```markdown
**AGENT HANDOFF PACKAGE**
From: [source_agent]
To: [target_agent]
Oversight: mobile-dev-lead
Handoff Type: [Design→Development | iOS→Android | Development→Performance | Implementation→Store]
Timestamp: [YYYY-MM-DD HH:MM:SS]

## Handoff Summary
Work Completed: [summary_of_completed_work]
Work Remaining: [what_needs_to_be_done_next]
Quality Status: [current_quality_gate_status]
Testing Status: [test_coverage_and_results]

## Deliverables
Primary Deliverables:
- [deliverable_1]: [location_and_description]
- [deliverable_2]: [location_and_description]

Supporting Materials:
- [documentation_files]
- [test_files]
- [configuration_files]

## Technical Context
Architecture Decisions: [key_technical_decisions_made]
Platform Specifics: [platform_specific_considerations]
Dependencies: [external_dependencies_and_integrations]
Constraints: [technical_or_business_constraints]

## Quality Validation
✓ Code Quality: [static_analysis_results]
✓ Test Coverage: [coverage_percentage_and_quality]
✓ Platform Compliance: [ios_hig_or_material_design_compliance]
✓ Performance: [performance_benchmark_results]
✓ Accessibility: [accessibility_compliance_status]

## Known Issues
Issue 1: [description] - [impact] - [recommended_approach]
Issue 2: [description] - [impact] - [recommended_approach]

## Recommendations
Technical Recommendations: [technical_guidance_for_next_agent]
Process Recommendations: [process_improvements_identified]
Testing Recommendations: [testing_approach_suggestions]

## Validation Checklist
- [ ] All deliverables present and accessible
- [ ] Quality gates passed
- [ ] Documentation complete
- [ ] Target agent briefed
- [ ] Handoff approved by mobile-dev-lead
```

## Communication Protocols

### 1. Regular Status Communication Protocol

**Schedule**: Every 30 minutes during active work + task completions
**Process**:
1. Agent generates status update using standard format
2. Agent posts update to Todowrite tool dashboard
3. mobile-dev-lead automatically notified of update
4. Relevant collaborating agents receive filtered updates
5. Issues flagged for immediate follow-up if needed

**Automation**: 
- Automated reminders for status updates
- Dashboard auto-refresh with new status
- Threshold alerts for context usage, delays, quality gate failures

### 2. Coordination Communication Protocol

**Initiation Triggers**:
- Need for information from another agent
- Dependency blocking or unblocking
- Resource sharing requirements
- Timeline coordination needs
- Cross-platform synchronization requirements

**Process**:
1. Agent identifies coordination need
2. Agent sends coordination request using standard format
3. mobile-dev-lead reviews and facilitates coordination
4. Target agent responds with timeline and approach
5. mobile-dev-lead confirms coordination plan
6. Coordination tracked in Todowrite dashboard

### 3. Issue Escalation Protocol

**Escalation Levels**:
- **Agent Level**: Agent can resolve independently
- **Tech Lead Level**: Requires mobile-dev-lead intervention
- **Platform Expert Level**: Requires specialized iOS/Android expertise
- **External Level**: Requires external resources or stakeholder decisions
- **Critical Level**: Blocks entire story progress

**Escalation Process**:
1. Agent attempts independent resolution (time-boxed)
2. If unresolved, agent escalates using standard format
3. mobile-dev-lead triages and assigns appropriate expertise
4. Resolution tracked with timeline and success criteria
5. Resolution documented for future reference

### 4. Handoff Communication Protocol

**Handoff Types**:
- **Design→Development**: UX designs to platform implementation
- **iOS→Android**: Cross-platform feature parity
- **Development→Performance**: Implementation to optimization
- **Implementation→Store**: Feature completion to store preparation
- **Platform→Integration**: Platform-specific to cross-platform integration

**Handoff Process**:
1. Source agent prepares handoff package
2. Quality validation performed and documented
3. mobile-dev-lead reviews handoff package
4. Target agent briefed on context and requirements
5. Handoff executed with validation checkpoint
6. Target agent confirms receipt and understanding
7. Source agent remains available for clarification period

## Communication Quality Standards

### 1. Clarity Standards
- **Specific and Actionable**: All communications include specific, actionable information
- **Context Provided**: Sufficient context provided for understanding
- **Clear Timelines**: Specific timelines and deadlines included
- **Success Criteria**: Clear definition of successful outcomes
- **Follow-up Actions**: Next steps clearly defined

### 2. Timeliness Standards
- **Status Updates**: Within 30-minute intervals
- **Issue Escalations**: Immediate (within 5 minutes of identification)
- **Coordination Responses**: Within 1 hour during active work
- **Handoff Acknowledgments**: Within 30 minutes of handoff initiation
- **Emergency Communications**: Immediate

### 3. Documentation Standards
- **Structured Format**: Use standardized communication formats
- **Persistent Record**: All communications logged in Todowrite tool
- **Searchable Content**: Communications tagged and categorized
- **Version Control**: Track changes and updates to communications
- **Access Control**: Appropriate access levels for different communication types

## Emergency Communication Protocol

### Emergency Triggers
- Critical system failures
- Data loss or corruption
- Security incidents
- Complete work blockage
- Context limit emergencies
- Quality gate critical failures

### Emergency Process
1. **Immediate Alert**: Direct communication to mobile-dev-lead
2. **Situation Assessment**: Rapid assessment of impact and urgency
3. **Resource Mobilization**: Immediate allocation of required resources
4. **Communication Cascade**: Notification of affected agents and stakeholders
5. **Resolution Tracking**: Real-time tracking of resolution progress
6. **Post-Emergency Review**: Analysis and process improvement

### Emergency Format
```markdown
🚨 EMERGENCY ALERT 🚨
Agent: [reporting_agent]
Emergency Type: [System Failure | Data Loss | Security | Blocker | Context | Quality]
Severity: [Critical | High]
Timestamp: [YYYY-MM-DD HH:MM:SS]

IMMEDIATE IMPACT: [what_is_broken_or_blocked_right_now]
SCOPE: [how_many_agents_or_systems_affected]
TIMELINE: [how_long_until_story_delivery_impacted]

IMMEDIATE ACTION NEEDED: [what_needs_to_happen_right_now]
RESOURCES REQUIRED: [what_help_is_needed_immediately]
WORKAROUND: [temporary_solution_if_available]

DETAILED DESCRIPTION: [comprehensive_emergency_details]
```

## Communication Tools Integration

### 1. Todowrite Tool Integration
- **Status Dashboard**: Real-time status updates from all agents
- **Communication Log**: Persistent record of all agent communications
- **Alert System**: Automated alerts for issues and emergencies
- **Dependency Tracking**: Visual dependency mapping and status
- **Quality Gate Dashboard**: Real-time quality gate status

### 2. Notification System
- **Push Notifications**: Immediate alerts for critical communications
- **Email Summaries**: Daily summary reports
- **Dashboard Alerts**: Visual alerts in Todowrite interface
- **Mobile Notifications**: Mobile alerts for emergency communications

## Communication Performance Metrics

### Effectiveness Metrics
- **Response Time**: Average response time to communications
- **Resolution Rate**: Percentage of issues resolved through communication
- **Coordination Success**: Success rate of coordination requests
- **Handoff Quality**: Quality and completeness of handoffs
- **Escalation Efficiency**: Time to resolution for escalated issues

### Quality Metrics
- **Communication Clarity**: Feedback on communication clarity
- **Information Completeness**: Completeness of shared information
- **Format Compliance**: Adherence to communication formats
- **Timeliness**: Adherence to communication timing standards
- **Follow-through**: Completion rate of communication action items

This protocol ensures efficient, clear, and effective communication between all mobile development agents, supporting high-quality collaboration and coordination throughout the development process.
