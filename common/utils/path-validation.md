# Path Validation Utility

## Purpose
Validates file paths against expansion pack rules in enhanced mode to ensure domain boundaries are respected.

## Usage Instructions

When an expansion pack agent attempts to create/modify files in enhanced mode:

```yaml
[[LLM: Validate file operation
  1. Load expansion-mode.yaml
  2. If mode != "enhanced", block all file operations
  3. Load agent's file-access-rules.yaml
  4. Check if path matches allowed_paths
  5. Check if path matches excluded_paths
  6. Return validation result
]]
```

## Validation Algorithm

### Step 1: Mode Check
```yaml
mode_check:
  load: ".bmad-core/expansion-mode.yaml"
  if expansion_pack_mode.type != "enhanced":
    return:
      allowed: false
      reason: "File operations only allowed in enhanced mode"
```

### Step 2: Load Access Rules
```yaml
load_rules:
  agent_id: "{{requesting_agent}}"
  expansion_pack: "{{agent_expansion_pack}}"
  rules_file: "expansion-packs/{{expansion_pack}}/config/file-access-rules.yaml"
  if not exists:
    return:
      allowed: false
      reason: "No file access rules defined for this expansion pack"
```

### Step 3: Path Matching
```yaml
path_validation:
  requested_path: "{{file_path}}"
  
  # Check allowed paths (whitelist)
  for pattern in allowed_paths:
    if matches_pattern(requested_path, pattern):
      allowed_match = true
      break
      
  if not allowed_match:
    return:
      allowed: false
      reason: "Path not in allowed list"
      
  # Check excluded paths (blacklist)
  for pattern in excluded_paths:
    if matches_pattern(requested_path, pattern):
      return:
        allowed: false
        reason: "Path explicitly excluded"
        
  # Check global exclusions
  for pattern in expansion_mode.security_controls.excluded_global_paths:
    if matches_pattern(requested_path, pattern):
      return:
        allowed: false
        reason: "Path in global exclusion list"
        
  return:
    allowed: true
    reason: "Path validation passed"
```

### Step 4: Pattern Matching Rules

```yaml
pattern_matching:
  "**": Matches any number of directories
  "*": Matches any characters except /
  "*.ext": Matches files with specific extension
  "dir/": Matches directory and all contents
  
examples:
  - pattern: "terraform/**"
    matches: ["terraform/main.tf", "terraform/modules/app/main.tf"]
    
  - pattern: "*.md"
    matches: ["README.md", "docs/guide.md"]
    
  - pattern: "src/core/**"
    matches: ["src/core/auth.ts", "src/core/utils/helpers.js"]
```

## Integration Examples

### Example 1: Valid Path
```yaml
agent: "gcp-terraform"
operation: "create"
path: "terraform/modules/app/main.tf"

validation:
  - Mode: enhanced ✓
  - Allowed: matches "terraform/**" ✓
  - Excluded: no match ✓
  - Global excluded: no match ✓
  
result: ALLOWED
```

### Example 2: Blocked Path
```yaml
agent: "gcp-terraform"
operation: "modify"
path: "src/services/auth.js"

validation:
  - Mode: enhanced ✓
  - Allowed: no match ✗
  
result: BLOCKED - "Path not in allowed list"
```

### Example 3: Excluded Path
```yaml
agent: "mobile-ui"
operation: "modify"
path: "docs/story-1.2.md"

validation:
  - Mode: enhanced ✓
  - Allowed: could match if "docs/**" was allowed
  - Excluded: matches "*.md" ✗
  
result: BLOCKED - "Path explicitly excluded"
```

## Error Messages

### For Agents
```
ERROR: Cannot create/modify {{path}}
Reason: {{validation_reason}}
Your allowed paths: {{allowed_paths}}
```

### For TodoWrite
```yaml
file_operation_blocked:
  agent: "{{agent_id}}"
  path: "{{requested_path}}"
  operation: "{{operation_type}}"
  reason: "{{validation_reason}}"
  timestamp: "{{ISO_timestamp}}"
```

## Audit Trail

All validation attempts should be logged:

```yaml
audit_entry:
  timestamp: "2025-09-08T20:45:00Z"
  agent: "gcp-terraform"
  operation: "create"
  path: "terraform/main.tf"
  validation_result: "allowed"
  mode: "enhanced"
```

## Best Practices

1. **Always validate before operations**
   - Don't assume paths are valid
   - Check every file operation

2. **Clear error messages**
   - Tell agent why operation was blocked
   - Suggest valid alternatives

3. **Consistent patterns**
   - Use same pattern syntax across all packs
   - Document pattern meanings

4. **Regular audits**
   - Review blocked operations
   - Adjust rules if needed

## Quick Reference

```yaml
# Agent should validate like this:
[[LLM: Before creating/modifying file
  1. Am I in enhanced mode?
  2. Is this path in my allowed_paths?
  3. Is this path NOT in excluded_paths?
  4. Is this path NOT in global exclusions?
  If all yes: proceed with operation
  If any no: block and report
]]
```