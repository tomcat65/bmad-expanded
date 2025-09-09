# Terraform Module Templates

This directory contains reusable Terraform module patterns extracted from production experience.

## Available Modules

### 1. GKE Cluster Module
- Location: `./gke-cluster/`
- Purpose: Standardized GKE cluster with best practices
- Features: Workload Identity, Private nodes, Auto-scaling

### 2. Cloud SQL Module  
- Location: `./cloud-sql/`
- Purpose: PostgreSQL instances with HA and backups
- Features: Automatic backups, High availability, Private IP

### 3. Storage Module
- Location: `./storage/`
- Purpose: Cloud Storage buckets with lifecycle policies
- Features: Versioning, Lifecycle rules, IAM bindings

### 4. Network Module
- Location: `./network/`
- Purpose: VPC with subnets and firewall rules
- Features: Private Google Access, NAT Gateway, Firewall rules

### 5. Monitoring Module
- Location: `./monitoring/`
- Purpose: Dashboards and alerts setup
- Features: SLO-based alerts, Custom dashboards, Log sinks

## Module Structure

Each module follows this pattern:

```
module-name/
├── main.tf           # Main resource definitions
├── variables.tf      # Input variables
├── outputs.tf        # Output values
├── versions.tf       # Provider requirements
├── README.md         # Usage documentation
└── examples/         # Example implementations
```

## Usage Example

```hcl
module "gke_cluster" {
  source = "./terraform-modules/gke-cluster"
  
  project_id   = var.project_id
  cluster_name = "imgdoc-api-cluster"
  region       = "us-central1"
  
  node_pools = [{
    name         = "default-pool"
    machine_type = "n2-standard-4"
    min_nodes    = 2
    max_nodes    = 10
    preemptible  = false
  }]
  
  enable_workload_identity = true
  enable_private_endpoint  = false
  enable_private_nodes     = true
}
```

## Best Practices

1. **Version Pinning**: Always pin module versions in production
2. **State Management**: Use remote state with locking
3. **Environment Separation**: Use workspaces or separate state files
4. **Variable Validation**: Add validation rules to variables
5. **Output Documentation**: Document all outputs clearly

## Common Patterns

### Multi-Environment Setup
```hcl
# environments/dev/main.tf
module "infrastructure" {
  source = "../../modules/complete-infrastructure"
  
  environment = "dev"
  # Dev-specific overrides
}

# environments/prod/main.tf  
module "infrastructure" {
  source = "../../modules/complete-infrastructure"
  
  environment = "prod"
  # Prod-specific configuration
}
```

### Remote State Configuration
```hcl
terraform {
  backend "gcs" {
    bucket  = "tf-state-PROJECT_ID"
    prefix  = "terraform/state"
  }
}
```

### Resource Tagging Strategy
```hcl
locals {
  common_tags = {
    Project     = var.project_name
    Environment = var.environment
    ManagedBy   = "terraform"
    Team        = "imgdoc"
  }
}
```

## Module Development Guidelines

1. Keep modules focused on a single concern
2. Use consistent naming conventions
3. Provide sensible defaults
4. Make modules environment-agnostic
5. Include comprehensive examples
6. Test modules independently

## References

- [Terraform Module Registry](https://registry.terraform.io/)
- [Google Provider Documentation](https://registry.terraform.io/providers/hashicorp/google/latest/docs)
- [Terraform Best Practices](https://www.terraform.io/docs/cloud/guides/recommended-practices/)
