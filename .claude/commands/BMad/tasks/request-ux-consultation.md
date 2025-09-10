# Task: Request UX Consultation from Expansion Pack

## Overview
This task enables Uma (the UX Expert) to request design consultation from expansion pack UX liaisons while maintaining design authority. This is the proper way to get expansion pack expertise during UI/UX design.

## When to Use
- When designing interfaces for specialized platforms (mobile, cloud dashboards)
- To understand platform-specific UI guidelines and conventions
- When validating designs against platform standards
- To discover platform-specific interaction patterns
- When accessibility or performance considerations need platform expertise

## Prerequisites
- Design work in progress (wireframes, mockups, or specifications)
- Identified platform or domain needing consultation
- Specific questions about patterns or guidelines
- Understanding that this is consultation only - Uma maintains all design authority

## Steps

### 1. Identify Consultation Need

Determine which expansion pack expertise is required:
- **cloud-gcp**: GCP Console patterns, admin dashboards, cloud UI conventions
- **mobile-development**: iOS/Android guidelines, touch interactions, mobile patterns
- **ai-ml**: ML model interfaces, data visualization, training UIs
- **data-platform**: Analytics dashboards, data exploration interfaces
- **security**: Security-conscious UI patterns, authentication flows

### 2. Formulate Specific Questions

Create 1-5 specific, answerable questions focused on:
- Platform UI guidelines and conventions
- Interaction pattern recommendations
- Accessibility requirements
- Performance considerations
- Component library usage
- Navigation paradigms

Example questions:
- "What are the iOS/Android patterns for document viewers?"
- "How does GCP Console handle long-running operations in the UI?"
- "What are the touch gesture conventions for mobile image editing?"

### 3. Prepare Minimal Context

Extract only necessary design context:
```yaml
context_preparation:
  design_area: "What part of the UI you're designing"
  specific_concern: "What platform pattern or guideline question"
  constraints:
    - "User goals for this interface"
    - "Technical constraints known"
    - "Brand guidelines to maintain"
    - "Accessibility requirements"
```

### 4. Create Consultation Request

Using TodoWrite, create the request:

```yaml
todowrite_entry:
  type: "general_consultation_request"
  from_agent: "ux-expert"
  to_expansion_pack: "mobile-development"  # or other pack
  consultation_type: "ux_guidelines"  # or other type
  story_reference: "2.1"  # if applicable
  context:
    current_situation: "Designing document viewer for mobile app"
    specific_concern: "Touch interactions for document navigation"
    constraints:
      - "Support one-handed operation"
      - "Work on phones and tablets"
      - "Maintain 60 FPS performance"
  questions:
    - "What are the platform conventions for pinch-to-zoom?"
    - "How should swipe gestures work for page navigation?"
    - "What are the accessibility requirements for touch targets?"
  time_limit: "PT10M"
  priority: "normal"
```

### 5. Available Consultation Types

- **patterns**: Platform-specific UI patterns
- **guidelines**: Official design guidelines
- **accessibility**: Platform accessibility standards
- **interaction**: Gesture and interaction conventions
- **standards**: Component and styling standards
- **performance**: UI performance considerations

### 6. Monitor Response

- Wait for UX liaison response
- Responses typically complete within 10-15 minutes
- Check TodoWrite for structured response
- Review pattern recommendations and guidelines

### 7. Synthesize Response

Incorporate consultation into your designs:
- Apply platform-specific patterns where appropriate
- Adjust interactions to match conventions
- Add platform-specific states or behaviors
- Document design decisions with rationale

Example synthesis:
```markdown
# Design Specification Update

## Mobile Document Viewer

After consultation with mobile-development UX liaison:
- Implemented platform-specific navigation (tab bar iOS, bottom nav Android)
- Added pinch-to-zoom with double-tap preset (platform standard)
- Increased touch targets to 44pt (iOS) / 48dp (Android) minimums
- Added haptic feedback for key interactions (platform guidelines)

Platform considerations documented in UI Specifications...
```

## Output Format

The consultation response will include:
- Platform guidelines and requirements
- Pattern recommendations with usage
- Interaction standards comparison
- Accessibility requirements
- Performance considerations
- Compliance checklist

Your design specifications should reference relevant patterns while maintaining your creative vision.

## Best Practices

1. **Ask Specific Questions**: "Mobile navigation" is too broad; "iOS tab bar vs Android bottom nav" is specific
2. **Share Design Context**: Show what you're designing to get relevant guidance
3. **Time Management**: 10-15 minutes is usually sufficient
4. **Maintain Authority**: Guidelines inform but don't dictate design
5. **Document Decisions**: Reference why you followed or diverged from guidelines
6. **Consider All Platforms**: Different platforms may need different designs
7. **Balance Compliance and Creativity**: Follow guidelines while maintaining unique design

## Common Pitfalls to Avoid

- ❌ Asking expansion pack to "design the UI" - that's Uma's job
- ❌ Blindly following every guideline - design judgment matters
- ❌ Ignoring platform conventions - users have expectations
- ❌ Providing full project designs - keep context minimal
- ❌ Letting expansion pack create design files

## Success Criteria

- [ ] Clear platform/pattern questions formulated
- [ ] Appropriate expansion pack identified
- [ ] Response received within time limit
- [ ] Guidelines synthesized into design appropriately
- [ ] Authority boundaries maintained
- [ ] Design respects platform while maintaining vision
- [ ] No files created by expansion pack

## Example Workflows

### Example 1: Mobile App Navigation
1. Uma designing imgdoc mobile navigation
2. Needs to understand platform differences
3. Runs: `*consult-ux mobile-development patterns`
4. Asks about iOS vs Android navigation patterns
5. Receives platform-specific guidelines
6. Designs adaptive navigation for each platform
7. Documents platform considerations

### Example 2: Cloud Dashboard Design
1. Uma creating admin dashboard
2. Needs GCP Console pattern guidance
3. Runs: `*consult-ux cloud-gcp guidelines`
4. Asks about metric cards and status displays
5. Receives Material Design cloud patterns
6. Incorporates appropriate patterns
7. Maintains imgdoc brand identity

### Example 3: Touch Interactions
1. Uma designing gesture-based features
2. Needs mobile gesture conventions
3. Runs: `*validate-design mobile-development`
4. Shares gesture plan for feedback
5. Receives platform conflict warnings
6. Adjusts gestures to avoid conflicts
7. Creates platform-compliant interactions

## Integration with Other Tasks

- Works alongside `create-front-end-spec` for specifications
- Complements `generate-ui-prompt` with platform context
- Supports responsive design decisions
- Enhances accessibility compliance

Remember: This consultation enriches your designs with platform expertise while maintaining your authority as the UX Expert.
