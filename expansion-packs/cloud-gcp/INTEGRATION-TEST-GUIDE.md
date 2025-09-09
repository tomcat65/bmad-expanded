# Cloud GCP Expansion Pack - Integration Test Guide

## Overview
This guide walks through testing the complete integration between James (enhanced with orchestration) and the Cloud GCP expansion pack.

## Prerequisites
- [ ] Cloud GCP expansion pack installed in `expansion-packs/cloud-gcp/`
- [ ] James (dev.md) updated with orchestration capabilities
- [ ] Test story created with GCP infrastructure tasks
- [ ] Context7 MCP available in environment

## Test Procedure

### 1. Activate James
```bash
# In your IDE or Claude
/dev
```

Expected behavior:
- James greets you
- Shows available commands (including orchestration commands)
- Ready to analyze stories

### 2. Load Test Story
```bash
# Direct James to the test story
Load story: test-stories/test-gcp-infrastructure.md
```

### 3. Run Story Analysis
```bash
*analyze-story
```

Expected output:
```
## 📊 Story Analysis Complete

**Story**: Deploy imgdoc Infrastructure to GCP

### Detected Infrastructure Needs:

**Cloud GCP** (Confidence: 90%)
- Keywords found: gcp, cloud run, firestore, terraform, cloud storage
- Pattern matches: "deploy to gcp", "setup cloud run"
- Tasks requiring specialization:
  - Task 1: Setup Cloud Run for API Deployment
  - Task 2: Configure Firestore Database
  - Task 3: Setup Cloud Storage for Images
  - Task 4: Implement Security Baseline
  - Task 5: Create Terraform Infrastructure

### Recommendation:
I recommend assembling the Cloud GCP team for this story.

Would you like me to:
1. Assemble Cloud GCP team (*assemble-team cloud-gcp)
2. Proceed solo (traditional development)
3. View detailed task analysis

Select 1-3:
```

### 4. Assemble Team
Select option 1 or run:
```bash
*assemble-team cloud-gcp
```

Expected behavior:
- James confirms team assembly
- Creates delegation in TodoWrite
- Sends context to Alex (Cloud GCP Lead)
- Shows delegation summary

### 5. Check Team Status
```bash
*check-team-status
```

Expected output:
- Shows active expansion teams
- Current progress percentage
- Any blockers reported
- Specialists assigned

### 6. Simulate Progress
Since this is a test, you would:
- Switch to Alex (cloud-gcp-lead)
- Acknowledge delegation
- Assign to specialists
- Report progress back

### 7. Consolidate Outputs
```bash
*consolidate-outputs
```

Expected behavior:
- James gathers all infrastructure deliverables
- Shows integration points
- Updates story file list
- Prepares for integration

## Verification Checklist

### James Orchestration
- [ ] *analyze-story detects GCP keywords correctly
- [ ] Confidence calculation accurate (should be >65%)
- [ ] Team assembly creates proper delegation
- [ ] Status tracking works via TodoWrite

### Expansion Pack Integration
- [ ] Alex receives delegation with minimal context
- [ ] Specialists can be assigned tasks
- [ ] Progress updates flow back to James
- [ ] Outputs consolidate properly

### Context7 Usage
- [ ] All agents reference Context7 in their work
- [ ] Documentation versions tracked
- [ ] Latest GCP features considered

## Common Issues

### Analysis Not Detecting GCP
- Check keyword spelling in story
- Verify patterns in dev.md
- Ensure confidence threshold not too high

### Delegation Failing
- Verify expansion pack registered in dev.md
- Check TodoWrite schemas installed
- Ensure leader agent ID matches

### No Progress Updates
- Confirm TodoWrite integration active
- Check specialist progress reporting
- Verify delegation ID tracking

## Success Criteria
✅ James detects infrastructure needs automatically
✅ Delegation flows smoothly to Alex
✅ Specialists receive appropriate tasks
✅ Progress visible throughout process
✅ Infrastructure outputs integrate with development
✅ Context7 used for latest documentation

## Next Steps
1. Run through complete test scenario
2. Fix any integration issues found
3. Document lessons learned
4. Prepare for production use
5. Train team on new workflow

---

This completes the integration between James and the Cloud GCP expansion pack!
