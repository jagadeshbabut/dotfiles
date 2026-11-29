#!/usr/bin/env node

/**
 * jaga-granola-to-notion-todos
 *
 * Implementation: Extract action items from Granola's "Jaga Action Items" recipe
 * and sync them to Notion master todo database
 */

const fs = require('fs');
const path = require('path');

// Parse CLI arguments
const args = process.argv.slice(2);
const config = parseArgs(args);

console.log('🚀 jaga-granola-to-notion-todos v1.0');
console.log(`📅 Mode: ${config.mode} ${config.since ? `(since ${config.since})` : ''}`);
console.log('');

// Load environment and config
const configFile = path.join(process.env.HOME, '.claude/projects/-Users-jaga-Work/config/granola-notion.json');
let appConfig = {};
if (fs.existsSync(configFile)) {
  try {
    appConfig = JSON.parse(fs.readFileSync(configFile, 'utf8'));
  } catch (e) {
    console.warn('⚠️  Could not load config file:', e.message);
  }
}

if (config.dryRun) {
  console.log('🔍 DRY RUN MODE - No changes will be written to Notion');
  console.log('');
}

// Note: This is a shell implementation that orchestrates via Claude tools
// The actual execution happens through the Claude MCP servers for Granola and Notion

console.log('📋 Step 1: Query Granola "Jaga Action Items" recipe');
console.log('   → Requires running through Claude agent');
console.log('   → Query: List action items from Jaga meetings');
if (config.since) {
  console.log(`   → Filter: Since ${config.since}`);
}
console.log('');

console.log('📊 Step 2: Map to Notion schema');
console.log('   → Extract: Task name, DRI, deadline, priority, stakeholders');
console.log('   → Infer: Category, Program, Quadrant');
console.log('   → Generate: Task codes (S*, KOTAK*, GFF*, etc.)');
console.log('');

console.log('🔗 Step 3: Duplicate detection');
console.log('   → Query existing Notion entries');
console.log('   → Match by: Task name + deadline + DRI');
console.log('   → Tag duplicates: [duplicate of <code>]');
console.log('');

console.log('💾 Step 4: Upsert to Notion');
if (config.autoApprove) {
  console.log('   → Mode: DIRECT COMMIT (--auto-approve)');
} else {
  console.log('   → Mode: STAGING (default)');
  console.log('   → Uncertain items flagged for manual review');
}
console.log('');

console.log('⚠️  NEXT STEPS:');
console.log('');
console.log('This skill requires Claude agent orchestration to execute.');
console.log('To run the actual sync, use the Agent tool or workflow with:');
console.log('');
console.log('1. Query Granola "Jaga Action Items" recipe');
console.log('   - Use: mcp__claude_ai_Granola__query_granola_meetings');
console.log('   - Query: "Jaga action items"');
if (config.since) {
  console.log(`   - Filter: Since ${config.since}`);
}
console.log('');
console.log('2. Extract action items from transcript');
console.log('   - Parse: Action text, deadline, DRI, stakeholders');
console.log('   - Infer: Category from context');
console.log('');
console.log('3. Generate task codes');
console.log('   - Fetch existing Notion database');
console.log('   - Identify category prefix (S, KOTAK, GFF, etc.)');
console.log('   - Assign next sequential number');
console.log('');
console.log('4. Check for duplicates');
console.log('   - Query Notion for existing entries');
console.log('   - Match by task name + deadline + DRI');
console.log('   - Tag duplicates with [duplicate of <code>]');
console.log('');
console.log('5. Upsert to Notion');
if (config.dryRun) {
  console.log('   - DRY RUN: Show what would be created');
} else if (config.autoApprove) {
  console.log('   - DIRECT: Create all entries immediately');
} else {
  console.log('   - STAGING: Create entries with [STAGING] tag for review');
}
console.log('');
console.log('---');
console.log('');
console.log('To enable this skill with full automation, implement as:');
console.log('  - Node.js script with Notion SDK');
console.log('  - Python script with Notion API client');
console.log('  - Or deploy as cloud function with scheduled execution');
console.log('');

function parseArgs(args) {
  const config = {
    mode: 'latest',
    since: null,
    dryRun: false,
    autoApprove: false,
    notionDbId: null,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--since' && i + 1 < args.length) {
      config.since = args[++i];
      config.mode = 'since';
    } else if (arg === '--dry-run') {
      config.dryRun = true;
    } else if (arg === '--auto-approve') {
      config.autoApprove = true;
    } else if (arg === '--notion-db-id' && i + 1 < args.length) {
      config.notionDbId = args[++i];
    }
  }

  return config;
}
