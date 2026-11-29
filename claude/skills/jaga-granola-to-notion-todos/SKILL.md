---
name: jaga-granola-to-notion-todos
description: Extract action items from Granola's "Jaga Action Items" recipe and sync to Notion master todo database
---

# jaga-granola-to-notion-todos

Extract action items from Granola's "Jaga Action Items" recipe and intelligently sync them to your Notion master todo database, preserving duplicates with traceable references.

## How It Works

### Step 1: Query Granola Recipe
- Invokes the saved "Jaga Action Items" recipe
- Filters for action items relevant to you (Jaga)
- Extracts: action text, deadline, owner context, stakeholders, meeting source

### Step 2: Parse & Enrich
- Normalizes deadline mentions ("this week" → actual date)
- Identifies DRI (Directly Responsible Individual)
- Extracts stakeholder list from meeting participants
- Determines priority from urgency signals (ASAP, critical, blocking, etc.)

### Step 3: Map to Notion Schema
Maps each action item to the full database schema:
- **Name**: Auto-generated task code (S54, KOTAK5, GFF36, etc.)
- **Category**: Inferred from action text + meeting context
- **DRI**: Owner extracted from recipe context
- **Deadline/ETA**: Parsed from action text
- **Meeting**: Link back to source Granola meeting
- **Notes**: Action excerpt + context
- **Priority**: Critical/High/Medium/Low
- **Program**: Engineering, DS Trust, DS Auth, Personal, etc.
- **Quadrant**: ❶ Do First, ❷ Schedule, ❸ Delegate, ❹ Eliminate
- **Raised By**: Meeting host/attendee who flagged it
- **Stakeholders**: Participants mentioned
- **Status**: Todo (default)
- **Task Name**: Summarized action description

### Step 4: Task Code Generation
- Identifies category from action text
- Queries Notion for existing codes with that prefix
- Assigns next sequential number

### Step 5: Duplicate Handling
- Matches against Notion by: task name + deadline + DRI
- **If duplicate found**:
  - Creates entry with `[duplicate of <code>]` tag in Task Name
  - References original for traceability
  - Preserves visibility of repeated concerns across meetings
- **If new**: Creates standard entry

### Step 6: Upsert to Notion
- Writes entries to database (including duplicates)
- Default: **Staging mode** flags low-confidence classifications for manual review
- With `--auto-approve`: Commits directly without staging

## Usage

### Latest action items (default)
```bash
/jaga-granola-to-notion-todos
```

### Items added since a date
```bash
/jaga-granola-to-notion-todos --since 2026-08-25
```

### Preview without writing
```bash
/jaga-granola-to-notion-todos --dry-run
```

### Commit directly (skip staging)
```bash
/jaga-granola-to-notion-todos --auto-approve
```

### Target specific Notion database
```bash
/jaga-granola-to-notion-todos --notion-db-id abc123xyz
```

## Task Code Taxonomy

Respects your established prefix system:
- **S*** — Strategic/Sync/Status items
- **GFF*** — GFF 2026 event-specific
- **OP*** — Operational items
- **F*** — Feature/Function items
- **KOTAK***, **AXISBY***, **EDD*** — Client/project codes
- **HIRING***, **HIRE*** — Hiring-related
- **BUDGET***, **FINANCE*** — Budget/finance
- **DEVOPS***, **INFRASTRUCTURE*** — Infrastructure
- **SENTRY*** — Observability
- **COMP*** — Compliance
- **DE*** — Design Engineering

## Key Behaviors

✅ **Recipe-driven**: Uses your existing "Jaga Action Items" Granola recipe
✅ **Smart code generation**: Respects your task code taxonomy
✅ **Duplicate preservation**: Tags duplicates instead of discarding them—shows repeated concerns
✅ **High-confidence fast-path**: Auto-populates clear DRI/deadline mentions
✅ **Staging by default**: Uncertain classifications flagged for review
✅ **Idempotent**: Re-running won't duplicate (same source + deadline = same entry)
✅ **Traceable**: All duplicates reference their original entry

## Output

The skill generates a report showing:
- ✓ Items created (with task codes)
- ⚠ Items staged for review (uncertain classification)
- 🔗 Duplicates detected (with reference to original)
- ⏭ Next action (review staging, or sync complete)

## Configuration

Before first use, set:
- Granola "Jaga Action Items" recipe name/ID
- Notion database ID (master todo list)
- Preferred task code taxonomy (can auto-detect from existing)

## Notes

- Requires authentication to both Granola and Notion (via `/mcp`)
- Notion database schema must match the master todo structure
- Task codes are case-sensitive and should follow your existing convention
- Staging entries are marked with a `[STAGING]` flag for easy filtering
- Duplicates preserve the original task code; only new extractions increment
