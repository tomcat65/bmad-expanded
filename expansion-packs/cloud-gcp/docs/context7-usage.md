# Context7 Integration Guide for Cloud GCP Expansion Pack

## Overview

Context7 MCP (Model Context Protocol) provides real-time access to the latest documentation for all GCP services. This guide ensures all agents in the Cloud GCP expansion pack leverage Context7 effectively.

## Why Context7 Matters

- **GCP services update frequently** - New features, API changes, deprecations
- **Best practices evolve** - Security recommendations, architectural patterns  
- **Terraform provider changes** - New resources, syntax updates
- **Cost optimizations** - New pricing models, saving opportunities

## Available Libraries

### Core Libraries for GCP

```yaml
context7_libraries:
  google_cloud:
    id: "/google/cloud-docs"
    description: "Official Google Cloud documentation"
    sections:
      - compute: "Cloud Run, GKE, Compute Engine"
      - storage: "Cloud Storage, Firestore, SQL"
      - security: "IAM, Secret Manager, VPC"
      - operations: "Monitoring, Logging, Trace"
    
  terraform_gcp:
    id: "/terraform/google-provider"
    description: "Terraform Google Cloud Provider docs"
    tracks:
      - version_updates: "Breaking changes, new features"
      - resource_docs: "How to use each resource"
      - examples: "Best practice implementations"
    
  firebase:
    id: "/google/firebase-docs"
    description: "Firebase and Firestore documentation"
    covers:
      - firestore: "NoSQL database"
      - auth: "Authentication services"
      - hosting: "Web hosting"
      
  kubernetes_gke:
    id: "/kubernetes/gke-docs"
    description: "Google Kubernetes Engine docs"
    includes:
      - cluster_setup: "Creating and configuring"
      - workloads: "Deploying applications"
      - networking: "Service mesh, ingress"
```

## Usage Patterns

### 1. Before Implementation - Always Check First

```yaml
# Every specialist should start tasks with:
context7_check:
  step: "pre-implementation"
  queries:
    - library: "/google/cloud-docs"
      search: "[service] latest features"
      look_for:
        - API version changes
        - New capabilities
        - Deprecation warnings
        
    - library: "/terraform/google-provider"  
      search: "[resource] terraform"
      verify:
        - Current syntax
        - Required arguments
        - Available features
```

### 2. During Implementation - Verify Approaches

```yaml
# While building, verify best practices:
context7_verify:
  step: "implementation"
  checks:
    - "Is this still the recommended approach?"
    - "Are there new security considerations?"
    - "Have limits or quotas changed?"
    - "Are there cost optimizations available?"
```

### 3. Problem Solving - Find Solutions

```yaml
# When encountering issues:
context7_troubleshoot:
  step: "debugging"
  search_patterns:
    - "[error message] [service]"
    - "[service] common issues"
    - "[service] troubleshooting"
    - "[service] limits quotas"
```

## Agent-Specific Usage

### Alex (Cloud GCP Lead)
```yaml
leadership_queries:
  - "GCP architecture patterns"
  - "Multi-service integration best practices"
  - "Cost optimization strategies"
  - "Security compliance frameworks"
```

### Chris (Compute Specialist)
```yaml
compute_queries:
  - "Cloud Run terraform examples"
  - "GKE cluster autoscaling"
  - "Container optimization techniques"
  - "Load balancer configuration"
```

### Sam (Storage Specialist)
```yaml
storage_queries:
  - "Firestore security rules"
  - "Cloud Storage lifecycle policies"
  - "CDN configuration options"
  - "Backup strategies"
```

### Sec (Security Specialist)
```yaml
security_queries:
  - "IAM best practices 2024"
  - "VPC security patterns"
  - "Secret Manager rotation"
  - "Compliance requirements"
```

### Terry (Terraform Specialist)
```yaml
terraform_queries:
  - "google provider changelog"
  - "terraform module patterns"
  - "state management best practices"
  - "provider version constraints"
```

## Query Examples

### Basic Service Query
```
Query: "Cloud Run deployment"
Library: /google/cloud-docs
Returns: Latest deployment methods, configuration options
```

### Version-Specific Query
```
Query: "Terraform google provider 5.0 breaking changes"
Library: /terraform/google-provider
Returns: Migration guide, deprecated features
```

### Best Practices Query
```
Query: "GCP IAM least privilege"
Library: /google/cloud-docs
Returns: Security recommendations, role designs
```

### Troubleshooting Query
```
Query: "Firestore connection refused error"
Library: /google/firebase-docs
Returns: Common causes, solutions
```

## Integration in Outputs

### Always Include Context7 References

When specialists provide outputs:
```yaml
output_metadata:
  implemented_using:
    - library: "/google/cloud-docs"
      version: "2024-01-15"
      sections: ["cloud-run/deploy"]
    
  verified_against:
    - library: "/terraform/google-provider"
      version: "5.10.0"
      
  considerations:
    - "New feature X available but in preview"
    - "Deprecation warning for Y - migration needed by Q3"
```

## Staying Current

### Weekly Review Process
1. Check for provider updates
2. Review service announcements  
3. Update patterns if needed
4. Share important changes with team

### Critical Updates to Watch
- Security vulnerabilities
- Breaking API changes
- New cost-saving features
- Compliance requirement changes

## Common Context7 Patterns

### Pattern 1: Feature Availability
```yaml
check:
  what: "Is feature X available in region Y?"
  how: Query "[service] regions availability"
  why: "Ensure service can be deployed where needed"
```

### Pattern 2: Cost Optimization
```yaml
check:
  what: "New cost-saving options?"
  how: Query "[service] pricing updates cost optimization"
  why: "Reduce infrastructure costs"
```

### Pattern 3: Security Updates
```yaml
check:
  what: "Security best practices changes?"
  how: Query "[service] security best practices 2024"
  why: "Maintain security posture"
```

## Tips for Effective Context7 Usage

### DO:
- Check before implementing anything
- Include version info in outputs
- Note preview/beta features
- Share important findings with team
- Query specific error messages

### DON'T:
- Assume old patterns still work
- Skip documentation checks
- Ignore deprecation warnings
- Use outdated examples
- Forget to cite sources

## Troubleshooting Context7

### If No Results Found:
1. Try broader search terms
2. Check different library
3. Look for alternative service names
4. Search for similar services

### If Conflicting Information:
1. Check documentation dates
2. Verify version compatibility
3. Prefer official Google docs
4. Test in development first

## Example: Complete Context7 Workflow

```yaml
# 1. Task received: "Deploy Cloud Run with Firestore"

# 2. Initial research
context7_queries:
  - lib: "/google/cloud-docs"
    query: "Cloud Run Firestore integration 2024"
    
  - lib: "/terraform/google-provider"
    query: "google_cloud_run_service examples"

# 3. Find latest patterns
discovered:
  - New Cloud Run CPU allocation options
  - Firestore native mode recommended
  - Direct VPC connector available

# 4. Implementation with citations
code_comment: |
  # Using Cloud Run v2 API (Context7: /google/cloud-docs, verified 2024-01-20)
  # CPU allocation follows new guidelines for better cold starts
  
# 5. Output documentation
references:
  - "Implemented per Cloud Run best practices v2024.1"
  - "Firestore configuration follows native mode guidelines"
  - "Security aligned with zero-trust principles (Context7 ref: sec-2024-01)"
```

Remember: Context7 is your source of truth. When in doubt, check the docs!
