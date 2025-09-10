# Dynamic Expansion Pack Registry Loader

## Purpose
This file is imported by analyze-story-expansion-needs.md task

## Registry Location
/home/tomcat65/projects/dev/bmad-expanded/.bmad-core/expansion-registry.yaml

## Usage in Tasks
```yaml
Load the registry:
  - Read file: /home/tomcat65/projects/dev/bmad-expanded/.bmad-core/expansion-registry.yaml
  - Parse YAML content
  - Use domain_detection for analysis
```

## Available Packs
- **cloud-gcp**: undefined (vundefined)
