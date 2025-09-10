# BMAD Dynamic Expansion Pack Usage Guide

## Overview

BMAD now supports dynamic expansion pack loading! This means you can add new specialized teams without modifying any core agent files.

## How It Works

1. **Drop** your expansion pack in `expansion-packs/`
2. **Run** `npm run integrate`
3. **Use** - James automatically detects when to activate your pack

## Creating a New Expansion Pack

### Directory Structure
```
expansion-packs/
└── your-pack-name/
    ├── config.yaml                    # Pack configuration
    ├── integration/
    │   └── register-with-james.yaml   # Detection patterns
    └── agents/
        ├── your-pack-lead.md          # Leader agent
        └── specialists/               # Optional specialists
            ├── specialist-1.md
            └── specialist-2.md
```

### config.yaml Example
```yaml
name: "Your Pack Name"
version: "1.0.0"
description: "What your pack specializes in"
author: "Your Name"

requirements:
  knowledge:
    - "/library/id"  # Context7 libraries your pack uses

activation:
  confidence_threshold: 65  # Minimum score to activate
```

### register-with-james.yaml Example
```yaml
domain_detection:
  keywords:
    primary:
      - "main-keyword"      # 10 points each
      - "specific-tech"
    secondary:
      - "related-term"      # 5 points each
      - "general-concept"
  patterns:
    - pattern: "deploy.*to.*service"
      confidence_boost: 20
    - pattern: "setup.*specific-tech"
      confidence_boost: 25
  confidence_threshold: 65

consultation_support:
  architect:
    liaison: "your-pack-architect-liaison"
    topics: ["architecture decisions for your domain"]
  qa:
    liaison: "your-pack-qa-liaison"
    topics: ["testing strategies for your domain"]
```

## Pattern Detection Scoring

The system uses weighted scoring:
- **Primary keywords**: 10 points each
- **Secondary keywords**: 5 points each
- **Pattern matches**: 20+ points (customizable)

When total score ≥ confidence_threshold, your pack activates!

## Integration Process

### Manual Integration
```bash
# Install dependencies (first time only)
npm install js-yaml

# Run integration
npm run integrate

# This generates:
# - .bmad-core/expansion-registry.yaml
# - .bmad-core/orchestration/dynamic-registry.js
# - .bmad-core/consultation-mappings.yaml
```

### What Happens During Integration

1. **Scans** all directories in `expansion-packs/`
2. **Loads** config.yaml and register-with-james.yaml
3. **Generates** dynamic registry with all packs
4. **Creates** detection functions
5. **Maps** consultation patterns
6. **Syncs** to .claude directory

## Testing Your Pack

### 1. Create a Test Story
```markdown
# Story X.X: Your Domain Task

## Tasks
- [ ] Task requiring your expertise
- [ ] Include your primary keywords
- [ ] Mention specific patterns
```

### 2. Test Detection
```bash
/dev
*analyze-story docs/stories/your-test-story.md

# Should show:
# Domain: your-pack-name
# Confidence: XX% > 65% ✅ DETECTED
# Source: Dynamic Registry
```

### 3. Test Auto-Assembly
```bash
/dev
implement docs/stories/your-test-story.md

# Should auto-assemble your team
```

## Available NPM Scripts

- `npm run integrate-expansions` - Regenerate registry only
- `npm run sync-claude` - Sync .bmad-core to .claude
- `npm run integrate` - Full integration with sync

## Troubleshooting

### Pack Not Detected?
1. Check confidence threshold (default: 65%)
2. Verify keywords in story match patterns
3. Run with more specific keywords
4. Check `.bmad-core/expansion-registry.yaml` includes your pack

### Integration Fails?
1. Verify config.yaml syntax
2. Check register-with-james.yaml format
3. Ensure leader agent exists in agents/
4. Look for error messages in console

### Pattern Not Matching?
1. Test patterns with regex tools
2. Add more primary keywords
3. Increase confidence_boost for patterns
4. Lower confidence_threshold if needed

## Best Practices

1. **Specific Keywords**: Use domain-specific terms as primary keywords
2. **Clear Patterns**: Write patterns that clearly indicate your domain
3. **Reasonable Threshold**: 65% is good default, adjust based on testing
4. **Context7 Ready**: Always include Context7 library references
5. **Document Patterns**: Explain what triggers your pack in README

## Example: Cloud-GCP Pack

Already integrated as reference:
- **Keywords**: "gcp", "google cloud", "terraform", "cloud run"
- **Patterns**: "deploy.*to.*gcp", "setup.*cloud run"
- **Threshold**: 65%
- **Leader**: cloud-gcp-lead

## Support

For issues or questions:
1. Check existing packs for examples
2. Review integration script output
3. Verify file structure matches template
4. Test with simple story first

---

**Remember**: The beauty of dynamic packs is zero core modification. Just drop in and integrate!
