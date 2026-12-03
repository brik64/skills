# CLI v0.1, Logic Library, Validation, and MCP Reference

Companion reference for `skills/brik64/SKILL.md` (public docs snapshot 2026-11-29).

## Install and update details

Public BRIK64 CLI documentation and showcase links live in [`brik64/brik64`](https://github.com/brik64/brik64) and [Installation](https://docs.brik64.tech/cli-v01/install) (prerequisites, current unpublished status, and verification). No public npm package, release binaries, or curl installer exist yet.

### Release-channel inspection and passive notice control

```bash
brik64 update --check
brik64 self-update --dry-run --json
```

Disable update checks and passive TTY notices with `--no-update-check` or `BRIK64_NO_UPDATE=1`.

## Documentation verification checklist

1. Fetch `https://docs.brik64.tech/llms.txt` to locate candidate pages.
2. Prefer `/cli-v01/*` over legacy `/cli/*` pages (legacy `/cli/install.md` redirects to `/cli-v01/install.md`; legacy `/cli/blueprint`, `init`, `pcd-generate`, `polymerize`, `compile-test`, `doctor` are not on CLI v0.1).
3. Cross-check every command and flag against `brik64 help` and `brik64 help <command>`.
4. If absent from both `brik64 help` and public docs, write **DESCONOCIDO** and stop.

## Logic library (`brik64 logic`) commands and cache

### Pinning and auth

- Default CLI `--ref`: `bc57c0e` (`bc57c0e9cf9749bf4d3f3bcc59dacd425748e485`).
- `brik64-logic` `main` (2026-11-29): `af2a36be` (`af2a36be02bbc924b18b9ccdb0e4f1f2eaa02703`).
- Prefer `--source <dir>` (local checkout) or explicit `--ref <recorded-ref>`.
- Private repo auth order: `GITHUB_TOKEN` -> `GH_TOKEN` -> `gh auth token`.

### Common commands

```bash
# Preview pull without writing files
brik64 logic pull <logic-id> --dest ./logics --ref <recorded-ref> --dry-run

# Import / pull with SHA-256 verification
brik64 logic import <logic-id> --dest ./logics --ref <recorded-ref> --json

# Import and immediately run a configured local engine adapter
brik64 logic import <logic-id> --dest ./logics --ref <recorded-ref> --check --engine /path/to/engine-adapter --json

# Overwrite differing destination bytes only when intentional
brik64 logic import <logic-id> --dest ./logics --ref <recorded-ref> --force

# Verify a local file or cached ID against pinned catalog SHA-256
brik64 logic verify ./logics/<file>.pcd --id <logic-id> --ref <recorded-ref> --json
brik64 logic verify <logic-id> --offline --ref <recorded-ref>
```

Optional import flags: `--check`, `--engine <path>` (configured local engine adapter), `--dry-run`, `--force` / `--yes`, `--json`.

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

`brik64 logic update` refreshes cached catalog metadata for a ref; it does not update the CLI itself.

## Validation (`brik64 check`) flags and exit codes

Additional `brik64 check` flags: `--map <dir>`, `--no-map`, `--quiet`, `--json`.

| Exit code | Meaning |
|---|---|
| `0` | `PASS` (or `logic` command / `verify` succeeded) |
| `1` | `REJECT` (or `PLANNED` refusal / SHA-256 mismatch / overwrite blocked) |
| `2` | Usage error or invalid input (bad path, flags, or HTTP `400`/`401`/`403`/`413`) |
| `3` | `INCONCLUSIVE`, missing origin/engine, offline cache miss, auth or network error |
| `4` | Internal error |

Always report the exact exit code, verdict (`PASS`, `REJECT`, `INCONCLUSIVE`, or `check not run`), and the `brik64 version --json` output.

## Bundled MCP server (`brik64 mcp` / `brik64-logic-mcp`)

Strictly read-only stdio JSON-RPC 2.0 server. Never writes files to disk; suppresses banners, ANSI color, and passive notices so `stdout` carries only newline-delimited JSON-RPC messages.

```bash
brik64 mcp [--ref <tag|sha>] [--offline] [--source <dir>]
brik64-logic-mcp [--ref <tag|sha>] [--offline] [--source <dir>]
```

| Flag | Environment variable | Behavior |
|---|---|---|
| `--ref <tag\|sha>` | `BRIK64_LOGIC_REF` | Pinned `brik64/brik64-logic` ref (CLI default `bc57c0e9cf9749bf4d3f3bcc59dacd425748e485`; prefer explicit recorded ref or `--source`). |
| `--offline` | — | Serve strictly from local cache; fail on cache miss. |
| `--source <dir>` | `BRIK64_LOGIC_SOURCE` | Read directly from a local `brik64-logic` checkout (no network or GitHub token required). |
| `--help`, `-h` | — | Print help text and exit `0`. |

Implemented tools (only these four): `search_logics`, `list_area`, `get_logic`, `import_logic`.

Conceptual wish-list items listed on `https://docs.brik64.tech/integrations/mcp.md` (CLI command contract, PCD authoring rules, monomer vocabulary guidance, EVA composition rules, managed-section markers, update policy, evidence status vocabulary) are **not implemented** in the BRIK64 CLI v0.1 (**DESCONOCIDO**).

## Public documentation links

- Install: https://docs.brik64.tech/cli-v01/install.md
- Updates: https://docs.brik64.tech/cli-v01/updates.md
- Commands: https://docs.brik64.tech/cli-v01/commands.md
- Exit codes: https://docs.brik64.tech/cli-v01/exit-codes.md
- Logic library: https://docs.brik64.tech/cli-v01/logic-library.md
- CLI v0.1 MCP: https://docs.brik64.tech/cli-v01/mcp.md
- Conceptual MCP overview: https://docs.brik64.tech/integrations/mcp.md
- Current availability: https://docs.brik64.tech/current-availability.md
