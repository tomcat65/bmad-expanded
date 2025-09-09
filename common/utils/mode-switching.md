# BMAD Mode Switching Utility

## Purpose
Provides safe mode switching between traditional and enhanced expansion pack modes. Note: Mode switching is disabled by default in expansion-mode.yaml to prevent confusion.

## Mode Switch Task

### Prerequisites
- Admin approval required
- No active development in progress
- All teams notified of change

### Switching Process

```yaml
[[LLM: Execute mode switch
  1. Verify no active TodoWrite tasks
  2. Backup current expansion-mode.yaml
  3. Update mode configuration
  4. Notify all agents of change
  5. Verify mode switch successful
]]
```

### Step-by-Step Instructions

#### 1. Pre-Switch Checklist
```markdown
- [ ] All current stories completed or paused
- [ ] No active file modifications in progress
- [ ] All integration branches merged or archived
- [ ] Team briefed on mode change implications
- [ ] Backup of current configuration created
```

#### 2. Mode Configuration Update
```yaml
# To switch to traditional mode:
expansion_pack_mode:
  type: "traditional"
  selected_at: "YYYY-MM-DD"
  switched_from: "enhanced"
  rationale: "Reason for switching to traditional mode"
  
# To switch to enhanced mode:  
expansion_pack_mode:
  type: "enhanced"
  selected_at: "YYYY-MM-DD"
  switched_from: "traditional"
  rationale: "Reason for switching to enhanced mode"
```

#### 3. Post-Switch Verification
```yaml
verification_steps:
  1. Check mode in expansion-mode.yaml
  2. Test with simple file operation
  3. Verify agents recognize new mode
  4. Update project documentation
```

## Mode Comparison Quick Reference

### Traditional Mode
```yaml
characteristics:
  - Expansion packs provide consultation only
  - All implementation through James
  - Maximum security
  - Sequential development
  
when_to_use:
  - High-security projects
  - Regulatory compliance required
  - Team new to BMAD
  - Simple project structure
```

### Enhanced Mode
```yaml
characteristics:
  - Expansion packs can modify files
  - Parallel development enabled
  - 60% faster delivery
  - Domain-based file ownership
  
when_to_use:
  - Speed is critical
  - Multiple domains
  - Experienced team
  - Clear boundaries
```

## Emergency Mode Reversion

If enhanced mode causes issues:

```bash
# 1. Stop all development
echo "EMERGENCY: Switching to traditional mode"

# 2. Create emergency config
cat > .bmad-core/expansion-mode.yaml << 'EOF'
expansion_pack_mode:
  type: "traditional"
  selected_at: "$(date -u +%Y-%m-%d)"
  switched_from: "enhanced"
  rationale: "Emergency reversion due to issues"
  
  security_controls:
    audit_all_operations: true
    prevent_core_modifications: true
    validate_paths_before_write: true
EOF

# 3. Notify all agents
echo "All expansion pack file operations now disabled"
```

## Mode-Specific Behaviors

### What Changes in Traditional Mode
- Expansion packs cannot create/modify files
- All work flows through James
- Consultations are text-only responses
- No parallel development
- Original BMAD security model

### What Changes in Enhanced Mode
- Expansion packs own domain files
- Parallel work streams enabled
- Direct implementation allowed
- TodoWrite tracks all operations
- Integration reviews required

## Common Issues When Switching

### Issue: "Agent still trying to create files in traditional mode"
**Solution**: Agent needs to reload configuration. Clear message:
```
"System is now in traditional mode. File operations are disabled. 
Please provide implementation guidance instead."
```

### Issue: "Unclear file ownership after switch to enhanced"
**Solution**: Re-run story analysis to establish clear ownership:
```
/dev *analyze-story
# This will detect domains and assign file ownership
```

### Issue: "Integration conflicts after mode switch"
**Solution**: Complete current integration before switching:
```
1. Finish all in-progress work
2. Merge to main
3. Then switch modes
4. Start fresh with new mode
```

## Best Practices

1. **Avoid Frequent Switching**
   - Choose mode at project start
   - Stick with it throughout project
   - Switch only if absolutely necessary

2. **Document Mode Decision**
   - Record why mode was chosen
   - Note trade-offs considered
   - Update team documentation

3. **Train Team on New Mode**
   - Ensure everyone understands changes
   - Update workflows if needed
   - Practice with test stories

## Mode Detection for Agents

Agents should always check current mode:

```yaml
[[LLM: On activation or task receipt
  1. Read .bmad-core/expansion-mode.yaml
  2. Set internal mode flag
  3. Adjust capabilities accordingly
  4. Confirm mode in responses
]]
```

Example agent response:
```
"I'm currently operating in [traditional/enhanced] mode. 
[I can only provide guidance / I can implement directly]. 
How would you like to proceed?"
```

## Audit Trail

All mode switches are logged:

```yaml
mode_switch_log:
  timestamp: "2025-09-08T20:50:00Z"
  from_mode: "traditional"
  to_mode: "enhanced"
  switched_by: "admin"
  rationale: "Project requires parallel development"
  agents_notified: ["all"]
```

Location: `logs/mode-switches/`

## Summary

Mode switching is a powerful but disruptive operation. Use it sparingly and with careful planning. When in doubt, stick with your current mode and adapt workflows rather than switching modes mid-project.