# Task: Delegate to Expansion Pack

## Overview
This task guides James in delegating infrastructure tasks to expansion pack leaders like Alex (Cloud GCP Lead).

## When to Use
- After user confirms expansion pack activation
- When infrastructure tasks are identified in story
- For specialized work outside core development

## Prerequisites
- Story analyzed for expansion pack needs
- User confirmed team assembly
- Expansion pack leader identified

## Steps

### 1. Extract Relevant Tasks
From the current story, identify tasks for delegation:
```yaml
task_extraction:
  review_all_tasks: true
  identify_by:
    - Keywords matching expansion domain
    - Infrastructure-specific requirements
    - Non-application code tasks
```

### 2. Create Minimal Context
Prepare only necessary information:
```yaml
delegation_context:
  story_info:
    id: [story-id]
    goal: [one-line summary]
    
  infrastructure_tasks:
    - task_id: [number]
      description: [what needs to be done]
      requirements: [specific requirements]
      constraints: [any limitations]
      
  integration_points:
    - [How infrastructure connects to app]
    - [What app needs from infrastructure]
    
  timeline:
    sprint_end: [if applicable]
```

### 3. Create TodoWrite Entry
Record the delegation:
```yaml
todowrite_delegation:
  type: "expansion_delegation"
  story_id: [current-story]
  from_agent: "dev"
  to_agent: [expansion-leader]
  expansion_pack: [pack-name]
  tasks: [list-of-tasks]
  context: [minimal-context]
  status: "delegated"
```

### 4. Format Delegation Message
Send to expansion pack leader:
```markdown
## Infrastructure Delegation

**From**: James (Dev)
**To**: [Leader Name] ([Leader Role])
**Story**: [Story ID] - [Title]

### Delegated Tasks:
1. [Task X]: [Description]
   - Requirements: [specifics]
   - Integration: [connection points]
   
2. [Task Y]: [Description]
   - Requirements: [specifics]
   - Integration: [connection points]

### Context:
- Application: imgdoc (image documentation system)
- Environment: [dev/staging/prod]
- Timeline: [if urgent]

### Integration Requirements:
- [What the app needs from infrastructure]
- [Expected outputs/endpoints/configs]

### Success Criteria:
- All delegated tasks completed
- Integration points documented
- Outputs ready for application use

Please acknowledge receipt and provide initial timeline estimate.
```

### 5. Track Delegation
- Update story to note delegation
- Set up progress monitoring
- Note which tasks are delegated

## Example Delegation

### Story Task:
"Setup Cloud Run for API Deployment"

### Delegation:
```markdown
## Infrastructure Delegation

**From**: James (Dev)
**To**: Alex (Cloud GCP Lead)
**Story**: TEST-GCP-001

### Delegated Task:
Task 1: Setup Cloud Run for API Deployment
- Requirements: 2 CPU, 4Gi memory, auto-scaling 1-100
- Integration: Need service URL for frontend config

### Context:
- Application: imgdoc API (Node.js)
- Environment: Production
- Container: Will be in Artifact Registry

### Success Criteria:
- Cloud Run service deployed
- Health check endpoint working
- Service URL provided for integration
```

## Success Criteria
- [ ] Relevant tasks identified correctly
- [ ] Minimal context prepared
- [ ] TodoWrite entry created
- [ ] Leader properly notified
- [ ] Tracking established

## Integration with Dev Workflow
- James continues with application tasks
- Monitors expansion pack progress
- Integrates infrastructure outputs
- Updates story on completion
