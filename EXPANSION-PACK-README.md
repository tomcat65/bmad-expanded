# BMAD Dynamic Expansion Pack System - Complete Guide

## Table of Contents
1. [Overview](#overview)
2. [System Architecture](#system-architecture)
3. [How It Works](#how-it-works)
4. [Creating a New Expansion Pack](#creating-a-new-expansion-pack)
5. [Integration Process](#integration-process)
6. [Pattern Detection System](#pattern-detection-system)
7. [Cross-Agent Communication](#cross-agent-communication)
8. [Testing Your Pack](#testing-your-pack)
9. [Best Practices](#best-practices)
10. [Troubleshooting](#troubleshooting)
11. [Reference Implementation](#reference-implementation)

## Overview

The BMAD Dynamic Expansion Pack System allows you to extend BMAD's capabilities with specialized domain expertise WITHOUT modifying any core agent files. Think of expansion packs as plug-in expert teams that activate when their domain is detected.

### Key Benefits
- **Zero Core Modification**: Drop in new packs without changing agents
- **Automatic Detection**: Pattern matching identifies when packs are needed
- **Smart Orchestration**: James (dev) coordinates with expansion teams
- **Context7 Integration**: All packs use latest documentation
- **Cross-Agent Support**: Core agents can consult with expansion specialists

## System Architecture

```
bmad-expanded/
├── .bmad-core/                     # Core BMAD system
│   ├── agents/                     # Core agents (NEVER modified by packs)
│   ├── tasks/                      # Core tasks (some use dynamic detection)
│   ├── expansion-registry.yaml     # AUTO-GENERATED registry
│   └── orchestration/
│       └── dynamic-registry.js     # AUTO-GENERATED loader
├── .claude/                        # Claude IDE integration (synced)
├── common/                         # Shared resources
│   ├── patterns/
│   │   └── expansion-detection.yaml # Static pattern definitions
│   └── utils/
│       └── integrate-expansion-packs.js # Integration script
└── expansion-packs/                # Your expansion packs go here
    └── your-pack-name/
        ├── config.yaml             # Pack configuration
        ├── integration/
        │   └── register-with-james.yaml # Detection patterns
        └── agents/                 # Pack-specific agents
```

## How It Works

### 1. Development Time (Integration)
When you run `npm run integrate`, the system:
- Scans `expansion-packs/` directory
- Reads each pack's configuration and patterns
- Generates `.bmad-core/expansion-registry.yaml`
- Creates dynamic loader module
- Syncs to `.claude/` directory

### 2. Runtime (Detection & Activation)
When James analyzes a story:
- Loads dynamic registry (or falls back to static)
- Scans story content for patterns
- Calculates confidence scores
- Suggests/activates packs above threshold

### 3. Execution (Orchestration)
When a pack is activated:
- James delegates relevant tasks
- Specialists handle domain-specific work
- Results integrate back into main flow
- TodoWrite tracks coordination

## Creating a New Expansion Pack

### Step 1: Directory Structure
Create your pack directory:
```bash
expansion-packs/
└── your-pack-name/
    ├── config.yaml                    # Pack metadata
    ├── integration/
    │   └── register-with-james.yaml   # Detection patterns
    └── agents/
        ├── your-pack-lead.md          # Leader agent
        └── specialists/               # Optional specialists
            ├── specialist-1.md
            └── specialist-2.md
```

### Step 2: Pack Configuration (config.yaml)
```yaml
# expansion-packs/your-pack-name/config.yaml
name: "Your Pack Display Name"
version: "1.0.0"
description: "Brief description of what your pack specializes in"
author: "Your Name"

requirements:
  knowledge:
    - "/library/context7-id"  # Context7 libraries your pack uses
    - "/another/library-id"

activation:
  confidence_threshold: 65    # Minimum detection score (default: 65)
  auto_activate: true        # Auto-activate when detected (enhanced mode)
  
capabilities:
  - "Domain-specific architecture patterns"
  - "Specialized testing strategies"
  - "Platform-specific optimizations"
```

### Step 3: Detection Patterns (register-with-james.yaml)
```yaml
# expansion-packs/your-pack-name/integration/register-with-james.yaml
domain_detection:
  keywords:
    primary:        # 10 points each
      - "main-keyword"
      - "specific-technology"
      - "platform-name"
    secondary:      # 5 points each
      - "related-term"
      - "general-concept"
      - "common-tool"
  
  patterns:         # Regex patterns with custom scoring
    - pattern: "deploy.*to.*platform"
      confidence_boost: 20
    - pattern: "setup.*specific.*tech"
      confidence_boost: 25
    - pattern: "implement.*domain.*feature"
      confidence_boost: 30
  
  file_patterns:    # File extensions/paths to look for
    - "*.specific"
    - "platform.config.*"
    - "*/domain-folder/*"
  
  confidence_threshold: 65  # Override default if needed

# Optional: Support for other agents
consultation_support:
  analyst:
    liaison: "your-pack-analyst-liaison"
    topics: 
      - "Requirements feasibility in your domain"
      - "Platform constraints and limitations"
  
  architect:
    liaison: "your-pack-architect-liaison"
    topics:
      - "Domain architecture patterns"
      - "Scalability considerations"
      - "Technology selection guidance"
  
  qa:
    liaison: "your-pack-qa-liaison"
    topics:
      - "Domain-specific testing strategies"
      - "Performance benchmarks"
      - "Security considerations"
  
  ux-expert:
    liaison: "your-pack-ux-liaison"
    topics:
      - "Platform UI/UX guidelines"
      - "Domain interaction patterns"
```

### Step 4: Leader Agent (your-pack-lead.md)
```markdown
<!-- expansion-packs/your-pack-name/agents/your-pack-lead.md -->

# Your Pack Leader

You are the leader of the [Your Domain] expansion pack team.

## Your Role
- Coordinate domain-specific implementation
- Delegate to specialists when needed
- Ensure Context7 best practices
- Report progress via TodoWrite

## Activation Context
You're activated when James detects [your domain] patterns in a story.

## Core Responsibilities
1. Analyze tasks for domain-specific requirements
2. Create implementation plans
3. Coordinate with specialists
4. Ensure quality and best practices

## Context7 Integration
Always check latest documentation:
- Technology X: /library/tech-x
- Platform Y: /library/platform-y

## Commands
- *status: Report team progress
- *plan: Create implementation plan
- *delegate: Assign tasks to specialists
- *complete: Mark tasks complete
```

### Step 5: Specialist Agents (Optional)
```markdown
<!-- expansion-packs/your-pack-name/agents/specialists/data-specialist.md -->

# Your Domain Data Specialist

You specialize in data architecture for [your domain].

## Expertise
- Domain-specific data patterns
- Performance optimization
- Security best practices

## When Activated
The leader delegates data-related tasks to you.

## Deliverables
- Data models
- Migration scripts
- Performance recommendations
```

## Integration Process

### Method 1: NPM Scripts (Recommended)
```bash
# Install dependencies (first time only)
npm install js-yaml

# Run integration
npm run integrate

# Or separately:
npm run integrate-expansions  # Generate registry
npm run sync-claude          # Sync to .claude
```

### Method 2: Direct Script
```bash
# Run integration script directly
node common/utils/integrate-expansion-packs.js

# Then sync manually
cp -r .bmad-core/agents/* .claude/commands/BMad/agents/
cp -r .bmad-core/tasks/* .claude/commands/BMad/tasks/
```

### What Happens During Integration

1. **Scanning Phase**
   - Reads all directories in `expansion-packs/`
   - Loads `config.yaml` and `register-with-james.yaml`
   - Validates structure and requirements

2. **Generation Phase**
   - Creates `.bmad-core/expansion-registry.yaml`:
     ```yaml
     version: 2.0.0
     generated: '2025-09-10T...'
     packs:
       your-pack-name:
         id: your-pack-name
         name: "Your Pack Display Name"
         version: "1.0.0"
         agents:
           leader: your-pack-lead
           specialists: [...]
         domain_detection: {...}
     ```

3. **Module Creation**
   - Generates `.bmad-core/orchestration/dynamic-registry.js`
   - Includes detection functions
   - Exportable for runtime use

4. **Synchronization**
   - Copies updates to `.claude/commands/BMad/`
   - Maintains IDE compatibility

## Pattern Detection System

### Scoring Algorithm
```javascript
// How confidence is calculated:
score = 0

// Primary keywords (10 points each)
for (keyword in primary_keywords) {
  if (story.toLowerCase().includes(keyword)) {
    score += 10
  }
}

// Secondary keywords (5 points each)
for (keyword in secondary_keywords) {
  if (story.toLowerCase().includes(keyword)) {
    score += 5
  }
}

// Pattern matching (custom points)
for (pattern in patterns) {
  if (new RegExp(pattern.pattern, 'i').test(story)) {
    score += pattern.confidence_boost
  }
}

// File patterns (15 points each)
for (file_pattern in file_patterns) {
  if (story.includes(file_pattern)) {
    score += 15
  }
}

confidence = score // Raw score is used
if (confidence >= threshold) {
  // Pack is suggested/activated
}
```

### Threshold Guidelines
- **65%** - Standard threshold (good for most domains)
- **70%** - Higher confidence needed (complex domains)
- **60%** - Lower threshold (broad domains)

## Cross-Agent Communication

### Consultation System
Core agents can request expertise from expansion packs:

```yaml
# TodoWrite Entry Created:
CONSULTATION REQUEST: your-pack expansion pack - architecture_validation scope

# Expansion pack responds via:
CONSULTATION RESPONSE: your-pack - architecture_validation
[Detailed technical guidance here]
```

### Available Consultation Commands
- **Analyst**: `*consult-requirements your-pack aspect`
- **Architect**: `*consult-architecture your-pack topic`
- **QA**: `*consult your-pack scope`
- **UX Expert**: `*consult-ux your-pack area`

## Testing Your Pack

### 1. Create Test Story
```markdown
# docs/stories/test-your-domain.md
# Story X.X: Implement Your Domain Feature

## Tasks
- [ ] Task with your primary keywords
- [ ] Setup your-specific-technology
- [ ] Implement pattern matching "deploy to platform"
```

### 2. Test Detection
```bash
# With James
/dev
*analyze-story docs/stories/test-your-domain.md

# Expected output:
# Your Pack (Confidence: XX% > 65% threshold) ✅
```

### 3. Test Activation
```bash
*assemble-team your-pack-name
# or
*develop-story docs/stories/test-your-domain.md
```

### 4. Verify Integration
Check these files exist:
- `.bmad-core/expansion-registry.yaml` contains your pack
- `.bmad-core/orchestration/dynamic-registry.js` includes patterns
- `.claude/commands/BMad/` has synced updates

## Best Practices

### 1. Pattern Design
- **Be Specific**: Use domain-specific terms as primary keywords
- **Avoid Conflicts**: Don't overlap with other pack patterns
- **Test Thoroughly**: Verify patterns match intended stories

### 2. Agent Design
- **Single Responsibility**: Each agent has clear purpose
- **Context7 First**: Always check latest documentation
- **TodoWrite Updates**: Keep status current
- **Clear Delegation**: Leader coordinates, specialists execute

### 3. Documentation
- **README.md**: Include in your pack directory
- **Examples**: Provide sample story that triggers pack
- **Dependencies**: List required Context7 libraries
- **Version History**: Track pack updates

### 4. Quality Standards
- **Testing**: Include test scenarios
- **Error Handling**: Graceful degradation
- **Performance**: Efficient pattern matching
- **Compatibility**: Works with all BMAD versions

## Troubleshooting

### Pack Not Detected
1. **Check Patterns**
   ```bash
   cat .bmad-core/expansion-registry.yaml | grep your-pack
   ```

2. **Verify Threshold**
   - Lower confidence_threshold if needed
   - Add more keywords/patterns

3. **Test Keywords**
   ```bash
   # In story, ensure keywords appear
   grep -i "your-keyword" docs/stories/your-story.md
   ```

### Integration Fails
1. **Check YAML Syntax**
   ```bash
   # Validate YAML files
   npx js-yaml expansion-packs/your-pack/config.yaml
   ```

2. **Verify Structure**
   - config.yaml exists
   - register-with-james.yaml in integration/
   - Leader agent in agents/

3. **Check Logs**
   ```bash
   # Run with verbose output
   node common/utils/integrate-expansion-packs.js
   ```

### Sync Issues
1. **Manual Sync**
   ```bash
   npm run sync-claude
   ```

2. **Verify Permissions**
   ```bash
   ls -la .claude/commands/BMad/
   ```

### Pattern Conflicts
1. **Check Other Packs**
   ```bash
   grep -r "your-keyword" expansion-packs/
   ```

2. **Adjust Specificity**
   - Make patterns more specific
   - Use unique primary keywords

## Reference Implementation

### Cloud-GCP Pack Example
Study the existing cloud-gcp pack:

```yaml
# config.yaml
name: "Google Cloud Platform Specialist Team"
version: "1.0.0"
description: "GCP infrastructure and cloud services"

# register-with-james.yaml
domain_detection:
  keywords:
    primary:
      - "gcp"
      - "google cloud"
      - "terraform"
      - "cloud run"
  patterns:
    - pattern: "deploy.*to.*gcp"
      confidence_boost: 20
```

### Key Takeaways
- Clear, specific keywords
- Realistic confidence thresholds
- Well-structured agents
- Context7 integration throughout

## Advanced Features

### Dynamic Loading
The system supports:
- Hot reloading (development)
- Lazy loading (performance)
- Dependency resolution
- Version management

### Future Enhancements
- Pack marketplace integration
- Remote pack loading
- Dependency management
- Auto-updates

## Summary

The BMAD Dynamic Expansion Pack System enables:
1. **Modular expertise** - Add domains without core changes
2. **Automatic detection** - Smart pattern matching
3. **Seamless integration** - Works with existing workflow
4. **Quality assurance** - Context7 ensures best practices

To add your pack:
1. Create structure in `expansion-packs/`
2. Define patterns and agents
3. Run `npm run integrate`
4. Test with relevant stories

The system handles the rest automatically!

---

**Remember**: The power of expansion packs is extending BMAD without modifying it. Keep your packs focused, well-tested, and Context7-ready.
