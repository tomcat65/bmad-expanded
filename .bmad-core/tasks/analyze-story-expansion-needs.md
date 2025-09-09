# Task: Analyze Story for Expansion Pack Needs

## Overview
This task helps James analyze a story to detect if specialized expansion packs should be activated.

## When to Use
- Automatically when a story is loaded
- When *analyze-story command is run
- Before beginning story development

## Steps

### 1. Load Story Content
Read the current story file and extract:
- Story description
- All tasks and subtasks
- Technical keywords
- Dev notes

### 2. Run Domain Detection

[[LLM: Execute pattern detection using common infrastructure]]
```yaml
detection_process:
  1. load_patterns: common/patterns/expansion-detection.yaml
  2. load_utility: common/utils/pattern-detection.md
  3. for_each_domain:
     - Extract keywords from story content
     - Match against keywords (primary: 10pts, secondary: 5pts)
     - Check file_patterns in story file list (15pts each)
     - Match code_patterns in task descriptions (20pts each)
     - Calculate confidence score
  4. if confidence > domain.confidence_threshold:
     - Domain is detected for expansion pack consideration
```

### 3. Calculate Confidence Scores
Using pattern detection utility from common infrastructure:
```yaml
scoring_algorithm:
  keywords:
    primary: 10 points each
    secondary: 5 points each
  file_patterns:
    match: 15 points each
  code_patterns:
    match: 20 points each
  
confidence_calculation: |
  total_score = keyword_score + file_score + code_score
  max_possible = estimate based on story length
  confidence = (total_score / max_possible) * 100
  
threshold_check: |
  if confidence >= domain.confidence_threshold:
    suggest_expansion_pack(domain)
```

### 3.5 Context7 Technology Check (BLOCKING IN ENHANCED MODE)
[[LLM: CRITICAL - This check MUST happen BEFORE presenting results]]

**EXPANSION PACK EXCEPTION**: If expansion pack detected with confidence > threshold, SKIP Context7 blocking because specialists will handle Context7 for their domains.

```yaml
context7_blocking_decision:
  if expansion_pack_detected AND confidence > threshold:
    ACTION: "SKIP_CONTEXT7_BLOCK"
    REASON: "Expansion pack specialists handle Context7"
    PROCEED: "To auto-assembly or manual suggestion"
  
  else if technologies_detected AND enhanced_mode:
    ACTION: "IMMEDIATE_HARD_BLOCK"
    SHOW: "Context7 blocking message"
    WAIT_FOR: "User to complete Context7 checks"
  
  scan_story_for:
    - Version-specific technologies (e.g., "TypeScript 5.3+", "Node 20+")
    - Framework names (Next.js, React, Vue, Angular)
    - Build tools (Webpack, Vite, Rollup, Turborepo)
    - Package managers (npm, yarn, pnpm, bun)
    - Testing frameworks (Jest, Vitest, Playwright, Cypress)
    - Databases (PostgreSQL, MongoDB, Redis)
    - Cloud services (AWS, GCP, Azure services)
  
  if_any_technology_detected:
    check_mode:
      - if enhanced_mode:
          ACTION: "IMMEDIATE_HARD_BLOCK"
          SHOW: "Context7 blocking message"
          WAIT_FOR: "User to complete Context7 checks"
      - if traditional_mode:
          ACTION: "Show warning but continue"
```

### 4. Present Analysis Results
If any expansion pack exceeds threshold:

**AUTO-ASSEMBLY MODE (Enhanced Mode Only)**:
```yaml
if enhanced_mode AND confidence > threshold:
  action: "AUTO_ASSEMBLE_TEAM"
  message: |
    ## 📊 Story Analysis Complete
    
    **Detected**: {domain} infrastructure (confidence: {score}%)
    **Auto-assembling**: {expansion_pack} team
    
    Team activation in progress...
    - Leader: {leader_id}
    - Specialists: {specialist_list}
    - Context7: Will be checked by specialists
```

**MANUAL MODE (Traditional Mode)**:
```markdown
## 📊 Story Analysis Complete

**Story**: [Story Title]

### Pattern Detection Results:

**Cloud GCP** (Confidence: 85% > 65% threshold) ✅
- Primary keywords: "cloud run" (10), "firestore" (10), "terraform" (10)
- File patterns: terraform/ detected, *.tf files referenced
- Code patterns: "resource \"google_" found in tasks
- Total score: 80/95 possible = 84.2%

**Mobile Development** (Confidence: 25% < 70% threshold) ❌
- No significant patterns detected

### Infrastructure Analysis:
Based on pattern detection from common/patterns/expansion-detection.yaml:
- 5 of 8 tasks require cloud infrastructure expertise
- Terraform modules needed for IaC
- Security and monitoring considerations

### Recommendation:
I recommend assembling the Cloud GCP expansion pack team.
- **Leader**: cloud-gcp-lead
- **Specialists**: gcp-compute, gcp-storage, gcp-security, gcp-terraform
- **Pattern source**: common/patterns/expansion-detection.yaml

Would you like me to:
1. 🚀 Assemble Cloud GCP team (*assemble-team cloud-gcp)
2. 💻 Proceed solo (traditional development)
3. 📋 View detailed task breakdown
4. 🔍 Re-analyze with different patterns

Select 1-4:
```

