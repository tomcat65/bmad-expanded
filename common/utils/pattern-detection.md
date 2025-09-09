# Pattern Detection Utility

This utility enables smart domain detection for BMAD agents, templates, and tasks.

## How to Use This Utility

When referenced in templates or tasks, use the following LLM instruction block:

```yaml
[[LLM: Execute pattern detection
  source: common/patterns/expansion-detection.yaml
  analyze: 
    - story_content
    - file_paths  
    - code_snippets
  return: detected_domains with confidence scores
]]
```

## Detection Algorithm

### Step 1: Load Patterns
Load the expansion-detection.yaml file and parse all domain patterns.

### Step 2: Analyze Content
For each domain in the patterns file:

1. **Keyword Analysis**
   - Count primary keywords (weight: 10 points each)
   - Count secondary keywords (weight: 5 points each)
   - Calculate keyword score

2. **File Pattern Analysis**
   - Check for matching file patterns (weight: 15 points each)
   - Consider file extensions and directory structures
   - Calculate file pattern score

3. **Code Pattern Analysis**
   - Search for code patterns in content (weight: 20 points each)
   - Use regex or string matching
   - Calculate code pattern score

4. **Total Confidence Score**
   ```
   confidence = (keyword_score + file_pattern_score + code_pattern_score) / max_possible_score * 100
   ```

### Step 3: Apply Thresholds
- Only return domains where confidence >= domain.confidence_threshold
- Support multi-domain detection (up to 3 domains)
- Sort by confidence score descending

## Output Format

```yaml
detected_domains:
  - domain: "cloud-gcp"
    confidence: 85
    matched_patterns:
      keywords: ["gcp", "cloud run", "firestore"]
      files: ["terraform/", "*.tf"]
      code: ["resource \"google_", "from google.cloud"]
  - domain: "mobile-development"
    confidence: 72
    matched_patterns:
      keywords: ["react native", "ios", "android"]
      files: ["ios/", "android/"]
      code: ["import { Platform }"]
```

## Integration Examples

### In Templates
```yaml
sections:
  - id: domain-architecture
    condition: "pattern_detected"
    instruction: |
      [[LLM: Execute pattern detection from common/utils/pattern-detection.md
      If cloud-gcp detected with confidence > 65:
        Include cloud architecture section
      If mobile-development detected with confidence > 70:
        Include mobile architecture section
      ]]
```

### In Tasks
```markdown
### Domain-Specific Testing

[[LLM: Load common/utils/pattern-detection.md
Detect domains from story content
For each detected domain:
  Apply domain-specific testing requirements
]]
```

### In Agent Commands
```yaml
analyze-story:
  description: "Analyze story for expansion pack needs"
  implementation: |
    [[LLM: Use common/utils/pattern-detection.md
    Analyze current story file
    Report detected domains and confidence
    Suggest expansion pack activation if confidence > threshold
    ]]
```

## Advanced Features

### Pattern Learning (Future)
Track pattern accuracy over time:
- Record false positives/negatives
- Adjust confidence thresholds
- Suggest new patterns

### Context Awareness
Consider project context:
- Previous domain detections
- Project type indicators
- Developer preferences

### Performance Optimization
- Cache detection results per story
- Only re-analyze on significant changes
- Use incremental detection for edits