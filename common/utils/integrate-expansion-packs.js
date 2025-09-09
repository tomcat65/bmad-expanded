#!/usr/bin/env node

/**
 * BMAD Expansion Pack Integration Script
 * 
 * This script demonstrates how to integrate expansion packs WITHOUT
 * modifying any core agents. It runs during build/install time.
 */

const fs = require('fs').promises;
const path = require('path');
const yaml = require('js-yaml');

class ExpansionPackIntegrator {
  constructor(projectRoot) {
    this.projectRoot = projectRoot;
    this.coreAgentsPath = path.join(projectRoot, '.bmad-core/agents');
    this.claudeAgentsPath = path.join(projectRoot, '.claude/commands/BMad/agents');
    this.cursorRulesPath = path.join(projectRoot, '.cursor/rules/bmad');
    this.expansionPacksPath = path.join(projectRoot, 'expansion-packs');
    this.registryPath = path.join(projectRoot, '.bmad-core/expansion-registry.yaml');
  }

  async integrate() {
    console.log('🚀 BMAD Expansion Pack Integration Starting...\n');
    
    // Step 1: Scan expansion packs
    console.log('1️⃣  Scanning expansion packs...');
    const registry = await this.scanExpansionPacks();
    
    // Step 2: Generate dynamic configuration
    console.log('\n2️⃣  Generating dynamic configuration...');
    const dynamicConfig = this.generateDynamicConfig(registry);
    
    // Step 3: Create injectable module (NOT modifying agents!)
    console.log('\n3️⃣  Creating injectable orchestration module...');
    await this.createOrchestrationModule(dynamicConfig);
    
    // Step 4: Update build artifacts
    console.log('\n4️⃣  Updating build artifacts...');
    await this.updateBuildArtifacts(registry);
    
    // Step 5: Generate consultation mappings
    console.log('\n5️⃣  Generating consultation mappings...');
    await this.generateConsultationMappings(registry);
    
    console.log('\n✅ Integration complete! No core agents were modified.');
    console.log(`📦 ${Object.keys(registry.packs).length} expansion packs ready for use!`);
  }

  async scanExpansionPacks() {
    const registry = {
      version: '2.0.0',
      generated: new Date().toISOString(),
      packs: {},
      domain_detection: {},
      consultation_map: {}
    };

    try {
      const entries = await fs.readdir(this.expansionPacksPath);
      
      for (const entry of entries) {
        const packPath = path.join(this.expansionPacksPath, entry);
        const stat = await fs.stat(packPath);
        
        if (stat.isDirectory() && !entry.startsWith('.')) {
          const pack = await this.loadExpansionPack(entry, packPath);
          if (pack) {
            registry.packs[entry] = pack;
            registry.domain_detection[entry] = pack.domain_detection;
            
            // Map consultation support
            if (pack.consultation_support) {
              Object.entries(pack.consultation_support).forEach(([agent, config]) => {
                if (!registry.consultation_map[agent]) {
                  registry.consultation_map[agent] = {};
                }
                registry.consultation_map[agent][entry] = config;
              });
            }
            
            console.log(`  ✓ Loaded: ${pack.name} v${pack.version}`);
          }
        }
      }
    } catch (error) {
      console.error('Error scanning packs:', error);
    }

    return registry;
  }

  async loadExpansionPack(packId, packPath) {
    try {
      // Load config
      const config = yaml.load(
        await fs.readFile(path.join(packPath, 'config.yaml'), 'utf8')
      );
      
      // Load registration
      const registration = yaml.load(
        await fs.readFile(path.join(packPath, 'integration/register-with-james.yaml'), 'utf8')
      );
      
      // Scan agents
      const agents = await this.scanPackAgents(path.join(packPath, 'agents'));
      
      return {
        id: packId,
        name: config.name,
        version: config.version,
        description: config.description,
        agents,
        domain_detection: registration.domain_detection,
        consultation_support: registration.consultation_support,
        context7_libraries: config.requirements?.knowledge || []
      };
      
    } catch (error) {
      console.warn(`  ⚠️  Failed to load ${packId}:`, error.message);
      return null;
    }
  }

  async scanPackAgents(agentsPath) {
    const agents = {
      leader: null,
      specialists: [],
      liaisons: {}
    };

    try {
      const files = await fs.readdir(agentsPath);
      
      for (const file of files) {
        if (file.endsWith('-lead.md')) {
          agents.leader = file.replace('.md', '');
        } else if (file.endsWith('-liaison.md')) {
          const agentType = file.split('-')[0];
          agents.liaisons[agentType] = file.replace('.md', '');
        }
      }
      
      // Check specialists folder
      const specialistsPath = path.join(agentsPath, 'specialists');
      try {
        const specialists = await fs.readdir(specialistsPath);
        agents.specialists = specialists
          .filter(f => f.endsWith('.md'))
          .map(f => f.replace('.md', ''));
      } catch (e) {
        // No specialists folder
      }
      
    } catch (error) {
      console.warn('Error scanning agents:', error.message);
    }

    return agents;
  }

