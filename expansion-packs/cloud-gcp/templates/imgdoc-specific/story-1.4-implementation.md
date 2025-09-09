# Story 1.4 GCP Implementation Guide

## Overview
This guide provides detailed GCP implementation specifics for Story 1.4's image selection and preview interface requirements.

## 1. Cloud Storage Implementation

### Bucket Configuration with Fine-Grained Access Control

```hcl
# terraform/modules/storage/preview-system.tf

resource "google_storage_bucket" "temp_uploads" {
  name          = "${var.project_id}-temp-uploads"
  location      = "US"
  storage_class = "STANDARD"
  
  uniform_bucket_level_access = false  # Allow fine-grained ACLs
  
  cors {
    origin          = ["https://app.imgdoc.com", "imgdoc://app"]
    method          = ["GET", "HEAD", "PUT", "POST", "DELETE"]
    response_header = ["*"]
    max_age_seconds = 3600
  }
  
  lifecycle_rule {
    condition {
      age = 1  # 1 hour
    }
    action {
      type          = "SetStorageClass"
      storage_class = "NEARLINE"
    }
  }
  
  lifecycle_rule {
    condition {
      age = 1  # 24 hours
    }
    action {
      type = "Delete"
    }
  }
  
  versioning {
    enabled = false  # No versioning for temporary files
  }
}

resource "google_storage_bucket" "preview_cache" {
  name          = "${var.project_id}-preview-cache"
  location      = "US"
  storage_class = "STANDARD"
  
  cdn_configuration {
    cache_mode            = "CACHE_ALL_STATIC"
    default_ttl           = 3600
    max_ttl              = 21600
    negative_caching     = true
    serve_while_stale    = 86400
  }
}
```

### Signed URL Generator Cloud Function

```typescript
// functions/src/generateUploadUrl.ts

import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { Storage } from '@google-cloud/storage';
import crypto from 'crypto';

const storage = new Storage();
const bucket = storage.bucket('imgdoc-temp-uploads');

interface UploadUrlRequest {
  userId: string;
  fileType: string;
  fileSize: number;
}

interface UploadUrlResponse {
  uploadUrl: string;
  imageId: string;
  expiresAt: number;
  maxSize: number;
}

export const generateUploadUrl = onCall<UploadUrlRequest, UploadUrlResponse>({
  region: 'us-central1',
  memory: '256MiB',
  minInstances: 1,
  maxInstances: 100,
}, async (request) => {
  const { userId, fileType, fileSize } = request.data;
  const auth = request.auth;
  
  // Validate authentication
  if (!auth || auth.uid !== userId) {
    throw new HttpsError('unauthenticated', 'User not authenticated');
  }
  
  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic'];
  if (!allowedTypes.includes(fileType)) {
    throw new HttpsError('invalid-argument', 'Invalid file type');
  }
  
  // Validate file size (max 50MB)
  const maxSize = 50 * 1024 * 1024;
  if (fileSize > maxSize) {
    throw new HttpsError('invalid-argument', 'File size exceeds maximum');
  }
  
  // Generate unique image ID
  const imageId = crypto.randomBytes(16).toString('hex');
  const fileName = `${userId}/${imageId}/original`;
  
  // Generate signed URL with conditions
  const [url] = await bucket.file(fileName).getSignedUrl({
    version: 'v4',
    action: 'write',
    expires: Date.now() + 15 * 60 * 1000, // 15 minutes
    contentType: fileType,
    extensionHeaders: {
      'x-goog-content-length-range': `0,${maxSize}`,
      'x-goog-meta-user-id': userId,
      'x-goog-meta-upload-time': new Date().toISOString(),
    },
  });
  
  return {
    uploadUrl: url,
    imageId,
    expiresAt: Date.now() + 15 * 60 * 1000,
    maxSize,
  };
});
```

## 2. CDN Configuration with Cloud Load Balancing

### Advanced CDN Rules for Image Optimization

