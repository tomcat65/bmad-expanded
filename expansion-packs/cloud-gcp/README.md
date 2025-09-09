# Cloud GCP Expansion Pack

## Overview

The Cloud GCP expansion pack extends BMAD's development capabilities with specialized Google Cloud Platform expertise. It follows the hierarchical orchestration model where James (core dev) delegates infrastructure tasks to Alex (GCP Lead), who coordinates specialized agents.

## Key Features

- **Hierarchical Leadership**: James → Alex → Specialists
- **Context7 Integration**: Always uses latest GCP documentation
- **TodoWrite Tracking**: Full visibility of all tasks
- **Clean Context Management**: Each agent receives only necessary information
- **imgdoc Optimized**: Tailored for image documentation system needs

## Architecture

```
James (Core Dev)
    └── Alex (Cloud GCP Lead)
        ├── Chris (GCP Compute Specialist)
        ├── Sam (GCP Storage Specialist)
        ├── Sec (GCP Security Specialist)
        └── Terry (GCP Terraform Specialist)
```

## Quick Start

### 1. Installation

The expansion pack is already installed in the `expansion-packs/cloud-gcp` directory.

### 2. Activation

When James detects GCP-related tasks in a story, he will:
1. Analyze the story for infrastructure needs
2. Suggest activating the Cloud GCP team
3. Upon confirmation, delegate tasks to Alex

### 3. Usage Example

```markdown
# In your story:
"Deploy the imgdoc API to Cloud Run with Firestore database"

# James will detect and suggest:
- Cloud Run deployment needed (Chris)
- Firestore setup required (Sam)
- IAM configuration needed (Sec)
- Terraform modules required (Terry)
```

## Agent Capabilities

### Alex - Cloud GCP Lead
- Receives high-level requirements from James
- Breaks down into specialist tasks
- Coordinates team efforts
- Consolidates outputs

### Chris - Compute Specialist
- Cloud Run deployments
- GKE cluster management
- Load balancing configuration
- Auto-scaling setup

### Sam - Storage Specialist  
- Cloud Storage buckets
- Firestore databases
- Cloud SQL instances
- CDN configuration

### Sec - Security Specialist
- IAM policies
- Secret Manager setup
- VPC configuration
- Security compliance

### Terry - Terraform Specialist
- Infrastructure as Code
- Module development
- State management
- CI/CD integration

## Context7 Integration

All agents use Context7 MCP to access latest documentation:

- **Google Cloud Docs**: `/google/cloud-docs`
- **Terraform Provider**: `/terraform/google-provider`
- **Firebase/Firestore**: `/google/firebase-docs`
- **GKE Documentation**: `/kubernetes/gke-docs`

## TodoWrite Integration

Tasks are tracked in TodoWrite with:
- Delegation records from James to Alex
- Task assignments to specialists
- Progress updates
- Output consolidation

## imgdoc-Specific Features

Optimized templates and configurations for:
- Image storage in Cloud Storage
- Document metadata in Firestore
- API hosting on Cloud Run
- Global CDN distribution
- Secure key management

## Best Practices

1. **Always Start with James**: Use `/dev` command
2. **Let James Analyze**: He'll detect GCP needs
3. **Confirm Team Assembly**: Review proposed team
4. **Monitor Progress**: Check TodoWrite updates
5. **Validate Outputs**: Ensure integration compatibility

## Troubleshooting

### Domain Not Detected
- Check story contains GCP keywords
- Verify confidence threshold (65%)
- Manually trigger with `*assemble-team cloud-gcp`

### Delegation Issues
- Ensure TodoWrite is properly configured
- Check agent IDs match configuration
- Verify James has orchestration enabled

### Context7 Errors
- Confirm Context7 MCP is available
- Check library IDs are correct
- Ensure Claude Code integration active

## Support

For issues or questions:
1. Check agent logs in TodoWrite
2. Review delegation chains
3. Verify Context7 access
4. Contact expansion pack maintainer
