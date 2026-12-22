# BRIK64 CLI reference (v0.2.0)

Companion reference for `skills/brik64/SKILL.md`. Command lines and flags match `brik64 help`.

## Generate from a reviewed circuit

`brik64 generate <file.pcd> --target python|rust --expect <safe-integer> --sha256 <hex> --out <new-directory> --json`

Choose one target. Verify the input digest independently. This offline operation emits source only on PASS. Preserve the tests and `provenance.json`. A match covers the supplied case only. Never commit or publish a delivery without authorization.

## Compare an extraction with Workspace

Use `brik64 extract <root> --out <new-directory> --json` on a supported profile. Inspect skipped cases and keep the output private. Source traces can contain code. Preserve the exact bytes of `eva-library.json` alongside the generated PCDs. The library digest binds the circuit to its definitions.

After operator approval, repeat with `--validate` and a fresh output directory. In Workspace, open the same revision and select **Validate**. Match receipts by case ID, expected integer and PCD hash within that revision. In Meter Map, `normal_known_route` and `missing_route_flag_reject` share a circuit but expect 940 and 0 respectively. Preserve both results. **Run the logic** repeats checks until stopped. Ask before starting repeated requests and use **Stop** when finished. A case verdict does not establish an execution trace for each monomer.

## Install, key, and update

For the CLI distribution, download `SHA256SUMS.txt`, its `.sigstore.json` bundle and your archive from the same release. For v0.2.0 verify the manifest first, then compare the downloaded archive with its exact entry.

```bash
cosign verify-blob --bundle SHA256SUMS.txt.sigstore.json --certificate-oidc-issuer https://token.actions.githubusercontent.com --certificate-identity 'https://github.com/brik64/brik64/.github/workflows/sign-v020.yml@refs/heads/release/020-updates' --certificate-github-workflow-sha db2e61e9f033106c7bcf9b5e98bb2d369b501a6b SHA256SUMS.txt
```

Local Blueprint integrity files are separate from release signatures.

Ask for permission before installation, enabling MCP or sending any cases for validation.

Linux/macOS:

```bash
curl -fsSL https://dl.brik64.tech/install.sh | bash
```

Windows:

```powershell
irm https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1 | iex
```

