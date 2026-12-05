---
name: obsidian-drive-mcp
description: Read, search, and safely edit a user's live Obsidian vault via Google Drive (Richard Xiong Obsidian Google Drive Sync compatible) with optimistic concurrency and timezone awareness.
version: 1.2.0
author: VaporGrid
license: MIT
compatibility: Requires Node.js 22+ and the obsidian-drive-mcp server configured with Google Drive OAuth credentials. Works on Linux, macOS, and Windows across any MCP-compatible agent.
metadata:
  tags: [obsidian, notes, markdown, google-drive, mcp, productivity, pkm]
  category: productivity
  hermes:
    tags: [obsidian, notes, google-drive, mcp, productivity]
    category: productivity
---

# Obsidian Drive MCP

Use this skill whenever the user asks to read, find, summarize, organize, update, append to, rename, or inspect recent changes in their Obsidian notes through the Obsidian Drive MCP server (commonly registered as `obsidian` or `obsidian-drive`).

## Tool Selection

| Goal | Tool | Notes |
| --- | --- | --- |
| Current vault, local date/time, recent notes, delete policy | `vault_context` | Call first for "today", "yesterday", or date-sensitive queries. |
| Browse folder structure or filenames cheaply | `list_notes` | Supports `prefix`, `limit`, and `sort` without reading note bodies. |
| Find notes by topic, keyword, or path | `search_notes` | Scans paths and Markdown content; returns snippets and metadata. |
| Check what changed recently | `recent_changes` | Accepts `since` (ISO-8601), `hours`, or `days` (default: 24h). |
| Read a specific note | `read_note` | Returns `content`, `version`, and `modifiedTime`. |
| Small, targeted text replacement | `patch_note` | Fails if `old_text` is missing or ambiguous (unless `replace_all=true`). |
| Add to journals, logs, or lists | `append_note` | Reads latest version and appends safely. |
| Full-document replacement | `write_note` | Always pass `expected_version` from `read_note`. |
| Rename or move a note | `move_note` | Preserves Drive file ID and creates missing destination folders. |
| Inspect revision history | `note_history` | Useful before/after major edits or to recover from mistakes. |
| Move a note to Drive trash | `delete_note` | Use **only** when explicitly requested by the user. |

## Safe Workflow

1. **Ground in local time first**: For "today", "yesterday", or "recent" questions, call `vault_context` first and use `now.local_date` / `now.local_time` instead of the host/system clock.
2. **Discover before reading**: Use `list_notes` or `search_notes` to resolve exact paths; never guess filenames or open many notes blindly.
3. **No Drive-side note creation**: This connector intentionally does not create new notes in Drive. If a note does not exist yet, ask the user to create it in Obsidian and sync it with Richard's plugin, then locate it with `list_notes` or `search_notes`.
4. **Read before modifying**: Call `read_note` before editing and carry the returned `version` (or `modifiedTime`) into `write_note` or `move_note`.
5. **Prefer minimal edits**: Use `patch_note` for surgical edits and `append_note` for journals/logs. Reserve `write_note` for intentional full-document replacement.
6. **Handle conflicts safely**: If a write fails with a conflict error, re-read the note with `read_note`, reconcile any newer phone/PC edits with your intended change, and retry. Never blindly overwrite newer content.
7. **Protect user data**: Never call `delete_note` unless the user explicitly asks to delete a note. Deletion moves the file to Google Drive trash (reversible) and can be disabled via `OBSIDIAN_ALLOW_DELETE=false`.
8. **Respect sync boundaries**: Successful writes reach Google Drive immediately, but visibility on the user's phone or PC waits for Richard Xiong's plugin to pull changes. Never claim an open Obsidian app has already synced.
