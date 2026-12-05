# Changelog

Releases follow Semantic Versioning (`MAJOR.MINOR.PATCH`): patch releases fix bugs, minor releases add backward-compatible features, and major releases may introduce breaking changes.

## 1.2.0 - 2026-12-05

- Made `skills/obsidian-drive-mcp/SKILL.md` and `HERMES_SKILL.md` cross-platform and agent-agnostic (compatible with Agensi, Claude Code, Cursor, Codex, Gemini CLI, and Hermes).
- Added `.describe(...)` parameter documentation to all 11 MCP tool schemas in `src/index.ts`.
- Added `bin` entrypoints (`obsidian-drive-mcp`, `hermes-obsidian-drive-mcp`) and Node shebang in `src/launcher.ts`.
- Added `mcp.example.json` and multi-client setup instructions in `README.md`.

## 1.1.0 - 2026-09-27

- Removed Drive-side note creation because Richard's Google Drive Sync plugin does not reliably adopt externally created files.
- Retained existing-note reading, search, editing, append, move, history, and opt-in deletion capabilities.
- Changed the live integration check to read-only.
- Standardized the MCP/package version at `1.1.0`.