Requires Node.js 24 or newer. The installer verifies SHA-256 against `SHA256SUMS.txt` and does not verify the Sigstore signature. There is no public npm package. Verify with `brik64 version --json`. Continue only when `version` is `0.2.0` or newer per the release manifest and `engine.key_source` is not `none`. Official builds embed a built-in key for hosted validation (per-key daily and per-minute quotas) on `https://check.brik64.tech`. `engine.builtin_key` reports the built-in key id. The built-in key is sent only to that origin and is never printed. `BRIK64_CHECK_KEY` (or `key_env` / `invite_key` in `.brik/check-client.json`) overrides it. Request a personal key at contact@brik64.tech (https://brik64.tech/contact?intent=access).

```bash
export BRIK64_CHECK_KEY=<key>
```

Stop and report `version` and `engine.key_source` unless `version` is `0.2.0` or newer per the release manifest and `engine.key_source` is not `none`. If the built-in key is rejected, the CLI exits `2` with `CHK_KEY_INVALID`: "The built-in key was rejected. It may have been revoked." Run `brik64 update`, see https://brik64.tech/cli, or export `BRIK64_CHECK_KEY`.

Default origin is `https://check.brik64.tech`. Override with `--endpoint <url>` or `BRIK64_CHECK_ORIGIN`. An origin in `.brik/check-client.json` is used when those are unset. A configured key is a Bearer token and is never printed.

`--engine` and `BRIK64_ENGINE` were removed and exit 2.

```text
brik64 update [--check] [--dry-run] [--no-update-check] [--json]
brik64 self-update [--check] [--dry-run] [--no-update-check] [--json]
```

`self-update` is an alias of `update`. Use the official installer to apply a release; the installer verifies SHA-256. Disable with `--no-update-check`, `BRIK64_NO_UPDATE=1`, or `update_check: false` in `config.json`. Exit codes: `0` up to date / checked / dry-run ok, `1` integrity failure, `2` usage error, `3` network/auth error, `4` internal. Today `@brik64/cli` is installed from `install.sh` / `install.ps1`. There is no public npm package. Signed release binaries are available on [GitHub](https://github.com/brik64/brik64/releases/latest). Official builds include a built-in key, so `brik64 validate`, `brik64 check`, and `brik64 audit` can run on the default origin, with per-key daily and per-minute quotas.

Source: [brik64/brik64](https://github.com/brik64/brik64#readme). Docs: [https://docs.brik64.tech](https://docs.brik64.tech).

## Commands

`validate` is on this list. It is the project-audit command: **Audit a project (validate-first)** in [SKILL.md](../SKILL.md). `blueprint` is local inventory only. `audit` and `check` are the legacy structural diagnostic (rules R1-R9). A check or audit PASS is never a validation PASS. Neither replaces the validate report.

```text
brik64 <command> [args] [flags]

check <file.pcd>       Check a PCD file on the hosted engine
validate <case.pcd>|--suite  Validate logic against an independent expectation (hosted)
init                   Create the local .brik project layout
audit [path]           Check every .pcd file on the hosted engine
blueprint [path]       Write a local blueprint of the repository
logic <subcommand>     Browse, search, import, and verify brik64-logic records
mcp                    Start stdio MCP or invoke Workspace tools
telemetry <subcommand> Show or change anonymous telemetry
update                 Check for a newer CLI release (self-update is an alias)
version                Show the CLI version and hosted engine
help [command]         Show help for a command
```

Global flags: `--json`, `--quiet` / `-q`, `--no-banner`, `--no-color` (honors `NO_COLOR`), `--no-update-check`, `--version` / `-v`, `--help` / `-h`.

Only use commands listed by `brik64 help`. If a command is absent from `brik64 help`, do not run it.

## `check`

```text
check <file.pcd> [--json] [--map <dir>] [--no-map] [--quiet] [--endpoint <url>]
```

Hosted engine. Default origin `https://check.brik64.tech`. Official builds include a built-in key for that origin. Stop unless `version` is `0.2.0` or newer per the release manifest and `engine.key_source` is not `none`. Loopback origins (`127.0.0.1`, `localhost`, `::1`) are for the local contract stub and may run without a key. This client does not evaluate rules and does not generate code.

Exit codes: `0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport.

```bash
brik64 check order_gate.pcd --json
```

## `validate`

```text
validate <case.pcd> --expect <int> [--json] [--endpoint <url>]
validate --suite <suite.json> [--out <dir>] [--lang en] [--root <dir>] [--json] [--force]
```

Hosted, same key and quotas as `check`. One case (at most 4 KiB) plus one expected integer from an approved rule. A decision that fits the grammar is a closed integer PCD. An unsupported decision (loops, floats, strings, calls, I/O) keeps that expected integer and the literal construct; the CLI returns INCONCLUSIVE `unsupported_pcd_scope` (a loop may return `invalid_pcd`). Report it under 'Unsupported (not translated)', distinct from 'No approved rule' and from REJECT. Do not rewrite it into a simplified PCD and call it validated. A translation (for example floats to integer cents) is labeled 'Unverified translation'. No expectation means INCONCLUSIVE `expected_result_required`. The CLI re-verifies each receipt (PCD SHA-256, expected value) and never upgrades a result to PASS. Procedure: **Audit a project (validate-first)** in [SKILL.md](../SKILL.md).

Suite mode also renders the technical Markdown, JSON, Mermaid, and integrity files listed in the [quickstart](#blueprint-quickstart). It writes `BLUEPRINT.md`, `blueprint.json` (schema 2.2.0, BCP 47 `locale`), `logic-current.mmd`, `logic-proposed.mmd`, `handoff.json`, `receipts.json` and `cases/*.pcd` to `--out` (default `brik64-validation`). The v0.2.0 CLI writes Blueprint artifacts in English. Use `--lang en` for explicit export; the language of the chat can be different. Listed sources are hashed before and after (`source_unchanged`); a stale `sources[].sha256` stops the run. `--out` must not contain audited sources; a non-empty `--out` needs `--force`.

Exit codes: `0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport.

```bash
brik64 validate refund_1001.pcd --expect 0 --json
brik64 validate --suite brik64/refund-suite.json --lang en
```

## `init`

```text
init [--profile startup|enterprise] [--structure modular|flat] [--force] [--json]
```

Local only. Does not call the network. Writes `.brik/config.json`, `.brik/pcd/README.md`, and `.brik/.gitignore`. Leaves an existing `.brik/check-client.json` in place. Refuses to replace an existing `.brik/config.json` unless `--force` (exit `1`). Default profile `startup`. Default structure `modular`.

```bash
brik64 init
brik64 init --profile enterprise --structure flat --force
```

## `blueprint`

```text
blueprint [path] [--out brik64-blueprint] [--mermaid] [--json] [--repo <GitHub URL>]
```

Walks a repository on disk. Does not call the network, does not read `BRIK64_CHECK_KEY`, and does not upload source. Default path is `.`. Default output directory is `brik64-blueprint`.

Writes `BRIK64_BLUEPRINT_PLAN.md`, `blueprint-report.json`, `operation-coverage.json`, and `pcd-inventory.csv`. `--mermaid` also writes `architecture-map.mmd`. `mode` is `pcd_ready` when at least one `.pcd` file is found, otherwise `inspection_draft`.

```bash
brik64 blueprint . --mermaid
brik64 blueprint . --out brik64-blueprint --json
```

### Blueprint quickstart

With CLI v0.2.0, run this from the repository root:

```bash
brik64 blueprint . --mermaid --out brik64-blueprint
```

Open `BLUEPRINT-TECHNICAL.md` for the Markdown with embedded Mermaid. Agents can read `blueprint-technical.json`; `architecture-map.mmd` holds the standalone architecture map.

The directory includes `SHA256SUMS`, `SHA256SUMS.ed25519`, and `signer-public.pem`. The signature covers the package contents using a per-package key; it does not attest to an auditor's identity or to the correctness of the project's logic.

For a verdict, prepare a suite of bounded PCD cases with independent expected results and run the distinct hosted command: `brik64 validate --suite brik64/refund-suite.json --lang en --out brik64-validation`. It validates those cases, not the entire source repository. Use a new output directory after a fix to retain both revisions.

## `audit`

```text
audit [path] [--out .brik/audit] [--json] [--endpoint <url>] [--no-map] [--fail-on reject|inconclusive]
```

Checks every `.pcd` file through the hosted engine. Default origin `https://check.brik64.tech`. Source code is never uploaded. Only `.pcd` files are sent.

A missing key (`engine.key_source` is `none`) on a non-loopback origin exits `2` with `CHK_KEY_REQUIRED` and does not walk the tree: "BRIK64_CHECK_KEY is not set." Export `BRIK64_CHECK_KEY=<your key>` (request one at brik64.tech/contact?intent=access or contact@brik64.tech; details at brik64.tech/cli) or set `key_env` / `invite_key` in `.brik/check-client.json`. Official builds include a built-in key for https://check.brik64.tech. HTTP 401 and 403 exit `2` with `CHK_KEY_INVALID`.

Writes `<out>/blueprint/`, `<out>/audit-report.json`, and `<out>/BRIK64_AUDIT_REPORT.md` (default `.brik/audit/audit-report.json` and `.brik/audit/BRIK64_AUDIT_REPORT.md`).

Exit codes: `0` PASS (or nothing to check), `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `5` transport. Default policy exits `1` on REJECT and `3` on INCONCLUSIVE. `--fail-on reject` exits `0` when the only verdicts are INCONCLUSIVE. `--fail-on inconclusive` keeps exit `3` for those verdicts.

```bash
brik64 audit . --json
```

Project workflow: [SKILL.md](../SKILL.md) section **Audit a project (validate-first)**. This `audit` command is the legacy structural diagnostic and does not replace that report.

## `version`

```text
brik64 version [--json]
brik64 --version
```

Prints the installed `@brik64/cli` version. Use `brik64 version --json` to check the exact installed version and key source. `--json` includes `engine.kind` `"hosted"`, `origin`, `engine.key_configured`, and `engine.key_source` (`env` | `config` | `builtin` | `none`). When the built-in key is active, `engine.builtin_key` reports the built-in key id. Decorative output is omitted when stdout is not a TTY. Stop unless `version` is `0.2.0` or newer per the release manifest and `engine.key_source` is not `none`.

## `logic`

```text
brik64 logic <subcommand> [args] [flags]

list [node-id]
show <logic-id>
search <query>
import <logic-id>
pull <logic-id>              alias of import
cache <status|path|clear>
verify <file.pcd|logic-id>
update
```

Common flags: `--ref <tag|sha>` (default `bc57c0e`), `--offline`, `--source <dir>`, `--json`, `--help` / `-h`.

Search flags: `--area <node-id>`, `--domain <domain>`, `--status <status>` (`VALIDATED`, `DRAFT`, or `PLANNED`), `--limit <n>`.

Import / pull flags: `--dest <dir>` (default `.`), `--check`, `--dry-run`, `--force` / `--yes`.

Cache / verify / update flags: `--all`, `--dry-run`, `--id <logic-id>`.

Exit codes: `0` success, `1` not found / planned / digest mismatch, `2` usage error, `3` offline / auth / fetch error, `4` internal.

`brik64-logic` `main` on 2026-11-29 is `af2a36be` (`af2a36be02bbc924b18b9ccdb0e4f1f2eaa02703`). Do not assume it equals the CLI default `--ref`. Catalog: [brik64/brik64-logic](https://github.com/brik64/brik64-logic#readme).

```bash
brik64 logic list
brik64 logic search mass --area science/laboratory --json
brik64 logic pull science/laboratory/tare_net --dest ./logics
brik64 logic verify ./logics/tare_net.pcd --id science/laboratory/tare_net
brik64 logic cache status
brik64 logic cache clear --dry-run
brik64 logic update --dry-run
```

`brik64 logic update` refreshes cached catalog metadata for the pinned ref. It does not update the CLI.

## `mcp`

```text
brik64 mcp [--ref <tag|sha>] [--offline] [--source <dir>]
brik64-logic-mcp [--ref <tag|sha>] [--offline] [--source <dir>]
```

Run `brik64 mcp --help` and inspect tools before use. Local stdio tools include `run_logic`, `generate_code`, `run_byte_logic`, `search_logics`, `list_area`, `get_logic` and `import_logic`. An observation without an independent expectation is not a verdict. Byte observations are diagnostic only. Local generation requires a supported PCD, matching SHA-256, expected integer and target. Save returned files only with permission.

| Flag | Environment | Behavior |
|---|---|---|
| `--ref <tag\|sha>` | `BRIK64_LOGIC_REF` | Pinned ref. Default `bc57c0e`. |
| `--offline` | — | Serve from local cache; fail if missing. |
| `--source <dir>` | `BRIK64_LOGIC_SOURCE` | Read a local `brik64-logic` directory. |
| `--help`, `-h` | — | Help, exit `0`. |

For Workspace, use `brik64 mcp --workspace logic_cases` with a project-scoped `BRIK64_MCP_KEY`. Never print keys. Discover `code_targets` before `generate_code`. Pass exact tool arguments via stdin. Workspace generation is limited to eligible Python cases.

## `telemetry`

```text
brik64 telemetry <status|off|on|explain> [--json]
```

Default policy: opt-out with a first-run TTY notice (stub transport in v0.1; no endpoint configured). In CI or non-TTY runs, nothing is sent unless that notice was already shown on a TTY.

`DO_NOT_TRACK=1` or `BRIK64_TELEMETRY=0` disables telemetry immediately. `BRIK64_TELEMETRY_ENDPOINT=<https-url>` is optional and unset by default (stub, zero outbound traffic).

Exit codes: `0` success, `2` usage error, `4` internal error.

```bash
brik64 telemetry status
brik64 telemetry status --json
brik64 telemetry off
brik64 telemetry explain
```

## Documentation links

- Docs: https://docs.brik64.tech
- Install: https://docs.brik64.tech/cli-v01/install.md
- Updates: https://docs.brik64.tech/cli-v01/updates.md
- Commands: https://docs.brik64.tech/cli-v01/commands.md
- Exit codes: https://docs.brik64.tech/cli-v01/exit-codes.md
- Logic library: https://docs.brik64.tech/cli-v01/logic-library.md
- MCP: https://docs.brik64.tech/cli-v01/mcp.md
- CLI repo: https://github.com/brik64/brik64#readme
- Logic repo: https://github.com/brik64/brik64-logic#readme
- Skills repo: https://github.com/brik64/skills#readme
