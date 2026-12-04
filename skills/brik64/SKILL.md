---
name: brik64
version: 0.1.4
description: General BRIK64 system skill covering BRIK64 CLI v0.1.4 installation, hosted check, read-only logic validation with a Logic Blueprint report (validate), project audit (init, blueprint, audit), docs.brik64.tech, .pcd authoring, monomer selection, conceptual Polymer/EVA composition, the brik64/brik64-logic catalog, and the read-only brik64 mcp server. Use for any BRIK64 CLI, PCD, logic library, audit, or MCP task.
---

# BRIK64 General Skill (BRIK64 CLI v0.1.4)

This is the core skill for BRIK64. Discipline skills (`brik64-science`, `brik64-code`, `brik64-finance`, `brik64-engineering`) defer to this skill for CLI, documentation, PCD, monomer, composition, validation, logic-library, and MCP fundamentals.

## Scope and honesty rules

BRIK64 CLI v0.1.4 commands (no others):

1. `brik64 check <file.pcd> [--json] [--map <dir>] [--no-map] [--quiet] [--endpoint <url>]`
2. `brik64 validate <case.pcd> --expect <int> [--json]` / `brik64 validate --suite <suite.json> --lang es|en [--out brik64-validation] [--root <dir>] [--json] [--force]`
3. `brik64 init [--profile startup|enterprise] [--structure modular|flat] [--force] [--json]`
4. `brik64 audit [path] [--out .brik/audit] [--json] [--endpoint <url>] [--no-map] [--fail-on reject|inconclusive]`
5. `brik64 blueprint [path] [--out brik64-blueprint] [--mermaid] [--json]`
6. `brik64 logic <list|show|search|import|pull|cache|verify|update>`
7. `brik64 mcp [--ref <tag|sha>] [--offline] [--source <dir>]` (binary `brik64-logic-mcp` accepts the same flags)
8. `brik64 telemetry <status|off|on|explain>`
9. `brik64 update` / `brik64 self-update` `[--check] [--dry-run] [--no-update-check] [--json]`
10. `brik64 version [--json]` / `brik64 --version`
11. `brik64 help [command]`

Global flags: `--json`, `--quiet` / `-q`, `--no-banner`, `--no-color` (also `NO_COLOR`), `--no-update-check`, `--version` / `-v`, `--help` / `-h`.

Only use commands listed by `brik64 help`. `--engine` and `BRIK64_ENGINE` were removed and exit 2.

Do not invent CLI commands, flags, MCP tools, monomer names, or logic IDs. If an item is not in `brik64 help` or the pinned `brik64-logic` catalog, write **DESCONOCIDO** or **PLANNED** and stop.

Before any hosted check or audit, run `brik64 version --json`. Stop and ask for a key only if `engine.key_source` is `none`; otherwise continue. Never invent or simulate a `PASS`. Only the hosted engine produces verdicts. Always report the exact exit code and verdict.

A `PASS` is not a proof or compliance guarantee. Public checks report `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`

Not in BRIK64 CLI v0.1.4: hosted collaboration, paid entitlements, and hosted MCP. The check engine is hosted. Telemetry defaults to a stub transport with no endpoint configured.

## 1. Install, key, and update

Linux/macOS:

```bash
curl -fsSL https://dl.brik64.tech/install.sh | bash
```

Windows:

```powershell
irm https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1 | iex
```

```bash
brik64 version --json
brik64 help
```

`brik64 --version` prints `brik64 0.1.4 (engine: hosted https://check.brik64.tech) key: built-in (v0.1.4)` (or `key: set` / `key: missing`). `brik64 version --json` reports the installed version, `engine.kind` `"hosted"`, `origin`, `engine.key_configured`, and `engine.key_source` (`env` | `config` | `builtin` | `none`). When the built-in key is active, `engine.builtin_key` reports the built-in key id.

