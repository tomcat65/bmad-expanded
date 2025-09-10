#!/usr/bin/env node

/**
 * BMAD Claude Synchronization Script
 * 
 * Ensures .bmad-core changes are synced to .claude directory
 * This maintains compatibility for Claude IDE integration
 */

const fs = require('fs').promises;
const path = require('path');

const syncPaths = [
  { 
    from: '.bmad-core/agents', 
    to: '.claude/commands/BMad/agents',
    pattern: '*.md'
  },
  { 
    from: '.bmad-core/tasks', 
    to: '.claude/commands/BMad/tasks',
    pattern: '*.md'
  }
];

async function syncDirectories() {
  console.log('🔄 BMAD-Claude Synchronization Starting...\n');

  for (const sync of syncPaths) {
    const fromPath = path.join(process.cwd(), sync.from);
    const toPath = path.join(process.cwd(), sync.to);

    console.log(`📁 Syncing: ${sync.from} → ${sync.to}`);

    try {
      // Ensure target directory exists
      await fs.mkdir(toPath, { recursive: true });

      // Read source directory
      const files = await fs.readdir(fromPath);
      const mdFiles = files.filter(f => f.endsWith('.md'));

      let syncedCount = 0;
      for (const file of mdFiles) {
        const sourcePath = path.join(fromPath, file);
        const destPath = path.join(toPath, file);

        try {
          const sourceContent = await fs.readFile(sourcePath, 'utf8');
          
          // Check if file exists and is different
          let needsSync = true;
          try {
            const destContent = await fs.readFile(destPath, 'utf8');
            needsSync = sourceContent !== destContent;
          } catch (e) {
            // File doesn't exist, needs sync
          }

          if (needsSync) {
            await fs.writeFile(destPath, sourceContent);
            console.log(`  ✓ Synced: ${file}`);
            syncedCount++;
          }
        } catch (error) {
          console.error(`  ✗ Failed to sync ${file}:`, error.message);
        }
      }

      console.log(`  📊 Synced ${syncedCount}/${mdFiles.length} files\n`);
    } catch (error) {
      console.error(`❌ Error syncing ${sync.from}:`, error.message);
    }
  }

  console.log('✅ Synchronization complete!');
}

// Run if called directly
if (require.main === module) {
  syncDirectories().catch(console.error);
}

module.exports = { syncDirectories };
