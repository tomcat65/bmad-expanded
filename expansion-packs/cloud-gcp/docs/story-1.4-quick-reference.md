# Story 1.4 GCP Quick Reference Guide

## Overview
Quick reference for GCP services and configurations needed for Story 1.4's image selection and preview interface.

## Service Matrix

| Feature | GCP Service | Purpose | Key Configuration |
|---------|-------------|---------|-------------------|
| Temporary Image Storage | Cloud Storage | Store uploaded images | 24-hour lifecycle, STANDARD → NEARLINE → DELETE |
| Preview Cache | Cloud Storage + CDN | Cache generated previews | 6-hour retention, global CDN |
| Upload URLs | Cloud Functions | Generate signed upload URLs | 15-minute expiry, size validation |
| Metadata Extraction | Cloud Functions + Vision API | Extract image metadata | Async processing, Firestore cache |
| Image Optimization | Cloud Run | Generate responsive previews | Auto-scaling, in-memory processing |
| WebSocket Server | Cloud Run | Real-time progress updates | Session affinity, Redis state |
| Progress Broadcasting | Pub/Sub | Cross-instance messaging | Topic: processing-progress |
| Connection State | Memorystore Redis | WebSocket state management | HA configuration, 5GB |
| Performance Monitoring | Cloud Monitoring | Track SLOs and metrics | Custom dashboards, alerts |

## Critical Endpoints

### Storage Buckets
```
imgdoc-temp-uploads     # Original uploads (24h retention)
imgdoc-preview-cache    # Optimized previews (6h retention)
```

### Cloud Run Services
```
https://image-optimizer-xxxxx-uc.a.run.app     # Image optimization
wss://websocket-server-xxxxx-uc.a.run.app      # WebSocket connections
```

### Cloud Functions
```
generateUploadUrl    # Creates signed upload URLs
extractMetadata      # Processes image metadata
```

## API Examples

### Generate Upload URL
```bash
curl -X POST https://us-central1-imgdoc.cloudfunctions.net/generateUploadUrl \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "fileType": "image/jpeg",
    "fileSize": 5242880
  }'
```

### WebSocket Connection
```javascript
const ws = new WebSocket('wss://websocket-server-xxxxx-uc.a.run.app', {
  headers: { 'x-user-id': 'user123' }
});

ws.on('open', () => {
  ws.send(JSON.stringify({
    type: 'subscribe',
    jobId: 'job456'
  }));
});
```

### Image Preview URL
```
https://preview.imgdoc.com/preview/{imageId}?w=800&h=600&format=webp&q=85
```

## Performance Targets

| Metric | Target | Current | Alert Threshold |
|--------|--------|---------|-----------------|
| Upload URL Generation | < 100ms | ~50ms | > 200ms |
| Metadata Extraction | < 1s | ~800ms | > 2s |
| Preview Generation | < 2s | ~1.5s | > 3s |
| WebSocket Latency | < 50ms | ~20ms | > 100ms |
| CDN Hit Rate | > 80% | ~85% | < 70% |

## Cost Optimization Tips

1. **Storage Classes**
   - STANDARD: First hour (active processing)
   - NEARLINE: 1-24 hours (potential reuse)
   - Auto-delete: After 24 hours

2. **CDN Configuration**
   - Cache previews for 6 hours
   - Use query parameters for cache keys
   - Enable negative caching (404s)

3. **Compute Resources**
   - Keep 1-2 minimum instances warm
   - Use memory-optimized machines for image processing
   - Enable session affinity for WebSockets

4. **Monitoring**
   - Set up budget alerts
   - Review usage weekly
   - Optimize based on actual patterns

## Common Issues & Solutions

### Issue: Slow Preview Generation
**Solution:**
```yaml
# Increase Cloud Run resources
memory: 4Gi
cpu: 4
min_instances: 3
```

### Issue: WebSocket Disconnections
**Solution:**
```yaml
# Enable session affinity
gcloud run services update websocket-server \
  --session-affinity \
  --timeout=3600
```

### Issue: High Storage Costs
**Solution:**
```bash
# Review and adjust lifecycle policies
gsutil lifecycle set lifecycle.json gs://imgdoc-temp-uploads
```

### Issue: Low CDN Hit Rate
**Solution:**
```yaml
# Increase cache TTL
cdn_policy:
  default_ttl: 7200  # 2 hours
  max_ttl: 43200     # 12 hours
```

## Security Checklist

- [ ] Signed URLs expire in 15 minutes
- [ ] File size validation (max 50MB)
- [ ] Content-Type validation
- [ ] Virus scanning on upload
- [ ] IAM least privilege
- [ ] Private VPC for Redis
- [ ] Cloud Armor DDoS protection
- [ ] Encrypted storage buckets

## Monitoring Commands

```bash
# Check Cloud Run metrics
gcloud run services describe image-optimizer --region us-central1

# View recent errors
gcloud logging read "severity>=ERROR" --limit 50 --format json

# Check storage usage
gsutil du -sh gs://imgdoc-temp-uploads

# Monitor WebSocket connections
gcloud monitoring time-series list \
  --filter='metric.type="custom.googleapis.com/websocket/active_connections"'
```

## Terraform Quick Deploy

```bash
# Initialize
terraform init

# Plan with variables
terraform plan \
  -var="project_id=imgdoc-production" \
  -var="region=us-central1" \
  -out=tfplan

# Apply
terraform apply tfplan

# Get outputs
terraform output -json > infrastructure-outputs.json
```

## Emergency Procedures

### High Load Response
1. Scale Cloud Run instances: `gcloud run services update --max-instances=200`
2. Increase Redis memory if needed
3. Enable Cloud CDN compression
4. Review and optimize slow queries

### Storage Quota Exceeded
1. Run cleanup script: `gsutil -m rm -r gs://imgdoc-temp-uploads/**`
2. Reduce retention period temporarily
3. Enable more aggressive lifecycle policies
4. Monitor for abuse patterns

### WebSocket Server Down
1. Check Cloud Run logs
2. Verify Redis connectivity
3. Restart with: `gcloud run services update --force`
4. Switch to backup region if needed

## Contact Information

- **GCP Support**: [Create ticket](https://console.cloud.google.com/support)
- **On-Call Engineer**: Check PagerDuty
- **Expansion Pack Lead**: Alex (Cloud GCP Lead)
- **Infrastructure Team**: #imgdoc-infrastructure (Slack)