```hcl
# terraform/modules/cdn/preview-delivery.tf

resource "google_compute_backend_bucket" "preview_backend" {
  name        = "imgdoc-preview-backend"
  bucket_name = google_storage_bucket.preview_cache.name
  
  cdn_policy {
    cache_mode = "CACHE_ALL_STATIC"
    default_ttl = 3600
    max_ttl = 21600
    
    cache_key_policy {
      include_host = true
      include_protocol = true
      include_query_string = true
      query_string_whitelist = ["w", "h", "q", "format"]
    }
    
    negative_caching_policy {
      code = 404
      ttl = 120
    }
    
    negative_caching_policy {
      code = 410
      ttl = 120
    }
  }
  
  custom_response_headers = [
    "X-Cache-Status: {cdn_cache_status}",
    "X-Served-By: {cdn_region}"
  ]
}

resource "google_compute_url_map" "preview_urlmap" {
  name = "imgdoc-preview-urlmap"
  
  default_url_redirect {
    strip_query = false
    https_redirect = true
  }
  
  host_rule {
    hosts = ["preview.imgdoc.com"]
    path_matcher = "preview-paths"
  }
  
  path_matcher {
    name = "preview-paths"
    default_service = google_compute_backend_bucket.preview_backend.id
    
    route_rules {
      priority = 1
      match_rules {
        prefix_match = "/preview/"
        query_parameter_matches {
          name = "format"
          exact_match = "webp"
        }
      }
      header_action {
        response_headers_to_add {
          header_name = "Content-Type"
          header_value = "image/webp"
        }
      }
    }
  }
}
```

### Image Optimization Cloud Run Service

```typescript
// services/image-optimizer/src/index.ts

import express from 'express';
import sharp from 'sharp';
import { Storage } from '@google-cloud/storage';
import { createHash } from 'crypto';

const app = express();
const storage = new Storage();
const cacheBucket = storage.bucket('imgdoc-preview-cache');

interface OptimizationParams {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'jpeg' | 'png';
}

app.get('/optimize/:imageId', async (req, res) => {
  const { imageId } = req.params;
  const params: OptimizationParams = {
    width: parseInt(req.query.w as string) || undefined,
    height: parseInt(req.query.h as string) || undefined,
    quality: parseInt(req.query.q as string) || 85,
    format: (req.query.format as any) || 'jpeg',
  };
  
  // Generate cache key
  const cacheKey = createHash('md5')
    .update(`${imageId}-${JSON.stringify(params)}`)
    .digest('hex');
  
  const cacheFile = cacheBucket.file(`optimized/${cacheKey}`);
  
  // Check cache first
  const [exists] = await cacheFile.exists();
  if (exists) {
    res.setHeader('X-Cache', 'HIT');
    return cacheFile.createReadStream().pipe(res);
  }
  
  // Fetch original image
  const originalFile = storage
    .bucket('imgdoc-temp-uploads')
    .file(`${imageId}/original`);
  
  try {
    const pipeline = sharp();
    
    // Configure transformation
    if (params.width || params.height) {
      pipeline.resize(params.width, params.height, {
        fit: 'inside',
        withoutEnlargement: true,
      });
    }
    
    // Set format and quality
    switch (params.format) {
      case 'webp':
        pipeline.webp({ quality: params.quality });
        res.setHeader('Content-Type', 'image/webp');
        break;
      case 'png':
        pipeline.png({ quality: params.quality });
        res.setHeader('Content-Type', 'image/png');
        break;
      default:
        pipeline.jpeg({ quality: params.quality });
        res.setHeader('Content-Type', 'image/jpeg');
    }
    
    // Process and cache
    const processedStream = originalFile
      .createReadStream()
      .pipe(pipeline);
    
    // Save to cache and stream to response
    const cacheStream = cacheFile.createWriteStream({
      metadata: {
        contentType: res.get('Content-Type'),
        cacheControl: 'public, max-age=3600',
      },
    });
    
    res.setHeader('X-Cache', 'MISS');
    processedStream.pipe(cacheStream);
    processedStream.pipe(res);
    
  } catch (error) {
    console.error('Image optimization error:', error);
    res.status(500).json({ error: 'Failed to optimize image' });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(`Image optimizer listening on port ${port}`);
});
```

## 3. WebSocket Infrastructure with Cloud Run

### WebSocket Server with Redis State Management