  generateDynamicConfig(registry) {
    const config = {
      expansion_registry: {},
      domain_detection: {}
    };

    Object.entries(registry.packs).forEach(([packId, pack]) => {
      config.expansion_registry[packId] = {
        leader: pack.agents.leader,
        specialists: pack.agents.specialists,
        domain: pack.description
      };
      
      config.domain_detection[`${packId}_detection`] = {
        ...pack.domain_detection,
        expansion_leader: pack.agents.leader
      };
    });

    return config;
  }

  async createOrchestrationModule(config) {
    // Instead of modifying dev.md, create a module that can be imported
    const moduleContent = `/**
 * BMAD Dynamic Orchestration Module
 * Generated: ${new Date().toISOString()}
 * 
 * This module is dynamically loaded by James (dev) for orchestration
 * WITHOUT modifying the core agent files.
 */

export const dynamicOrchestration = ${JSON.stringify(config, null, 2)};

export function detectExpansionNeeds(story, registry = dynamicOrchestration) {
  const results = [];
  
  Object.entries(registry.domain_detection).forEach(([domain, detection]) => {
    let score = 0;
    const storyText = JSON.stringify(story).toLowerCase();
    
    // Check primary keywords
    detection.primary_keywords?.forEach(keyword => {
      if (storyText.includes(keyword.toLowerCase())) {
        score += 15;
      }
    });
    
    // Check secondary keywords
    detection.secondary_keywords?.forEach(keyword => {
      if (storyText.includes(keyword.toLowerCase())) {
        score += 5;
      }
    });
    
    // Check patterns
    detection.patterns?.forEach(pattern => {
      const regex = new RegExp(pattern, 'i');
      if (regex.test(storyText)) {
        score += 20;
      }
    });
    
    if (score >= (detection.min_confidence || 65)) {
      results.push({
        domain: domain.replace('_detection', ''),
        score,
        leader: detection.expansion_leader
      });
    }
  });
  
  return results.sort((a, b) => b.score - a.score);
}

export default dynamicOrchestration;
`;

    const modulePath = path.join(this.projectRoot, '.bmad-core/orchestration/dynamic-registry.js');
    await fs.mkdir(path.dirname(modulePath), { recursive: true });
    await fs.writeFile(modulePath, moduleContent);
  }

  async updateBuildArtifacts(registry) {
    // Save the registry
    await fs.writeFile(
      this.registryPath,
      yaml.dump(registry, { lineWidth: -1 })
    );
    
    // Create a simple loader for the analyze task
    const loaderContent = `# Dynamic Expansion Pack Registry Loader

## Purpose
This file is imported by analyze-story-expansion-needs.md task

## Registry Location
${this.registryPath}

## Usage in Tasks
\`\`\`yaml
Load the registry:
  - Read file: ${this.registryPath}
  - Parse YAML content
  - Use domain_detection for analysis
\`\`\`

## Available Packs
${Object.entries(registry.packs).map(([id, pack]) => 
  `- **${id}**: ${pack.description} (v${pack.version})`
).join('\n')}
`;

    await fs.writeFile(
      path.join(this.projectRoot, '.bmad-core/utils/registry-loader.md'),
      loaderContent
    );
  }

  async generateConsultationMappings(registry) {
    const mappings = {
      'Core Agent Consultation Mappings': {},
      'Generated': new Date().toISOString()
    };

    // Build consultation mappings for each core agent
    const coreAgents = ['analyst', 'architect', 'ux-expert', 'qa', 'po', 'sm'];
    
    coreAgents.forEach(agent => {
      mappings['Core Agent Consultation Mappings'][agent] = {};
      
      Object.entries(registry.consultation_map[agent] || {}).forEach(([pack, config]) => {
        mappings['Core Agent Consultation Mappings'][agent][pack] = {
          liaison: config.liaison,
          topics: config.topics
        };
      });
    });

    await fs.writeFile(
      path.join(this.projectRoot, '.bmad-core/consultation-mappings.yaml'),
      yaml.dump(mappings, { lineWidth: -1 })
    );
  }
}

// Run if called directly
if (require.main === module) {
  const projectRoot = process.argv[2] || process.cwd();
  const integrator = new ExpansionPackIntegrator(projectRoot);
  
  integrator.integrate().catch(console.error);
}

module.exports = ExpansionPackIntegrator;
