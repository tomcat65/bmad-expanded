// Dynamic Expansion Pack Loader
// This replaces hardcoded expansion registry in dev.md

const fs = require('fs').promises;
const path = require('path');
const yaml = require('js-yaml');

class ExpansionPackLoader {
  constructor(basePath = '.') {
    this.basePath = basePath;
    this.registry = {
      version: "2.0.0",
      packs: {},
      domain_detection: {},
      last_scan: null
    };
  }

  async scanExpansionPacks() {
    console.log('🔍 Scanning for expansion packs...');
    const packDir = path.join(this.basePath, 'expansion-packs');
    
    try {
      const entries = await fs.readdir(packDir);
      
      for (const entry of entries) {
        if (entry.startsWith('.') || ['templates', 'schemas', 'README.md'].includes(entry)) {
          continue;
        }
        
        const packPath = path.join(packDir, entry);
        const stat = await fs.stat(packPath);
        
        if (stat.isDirectory()) {
          await this.loadExpansionPack(entry, packPath);
        }
      }
      
      this.registry.last_scan = new Date().toISOString();
      return this.registry;
      
    } catch (error) {
      console.error('Failed to scan expansion packs:', error);
      throw error;
    }
  }

  async loadExpansionPack(packId, packPath) {
    try {
      // Load config.yaml
      const configPath = path.join(packPath, 'config.yaml');
      const config = yaml.load(await fs.readFile(configPath, 'utf8'));
      
      // Load integration/register-with-james.yaml
      const integrationPath = path.join(packPath, 'integration/register-with-james.yaml');
      const integration = yaml.load(await fs.readFile(integrationPath, 'utf8'));
      
      // Load agent information
      const agentsPath = path.join(packPath, 'agents');
      const agents = await this.scanAgents(agentsPath);
      
      // Register the pack
      this.registry.packs[packId] = {
        id: packId,
        name: config.name,
        version: config.version,
        description: config.description,
        status: 'active',
        capabilities: ['consultation', 'orchestration'],
        agents: agents,
        config: config,
        path: packPath
      };
      
      // Register domain detection
      this.registry.domain_detection[packId] = {
        ...integration.domain_detection,
        expansion_leader: integration.registration.leader_id
      };
      
      console.log(`✅ Loaded expansion pack: ${config.name} v${config.version}`);
      
    } catch (error) {
      console.warn(`⚠️  Failed to load ${packId}:`, error.message);
    }
  }

  async scanAgents(agentsPath) {
    const agents = {
      leader: null,
      specialists: [],
      liaisons: []
    };
    
    try {
      const files = await fs.readdir(agentsPath);
      
      for (const file of files) {
        if (file.endsWith('.md')) {
          const agentId = file.replace('.md', '');
          
          if (agentId.includes('lead')) {
            agents.leader = agentId;
          } else if (agentId.includes('liaison')) {
            agents.liaisons.push(agentId);
          } else {
            agents.specialists.push(agentId);
          }
        }
      }
      
    } catch (error) {
      console.warn('Failed to scan agents:', error.message);
    }
    
    return agents;
  }

  async generateDynamicRegistry() {
    const registry = await this.scanExpansionPacks();
    
    // Generate the YAML that would replace hardcoded section in dev.md
    const dynamicConfig = {
      orchestration_capabilities: {
        enabled: true,
        expansion_registry: {},
        domain_detection: {}
      }
    };
    
    // Transform to dev.md format
    Object.entries(registry.packs).forEach(([packId, pack]) => {
      dynamicConfig.orchestration_capabilities.expansion_registry[packId] = {
        leader: pack.agents.leader,
        specialists: pack.agents.specialists,
        domain: pack.description
      };
    });
    
    Object.entries(registry.domain_detection).forEach(([packId, detection]) => {
      dynamicConfig.orchestration_capabilities.domain_detection[packId] = detection;
    });
    
    return dynamicConfig;
  }

  async saveRegistry(outputPath) {
    const registryPath = path.join(outputPath, 'expansion-registry.yaml');
    await fs.writeFile(registryPath, yaml.dump(this.registry, { lineWidth: -1 }));
    console.log(`💾 Saved expansion registry to ${registryPath}`);
  }
}

// Export for use in build process
module.exports = ExpansionPackLoader;

// CLI usage
if (require.main === module) {
  const loader = new ExpansionPackLoader('../..');
  loader.scanExpansionPacks()
    .then(registry => loader.saveRegistry('../../.bmad-core'))
    .then(() => console.log('✨ Expansion pack scan complete!'))
    .catch(console.error);
}