```typescript
// services/websocket/src/server.ts

import { WebSocketServer } from 'ws';
import express from 'express';
import { createClient } from 'redis';
import { PubSub } from '@google-cloud/pubsub';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const port = process.env.PORT || 8080;

// Redis client for connection state
const redis = createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: parseInt(process.env.REDIS_PORT || '6379'),
  },
});

// Pub/Sub for cross-instance messaging
const pubsub = new PubSub();
const progressTopic = pubsub.topic('processing-progress');
const progressSubscription = progressTopic.subscription('websocket-broadcast');

// Connection management
interface Connection {
  id: string;
  userId: string;
  jobIds: Set<string>;
  ws: WebSocket;
}

const connections = new Map<string, Connection>();

// HTTP server for health checks
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', connections: connections.size });
});

const server = app.listen(port, () => {
  console.log(`WebSocket server listening on port ${port}`);
});

// WebSocket server
const wss = new WebSocketServer({ server });

wss.on('connection', async (ws, req) => {
  const connectionId = uuidv4();
  const userId = req.headers['x-user-id'] as string;
  
  if (!userId) {
    ws.close(1008, 'User ID required');
    return;
  }
  
  const connection: Connection = {
    id: connectionId,
    userId,
    jobIds: new Set(),
    ws,
  };
  
  connections.set(connectionId, connection);
  
  // Store connection in Redis
  await redis.hSet('connections', connectionId, JSON.stringify({
    userId,
    instanceId: process.env.INSTANCE_ID,
    connectedAt: new Date().toISOString(),
  }));
  
  // Handle messages
  ws.on('message', async (data) => {
    try {
      const message = JSON.parse(data.toString());
      
      switch (message.type) {
        case 'subscribe':
          connection.jobIds.add(message.jobId);
          await redis.sAdd(`job:${message.jobId}:subscribers`, connectionId);
          break;
          
        case 'unsubscribe':
          connection.jobIds.delete(message.jobId);
          await redis.sRem(`job:${message.jobId}:subscribers`, connectionId);
          break;
          
        case 'ping':
          ws.send(JSON.stringify({ type: 'pong' }));
          break;
      }
    } catch (error) {
      console.error('Message handling error:', error);
    }
  });
  
  // Handle disconnection
  ws.on('close', async () => {
    connections.delete(connectionId);
    await redis.hDel('connections', connectionId);
    
    // Remove from all job subscriptions
    for (const jobId of connection.jobIds) {
      await redis.sRem(`job:${jobId}:subscribers`, connectionId);
    }
  });
});

// Handle Pub/Sub messages for progress updates
progressSubscription.on('message', async (message) => {
  const data = JSON.parse(message.data.toString());
  const { jobId, progress } = data;
  
  // Get subscribers for this job
  const subscribers = await redis.sMembers(`job:${jobId}:subscribers`);
  
  // Send to connected clients on this instance
  for (const subscriberId of subscribers) {
    const connection = connections.get(subscriberId);
    if (connection && connection.ws.readyState === 1) {
      connection.ws.send(JSON.stringify({
        type: 'progress',
        jobId,
        progress,
      }));
    }
  }
  
  message.ack();
});
```

## 4. Serverless Metadata Extraction

### Cloud Function for Advanced Metadata Extraction

