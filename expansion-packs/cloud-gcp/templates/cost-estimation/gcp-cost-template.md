# GCP Cost Estimation Template

Based on imgdoc requirements and best practices from legacy implementations.

## Monthly Cost Estimation Framework

### Base Infrastructure Costs

#### Google Kubernetes Engine (GKE)
```yaml
gke_cluster:
  name: "imgdoc-api-cluster"
  node_pools:
    default:
      machine_type: "n2-standard-4"
      node_count: 3
      preemptible: false
      cost_per_node: ~$73/month
      total: ~$220/month
```

#### Cloud SQL (PostgreSQL)
```yaml
cloud_sql:
  instance: "db-custom-4-16384"
  high_availability: true
  backup: enabled
  estimated_cost: ~$150/month
```

#### Firestore
```yaml
firestore:
  mode: "Native"
  usage_based:
    reads: "Estimate based on API calls"
    writes: "Estimate based on uploads"
    storage: "Based on document count"
  estimated_cost: ~$50/month
```

#### Cloud Storage
```yaml
storage:
  buckets:
    - name: "input-images"
      class: "STANDARD"
      estimated_gb: 100
    - name: "output-images"
      class: "STANDARD"
      estimated_gb: 200
  estimated_cost: ~$30/month
```

#### Cloud Memorystore (Redis)
```yaml
redis:
  tier: "STANDARD"
  memory: "5GB"
  high_availability: true
  estimated_cost: ~$40/month
```

### Total Base Infrastructure: ~$490/month

## Cost Optimization Strategies

### 1. Development Environment
- Use preemptible nodes: -70% cost
- Single-zone deployment: -50% on HA costs
- Smaller instance sizes
- **Dev Environment Total: ~$150/month**

### 2. Staging Environment
- Shared resources where possible
- Schedule shutdown during off-hours
- Reduced redundancy
- **Staging Environment Total: ~$250/month**

### 3. Production Optimizations
- Committed Use Discounts: -57% for 3-year commitment
- Sustained Use Discounts: Automatic ~30% savings
- Right-sizing based on metrics
- Regional vs Multi-regional trade-offs

## Scaling Considerations

### Traffic-Based Scaling
```yaml
scaling_tiers:
  startup:
    monthly_requests: "< 1M"
    estimated_cost: "$490"
  growth:
    monthly_requests: "1M - 10M"
    estimated_cost: "$800 - $1,500"
  scale:
    monthly_requests: "> 10M"
    estimated_cost: "$2,000+"
```

### Storage Growth
- Cloud Storage: $0.020/GB/month
- Firestore: $0.18/GB/month
- SQL Storage: $0.17/GB/month

## Budget Alerts Setup

```yaml
budget_alerts:
  - threshold: 50%
    notification: "email"
  - threshold: 80%
    notification: "email + slack"
  - threshold: 100%
    notification: "email + slack + pagerduty"
```

## Cost Monitoring Commands

```bash
# View current month costs
gcloud billing accounts list
gcloud billing projects describe PROJECT_ID

# Export billing to BigQuery
gcloud billing export create \
  --billing-account=BILLING_ACCOUNT_ID \
  --dataset=billing_export \
  --project=PROJECT_ID
```

## ROI Calculations

### Infrastructure Investment vs Benefits
- Manual processing cost: $X/image
- Automated processing cost: $Y/image
- Break-even point: Z images/month

### Optimization Opportunities
1. **Batch Processing**: Group operations to reduce API calls
2. **Caching Strategy**: Reduce repeated operations
3. **Regional Deployment**: Start single-region, expand as needed
4. **Reserved Capacity**: Commit to save on predictable workloads

## Template Usage

1. Copy this template for each environment
2. Adjust values based on actual requirements
3. Review monthly and optimize
4. Track against actual costs

## References
- [GCP Pricing Calculator](https://cloud.google.com/products/calculator)
- [Committed Use Discounts](https://cloud.google.com/compute/docs/instances/committed-use-discounts)
- [Cost Optimization Best Practices](https://cloud.google.com/architecture/cost-optimization-best-practices)
