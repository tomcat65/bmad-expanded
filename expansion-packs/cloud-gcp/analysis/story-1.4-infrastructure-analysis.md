# GCP Infrastructure Analysis for Story 1.4: Image Selection and Preview Interface

## Executive Summary
Story 1.4 focuses on the image selection and preview interface, which involves significant cloud infrastructure requirements for handling temporary images, generating previews, delivering content efficiently, and providing real-time updates. This analysis identifies GCP-specific optimizations and missing infrastructure considerations.

## Core Infrastructure Requirements

### 1. Cloud Storage Optimization for Temporary Image Handling

#### Current Gap Analysis
- The story mentions temporary storage with 24-hour retention but lacks specific GCP implementation details
- No mention of storage classes optimization for cost efficiency
- Missing lifecycle management configuration

#### Recommended GCP Implementation

**Multi-Tier Storage Strategy:**
```yaml
temporary_storage:
  upload_bucket:
    name: imgdoc-temp-uploads
    location: MULTI-REGION (US)
    storage_class: STANDARD
    lifecycle_rules:
      - action: 
          type: SetStorageClass
          storage_class: NEARLINE
        condition:
          age: 1  # After 1 hour
      - action:
          type: Delete
        condition:
          age: 1  # After 24 hours
    
  preview_bucket:
    name: imgdoc-preview-cache
    location: MULTI-REGION (US)
    storage_class: STANDARD
    lifecycle_rules:
      - action:
          type: Delete
        condition:
          age: 0.25  # 6 hours for previews
```

**Signed URLs for Direct Upload:**
```typescript
// Generate signed upload URLs to reduce API load
interface UploadUrlGenerator {
  generateUploadUrl(userId: string, imageId: string): Promise<{
    uploadUrl: string;
    expiresAt: Date;
    conditions: {
      maxSizeMB: number;
      allowedFormats: string[];
    };
  }>;
}
```

### 2. CDN Configuration for Preview Image Delivery

#### Current Gap Analysis
- No CDN strategy mentioned for preview delivery
- Missing edge caching configuration
- No optimization for different device types and regions

#### Recommended GCP Implementation

**Cloud CDN with Image Optimization:**
```yaml
cdn_configuration:
  backend_buckets:
    - name: imgdoc-preview-cdn
      bucket: imgdoc-preview-cache
      enable_cdn: true
      cdn_policy:
        cache_mode: CACHE_ALL_STATIC
        default_ttl: 3600  # 1 hour
        max_ttl: 21600     # 6 hours
        negative_caching: true
        serve_while_stale: 86400
        
  url_maps:
    - name: imgdoc-preview-urlmap
      path_rules:
        - paths: ["/preview/*"]
          service: imgdoc-preview-cdn
          route_rules:
            - priority: 1
              match_rules:
                - prefix_match: "/preview/"
                  query_parameter_matches:
                    - name: "w"  # width parameter for responsive images
              header_action:
                response_headers_to_add:
                  - header_name: "Cache-Control"
                    header_value: "public, max-age=3600"
                  - header_name: "Vary"
                    header_value: "Accept-Encoding"
```

**Cloud Armor for DDoS Protection:**
```yaml
security_policies:
  - name: imgdoc-cdn-security
    rules:
      - priority: 1000
        action: rate_based_ban
        rate_limit_options:
          conform_action: allow
          exceed_action: deny(429)
          rate_limit_threshold:
            count: 100
            interval_sec: 60
        match:
          versioned_expr: SRC_IPS_V1
          config:
            src_ip_ranges: ["*"]
```

### 3. WebSocket Infrastructure for Real-time Progress Updates

#### Current Gap Analysis
- Story mentions WebSocket integration but lacks specific GCP implementation
- No mention of scaling strategy for WebSocket connections
- Missing connection state management

#### Recommended GCP Implementation

**Cloud Run WebSocket Support with Session Affinity:**
```yaml
cloud_run_websocket:
  service:
    name: imgdoc-websocket
    region: us-central1
    configuration:
      concurrency: 1000  # WebSocket connections per instance
      cpu: 2
      memory: 4Gi
      min_instances: 2  # Always available
      max_instances: 100
      session_affinity: true  # Sticky sessions for WebSockets
      timeout: 3600s  # 1 hour for long-lived connections
```

**Redis-based Connection State Management:**
```yaml
memorystore_redis:
  instance:
    name: imgdoc-websocket-state
    tier: STANDARD_HA
    memory_size_gb: 5
    replica_count: 1
    redis_configs:
      maxmemory-policy: allkeys-lru
      timeout: 0  # Disable timeout for persistent connections
  
  connection_pool:
    max_connections: 10000
    connection_timeout: 5s
    socket_keepalive: true
```

**Pub/Sub for Horizontal Scaling:**
```typescript
// WebSocket message broadcasting across instances
interface WebSocketBroadcaster {
  // Publish progress updates to all connected clients
  broadcastProgress(jobId: string, progress: ProcessingProgress): Promise<void>;
  
  // Subscribe to progress updates for specific jobs
  subscribeToJob(jobId: string, callback: (progress: ProcessingProgress) => void): Subscription;
}
```

### 4. Serverless Functions for Image Metadata Extraction

#### Current Gap Analysis
- Metadata extraction mentioned but no serverless architecture specified
- Missing optimization for cold starts
- No caching strategy for metadata

#### Recommended GCP Implementation

