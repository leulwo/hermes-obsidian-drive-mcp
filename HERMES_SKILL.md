# Obsidian Drive MCP — Agent Usage Skill

Use the Obsidian Drive MCP server (`obsidian`) as the user's live cloud-backed Obsidian vault.

> Note: The canonical cross-agent skill definition lives at [skills/obsidian-drive-mcp/SKILL.md](skills/obsidian-drive-mcp/SKILL.md).

## Operating Rules

1. Call `vault_context` when the request depends on "today", "recent", vault identity, or current sync context.
2. Use `list_notes` before broad reads when you need to discover paths.
3. Use `search_notes` for topic/content discovery instead of guessing filenames.
4. `read_note` returns `version` and `modifiedTime`. Preserve `version` when planning a later full write or move.
5. Prefer `patch_note` for small targeted edits and `append_note` for journals/logs. They automatically guard against concurrent changes.
6. Use `write_note` for deliberate full-document replacement. When the note was read earlier, pass `expected_version`.
7. This connector cannot create new notes. Ask the user to create new notes in Obsidian and push them with Richard's plugin before editing them.
8. Treat conflict errors as safety signals: re-read, reconcile the user's newer content, then retry.
9. Call `delete_note` only when the user explicitly requests deletion. It moves the note to Google Drive trash; deletion is enabled by default but can be disabled by configuration.
10. Successful writes return updated Drive metadata; use that result instead of immediately re-reading unless content verification is needed.

## Time

The server reports both UTC and the configured local timezone. Use `vault_context.now.local_date` and `local_time` for date-sensitive note names or journal entries rather than assuming the host machine timezone. For "what changed today", call `vault_context` to get the configured local date, then use `recent_changes` with `since` (ISO-8601), `hours`, or `days` (default: 24 hours).

## Sync Model

The MCP talks directly to the same Google Drive representation used by Richard Xiong's Google Drive Sync plugin. It does not run Obsidian locally or on a server. Changes are immediately present in Drive; phone/PC visibility still depends on Richard's next pull. Do not assume an open Obsidian device has already pulled a change.
