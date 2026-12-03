---
name: brik64
version: 0.1.2
description: General BRIK64 system skill covering BRIK64 CLI v0.1.2 installation and updates, hosted check, safe consultation of docs.brik64.tech, .pcd authoring and review, monomer selection, conceptual Polymer/EVA composition, CLI validation (brik64 check and logic verify), the brik64/brik64-logic catalog, and the bundled read-only brik64 mcp server. Use for any BRIK64 CLI, PCD, logic library, or MCP task.
---

# BRIK64 General Skill (BRIK64 CLI v0.1.2)

This is the core BRIK64 skill. Discipline skills (`brik64-science`, `brik64-code`, `brik64-finance`, `brik64-engineering`) defer to this skill for all CLI, documentation, PCD, monomer, composition, validation, logic-library, and MCP fundamentals.

## Scope and honesty rules

- **BRIK64 CLI v0.1.2 has exactly these commands:**
  1. `brik64 check <file.pcd> [--json] [--map <dir>] [--no-map] [--quiet] [--endpoint <url>]`
  2. `brik64 logic <list|show|search|import|pull|cache|verify|update>` (`import` / `pull` accept `--dest`, `--check`, `--dry-run`, `--force` / `--yes`, `--json`, `--ref`)
  3. `brik64 mcp` (read-only stdio MCP server for brik64-logic)
  4. `brik64 telemetry <status|off|on|explain>`
  5. `brik64 update` / `brik64 self-update`
  6. `brik64 version` / `--version` (`--json` shows `engine.kind` `"hosted"`, `origin`, `key_configured`)
  7. `brik64 help [command]`
- Only use commands listed by `brik64 help`.
- `--engine` and `BRIK64_ENGINE` were removed and exit 2.
- **Do not invent** CLI commands, flags, MCP tools, monomer names, or logic IDs. If an item is not in `brik64 help` or the pinned `brik64-logic` catalog, write **DESCONOCIDO** or **PLANNED** and stop.
- **Fail-closed validation:** Before `brik64 check`, run `brik64 version --json`. If `key_configured` is false, stop and tell the user to set `BRIK64_CHECK_KEY`. Never invent or simulate a `PASS`. Always report the exact exit code and verdict.
- **Claim boundary:** A `PASS` is not a proof or compliance guarantee. Public checks report `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`
- **Not in BRIK64 CLI v0.1.2:** Hosted collaboration, paid entitlements, hosted MCP, and hosted telemetry ingestion. Check itself uses the hosted engine.

## 1. Install, key, and update (BRIK64 CLI v0.1.2)

Linux/macOS:

```bash
curl -fsSL https://dl.brik64.tech/install.sh | sh
```

Windows:

```powershell
irm https://dl.brik64.tech/install.ps1 | iex
```

Verify:

```bash
brik64 version --json
brik64 help
```

`brik64 version --json` reports `engine.kind` `"hosted"`, `origin`, and `key_configured`.

Set a key (request one at contact@brik64.tech):

```bash
export BRIK64_CHECK_KEY=<key>
```

Alternatively set `key_env` or `invite_key` in `.brik/check-client.json`. Default origin is `https://check.brik64.tech`. Override with `BRIK64_CHECK_ORIGIN` or `--endpoint` (dev only).

Update the CLI with `brik64 update` or `brik64 self-update`.

