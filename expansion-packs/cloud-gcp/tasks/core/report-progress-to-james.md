# Task: Report Progress to James

## Overview
This task defines how the Cloud GCP Lead (Alex) reports progress back to James (core dev) on delegated infrastructure tasks.

## When to Use
- On significant milestone completion
- When blockers arise needing dev input
- At regular intervals for long-running tasks
- Upon task/delegation completion
- When James requests status update

## Prerequisites
- Active delegation from James
- Progress updates from specialists
- TodoWrite entries being maintained

## Steps

### 1. Gather Specialist Progress
Query TodoWrite for all specialist updates:
```yaml
progress_query:
  delegation_id: [current_delegation]
  aggregate:
    - Total tasks
    - Completed tasks
    - In-progress tasks
    - Blocked tasks
  calculate:
    - Overall percentage
    - Estimated completion
```

### 2. Consolidate Status Information
Prepare comprehensive but concise update:
```yaml
progress_summary:
  delegation_id: [id]
  overall_progress: [percentage]
  
  task_status:
    completed:
      - task_id: [id]
        specialist: [name]
        outputs: [list]
    in_progress:
      - task_id: [id]
        specialist: [name]
        percentage: [0-100]
        eta: [estimate]
    blocked:
      - task_id: [id]
        specialist: [name]
        blocker: [description]
        needs: [what_would_unblock]
```

### 3. Highlight Key Information
Focus on what James needs to know:
```yaml
key_points:
  achievements:
    - Major milestones reached
    - Integration points ready
    - Critical paths completed
    
  concerns:
    - Blockers requiring dev input
    - Timeline risks
    - Technical challenges
    
  next_steps:
    - Upcoming milestones
    - Dependencies needed
    - Decisions required
```

### 4. Format Progress Report
Create clear, actionable update:
```markdown
## GCP Infrastructure Progress Update

**Delegation ID**: [id]
**Overall Progress**: [percentage]%

### ✅ Completed
- [Task]: [Brief outcome] (by [Specialist])
  - Output: `[file/resource]`
  - Integration: [ready/pending]

### 🔄 In Progress  
- [Task]: [Current status] - [percentage]% (by [Specialist])
  - ETA: [estimate]
  - Next: [next step]

### 🚧 Blockers
- [Task]: [Blocker description]
  - Impact: [what's blocked]
  - Needs: [resolution required]
  - Suggested: [proposed solution]

### 📊 Summary
- Tasks: [completed]/[total]
- Timeline: [on-track/at-risk/delayed]
- Integration readiness: [percentage]%

### 🎯 Next 24 Hours
1. [Priority action]
2. [Priority action]

### 💡 Decisions Needed
- [Decision]: [Context and options]
```

### 5. Update TodoWrite
Record the progress report:
```yaml
todowrite_update:
  type: "progress_report"
  delegation_id: [id]
  to: "dev"
  from: "cloud-gcp-lead"
  overall_progress: [percentage]
  summary: [formatted_report]
  timestamp: [now]
```

### 6. Deliver Update
- Post formatted update to James
- Highlight any urgent items
- Be available for follow-up questions

## Report Triggers

### Automatic Reports
- Every 25% progress increment
- On any critical blocker
- At end of each day (if active)
- On task completion

### On-Demand Reports  
- When James runs `*check-gcp-status`
- During standup/sync meetings
- Before major integration points

## Success Criteria
- [ ] All specialist progress gathered
- [ ] Status accurately summarized
- [ ] Key information highlighted
- [ ] Report clearly formatted
- [ ] TodoWrite updated
- [ ] James informed promptly

## Best Practices

### DO:
- Be concise but complete
- Focus on actionable information
- Highlight blockers early
- Include realistic timelines
- Suggest solutions for issues

### DON'T:
- Include unnecessary technical details
- Hide problems or delays
- Make promises without specialist input
- Forget integration dependencies
- Skip regular updates

## Example Progress Report

```markdown
## GCP Infrastructure Progress Update

**Delegation ID**: del-789
**Overall Progress**: 65%

### ✅ Completed
- Cloud Storage Setup: Buckets configured with CDN (by Sam)
  - Output: `terraform/modules/storage/`
  - Integration: Ready - bucket name in outputs
  
- Service Accounts: Created with minimal permissions (by Sec)
  - Output: `terraform/modules/iam/`
  - Integration: SA emails available

### 🔄 In Progress
- Cloud Run Deployment: Terraform module 80% done (by Chris)
  - ETA: Today EOD
  - Next: Testing deployment
  
- Firestore Configuration: Schema design phase (by Sam)
  - ETA: Tomorrow
  - Next: Security rules

### 🚧 Blockers
- VPC Configuration: Need clarification on network requirements
  - Impact: Can't finalize firewall rules
  - Needs: Network topology decision
  - Suggested: Use default VPC with custom firewall rules

### 📊 Summary
- Tasks: 4/8 completed
- Timeline: On track
- Integration readiness: 50%

### 🎯 Next 24 Hours
1. Complete Cloud Run module
2. Finalize Firestore schema
3. Begin integration testing

### 💡 Decisions Needed
- VPC Setup: Custom VPC or use default with security groups?
  - Custom pros: Better isolation, future flexibility
  - Default pros: Faster setup, simpler configuration
```

## Error Scenarios

### If No Progress
- Investigate with specialists
- Identify bottlenecks
- Report honestly with solutions
- Request resources if needed

### If Major Delays
- Recalculate timelines
- Propose mitigation strategies
- Suggest scope adjustments
- Keep James informed early

## Related Tasks
- delegate-to-gcp-specialist.md
- consolidate-gcp-outputs.md
- escalate-blockers.md