### 5. Handle User Response
Based on selection:
- **Option 1**: Activate expansion pack team
- **Option 2**: Continue with solo development
- **Option 3**: Show task-by-task breakdown


## Context7 Verification (AUTO-BLOCKING)

### CRITICAL: Context7 Auto-Block Check
[[LLM: This is a MANDATORY blocking check in enhanced mode]]

**BEFORE presenting analysis results**, perform Context7 technology detection:

```yaml
context7_auto_check:
  1. scan_for_technologies:
     - Look for ANY technology with version numbers (e.g., "TypeScript 5.3+", "Turborepo 1.12+")
     - Detect framework mentions (Next.js, React, Vue, etc.)
     - Identify infrastructure tools (Terraform, Docker, K8s, etc.)
     - Find package managers (PNPM, npm, yarn, etc.)
     - Spot testing frameworks (Jest, Vitest, Playwright, etc.)
  
  2. if_technologies_detected_in_enhanced_mode:
     IMMEDIATELY_BLOCK_WITH:
       "🚨 CONTEXT7 CHECK REQUIRED - BLOCKING
       
       Detected technologies requiring Context7 verification:
       [List each technology with its Context7 library mapping]
       
       You MUST complete Context7 checks before proceeding:
       1. Enable Context7 tool if not enabled
       2. For each technology above, run:
          - context7 resolve-library-id {technology}
          - context7 get-library-docs {library-id}
       3. Review latest documentation and version requirements
       
       This story cannot be implemented until Context7 verification is complete.
       
       Type 'context7-complete' when all checks are done."
  
  3. enforcement:
     enhanced_mode: HARD_BLOCK - Cannot proceed without verification
     traditional_mode: WARNING_ONLY - Show notice but allow continuation
```

### Context7 Library Mappings
Common technology to Context7 mappings:
- TypeScript → /microsoft/typescript
- Next.js → /vercel/next.js
- Turborepo → /vercel/turborepo
- PNPM → /pnpm/pnpm
- Vitest → /vitest/vitest
- Jest → /facebook/jest
- Playwright → /playwright/docs
- React → /facebook/react
- Vue → /vuejs/core
- Terraform → /hashicorp/terraform
- Docker → /docker/docs
- Redis → /redis/redis

### Implementation Flow
1. **Detection Phase**: Scan story for technologies
2. **Blocking Phase**: If found AND in enhanced mode → BLOCK
3. **Verification Phase**: User must run Context7 checks
4. **Continuation**: Only after user confirms completion

## Success Criteria
- [ ] All technical keywords extracted
- [ ] Confidence scores calculated accurately
- [ ] Clear recommendations provided
- [ ] User given control over decision

## Example Analysis

### Input Story:
```markdown
# Story 1.3: Deploy API to Google Cloud Platform

## Tasks:
1. [ ] Set up Cloud Run service with autoscaling
2. [ ] Configure Firestore database and security rules
3. [ ] Create Cloud Storage buckets for file uploads
4. [ ] Implement Terraform modules for infrastructure
5. [ ] Set up monitoring with Cloud Operations
```

### Analysis Output:
```
Loading patterns from: common/patterns/expansion-detection.yaml

Pattern Detection Analysis:
==========================
Domain: cloud-gcp
- Primary keywords found: "google cloud platform" (10), "cloud run" (10), "firestore" (10), "terraform" (10)
- Secondary keywords found: "monitoring" (5), "cloud storage" (5)
- File patterns expected: terraform/ directory, *.tf files
- Code patterns matched: Infrastructure as code references
- Score: 50 points / ~60 possible = 83.3% confidence
- Threshold: 65% ✅ DETECTED

Domain: mobile-development
- No significant matches found
- Score: 0 points / ~60 possible = 0% confidence
- Threshold: 70% ❌ NOT DETECTED

Recommendation: Activate Cloud GCP expansion pack team
```

## Integration Notes
- This task uses common/patterns/expansion-detection.yaml for all pattern matching
- Results integrate with dev.md orchestration capabilities
- Updates TodoWrite with delegation decisions
- Works with both .bmad-core and .claude locations
