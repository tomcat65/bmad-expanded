# Task: Delegate to GCP Specialist

## Overview
This task defines the protocol for the Cloud GCP Lead (Alex) to delegate work to specialized agents.

## When to Use
- When receiving infrastructure tasks from James
- After analyzing requirements and determining specialist needs
- When distributing work among team members

## Prerequisites
- Task delegation received from James via TodoWrite
- Requirements analyzed and understood
- Appropriate specialist identified

## Steps

### 1. Analyze Task Requirements
```yaml
analysis:
  task_id: [from_delegation]
  requirements:
    - Identify technical domain
    - List specific GCP services needed
    - Note integration points
    - Check dependencies
  specialist_match:
    - If contains ["cloud run", "gke", "compute"] → Chris
    - If contains ["storage", "firestore", "cdn"] → Sam  
    - If contains ["iam", "security", "vpc"] → Sec
    - If contains ["terraform", "infrastructure"] → Terry
```

### 2. Query Context7 for Latest Information
Before delegating, always check:
```yaml
context7_checks:
  - Library: "/google/cloud-docs"
    Query: [service-specific-terms]
    Look_for:
      - API changes
      - New features
      - Deprecations
      - Best practices
```

### 3. Prepare Delegation Context
Create minimal but complete context:
```yaml
delegation_context:
  task:
    id: [task_id]
    description: [clear_description]
    
  requirements:
    functional:
      - [what_it_should_do]
    technical:
      - [specific_gcp_services]
    constraints:
      - [limitations]
      
  integration:
    connects_to: [other_components]
    depends_on: [dependencies]
    provides: [what_others_need]
    
  context7_guidance:
    libraries: [relevant_libs]
    check_for: [specific_items]
    known_issues: [if_any]
    
  outputs_expected:
    - type: [terraform|config|doc]
      description: [what_it_should_contain]
      
  deadline: [if_applicable]
```

### 4. Create TodoWrite Entry
Record the specialist assignment:
```yaml
todowrite_entry:
  type: "specialist_assignment"
  parent_delegation: [delegation_id]
  specialist_id: [chosen_specialist]
  task_details: [prepared_context]
  status: "assigned"
  timestamp: [now]
```

### 5. Notify Specialist
Send delegation to specialist with:
- Clear task description
- Minimal necessary context
- Expected outputs
- Integration requirements
- Context7 references
- Deadline if applicable

### 6. Track Assignment
- Update delegation tree in TodoWrite
- Set up progress monitoring
- Note any special considerations

## Success Criteria
- [ ] Task requirements clearly understood
- [ ] Correct specialist identified
- [ ] Context7 checked for latest info
- [ ] Minimal context prepared
- [ ] TodoWrite entry created
- [ ] Specialist notified
- [ ] Tracking established

## Error Handling

### If Specialist Unclear
- Review task requirements again
- Check if multiple specialists needed
- Consult task routing rules
- Default to Terry for general infrastructure

### If Dependencies Complex
- Break into smaller sub-tasks
- Sequence specialist work
- Coordinate handoffs
- Update integration points

## Best Practices
1. **Less is More**: Only share necessary context
2. **Be Specific**: Clear outputs and requirements
3. **Check First**: Always verify with Context7
4. **Track Everything**: Use TodoWrite religiously
5. **Communicate**: Keep specialists informed

## Example

### Input from James:
"Deploy imgdoc API to Cloud Run with Firestore backend"

### Analysis:
- Cloud Run deployment → Chris
- Firestore setup → Sam
- IAM configuration → Sec
- Terraform modules → Terry

### Delegation to Chris:
```yaml
To: gcp-compute-specialist
Task: Deploy imgdoc API to Cloud Run
Requirements:
  - Container from Artifact Registry
  - Auto-scaling 1-100 instances
  - 2 CPU, 4Gi memory
  - Environment variables from Secret Manager
Context7: Check /google/cloud-docs for Cloud Run Terraform examples
Integration: 
  - Needs service account from Sec
  - URL needed by frontend team
Output: 
  - terraform/modules/cloud-run/
  - Service URL for integration
Deadline: End of sprint
```

## Related Tasks
- report-progress-to-james.md
- consolidate-gcp-outputs.md
- handle-specialist-blockers.md
