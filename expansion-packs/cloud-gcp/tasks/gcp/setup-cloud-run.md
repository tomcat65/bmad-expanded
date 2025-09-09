# Task: Setup Cloud Run for imgdoc API

## Overview
Deploy the imgdoc API to Google Cloud Run with proper configuration for production use.

## Context
This task is typically assigned to Chris (GCP Compute Specialist) by Alex (Cloud GCP Lead) as part of the infrastructure setup.

## Prerequisites
- GCP project created and configured
- Container image available in Artifact Registry
- Service account created by Security Specialist
- Context7 access for latest documentation

## Steps

### 1. Research Latest Cloud Run Features
Query Context7 for current best practices:
```yaml
context7_queries:
  - library: "/google/cloud-docs"
    search: "Cloud Run production deployment 2024"
    check_for:
      - CPU allocation options
      - Memory limits
      - Scaling configurations
      - Networking options
      
  - library: "/terraform/google-provider"
    search: "google_cloud_run_service v2"
    verify:
      - Resource syntax
      - New arguments
      - Deprecations
```

### 2. Design Service Configuration
Based on imgdoc requirements:
```yaml
service_design:
  name: "imgdoc-api"
  region: "us-central1"
  
  container:
    image: "gcr.io/[project]/imgdoc-api:latest"
    port: 8080
    
  resources:
    cpu: "2"  # 2 vCPUs
    memory: "4Gi"
    
  scaling:
    min_instances: 1  # Avoid cold starts
    max_instances: 100
    max_requests_per_instance: 1000
    
  environment:
    variables_from_secrets:
      - FIRESTORE_PROJECT
      - STORAGE_BUCKET
      - API_KEY
```

### 3. Create Terraform Module
Structure:
```
terraform/modules/cloud-run/
├── main.tf
├── variables.tf
├── outputs.tf
├── versions.tf
└── README.md
```

#### main.tf
```hcl
# Google Cloud Run Service for imgdoc API
# Based on Context7 docs: /google/cloud-docs (2024-01-20)

resource "google_cloud_run_service" "imgdoc_api" {
  name     = var.service_name
  location = var.region
  
  metadata {
    annotations = {
      "run.googleapis.com/launch-stage" = "GA"
    }
  }
  
  template {
    metadata {
      annotations = {
        # New CPU allocation for better cold starts
        "run.googleapis.com/cpu-allocation" = "always"
        "run.googleapis.com/startup-probe-type" = "liveness"
        "autoscaling.knative.dev/minScale" = var.min_instances
        "autoscaling.knative.dev/maxScale" = var.max_instances
      }
    }
    
    spec {
      service_account_name = var.service_account_email
      
      containers {
        image = var.container_image
        
        ports {
          container_port = var.container_port
        }
        
        resources {
          limits = {
            cpu    = var.cpu_limit
            memory = var.memory_limit
          }
        }
        
        # Environment variables from Secret Manager
        dynamic "env" {
          for_each = var.env_secrets
          content {
            name = env.key
            value_from {
              secret_key_ref {
                name = env.value.secret_id
                key  = env.value.version
              }
            }
          }
        }
        
        # Startup probe for faster cold starts
        startup_probe {
          http_get {
            path = "/health"
          }
          initial_delay_seconds = 0
          period_seconds        = 10
          timeout_seconds       = 1
          failure_threshold     = 3
        }
        
        liveness_probe {
          http_get {
            path = "/health"
          }
          period_seconds = 30
        }
      }
    }
  }
  
  traffic {
    percent         = 100
    latest_revision = true
  }
  
  depends_on = [
    var.service_account_dependency
  ]
}

# IAM policy for public access (if needed)
resource "google_cloud_run_service_iam_member" "public_access" {
  count    = var.allow_public_access ? 1 : 0
  service  = google_cloud_run_service.imgdoc_api.name
  location = google_cloud_run_service.imgdoc_api.location
  role     = "roles/run.invoker"
  member   = "allUsers"
}

# Domain mapping for custom domain
resource "google_cloud_run_domain_mapping" "imgdoc_api" {
  count    = var.custom_domain != "" ? 1 : 0
  location = google_cloud_run_service.imgdoc_api.location
  name     = var.custom_domain
  
  metadata {
    namespace = var.project_id
  }
  
  spec {
    route_name = google_cloud_run_service.imgdoc_api.name
  }
}
```