```typescript
// functions/src/extractMetadata.ts

import { onObjectFinalized } from 'firebase-functions/v2/storage';
import { Storage } from '@google-cloud/storage';
import { ImageAnnotatorClient } from '@google-cloud/vision';
import { Firestore } from '@google-cloud/firestore';
import sharp from 'sharp';
import ExifReader from 'exifreader';

const storage = new Storage();
const vision = new ImageAnnotatorClient();
const firestore = new Firestore();

interface ExtractedMetadata {
  imageId: string;
  dimensions: { width: number; height: number };
  fileSize: number;
  format: string;
  colorProfile: string;
  hasAlpha: boolean;
  exifData: Record<string, any>;
  visionAnalysis: {
    hasText: boolean;
    textConfidence: number;
    dominantColors: string[];
    safeSearch: Record<string, string>;
    objects: Array<{ name: string; confidence: number }>;
  };
  processingHints: {
    hasWatermark: boolean;
    complexity: 'simple' | 'moderate' | 'complex';
    documentType?: 'form' | 'photo' | 'document' | 'mixed';
    recommendedSettings: {
      strategy: 'local' | 'hybrid' | 'cloud';
      priority: 'speed' | 'quality';
    };
  };
}

export const extractMetadata = onObjectFinalized({
  bucket: 'imgdoc-temp-uploads',
  region: 'us-central1',
  memory: '1GiB',
  timeoutSeconds: 60,
  minInstances: 1,
}, async (event) => {
  const filePath = event.data.name;
  const imageId = filePath.split('/')[1];
  
  try {
    // Download file to memory
    const bucket = storage.bucket(event.bucket);
    const file = bucket.file(filePath);
    const [buffer] = await file.download();
    
    // Extract basic metadata with Sharp
    const sharpMetadata = await sharp(buffer).metadata();
    
    // Extract EXIF data
    const exifData = ExifReader.load(buffer);
    
    // Perform Vision API analysis
    const [visionResult] = await vision.annotateImage({
      image: { content: buffer.toString('base64') },
      features: [
        { type: 'TEXT_DETECTION', maxResults: 1 },
        { type: 'SAFE_SEARCH_DETECTION' },
        { type: 'IMAGE_PROPERTIES' },
        { type: 'OBJECT_LOCALIZATION', maxResults: 5 },
      ],
    });
    
    // Analyze results
    const hasText = visionResult.textAnnotations?.length > 0;
    const textConfidence = visionResult.textAnnotations?.[0]?.confidence || 0;
    
    const dominantColors = visionResult.imagePropertiesAnnotation?.dominantColors?.colors
      ?.map(color => `rgb(${color.color.red},${color.color.green},${color.color.blue})`)
      || [];
    
    const objects = visionResult.localizedObjectAnnotations?.map(obj => ({
      name: obj.name,
      confidence: obj.confidence || 0,
    })) || [];
    
    // Determine complexity and recommendations
    const complexity = determineComplexity({
      hasText,
      objectCount: objects.length,
      fileSize: buffer.length,
      dimensions: sharpMetadata,
    });
    
    const metadata: ExtractedMetadata = {
      imageId,
      dimensions: {
        width: sharpMetadata.width || 0,
        height: sharpMetadata.height || 0,
      },
      fileSize: buffer.length,
      format: sharpMetadata.format || 'unknown',
      colorProfile: sharpMetadata.space || 'srgb',
      hasAlpha: sharpMetadata.hasAlpha || false,
      exifData: exifData,
      visionAnalysis: {
        hasText,
        textConfidence,
        dominantColors,
        safeSearch: visionResult.safeSearchAnnotation || {},
        objects,
      },
      processingHints: {
        hasWatermark: detectWatermark(visionResult),
        complexity,
        documentType: determineDocumentType(visionResult, sharpMetadata),
        recommendedSettings: getRecommendedSettings(complexity, hasText),
      },
    };
    
    // Store in Firestore with caching
    await firestore
      .collection('image_metadata')
      .doc(imageId)
      .set({
        ...metadata,
        extractedAt: new Date(),
        ttl: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      });
    
    // Publish completion event
    await publishMetadataReady(imageId, metadata);
    
  } catch (error) {
    console.error('Metadata extraction failed:', error);
    await firestore
      .collection('image_metadata_errors')
      .add({
        imageId,
        error: error.message,
        timestamp: new Date(),
      });
  }
});

function determineComplexity(params: any): 'simple' | 'moderate' | 'complex' {
  const { hasText, objectCount, fileSize, dimensions } = params;
  const pixels = dimensions.width * dimensions.height;
  
  if (pixels > 4000 * 4000 || fileSize > 10 * 1024 * 1024) {
    return 'complex';
  }
  
  if (hasText && objectCount > 3) {
    return 'complex';
  }
  
  if (hasText || objectCount > 1) {
    return 'moderate';
  }
  
  return 'simple';
}

function detectWatermark(visionResult: any): boolean {
  // Check for common watermark patterns
  const textAnnotations = visionResult.textAnnotations || [];
  const watermarkPatterns = [
    /watermark/i,
    /copyright/i,
    /©/,
    /stock/i,
    /getty/i,
    /shutterstock/i,
  ];
  
  return textAnnotations.some((annotation: any) => 
    watermarkPatterns.some(pattern => pattern.test(annotation.description))
  );
}

function determineDocumentType(visionResult: any, metadata: any): string {
  const hasText = visionResult.textAnnotations?.length > 0;
  const aspectRatio = metadata.width / metadata.height;
  const objects = visionResult.localizedObjectAnnotations || [];
  
  if (hasText && Math.abs(aspectRatio - 1.414) < 0.1) {
    return 'document'; // A4 ratio
  }
  
  if (hasText && objects.length === 0) {
    return 'form';
  }
  
  if (!hasText && objects.length > 0) {
    return 'photo';
  }
  
  return 'mixed';
}

function getRecommendedSettings(complexity: string, hasText: boolean) {
  if (complexity === 'simple' && !hasText) {
    return { strategy: 'local', priority: 'speed' };
  }
  
  if (complexity === 'complex') {
    return { strategy: 'cloud', priority: 'quality' };
  }
  
  return { strategy: 'hybrid', priority: 'speed' };
}

async function publishMetadataReady(imageId: string, metadata: ExtractedMetadata) {
  const pubsub = new PubSub();
  const topic = pubsub.topic('metadata-ready');
  
  await topic.publishMessage({
    json: { imageId, metadata },
    attributes: {
      imageId,
      complexity: metadata.processingHints.complexity,
    },
  });
}
```

