# Task: Provision GCP Infrastructure for Story 1.2

## Task ID: `provision-gcp-infrastructure`

## Description
Provision all required GCP infrastructure resources for Story 1.2 Cloud Processing API Foundation using Terraform Infrastructure as Code.

## Assigned Agent
- **Primary**: `gcp-infra-agent`
- **Coordinator**: `devops-orchestrator`

## Prerequisites
- [ ] GCP Project created and billing enabled
- [ ] Service account with appropriate IAM roles
- [ ] Terraform installed (>= 1.5.0)
- [ ] gcloud SDK configured
- [ ] Remote state bucket created in GCS

## Task Steps

### 1. Environment Setup
```bash
# Set up GCP project
export GCP_PROJECT_ID="imgdoc-production"
export GCP_REGION="us-central1"
gcloud config set project $GCP_PROJECT_ID

# Enable required APIs
gcloud services enable \
  compute.googleapis.com \
  container.googleapis.com \
  sqladmin.googleapis.com \
  firestore.googleapis.com \
  cloudtasks.googleapis.com \
  redis.googleapis.com
```

### 2. Terraform Module Creation
Create the following Terraform modules:

#### GKE Module (`modules/gke/`)
- Cluster configuration
- Node pool specifications
- Network settings
- Workload identity

#### Database Module (`modules/databases/`)
- Cloud SQL instance
- Firestore database
- Backup configurations

#### Storage Module (`modules/storage/`)
- Input image bucket
- Output image bucket
- Lifecycle policies

#### Redis Module (`modules/redis/`)
- Cloud Memorystore instance
- Network peering
- High availability

### 3. Infrastructure Provisioning

```bash
# Initialize Terraform
cd terraform/environments/production
terraform init

# Create execution plan
terraform plan -out=tfplan

# Review plan output
terraform show tfplan

# Apply infrastructure
terraform apply tfplan
```

### 4. Post-Provisioning Configuration

```bash
# Get GKE credentials
gcloud container clusters get-credentials imgdoc-api-cluster \
  --region us-central1

# Verify cluster access
kubectl get nodes

# Create namespaces
kubectl create namespace production
kubectl create namespace staging
```

## Validation Criteria

### Infrastructure Validation
- [ ] GKE cluster accessible and nodes ready
- [ ] Cloud SQL instance running and accessible
- [ ] Firestore database created
- [ ] Storage buckets created with correct permissions
- [ ] Redis instance running and accessible
- [ ] Network connectivity verified

### Security Validation
- [ ] Service accounts created with minimal permissions
- [ ] Workload Identity configured
- [ ] Private cluster endpoints working
- [ ] Firewall rules restrictive
- [ ] Encryption enabled on all services

### Monitoring Validation
- [ ] Resource metrics visible in Cloud Monitoring
- [ ] Logging enabled for all services
- [ ] Alerts configured for critical resources
- [ ] Cost tracking enabled

## Expected Outputs

### Terraform Outputs
```hcl
outputs:
  gke_cluster_endpoint    = "https://x.x.x.x"
  gke_cluster_name       = "imgdoc-api-cluster"
  cloud_sql_connection   = "project:region:instance"
  firestore_database     = "imgdoc-processing-jobs"
  storage_input_bucket   = "gs://imgdoc-input-images"
  storage_output_bucket  = "gs://imgdoc-output-images"
  redis_host            = "10.x.x.x"
  redis_port            = "6379"
```

### Documentation Deliverables
- Infrastructure architecture diagram
- Network topology diagram
- Resource inventory spreadsheet
- Access procedures document
- Disaster recovery plan

## Resource Costs

### Estimated Monthly Costs
- GKE Cluster (3 nodes): ~$220
- Cloud SQL (HA): ~$150
- Firestore: ~$50
- Cloud Storage: ~$30
- Cloud Memorystore: ~$40
- **Total**: ~$490/month

## Rollback Procedure

If infrastructure provisioning fails:

```bash
# Destroy partially created resources
terraform destroy -auto-approve

# OR selectively destroy
terraform destroy -target=module.gke

# Restore from backup state if needed
terraform state pull > current.tfstate
terraform state push backup.tfstate
```

## Success Metrics
- All resources provisioned successfully
- Zero security vulnerabilities identified
- Infrastructure costs within budget
- All validation checks passed
- Documentation complete

## Handoff to Next Agent

Upon successful completion, provide the following to `gcp-cicd-agent`:

```yaml
handoff:
  cluster_endpoint: "${GKE_ENDPOINT}"
  cluster_ca_certificate: "${CLUSTER_CA}"
  service_account_key: "${SA_KEY_JSON}"
  container_registry: "gcr.io/${PROJECT_ID}"
  
  next_steps:
    - Configure GitHub Actions with GCP credentials
    - Set up Docker build pipeline
    - Create Kubernetes deployment manifests
    - Implement CI/CD workflow
```

## Notes
- Use `us-central1` region for all resources to minimize latency
- Enable deletion protection on production databases
- Implement proper tagging for cost allocation
- Schedule regular backup verification

## Related Documents
- Story 1.2: Cloud Processing API Foundation
- Architecture: backend-architecture.md
- Tech Stack: tech-stack.md
- Source Tree: source-tree.md

## Task Status
- [ ] Not Started
- [ ] In Progress
- [ ] Blocked
- [ ] Completed
- [ ] Validated

## Agent Sign-off
```yaml
agent: gcp-infra-agent
completed_at: null
validation_by: devops-orchestrator
validated_at: null
```
