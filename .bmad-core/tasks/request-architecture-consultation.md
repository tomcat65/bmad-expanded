# Task: Request Architecture Consultation from Expansion Pack

## Overview
This task enables Alex (the Architect) to request architectural consultation from expansion pack architecture liaisons while maintaining decision authority. This is the proper way to get expansion pack expertise during architecture design and review.

## When to Use
- During system design when specialized architectural expertise is needed
- When evaluating technology choices for specific domains (cloud, mobile, etc.)
- To verify architectural patterns against domain best practices
- When security, scalability, or performance implications need expert assessment
- For integration pattern recommendations

## Prerequisites
- Architecture design or review in progress
- Identified technical areas needing consultation
- Specific architectural questions formulated
- Understanding that this is consultation only - Alex maintains all decision authority

## Steps

### 1. Identify Consultation Need

Determine which expansion pack expertise is required:
- **cloud-gcp**: GCP services, Terraform, cloud infrastructure, Kubernetes, serverless
- **mobile-development**: iOS/Android architecture, cross-platform patterns, mobile performance
- **ai-ml**: ML pipelines, model serving, data architecture
- **data-platform**: Big data, analytics, warehousing, streaming
- **security**: Security architecture, compliance, threat modeling
- **devops**: CI/CD, monitoring, deployment patterns

### 2. Formulate Specific Questions

Create 1-5 specific, answerable questions focused on:
- Architectural patterns and best practices
- Technology selection and trade-offs
- Scalability and performance considerations
- Security implications and controls
- Integration patterns and approaches
- Cost implications at scale

Example questions:
- "What are the trade-offs between Cloud Run and GKE for our image processing pipeline?"
- "Which mobile architecture pattern best supports offline-first functionality?"
- "How should we structure our microservices for optimal scalability on GCP?"

### 3. Prepare Minimal Context

Extract only necessary architectural context:
```yaml
context_preparation:
  current_situation: "Brief description of what you're designing"
  specific_concern: "What architectural decision needs input"
  constraints:
    - "Known technical constraints"
    - "Budget or resource limitations"
    - "Performance requirements"
    - "Security requirements"
```

### 4. Create Consultation Request

Using TodoWrite, create the request:

```yaml
todowrite_entry:
  type: "general_consultation_request"
  from_agent: "architect"
  to_expansion_pack: "cloud-gcp"  # or other pack
  consultation_type: "architecture_review"  # or other type
  story_reference: "1.2"  # if applicable
  context:
    current_situation: "Designing image processing pipeline for imgdoc"
    specific_concern: "Choosing between serverless and container orchestration"
    constraints:
      - "Must handle 10K images/hour peak"
      - "Cost-sensitive solution needed"
      - "Auto-scaling required"
  questions:
    - "What are the architectural trade-offs between Cloud Run and GKE?"
    - "Which pattern better supports our scaling requirements?"
    - "What are the cost implications at our scale?"
  time_limit: "PT10M"
  priority: "high"
```

### 5. Available Consultation Types

- **architecture_review**: General architectural patterns and decisions
- **scalability_analysis**: Scaling patterns and performance architecture
- **security_review**: Security architecture and threat modeling
- **integration_verification**: Integration patterns and API design
- **technology_selection**: Comparing technology options
- **best_practices_check**: Validating against domain best practices

### 6. Monitor Response

- Wait for architecture liaison response
- Responses typically complete within 10 minutes
- Check TodoWrite for structured response
- Review pattern recommendations and trade-offs

### 7. Synthesize Response

Incorporate consultation into your architecture:
- Pattern recommendations inform design decisions
- Technology comparisons guide selection
- Security findings shape controls
- Cost analysis influences choices
- Final architecture decisions remain with Alex

Example synthesis:
```markdown
# Architecture Decision Record

## Decision: Image Processing Infrastructure

After consultation with cloud-gcp architecture liaison:
- Selected Cloud Run for processing workers (serverless benefits outweigh limitations)
- Implementing Cloud Tasks for reliable job queuing
- Using event-driven pattern with Pub/Sub triggers

Rationale includes cost efficiency at our scale and operational simplicity...
```

## Output Format

The consultation response will include:
- Pattern recommendations with pros/cons
- Technology comparison matrix
- Scalability analysis
- Security implications
- Integration considerations
- Prioritized recommendations

Your architecture documentation should reference relevant consultation findings while maintaining your decision authority.

## Best Practices

1. **Ask Specific Questions**: Vague questions get generic answers
2. **Minimal Context**: Share only what's needed for architectural assessment
3. **Time Management**: 10-15 minutes is usually sufficient
4. **Maintain Authority**: Consultation informs but doesn't dictate
5. **Document Rationale**: Reference consultation in architecture decisions
6. **Consider Multiple Options**: Ask about alternatives and trade-offs
7. **Think Long-term**: Consider growth and maintenance implications

## Common Pitfalls to Avoid

- ❌ Asking expansion pack to "design the architecture" - that's Alex's job
- ❌ Providing entire system context - keep it focused
- ❌ Treating recommendations as requirements
- ❌ Skipping consultation for domain-specific architectures
- ❌ Letting expansion pack create architecture documents

## Success Criteria

- [ ] Clear, specific architectural questions formulated
- [ ] Appropriate expansion pack identified
- [ ] Response received within time limit
- [ ] Consultation synthesized into architecture decisions
- [ ] Authority boundaries maintained
- [ ] Architecture documentation updated with insights
- [ ] No files created by expansion pack

## Example Workflows

### Example 1: Cloud Architecture Review
1. Alex designs initial cloud architecture
2. Identifies need for GCP-specific patterns
3. Runs: `*consult-architecture cloud-gcp scalability`
4. Asks about Cloud Run vs GKE trade-offs
5. Receives pattern analysis and recommendations
6. Updates architecture with serverless approach
7. Documents decision rationale including consultation

### Example 2: Mobile Architecture Patterns
1. Alex creating mobile client architecture
2. Needs platform-specific guidance
3. Runs: `*consult-architecture mobile-development patterns`
4. Asks about offline-first architecture approaches
5. Receives platform considerations and patterns
6. Designs architecture respecting platform constraints
7. Creates ADR referencing consultation insights

### Example 3: Security Architecture Validation
1. Alex completes security architecture
2. Wants domain-specific validation
3. Runs: `*validate-architecture cloud-gcp`
4. Asks about security controls and compliance
5. Receives security assessment and recommendations
6. Enhances architecture with suggested controls
7. Documents security decisions with expert input

## Integration with Other Tasks

- Works alongside `create-doc` for architecture documentation
- Complements `execute-checklist` for architecture review
- Supports `research` task with domain expertise
- Enhances technology selection decisions

Remember: This consultation enriches your architectural decisions with domain expertise while maintaining your authority as the System Architect.