## 5. Infrastructure Monitoring

### Monitoring Dashboard Configuration

```yaml
# monitoring/dashboards/preview-system.yaml

displayName: "Image Preview System Dashboard"
mosaicLayout:
  columns: 12
  tiles:
    - width: 6
      height: 4
      widget:
        title: "Upload Latency (p95)"
        xyChart:
          dataSets:
            - timeSeriesQuery:
                timeSeriesFilter:
                  filter: |
                    resource.type="cloud_function"
                    resource.labels.function_name="generateUploadUrl"
                    metric.type="cloudfunctions.googleapis.com/function/execution_times"
                  aggregation:
                    alignmentPeriod: 60s
                    perSeriesAligner: ALIGN_DELTA
                    crossSeriesReducer: REDUCE_PERCENTILE_95
                    
    - width: 6
      height: 4
      widget:
        title: "Preview Generation Time"
        xyChart:
          dataSets:
            - timeSeriesQuery:
                timeSeriesFilter:
                  filter: |
                    resource.type="cloud_run_revision"
                    resource.labels.service_name="image-optimizer"
                    metric.type="run.googleapis.com/request_latencies"
                    
    - width: 4
      height: 4
      widget:
        title: "Active WebSocket Connections"
        scorecard:
          timeSeriesQuery:
            timeSeriesFilter:
              filter: |
                resource.type="cloud_run_revision"
                resource.labels.service_name="websocket-server"
                metric.type="custom.googleapis.com/websocket/active_connections"
                
    - width: 4
      height: 4
      widget:
        title: "CDN Hit Rate"
        scorecard:
          timeSeriesQuery:
            timeSeriesFilter:
              filter: |
                resource.type="https_lb_rule"
                metric.type="loadbalancing.googleapis.com/https/backend_latencies"
                metric.labels.cache_result="HIT"
                
    - width: 4
      height: 4
      widget:
        title: "Storage Costs (24h)"
        scorecard:
          timeSeriesQuery:
            timeSeriesFilter:
              filter: |
                resource.type="gcs_bucket"
                metric.type="storage.googleapis.com/storage/total_bytes"
```

### SLO Configuration

```yaml
# monitoring/slos/preview-system.yaml

serviceLevelObjectives:
  - displayName: "Preview Generation Latency"
    serviceLevelIndicator:
      requestBased:
        distributionCut:
          range:
            max: 2000  # 2 seconds
    goal: 0.99  # 99% of previews under 2 seconds
    
  - displayName: "Upload Success Rate"
    serviceLevelIndicator:
      requestBased:
        goodTotalRatio:
          goodServiceFilter: |
            resource.type="cloud_function"
            metric.labels.status="success"
          totalServiceFilter: |
            resource.type="cloud_function"
    goal: 0.999  # 99.9% success rate
    
  - displayName: "WebSocket Availability"
    serviceLevelIndicator:
      windowsBased:
        windowPeriod: 300s
        goodBadMetricFilter: |
          resource.type="cloud_run_revision"
          metric.type="custom.googleapis.com/websocket/health_check"
    goal: 0.9999  # 99.99% availability
```

## Cost Optimization Script

