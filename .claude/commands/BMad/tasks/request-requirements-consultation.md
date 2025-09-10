# Task: Request Requirements Consultation from Expansion Pack

## Overview
This task enables Alice (the Analyst) to request requirements consultation from expansion pack analysis liaisons while maintaining requirements authority. This is the proper way to get expansion pack expertise during requirements definition and analysis.

## When to Use
- When defining requirements that involve specialized technical domains
- To understand platform-specific constraints and limitations
- When validating feasibility of requirements
- To discover what's possible within a technical platform
- When compliance or regulatory requirements need domain expertise

## Prerequisites
- Requirements being analyzed or defined
- Identified technical domain needing consultation
- Specific questions about feasibility or constraints
- Understanding that this is consultation only - Alice maintains all requirements authority

## Steps

### 1. Identify Consultation Need

Determine which expansion pack expertise is required:
- **cloud-gcp**: GCP services, cloud infrastructure constraints, compliance
- **mobile-development**: iOS/Android limitations, app store requirements, device constraints
- **ai-ml**: ML model requirements, data pipeline constraints, training infrastructure
- **data-platform**: Big data limitations, analytics platform constraints
- **security**: Security requirements, compliance frameworks, threat models

### 2. Formulate Specific Questions

Create 1-5 specific, answerable questions focused on:
- Platform limitations and constraints
- Feasibility of specific requirements
- Compliance and regulatory considerations
- Performance boundaries
- Cost implications
- Integration possibilities

Example questions:
- "What are the storage limitations for offline mobile app data?"
- "Can GCP Firestore handle 10,000 concurrent document updates?"
- "What are the App Store requirements for apps handling health data?"

### 3. Prepare Minimal Context

Extract only necessary requirements context:
```yaml
context_preparation:
  current_requirements: "Brief description of requirements being analyzed"
  specific_concern: "What constraint or feasibility question needs input"
  constraints:
    - "Known business constraints"
    - "Performance targets"
    - "Budget limitations"
    - "User expectations"
```

### 4. Create Consultation Request

Using TodoWrite, create the request:

```yaml
todowrite_entry:
  type: "general_consultation_request"
  from_agent: "analyst"
  to_expansion_pack: "mobile-development"  # or other pack
  consultation_type: "requirements_validation"  # or other type
  story_reference: "2.1"  # if applicable
  context:
    current_situation: "Defining offline document sync requirements"
    specific_concern: "Understanding mobile platform storage constraints"
    constraints:
      - "Must support 100+ documents offline"
      - "Work across iOS and Android"
      - "Sync when connection restored"
  questions:
    - "What are the storage limits for offline data on iOS/Android?"
    - "How do platform differences affect sync implementation?"
    - "What are best practices for conflict resolution?"
  time_limit: "PT10M"
  priority: "high"
```

### 5. Available Consultation Types

- **feasibility**: Technical feasibility of requirements
- **constraints**: Platform limitations and boundaries
- **compliance**: Regulatory and compliance requirements
- **data_requirements**: Data handling and storage constraints
- **performance**: Performance boundaries and expectations
- **integration**: Integration possibilities and limitations

### 6. Monitor Response

- Wait for analysis liaison response
- Responses typically complete within 10-15 minutes
- Check TodoWrite for structured response
- Review constraint analysis and recommendations

### 7. Synthesize Response

Incorporate consultation into your requirements:
- Adjust requirements based on hard constraints
- Add platform-specific acceptance criteria
- Document assumptions and limitations
- Consider recommended alternatives

Example synthesis:
```markdown
# Requirements Document Update

## Offline Document Access

After consultation with mobile-development analysis liaison:
- Adjusted storage requirement to 50 documents (platform limitation)
- Added progressive download strategy for older documents
- Included platform-specific acceptance criteria for iOS vs Android
- Added user permission flow for storage over 500MB

Platform constraints documented in Technical Constraints section...
```

## Output Format

The consultation response will include:
- Feasibility assessment (high/medium/low)
- Platform constraints (hard limits, soft limits, best practices)
- Compliance considerations
- Suggested acceptance criteria
- Risk factors with mitigation
- Implementation complexity estimate

Your requirements documentation should reference relevant constraints while maintaining your authority over final requirements.

## Best Practices

1. **Ask Specific Questions**: Vague questions about "mobile stuff" get generic answers
2. **Provide Context**: Share enough about the requirement to get relevant constraints
3. **Time Management**: 10-15 minutes is usually sufficient
4. **Maintain Authority**: Constraints inform but don't dictate requirements
5. **Document Rationale**: Reference why requirements were adjusted
6. **Consider Alternatives**: Ask about workarounds for hard constraints
7. **Think Cross-Platform**: Different platforms may have different constraints

## Common Pitfalls to Avoid

- ❌ Asking expansion pack to "write the requirements" - that's Alice's job
- ❌ Providing entire project context - keep it focused
- ❌ Accepting all constraints as absolute - explore alternatives
- ❌ Ignoring platform differences - they matter for requirements
- ❌ Letting expansion pack create requirements documents

## Success Criteria

- [ ] Clear, specific constraint questions formulated
- [ ] Appropriate expansion pack identified
- [ ] Response received within time limit
- [ ] Constraints incorporated into requirements appropriately
- [ ] Authority boundaries maintained
- [ ] Requirements remain achievable but realistic
- [ ] No files created by expansion pack

## Example Workflows

### Example 1: Mobile Platform Constraints
1. Alice defining mobile app requirements
2. Needs to understand offline storage limitations
3. Runs: `*consult-requirements mobile-development constraints`
4. Asks about storage limits and sync patterns
5. Receives platform-specific constraints
6. Adjusts requirements to be achievable
7. Documents constraints in requirements

### Example 2: Cloud Service Feasibility
1. Alice writing processing requirements
2. Needs to validate if 10K images/hour is feasible
3. Runs: `*consult-requirements cloud-gcp feasibility`
4. Asks about Cloud Run capabilities
5. Receives performance boundaries
6. Confirms requirement is achievable
7. Adds specific acceptance criteria

### Example 3: Compliance Requirements
1. Alice defining data handling requirements
2. Needs healthcare compliance guidance
3. Runs: `*consult-requirements cloud-gcp compliance`
4. Asks about HIPAA on GCP
5. Receives compliance constraints
6. Adds necessary security requirements
7. Documents compliance considerations

## Integration with Other Tasks

- Works alongside `create-project-brief` for feasibility
- Complements `elicit` with technical constraints
- Supports `brainstorm` with platform possibilities
- Enhances requirements with real-world limitations

Remember: This consultation enriches your requirements with technical reality while maintaining your authority as the Business Analyst.