Docs and source: [https://docs.brik64.tech](https://docs.brik64.tech) · [brik64/brik64](https://github.com/brik64/brik64#readme). See [references/cli-and-mcp.md](references/cli-and-mcp.md).

## 2. Consult documentation safely

- Main site: https://docs.brik64.tech
- Compact index: https://docs.brik64.tech/llms.txt
- Full markdown bundle: https://docs.brik64.tech/llms-full.txt
- Commands: https://docs.brik64.tech/cli-v01/commands.md
- Current availability: https://docs.brik64.tech/current-availability.md

Only use commands listed by `brik64 help`.

## 3. Use the logic library (`brik64 logic`)

**Pinning (observed 2026-11-29):**
- CLI default `--ref` is `bc57c0e` (`bc57c0e9cf9749bf4d3f3bcc59dacd425748e485`).
- `brik64-logic` `main` is `af2a36be` (`af2a36be02bbc924b18b9ccdb0e4f1f2eaa02703`).
- **Do not assume they match.** Prefer `--source <dir>` (local checkout) or an explicit recorded `--ref <sha>` on every command.

GitHub token resolution when a token is present: `GITHUB_TOKEN` -> `GH_TOKEN` -> `gh auth token`. Use `--offline` for cache-only mode or `--source <dir>` for a local checkout. Catalog: [brik64/brik64-logic](https://github.com/brik64/brik64-logic#readme).

```bash
brik64 logic list --ref <recorded-ref>
brik64 logic list <domain/area> --ref <recorded-ref>
brik64 logic show <logic-id> --ref <recorded-ref> --json
brik64 logic search <query> --area <domain/area> --ref <recorded-ref>
brik64 logic pull <logic-id> --dest ./logics --ref <recorded-ref>   # alias of import
brik64 logic verify ./logics/<file>.pcd --id <logic-id> --ref <recorded-ref> --json
brik64 logic cache status
brik64 logic update --ref <recorded-ref> --dry-run
```

`import` / `pull` accept `--dest`, `--check`, `--dry-run`, `--force` / `--yes`, `--json`, and `--ref`. They verify SHA-256 against `catalog/index.json` and `logic.json`, and refuse `PLANNED` entries (no `.pcd`) or SHA-256 mismatches with exit `1`.

## 4. Validate with CLI (`brik64 check` & `brik64 logic verify`)

1. Run `brik64 version --json`. If `key_configured` is false, stop and tell the user to set `BRIK64_CHECK_KEY`.
2. Import and verify `.pcd` integrity with `brik64 logic import` / `pull` and `brik64 logic verify`.
3. Run the hosted check:

```bash
brik64 check path/to/file.pcd --json
```

`--endpoint <url>` overrides the origin for dev only.

`brik64 check` exit codes:

| Exit | Verdict |
|---|---|
| `0` | `PASS` |
| `1` | `REJECT` |
| `2` | usage, input, or missing/rejected key (`CHK_KEY_REQUIRED`, `CHK_KEY_INVALID`) |
| `3` | `INCONCLUSIVE` |
| `4` | internal |
| `5` | transport/network error |

Always report the exact exit code and verdict. Never invent or simulate a `PASS`.

## 5. Check a project's code

When asked to audit a project's code with BRIK64:

1. Run `brik64 version --json`. If `key_configured` is false, stop and tell the user to set `BRIK64_CHECK_KEY`.
2. Identify bounded decision logic (gates, limits, pricing, eligibility) in the codebase and express each decision as a `.pcd` file under `./brik64/`, following [references/pcd-monomers-polymers.md](references/pcd-monomers-polymers.md).
3. Reuse catalog logic with `brik64 logic search` / `brik64 logic import` when one fits.
4. Run `brik64 check` on each `.pcd` with `--json`.
5. Report a table: file / verdict / exit code / receipt `request_id`.

## 6. Write `.pcd`, select monomers, and reason about Polymers

- **PCD authoring:** Write `.pcd` files manually (`PC <name>`, explicit `fn ...`, fail-closed branches returning defined values, no hidden external state). Only use commands listed by `brik64 help`.
- **Monomers (core-first):** Only five direct numeric monomer calls are documented in the BRIK64 CLI v0.1.2 parser profile:
  - `MC_00.ADD8`
  - `MC_01.SUB8`
  - `MC_02.MUL8`
  - `MC_03.DIV8`
  - `MC_04.MOD8`
  - **DESCONOCIDO:** The complete 128-name monomer catalog is not published on public docs (2026-11-29). Never invent `MC_05` or other identifiers; describe unlisted operations at the family level and mark the exact identifier **DESCONOCIDO**.
- **Polymer composition (conceptual in BRIK64 CLI v0.1.2):** There is no polymerize command. Reason conceptually using `Monomer -> PCD Blueprint -> Polymer -> Application/System topology` and EVA structure (sequential, conditional, parallel), while inspecting, pulling, verifying, and checking individual `.pcd` files.

This public theory comes from **Digital Circuitality**, published on [Academia.edu](https://ub.academia.edu/CarlosPerez) and on Zenodo:

- [Digital Circuitality I: The Post-Debt Paradigm](https://doi.org/10.5281/zenodo.17448329)
- [Digital Circuitality II: A Thermodynamic Framework for Computational Systems](https://doi.org/10.5281/zenodo.17448474)
- [Digital Circuitality III: The Circuit of Coherence](https://doi.org/10.5281/zenodo.17448562)
- [Digital Circuitality IV: The EVA Algebra](https://doi.org/10.5281/zenodo.17448596)

See [references/pcd-monomers-polymers.md](references/pcd-monomers-polymers.md) for syntax examples, PCD File Standard v1.0 envelope rules, the monomer family table, reporting templates, failure propagation rules, and the Digital Circuitality references.

## 7. Bundled read-only MCP server (`brik64 mcp`)

BRIK64 CLI v0.1.2 bundles a strictly read-only stdio JSON-RPC 2.0 MCP server (`brik64 mcp`) for brik64-logic with **only four tools**:

| Tool | Purpose |
|---|---|
| `search_logics` | Search catalog entries by keyword, domain, area, or status. |
| `list_area` | Browse top-level domains or taxonomy subareas with status counts. |
| `get_logic` | Retrieve metadata, inputs, outputs, and validation record for a logic ID. |
| `import_logic` | Return SHA-256 verified `.pcd` content in the tool response (never writes to disk). |

The broader conceptual resource wish-list in `https://docs.brik64.tech/integrations/mcp.md` is **not** implemented in BRIK64 CLI v0.1.2 (**DESCONOCIDO**). See [references/cli-and-mcp.md](references/cli-and-mcp.md) for flags and environment variables.

## 8. Discipline skills

For domain-specific catalog status and workflows, load the matching discipline skill alongside `brik64`:

- `brik64-science` — scientific workflows, reproducible-research methodology, and the 4 `DRAFT` laboratory logics.
- `brik64-code` — software/CS workflows and the 5 `VALIDATED` data-structure logics.
- `brik64-finance` — finance domain status (`29 PLANNED`, no `.pcd` implemented yet).
- `brik64-engineering` — engineering domain status (empty catalog node as of 2026-11-29).
