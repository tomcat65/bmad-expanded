# Task: Orchestrate Parallel Development

## Overview
This task enables James to coordinate multiple expansion pack teams working in parallel on different aspects of a story.

## When to Use
- When multiple domains are detected (>1 expansion pack with confidence > threshold)
- When story has clear separation of concerns (infrastructure, UI, business logic)
- When timeline benefits from parallel development

## Prerequisites
- Story analyzed with expansion pack detection
- User approved team assembly
- File ownership boundaries defined

## Steps

### 1. Analyze Story for Parallelizable Work

```yaml
parallel_analysis:
  identify_work_streams:
    - core_business_logic: "James's domain"
    - infrastructure: "Cloud-GCP team domain"
    - ui_components: "Mobile/UX team domain"
    - integrations: "Shared responsibility"
  
  check_dependencies:
    - What must be done sequentially?
    - What can be done in parallel?
    - What are the integration points?
```

### 2. Create Work Distribution Plan

[[LLM: Generate parallel work plan based on story analysis]]

```markdown
## Parallel Development Plan

### Work Streams

**Stream 1: Core API (James)**
- Tasks: 1, 2, 5
- Files: src/services/**, src/api/**
- Dependencies: None
- Can start: Immediately

**Stream 2: Infrastructure (Cloud-GCP)**
- Tasks: 3, 4
- Files: terraform/**, deploy/**
- Dependencies: API endpoints from Stream 1
- Can start: After API interface defined

**Stream 3: Mobile UI (Mobile Team)**
- Tasks: 6, 7, 8
- Files: ios/**, android/**, src/components/**
- Dependencies: API contracts from Stream 1
- Can start: Immediately with mocked data

### Integration Points
1. Day 2: API contracts review (all teams)
2. Day 3: Infrastructure variables sync
3. Day 4: Component integration with real API
4. Day 5: Full system integration test
```

### 3. Delegate with File Ownership

Create TodoWrite entries with clear file ownership:

```yaml
# For Cloud-GCP Team
todowrite:
  task_id: "1.2-infra"
  title: "Set up GCP infrastructure"
  assigned_to: "cloud-gcp-lead"
  parallel_work_id: "1.2-parallel"
  
  file_ownership:
    exclusive:
      - "terraform/**"
      - "deploy/**"
      - ".github/workflows/deploy-*.yml"
    shared_read:
      - "src/config/env.example"  # Read to understand variables
    forbidden:
      - "src/**"  # Cannot modify application code
      
# For Mobile Team
todowrite:
  task_id: "1.2-mobile"
  title: "Implement mobile UI"
  assigned_to: "mobile-dev-lead"
  parallel_work_id: "1.2-parallel"
  
  file_ownership:
    exclusive:
      - "ios/**"
      - "android/**"
      - "src/components/**"
      - "src/screens/**"
    shared_read:
      - "src/api/types.ts"  # Read API interfaces
    forbidden:
      - "src/services/**"  # Cannot modify services
```

### 4. Monitor Parallel Progress

Use monitoring dashboard format:

```markdown
## 📊 Parallel Development Status

### Overall Progress: 65% ██████████░░░░░░

**Core API (James)**: 80% ████████████░░
- ✅ Task 1: API endpoints defined
- ✅ Task 2: Service layer implemented  
- 🔄 Task 5: Integration tests (in progress)
- 📁 Files modified: 12

**Infrastructure (Cloud-GCP)**: 60% █████████░░░░░
- ✅ Task 3: Terraform modules created
- 🔄 Task 4: CI/CD pipeline (in progress)
- 📁 Files created: 8

**Mobile UI (Mobile Team)**: 55% ████████░░░░░░
- ✅ Task 6: iOS components
- 🔄 Task 7: Android components (in progress)
- ⏳ Task 8: Integration (blocked on API)
- 📁 Files created: 23

### ⚠️ Attention Needed
- Mobile team blocked on API types (resolve by EOD)
- Terraform variables need API endpoint URLs

### Next Sync: 2:00 PM
```

### 5. Handle Conflicts and Dependencies

When conflicts arise:

```yaml
conflict_resolution:
  detected:
    type: "file_ownership_overlap"
    file: "src/config/constants.ts"
    teams: ["james", "cloud-gcp"]
    
  resolution:
    1. Identify minimal shared interface
    2. Create shared configuration file
    3. Each team imports what they need
    4. James maintains source of truth
    
  communication:
    - Post in TodoWrite
    - Tag both teams
    - Set resolution deadline
```

### 6. Integration Checkpoints

Schedule regular integration points:

```markdown
### Integration Checkpoint 2

**What to Verify**:
- [ ] API endpoints accessible from mobile app
- [ ] Infrastructure environment variables match app config
- [ ] Mobile UI correctly handles API responses
- [ ] Error states work end-to-end

**Who Participates**:
- James (integration lead)
- Cloud-GCP lead (infrastructure verification)
- Mobile lead (UI verification)

**Outcome**:
- ✅ Basic integration working
- ⚠️ Need to handle offline mode
- 🔧 Fix: CORS configuration in Cloud Run
```

### 7. Consolidate and Merge

Final consolidation process:

```bash
# 1. Each team pushes to feature branches
git checkout -b feature/1.2-api        # James
git checkout -b feature/1.2-infra      # Cloud-GCP  
git checkout -b feature/1.2-mobile     # Mobile

# 2. James creates integration branch
git checkout -b integration/1.2-full
git merge feature/1.2-api
git merge feature/1.2-infra
git merge feature/1.2-mobile

# 3. Run integration tests
npm run test:integration
npm run test:e2e

# 4. Fix any conflicts or issues
# 5. Merge to main
```

## Success Criteria
- [ ] All parallel work streams completed
- [ ] No file ownership conflicts
- [ ] Integration tests passing
- [ ] Full system demo ready
- [ ] Story marked "Ready for Review"

## Benefits of Parallel Development

### Time Savings Example
**Sequential**: 5 days (1 + 2 + 2)
**Parallel**: 2 days (max of all streams)
**Efficiency Gain**: 60% time reduction

### Quality Improvements
- Specialists work in their expertise areas
- More focused code reviews
- Better separation of concerns
- Clearer interfaces between components