**Cloud Functions Gen2 for Metadata Extraction:**
```yaml
cloud_functions:
  metadata_extractor:
    name: imgdoc-extract-metadata
    runtime: nodejs20
    entry_point: extractMetadata
    memory: 512MB
    timeout: 30s
    min_instances: 1  # Prevent cold starts
    max_instances: 100
    trigger:
      event_type: google.storage.object.finalize
      resource: imgdoc-temp-uploads
    environment_variables:
      VISION_API_ENABLED: "true"
      EXIF_EXTRACTION: "true"
```

**Metadata Caching in Firestore:**
```typescript
interface MetadataCache {
  schema: {
    collection: 'image_metadata_cache';
    document: {
      imageHash: string;  // SHA256 of image
      metadata: ImageMetadata;
      extractedAt: Timestamp;
      ttl: Timestamp;  // 7 days cache
      processingHints: {
        mlModelVersion: string;
        confidenceScores: Record<string, number>;
      };
    };
  };
}
```

### 5. Additional Missing Infrastructure Considerations

#### A. Image Processing Pipeline with Eventarc
```yaml
eventarc:
  triggers:
    - name: image-upload-trigger
      event_filters:
        - attribute: type
          value: google.cloud.storage.object.v1.finalized
        - attribute: bucket
          value: imgdoc-temp-uploads
      destination:
        workflow: imgdoc-processing-workflow
```

#### B. Workflow Orchestration
```yaml
workflows:
  processing_pipeline:
    name: imgdoc-processing-workflow
    steps:
      - extract_metadata:
          call: cloud_functions.extractMetadata
      - generate_preview:
          call: cloud_run.generatePreview
          args:
            strategy: hybrid  # Local first, then cloud
      - update_progress:
          call: pubsub.publish
          args:
            topic: processing-progress
      - cache_results:
          call: firestore.write
```

#### C. Global Load Balancing for Multi-Region Support
```yaml
load_balancer:
  name: imgdoc-global-lb
  backend_services:
    - region: us-central1
      priority: 100
    - region: europe-west1
      priority: 200
    - region: asia-northeast1
      priority: 300
  health_checks:
    interval_sec: 10
    timeout_sec: 5
    unhealthy_threshold: 3
```

#### D. Monitoring and Observability
```yaml
monitoring:
  dashboards:
    - name: imgdoc-preview-performance
      widgets:
        - preview_generation_latency
        - websocket_active_connections
        - cdn_hit_ratio
        - storage_upload_rate
  
  alerts:
    - name: preview-generation-slo
      condition: preview_latency_p95 > 2000ms
      duration: 5m
      notification_channels: [oncall-team]
```

## Cost Optimization Strategies

### 1. Intelligent Storage Tiering
- Use STANDARD for first hour (active processing)
- Transition to NEARLINE for 1-24 hours (potential reprocessing)
- Auto-delete after 24 hours

### 2. CDN Cost Reduction
- Enable negative caching to reduce origin requests
- Use Cache-Control headers effectively
- Implement image format negotiation (WebP for supported browsers)

### 3. Serverless Optimization
- Keep minimum instances warm for critical functions
- Use Cloud Run for CPU-intensive preview generation
- Batch metadata extraction for multiple images

### 4. Network Egress Optimization
- Use Private Google Access for internal communication
- Implement regional caching strategies
- Compress WebSocket messages

## Security Enhancements

### 1. Image Upload Security
```yaml
security_scanner:
  cloud_function:
    name: imgdoc-malware-scan
    trigger: storage.object.finalize
    actions:
      - scan_with_cloud_dlp
      - check_file_headers
      - validate_image_integrity
```

### 2. Access Control
```yaml
iam_policies:
  storage_buckets:
    - role: storage.objectCreator
      members: ["serviceAccount:imgdoc-upload-sa@project.iam"]
      condition:
        expression: 'request.time < timestamp("2025-01-01T00:00:00Z")'
```

## Implementation Priority

1. **Phase 1 - Core Infrastructure** (Week 1)
   - Cloud Storage buckets with lifecycle policies
   - Basic CDN configuration
   - Cloud Functions for metadata extraction

2. **Phase 2 - Real-time Features** (Week 2)
   - WebSocket infrastructure on Cloud Run
   - Redis for connection state
   - Pub/Sub for broadcasting

3. **Phase 3 - Optimization** (Week 3)
   - Advanced CDN rules
   - Image optimization pipeline
   - Monitoring and alerting

4. **Phase 4 - Security & Compliance** (Week 4)
   - Security scanning
   - DLP integration
   - Compliance reporting

## Terraform Module Structure

```hcl
module "imgdoc_preview_infrastructure" {
  source = "./modules/preview-system"
  
  project_id = var.project_id
  region     = var.region
  
  storage_config = {
    temp_bucket_name    = "imgdoc-temp-uploads"
    preview_bucket_name = "imgdoc-preview-cache"
    retention_hours     = 24
  }
  
  cdn_config = {
    enable_global_access = true
    cache_ttl_seconds   = 3600
    enable_compression  = true
  }
  
  websocket_config = {
    min_instances = 2
    max_instances = 100
    enable_session_affinity = true
  }
  
  security_config = {
    enable_ddos_protection = true
    enable_malware_scanning = true
  }
}
```

## Conclusion

The proposed GCP infrastructure enhancements for Story 1.4 provide:
1. **Scalable temporary storage** with intelligent lifecycle management
2. **Global CDN delivery** for fast preview access worldwide
3. **Real-time WebSocket infrastructure** supporting thousands of concurrent users
4. **Serverless metadata extraction** with automatic scaling
5. **Comprehensive security** protecting user uploads and data

These enhancements align with the imgdoc project's goals of providing a fast, secure, and globally accessible image processing platform while maintaining cost efficiency through intelligent resource management.