```python
# scripts/optimize-preview-costs.py

from google.cloud import storage, monitoring_v3
from datetime import datetime, timedelta
import pandas as pd

def analyze_storage_costs():
    """Analyze storage usage and recommend optimizations"""
    client = storage.Client()
    
    buckets = [
        'imgdoc-temp-uploads',
        'imgdoc-preview-cache'
    ]
    
    recommendations = []
    
    for bucket_name in buckets:
        bucket = client.bucket(bucket_name)
        
        # Analyze object age distribution
        objects = list(bucket.list_blobs())
        
        age_distribution = {
            '< 1 hour': 0,
            '1-6 hours': 0,
            '6-24 hours': 0,
            '> 24 hours': 0
        }
        
        total_size = 0
        
        for obj in objects:
            age = datetime.now(obj.time_created.tzinfo) - obj.time_created
            size = obj.size or 0
            total_size += size
            
            if age < timedelta(hours=1):
                age_distribution['< 1 hour'] += size
            elif age < timedelta(hours=6):
                age_distribution['1-6 hours'] += size
            elif age < timedelta(hours=24):
                age_distribution['6-24 hours'] += size
            else:
                age_distribution['> 24 hours'] += size
        
        # Calculate potential savings
        nearline_eligible = age_distribution['1-6 hours'] + age_distribution['6-24 hours']
        potential_savings = nearline_eligible * 0.007  # $0.007 per GB saved
        
        if potential_savings > 10:  # If more than $10/month savings
            recommendations.append({
                'bucket': bucket_name,
                'action': 'Enable NEARLINE transition after 1 hour',
                'monthly_savings': f'${potential_savings:.2f}',
                'size_affected': f'{nearline_eligible / 1e9:.2f} GB'
            })
    
    return recommendations

def analyze_cdn_efficiency():
    """Analyze CDN hit rates and recommend optimizations"""
    client = monitoring_v3.MetricServiceClient()
    project_name = f"projects/{os.environ['PROJECT_ID']}"
    
    interval = monitoring_v3.TimeInterval(
        {
            "end_time": {"seconds": int(time.time())},
            "start_time": {"seconds": int(time.time() - 86400)},  # 24 hours
        }
    )
    
    results = client.list_time_series(
        request={
            "name": project_name,
            "filter": 'metric.type="loadbalancing.googleapis.com/https/backend_request_count"',
            "interval": interval,
        }
    )
    
    # Calculate hit rate
    hits = 0
    total = 0
    
    for result in results:
        for point in result.points:
            if 'cache_result' in result.metric.labels:
                if result.metric.labels['cache_result'] == 'HIT':
                    hits += point.value.int64_value
                total += point.value.int64_value
    
    hit_rate = hits / total if total > 0 else 0
    
    recommendations = []
    
    if hit_rate < 0.8:  # Less than 80% hit rate
        recommendations.append({
            'service': 'CDN',
            'issue': f'Low hit rate: {hit_rate:.2%}',
            'recommendation': 'Increase cache TTL or review cache key configuration',
            'potential_impact': f'Could reduce origin requests by {(0.8 - hit_rate) * total:.0f} per day'
        })
    
    return recommendations

if __name__ == "__main__":
    storage_recs = analyze_storage_costs()
    cdn_recs = analyze_cdn_efficiency()
    
    print("=== Cost Optimization Recommendations ===")
    print("\nStorage Optimizations:")
    for rec in storage_recs:
        print(f"- {rec['bucket']}: {rec['action']}")
        print(f"  Potential savings: {rec['monthly_savings']}")
        
    print("\nCDN Optimizations:")
    for rec in cdn_recs:
        print(f"- {rec['issue']}")
        print(f"  {rec['recommendation']}")
```

## Deployment Instructions

1. **Prerequisites**
   ```bash
   gcloud auth login
   gcloud config set project imgdoc-production
   ```

2. **Deploy Infrastructure**
   ```bash
   cd terraform
   terraform init
   terraform plan -var-file=environments/production.tfvars
   terraform apply
   ```

3. **Deploy Cloud Functions**
   ```bash
   cd functions
   npm install
   firebase deploy --only functions
   ```

4. **Deploy Cloud Run Services**
   ```bash
   # Image optimizer
   cd services/image-optimizer
   gcloud run deploy image-optimizer \
     --source . \
     --region us-central1 \
     --memory 2Gi \
     --cpu 2 \
     --min-instances 2 \
     --max-instances 100
   
   # WebSocket server
   cd ../websocket
   gcloud run deploy websocket-server \
     --source . \
     --region us-central1 \
     --memory 4Gi \
     --cpu 2 \
     --min-instances 2 \
     --max-instances 50 \
     --session-affinity
   ```

5. **Configure Monitoring**
   ```bash
   gcloud monitoring dashboards create --config-from-file=monitoring/dashboards/preview-system.yaml
   ```

This implementation provides a robust, scalable GCP infrastructure for Story 1.4's image selection and preview requirements.