# BRIK64 CLI v0.1.2, Logic Library, Validation, and MCP Reference

Companion reference for `skills/brik64/SKILL.md`.

## Install, key, and update

Linux/macOS:

```bash
curl -fsSL https://dl.brik64.tech/install.sh | sh
```

Windows:

```powershell
irm https://dl.brik64.tech/install.ps1 | iex
```

Verify with `brik64 version --json`. The JSON shows `engine.kind` `"hosted"`, `origin`, and `key_configured`.

```bash
export BRIK64_CHECK_KEY=<key>
```

Request a key at contact@brik64.tech, or set `key_env` / `invite_key` in `.brik/check-client.json`. Default origin is `https://check.brik64.tech`. Override with `BRIK64_CHECK_ORIGIN` or `--endpoint` (dev only).

`--engine` and `BRIK64_ENGINE` were removed and exit 2.

Update the CLI with `brik64 update` or `brik64 self-update`.

Source: [brik64/brik64](https://github.com/brik64/brik64#readme). Docs: [https://docs.brik64.tech](https://docs.brik64.tech).

## Commands

BRIK64 CLI v0.1.2 commands:

1. `brik64 check <file.pcd> [--json] [--map <dir>] [--no-map] [--quiet] [--endpoint <url>]`
2. `brik64 logic <list|show|search|import|pull|cache|verify|update>`
3. `brik64 mcp`
4. `brik64 telemetry <status|off|on|explain>`
5. `brik64 update` / `brik64 self-update`
6. `brik64 version` / `--version`
7. `brik64 help [command]`

Only use commands listed by `brik64 help`. If a command is absent from `brik64 help`, do not run it.

## Documentation

Use [https://docs.brik64.tech](https://docs.brik64.tech). Only use commands listed by `brik64 help`. If a command or flag is absent from `brik64 help`, write **DESCONOCIDO** and stop.

## Logic library (`brik64 logic`) commands and cache

### Pinning and auth

- Default CLI `--ref`: `bc57c0e` (`bc57c0e9cf9749bf4d3f3bcc59dacd425748e485`).
- `brik64-logic` `main` (2026-11-29): `af2a36be` (`af2a36be02bbc924b18b9ccdb0e4f1f2eaa02703`).
- Prefer `--source <dir>` (local checkout) or explicit `--ref <recorded-ref>`.
- GitHub token resolution when a token is present: `GITHUB_TOKEN` -> `GH_TOKEN` -> `gh auth token`.
- Catalog: [brik64/brik64-logic](https://github.com/brik64/brik64-logic#readme).

### Common commands

```bash
# Preview pull without writing files
brik64 logic pull <logic-id> --dest ./logics --ref <recorded-ref> --dry-run

# Import / pull with SHA-256 verification
brik64 logic import <logic-id> --dest ./logics --ref <recorded-ref> --json

# Import and run hosted check (requires BRIK64_CHECK_KEY)
brik64 logic import <logic-id> --dest ./logics --ref <recorded-ref> --check --json

# Overwrite differing destination bytes only when intentional
brik64 logic import <logic-id> --dest ./logics --ref <recorded-ref> --force

# Verify a local file or cached ID against pinned catalog SHA-256
brik64 logic verify ./logics/<file>.pcd --id <logic-id> --ref <recorded-ref> --json
brik64 logic verify <logic-id> --offline --ref <recorded-ref>
```

`import` / `pull` accept `--dest`, `--check`, `--dry-run`, `--force` / `--yes`, `--json`, and `--ref`.

### Cache and catalog metadata refresh

Remote fetches cache under `$BRIK64_CACHE_DIR/logic/<ref>`, `$XDG_CACHE_HOME/brik64/logic/<ref>`, or `~/.cache/brik64/logic/<ref>` (default `50 MiB` cap, configurable via `BRIK64_CACHE_MAX_BYTES`).

```bash
brik64 logic cache status
brik64 logic cache path
brik64 logic cache clear --dry-run
brik64 logic cache clear
brik64 logic update --ref <recorded-ref> --dry-run
brik64 logic update --ref <recorded-ref> --json
```

`brik64 logic update` refreshes cached catalog metadata for a ref; it does not update the CLI itself. CLI updates are `brik64 update` / `brik64 self-update`.

## Validation (`brik64 check`)

Before checking, run `brik64 version --json`. If `key_configured` is false, stop and tell the user to set `BRIK64_CHECK_KEY`. Never invent or simulate a `PASS`.

```bash
brik64 check path/to/file.pcd --json
```

Flags: `--json`, `--map <dir>`, `--no-map`, `--quiet`, `--endpoint <url>` (dev only).

| Exit code | Meaning |
|---|---|
| `0` | `PASS` |
| `1` | `REJECT` |
| `2` | usage, input, or missing/rejected key (`CHK_KEY_REQUIRED`, `CHK_KEY_INVALID`) |
| `3` | `INCONCLUSIVE` |
| `4` | internal |
| `5` | transport/network error |

Always report the exact exit code, verdict, and receipt `request_id` when present.

## Bundled MCP server (`brik64 mcp`)

Strictly read-only stdio JSON-RPC 2.0 server for brik64-logic. Never writes files to disk; suppresses banners, ANSI color, and passive notices so `stdout` carries only newline-delimited JSON-RPC messages.

```bash
brik64 mcp [--ref <tag|sha>] [--offline] [--source <dir>]
```

| Flag | Environment variable | Behavior |
|---|---|---|
| `--ref <tag\|sha>` | `BRIK64_LOGIC_REF` | Pinned `brik64/brik64-logic` ref (CLI default `bc57c0e9cf9749bf4d3f3bcc59dacd425748e485`; prefer explicit recorded ref or `--source`). |
| `--offline` | — | Serve strictly from local cache; fail on cache miss. |
| `--source <dir>` | `BRIK64_LOGIC_SOURCE` | Read directly from a local `brik64-logic` checkout (no network or GitHub token required). |
| `--help`, `-h` | — | Print help text and exit `0`. |

Implemented tools (only these four): `search_logics`, `list_area`, `get_logic`, `import_logic`.

Conceptual wish-list items listed on `https://docs.brik64.tech/integrations/mcp.md` (CLI command contract, PCD authoring rules, monomer vocabulary guidance, EVA composition rules, managed-section markers, update policy, evidence status vocabulary) are **not implemented** in BRIK64 CLI v0.1.2 (**DESCONOCIDO**).

## Public documentation links

- Docs: https://docs.brik64.tech
- Install: https://docs.brik64.tech/cli-v01/install.md
- Updates: https://docs.brik64.tech/cli-v01/updates.md
- Commands: https://docs.brik64.tech/cli-v01/commands.md
- Exit codes: https://docs.brik64.tech/cli-v01/exit-codes.md
- Logic library: https://docs.brik64.tech/cli-v01/logic-library.md
- MCP: https://docs.brik64.tech/cli-v01/mcp.md
- Conceptual MCP overview: https://docs.brik64.tech/integrations/mcp.md
- Current availability: https://docs.brik64.tech/current-availability.md
- CLI repo: https://github.com/brik64/brik64#readme
- Logic repo: https://github.com/brik64/brik64-logic#readme
- Skills repo: https://github.com/brik64/skills#readme