#### variables.tf
```hcl
variable "service_name" {
  description = "Name of the Cloud Run service"
  type        = string
  default     = "imgdoc-api"
}

variable "region" {
  description = "GCP region for deployment"
  type        = string
  default     = "us-central1"
}

variable "container_image" {
  description = "Container image URL"
  type        = string
}

variable "container_port" {
  description = "Port the container listens on"
  type        = number
  default     = 8080
}

variable "cpu_limit" {
  description = "CPU limit for the container"
  type        = string
  default     = "2"
}

variable "memory_limit" {
  description = "Memory limit for the container"
  type        = string
  default     = "4Gi"
}

variable "min_instances" {
  description = "Minimum number of instances"
  type        = number
  default     = 1
}

variable "max_instances" {
  description = "Maximum number of instances"
  type        = number
  default     = 100
}

variable "service_account_email" {
  description = "Service account email for the Cloud Run service"
  type        = string
}

variable "env_secrets" {
  description = "Environment variables from Secret Manager"
  type = map(object({
    secret_id = string
    version   = string
  }))
  default = {}
}

variable "allow_public_access" {
  description = "Allow unauthenticated access"
  type        = bool
  default     = false
}

variable "custom_domain" {
  description = "Custom domain for the service"
  type        = string
  default     = ""
}

variable "project_id" {
  description = "GCP project ID"
  type        = string
}

variable "service_account_dependency" {
  description = "Ensures service account is created first"
  type        = any
  default     = null
}
```

#### outputs.tf
```hcl
output "service_url" {
  description = "URL of the deployed Cloud Run service"
  value       = google_cloud_run_service.imgdoc_api.status[0].url
}

output "service_name" {
  description = "Name of the Cloud Run service"
  value       = google_cloud_run_service.imgdoc_api.name
}

output "service_location" {
  description = "Location of the Cloud Run service"
  value       = google_cloud_run_service.imgdoc_api.location
}

output "latest_revision" {
  description = "Name of the latest revision"
  value       = google_cloud_run_service.imgdoc_api.status[0].latest_created_revision_name
}

output "custom_domain" {
  description = "Custom domain if configured"
  value       = var.custom_domain != "" ? var.custom_domain : "Not configured"
}
```

### 4. Test Deployment
```bash
# Initialize and validate
cd terraform/modules/cloud-run
terraform init
terraform fmt
terraform validate

# Test with example values
cd examples/basic
terraform plan
```

### 5. Create Integration Documentation
```markdown
# Cloud Run Integration Guide

## Service Details
- **Service URL**: Output from Terraform as `cloud_run_url`
- **Service Account**: Uses `imgdoc-api-sa@[project].iam`
- **Region**: us-central1

## Required Secrets
Set these in Secret Manager before deployment:
- `FIRESTORE_PROJECT`: GCP project ID
- `STORAGE_BUCKET`: Cloud Storage bucket name  
- `API_KEY`: External API key

## Application Configuration
Add to your application:
```yaml
api:
  base_url: ${CLOUD_RUN_URL}
  timeout: 30s
```

## Monitoring
- Metrics: Cloud Run console
- Logs: Cloud Logging
- Traces: Cloud Trace
- Errors: Error Reporting
```

### 6. Update Progress
Report to Alex via TodoWrite:
```yaml
progress_update:
  task_id: "setup-cloud-run"
  specialist: "gcp-compute-specialist"
  status: "completed"
  progress_percentage: 100
  outputs:
    - type: "terraform"
      path: "terraform/modules/cloud-run/"
      ready: true
    - type: "documentation"
      path: "docs/cloud-run-integration.md"
      ready: true
  integration_notes:
    provides_to:
      - "Frontend team needs service URL"
      - "Monitoring team needs service name"
    connection_details:
      service_url: "https://imgdoc-api-xyz.run.app"
      health_endpoint: "/health"
  context7_refs:
    - library: "/google/cloud-docs"
      query: "cloud run production deployment"
      version: "2024-01-20"
      findings: "Used new CPU allocation strategy"
```

## Success Criteria
- [ ] Service deploys successfully
- [ ] Health checks pass
- [ ] Scaling configured properly
- [ ] Secrets accessible
- [ ] Monitoring enabled
- [ ] Documentation complete

## Common Issues

### Container Fails to Start
- Check image exists in registry
- Verify port configuration
- Review container logs
- Ensure secrets are accessible

### Scaling Issues  
- Review concurrency settings
- Check CPU/memory limits
- Monitor cold start times
- Adjust min instances if needed

### Permission Errors
- Verify service account roles
- Check Secret Manager access
- Ensure APIs are enabled
- Review VPC settings

## Related Tasks
- configure-cloud-monitoring.md
- setup-load-balancer.md
- implement-ci-cd.md
