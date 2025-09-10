# Task: Request QA Consultation from Expansion Pack

## Overview
This task enables Quinn to request technical consultation from expansion pack QA liaisons while maintaining validation authority. This is the proper way to get expansion pack expertise during QA review.

## When to Use
- During story review when specialized technical expertise needed
- When evaluating complex infrastructure or platform-specific implementations  
- To verify best practices for specialized domains
- When security or performance implications need expert assessment

## Prerequisites
- Story under review (e.g., story 1.2)
- Identified technical areas needing consultation
- Specific questions formulated
- Understanding that this is consultation only - Quinn maintains decision authority

## Steps

### 1. Identify Consultation Need

Determine which expansion pack expertise is required:
- **cloud-gcp**: GCP services, Terraform, cloud infrastructure, Kubernetes
- **mobile-development**: iOS/Android, mobile performance, platform-specific
- **ai-ml**: ML models, data pipelines, training infrastructure  
- **data-platform**: Big data, analytics, data warehousing

### 2. Formulate Specific Questions

Create 1-5 specific, answerable questions:
- Focus on technical correctness
- Request best practice validation
- Ask about security implications
- Inquire about performance considerations
- Verify compliance with platform guidelines

Example questions:
- "Is the Cloud Run service configuration following GCP security best practices?"
- "Are there any concerns with the IAM role assignments?"
- "Is the Firestore data model optimized for the query patterns?"

### 3. Prepare Minimal Context

Extract only necessary context:
```yaml
context_preparation:
  - Relevant code snippets (minimal)
  - Configuration excerpts
  - Specific requirements being validated
  - Integration points of concern
```

### 4. Create Consultation Request

Using TodoWrite, create the request:

```yaml
todowrite_entry:
  type: "general_consultation_request"
  from_agent: "qa"
  to_expansion_pack: "cloud-gcp"  # or other pack
  consultation_type: "security_review"  # choose appropriate scope
  story_reference: "1.2"
  context:
    current_situation: "Reviewing Cloud Run API deployment"
    specific_concern: "Security configuration validation"
    constraints:
      - "Public API endpoint"
      - "Handles sensitive data"
  questions:
    - "Is the IAM configuration following least privilege?"
    - "Are there security concerns with allow-unauthenticated?"
    - "Should we enable additional security features?"
  time_limit: "PT10M"
  priority: "high"
```

### 5. Available Consultation Scopes

- **security_review**: Security configurations and vulnerabilities
- **performance_assessment**: Performance implications and optimization
- **architecture_validation**: Architectural patterns and decisions
- **best_practices_check**: Platform-specific best practices
- **integration_verification**: Integration points and APIs
- **scalability_analysis**: Scaling considerations and limits

### 6. Monitor Response

- Wait for QA liaison response
- Timeout after time_limit (10 minutes default)
- Process partial responses if timeout occurs
- Review the structured response

### 7. Synthesize Response

Incorporate consultation into your review:
- Technical findings inform gate decision
- Recommendations considered, not mandated
- Final validation decision remains with Quinn
- Document consultation in gate file

Example synthesis:
```yaml
# In gate.yml
technical_debt:
  - "GCP liaison identified missing container scanning (low risk)"
  
security_assessment:
  - "Consulted cloud-gcp: IAM configuration follows best practices"
  
notes:
  - "Technical consultation with cloud-gcp expansion pack confirmed 
     infrastructure security meets requirements with minor suggestions"
```

## Output Format

The consultation response will be structured:
- Findings categorized by severity
- Technical assessment summary
- Risk summary (high/medium/low)
- Prioritized recommendations

Your gate.yml should reference relevant findings without delegating authority.

## Best Practices

1. **Ask Specific Questions**: Vague questions get vague answers
2. **Minimal Context**: Share only what's needed for assessment
3. **Time Management**: 10 minutes is usually sufficient
4. **Maintain Authority**: Consultation informs but doesn't decide
5. **Document Trail**: Reference consultation in gate notes

## Common Pitfalls to Avoid

- ❌ Asking expansion pack to "validate" - that's Quinn's job
- ❌ Providing entire story context - keep it minimal
- ❌ Treating recommendations as requirements
- ❌ Allowing consultation to delay review
- ❌ Letting expansion pack create any files

## Success Criteria

- [ ] Clear, specific questions formulated
- [ ] Appropriate expansion pack identified
- [ ] Response received within time limit
- [ ] Consultation synthesized into gate decision
- [ ] Authority boundaries maintained
- [ ] No files created by expansion pack

## Example Workflow

1. Quinn reviews story 1.2 (Cloud Processing API)
2. Quinn identifies need for GCP security expertise
3. Quinn runs: `*consult cloud-gcp security_review`
4. Cloud-gcp QA liaison responds with findings
5. Quinn incorporates findings into gate.yml
6. Gate decision remains Quinn's alone

## Integration with Other QA Commands

- Use before `*gate` to gather technical insights
- Complements `*nfr-assess` with domain expertise  
- Enhances `*risk-profile` with platform-specific risks
- Supports `*review` with specialized knowledge

Remember: This consultation enriches your QA decisions with domain expertise while maintaining your authority as the Test Architect.