Official v0.1.4 builds embed that built-in key, so `check` and `audit` work on `https://check.brik64.tech` with no setup. The built-in key is sent only to that origin and is never printed. `BRIK64_CHECK_KEY`, or `key_env` / `invite_key` in `.brik/check-client.json`, overrides it. Request your own key at brik64.tech/contact?intent=access or contact@brik64.tech (https://brik64.tech/contact?intent=access). A configured key is a Bearer token and is never printed.

```bash
export BRIK64_CHECK_KEY=<key>
```

Stop and ask for a key only if `engine.key_source` is `none`; otherwise continue. If the built-in key is rejected, the CLI exits `2` with `CHK_KEY_INVALID`: "The built-in v0.1.4 key was rejected. It has probably been revoked." Run `brik64 update`, see https://brik64.tech/cli, or export `BRIK64_CHECK_KEY`.

Default origin is `https://check.brik64.tech`. Override with `--endpoint <url>` or `BRIK64_CHECK_ORIGIN`. An origin in `.brik/check-client.json` is used when those are unset. Loopback origins (`127.0.0.1`, `localhost`, `::1`) are for the local contract stub and may run without a key. This client does not evaluate rules and does not generate code.

`brik64 update` and `brik64 self-update` check for a newer CLI release and verify SHA-256 before applying. Flags: `--check`, `--dry-run`, `--no-update-check`, `--json`. Disable with `--no-update-check`, `BRIK64_NO_UPDATE=1`, or `update_check: false` in `config.json`. Exit codes: `0` up to date / checked / dry-run ok, `1` integrity failure, `2` usage error, `3` network/auth error, `4` internal. Official signed release builds are published on GitHub Releases (https://github.com/brik64/brik64#readme) and install with `install.sh` / `install.ps1`. They include a built-in key, so `brik64 check` and `brik64 audit` work out of the box. There is no public npm package.

Docs and source: [https://docs.brik64.tech](https://docs.brik64.tech) · [brik64/brik64](https://github.com/brik64/brik64#readme). Flag detail: [references/cli-and-mcp.md](references/cli-and-mcp.md).

## 2. Validate logic against an approved rule (`brik64 validate`)

Use this when the user asks to check whether their code does what a business rule says, and wants a report (Logic Blueprint). It is read-only for the user's code.

1. **Read only.** Read the relevant source. Never edit, stage, fix, generate into, or execute the user's source tree, even when a discrepancy is obvious.
2. **Independent rule.** Find a business rule or expected cases approved independently of the implementation (policy, ticket, spec, owner statement). Record its ID, exact text and origin. If there is none, the cases have no expected value and the result is INCONCLUSIVE `expected_result_required`. Never copy the code's current behaviour into expected results.
3. **Extract what the code does.** Identify the decision, its input domain and boundaries, every branch and output, with exact `file:line` references. Write a closed integer PCD template of the **current** behaviour, not the desired one. If a section cannot be translated faithfully, mark it unsupported and stop rather than invent it.
4. **Write the suite** (`brik64.validation_suite` v1, format in https://docs.brik64.tech/cli-v01/validate.md): `sources` (relative paths, optional `sha256`), `rule`, `outcomes`, `actual.template` with `__INPUT__` placeholders and `source_lines`, optional `proposal` (template + `changes`), `cases` with one concrete input set and the rule's expected integer each, and `findings`. Cover boundaries (limit, limit ± 1) and values outside 0–255 (for example 257 and -255).
5. **Run** `brik64 validate --suite brik64/suite.json --lang <user language es|en> --json`. Use the user's language; the CLI never guesses it. Report the exact exit code and verdict counts. HTTP 429 is retried by the CLI; report any case still INCONCLUSIVE.
6. **Report** from the generated files in `brik64-validation/`: `BLUEPRINT.md` (human report), `blueprint.json` (source of truth, schema 2.2.0), `logic-current.mmd` (failures red, inconclusive amber), `logic-proposed.mmd` (green only for covered cases that passed), `handoff.json`, `receipts.json`. Quote counterexamples as case ID, inputs, expected vs observed. Confirm `source_unchanged: true`.
7. **Hand-off.** A proposal is never applied by the audit step. A separate step may change the code only after the user approves; then re-extract from the changed code and re-run the same suite.

Closed PCD grammar per case: lower-case `let` / `if` / `else`, upper-case `PC` / `OUTPUT`, every condition in parentheses (`if (amount <= 1000) { OUTPUT 1; } else { OUTPUT 0; }`), every `if` has an `else`, comparisons `<= >= < > == !=` on signed 64-bit integers, nesting allowed, at most 4 KiB per case. No loops, calls, strings, floats or I/O; those return INCONCLUSIVE `unsupported_pcd_scope`.

```pcd
PC refund { let amount = __AMOUNT__; if (amount <= 1001) { OUTPUT 1; } else { OUTPUT 0; } }
```

Verdicts: `PASS` (observed equals expected), `REJECT` (observed differs), `INCONCLUSIVE` (missing rule, unsupported construct, invalid PCD, or service unavailable). Exit codes: `0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport. Same key as `check` (built-in key or `BRIK64_CHECK_KEY`, same daily and per-minute quotas).

Bounds to state in every report: a PASS covers only the audited cases of the translated circuit, not exhaustive correctness of the original project; it is not an external or regulatory endorsement. No executable code is exported.

## 3. Audit a project

This is the workflow for "audit your project's code with BRIK64".

1. `brik64 version --json`. Stop and ask for a key only if `engine.key_source` is `none`; otherwise continue.
2. `brik64 init` once per repo. It does not call the network. It writes `.brik/config.json`, `.brik/pcd/README.md`, and `.brik/.gitignore`, and leaves an existing `.brik/check-client.json` in place. Default `--profile` is `startup`. Default `--structure` is `modular`. Replacing an existing `.brik/config.json` requires `--force` (otherwise exit `1`).
3. `brik64 blueprint . --mermaid --json`. Local only: no network, no `BRIK64_CHECK_KEY`, no upload. Read `brik64-blueprint/operation-coverage.json` for decision candidates. `mode` is `pcd_ready` when at least one `.pcd` exists, otherwise `inspection_draft`.
4. For each bounded decision candidate (gates, limits, pricing, eligibility, retries), author a `.pcd` in `.brik/pcd/` following [references/pcd-monomers-polymers.md](references/pcd-monomers-polymers.md), or import a catalog logic with `brik64 logic search` / `brik64 logic import --dest .brik/pcd`. End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted engine returns REJECT `pcd_missing_output` (CLI v0.1.4).
5. `brik64 audit . --json`. Sends each `.pcd` to the hosted engine. Read `.brik/audit/audit-report.json` and `.brik/audit/BRIK64_AUDIT_REPORT.md`.
6. Report a table: file, verdict, exit code, `request_id`; plus mode (`checked` or `inspection_draft`).

Source code is never uploaded. Only `.pcd` files are sent.

`brik64 audit` exit codes: `0` all PASS (or nothing to check), `1` any REJECT, `2` usage/missing or rejected key (`CHK_KEY_REQUIRED` / `CHK_KEY_INVALID`), `3` any INCONCLUSIVE, `5` transport. A missing key (`engine.key_source` is `none`) on a non-loopback origin exits `2` with `CHK_KEY_REQUIRED` ("BRIK64_CHECK_KEY is not set.") and does not walk the tree. HTTP 401 and 403 exit `2` with `CHK_KEY_INVALID`. Default policy exits `1` on REJECT and `3` on INCONCLUSIVE. `--fail-on reject` exits `0` when the only verdicts are INCONCLUSIVE. `--fail-on inconclusive` keeps exit `3` for those verdicts.

Never invent a `PASS`.

## 4. Consult documentation

- https://docs.brik64.tech
- https://docs.brik64.tech/llms.txt
- https://docs.brik64.tech/llms-full.txt
- https://docs.brik64.tech/cli-v01/commands.md
- https://docs.brik64.tech/cli-v01/validate.md
- https://docs.brik64.tech/current-availability.md

Only use commands listed by `brik64 help`.

## 5. Logic library (`brik64 logic`)

Subcommands: `list [node-id]`, `show <logic-id>`, `search <query>`, `import <logic-id>`, `pull <logic-id>` (alias of `import`), `cache <status|path|clear>`, `verify <file.pcd|logic-id>`, `update`.

Common flags: `--ref <tag|sha>` (default `bc57c0e`), `--offline`, `--source <dir>`, `--json`, `--help` / `-h`.

Search flags: `--area <node-id>`, `--domain <domain>`, `--status <VALIDATED|DRAFT|PLANNED>`, `--limit <n>`.

Import / pull flags: `--dest <dir>` (default `.`), `--check`, `--dry-run`, `--force` / `--yes`.

Cache / verify / update flags: `--all` (`cache path` or `cache clear` across refs), `--dry-run` (`cache clear` or `update`), `--id <logic-id>` when verifying a local `.pcd`.

Exit codes: `0` success, `1` not found / planned / digest mismatch, `2` usage error, `3` offline / auth / fetch error, `4` internal.

Do not assume the CLI default `--ref` `bc57c0e` matches `brik64-logic` `main` `af2a36be` (`af2a36be02bbc924b18b9ccdb0e4f1f2eaa02703`, 2026-11-29). Prefer `--source <dir>` or an explicit recorded `--ref`. Catalog: [brik64/brik64-logic](https://github.com/brik64/brik64-logic#readme).

```bash
brik64 logic list --ref <recorded-ref>
brik64 logic search <query> --area <node-id> --status VALIDATED --ref <recorded-ref>
brik64 logic show <logic-id> --ref <recorded-ref> --json
brik64 logic import <logic-id> --dest .brik/pcd --ref <recorded-ref> --json
brik64 logic verify ./logics/<file>.pcd --id <logic-id> --ref <recorded-ref> --json
brik64 logic cache status
brik64 logic update --dry-run
```

## 6. Check one `.pcd` (`brik64 check`)

```bash
brik64 check path/to/file.pcd --json
```

Flags: `--json`, `--map <dir>`, `--no-map`, `--quiet`, `--endpoint <url>`.

Exit codes: `0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport.

Always report the exact exit code and verdict. Never invent or simulate a `PASS`.

## 7. Write `.pcd`, select monomers, and reason about Polymers

- **PCD authoring:** Write `.pcd` files manually (`PC <name>`, explicit `fn ...`, fail-closed branches returning defined values, no hidden external state). End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted engine returns REJECT `pcd_missing_output` (CLI v0.1.4). For a project audit, put them in `.brik/pcd/`. Only use commands listed by `brik64 help`. Use standard arithmetic operators (`+`, `-`, `*`) in checkable `.pcd` files. Verified closed circuits:

```pcd
PC order_risk {
    fn evaluate(amount, limit) {
        if (amount <= 0) {
            return 0;
        }

        if (limit <= 0) {
            return 0;
        }

        if (amount > limit) {
            return 0;
        }

        return 1;
    }

    OUTPUT (evaluate(50, 100));
}
```

```pcd
PC add_gate {
    fn add_gate(a, b) {
        return a + b;
    }

    OUTPUT (add_gate(10, 20));
}
```

- **Monomers (core-first):** Monomer identifiers such as `MC_00.ADD8` are catalog names; the hosted engine does not execute direct monomer calls yet and returns REJECT `pcd_unsupported_construct`, so use standard arithmetic operators in checkable `.pcd` files. **DESCONOCIDO:** The complete 128-name monomer catalog is not published on public docs (2026-11-29). Never invent `MC_05` or other identifiers.
- **Polymer composition (conceptual):** There is no polymerize command. `brik64 blueprint` only writes a local repository blueprint. Reason conceptually with `Monomer -> PCD Blueprint -> Polymer -> Application/System topology` and EVA (sequential, conditional, parallel) while checking individual `.pcd` files.

This public theory comes from **Digital Circuitality**, published on [Academia.edu](https://ub.academia.edu/CarlosPerez) and on Zenodo:

- [Digital Circuitality I: The Post-Debt Paradigm](https://doi.org/10.5281/zenodo.17448329)
- [Digital Circuitality II: A Thermodynamic Framework for Computational Systems](https://doi.org/10.5281/zenodo.17448474)
- [Digital Circuitality III: The Circuit of Coherence](https://doi.org/10.5281/zenodo.17448562)
- [Digital Circuitality IV: The EVA Algebra](https://doi.org/10.5281/zenodo.17448596)

See [references/pcd-monomers-polymers.md](references/pcd-monomers-polymers.md).

## 8. MCP (`brik64 mcp`)

Read-only JSON-RPC 2.0 MCP server over newline-delimited stdio. Tools (only these four): `search_logics`, `list_area`, `get_logic`, `import_logic` (never writes to disk).

```bash
brik64 mcp [--ref <tag|sha>] [--offline] [--source <dir>]
```

`--ref` default `bc57c0e` (`BRIK64_LOGIC_REF`). `--source` reads a local checkout (`BRIK64_LOGIC_SOURCE`). The wish-list in `https://docs.brik64.tech/integrations/mcp.md` is not implemented (**DESCONOCIDO**).

## 9. Telemetry (`brik64 telemetry`)

Subcommands: `status`, `off`, `on`, `explain`. Flags: `--json`, `--help` / `-h`.

Default policy: opt-out with a first-run TTY notice (stub transport in v0.1; no endpoint configured). In CI or non-TTY runs, nothing is sent unless that notice was already shown on a TTY. `DO_NOT_TRACK=1` or `BRIK64_TELEMETRY=0` disables telemetry immediately. `BRIK64_TELEMETRY_ENDPOINT` is optional and unset by default (stub, zero outbound traffic).

Exit codes: `0` success, `2` usage error, `4` internal error.

## 10. Discipline skills

- `brik64-science` — laboratory logics and the reproducible-research package.
- `brik64-code` — data-structure logics. Repository audits use **Audit a project** above.
- `brik64-finance` — `29 PLANNED` finance slots, no `.pcd` yet.
- `brik64-engineering` — empty `engineering` node as of 2026-11-29.
