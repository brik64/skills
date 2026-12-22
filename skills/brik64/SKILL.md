---
name: brik64
version: 0.2.0
description: General BRIK64 system skill for BRIK64 CLI v0.2.0. "Audit my project with brik64.tech" and "Audita mi proyecto con brik64.tech" start Audit a project (validate-first). Also covers install, hosted check, inventory (init, blueprint), legacy diagnostic (audit), docs.brik64.tech, .pcd authoring, monomers, Polymer/EVA, the brik64-logic catalog, and the BRIK64 MCP tools.
---

# BRIK64 General Skill (BRIK64 CLI v0.2.0)

For “Audit my code with brik64.tech”, read https://brik64.tech/agents/audit.md and compare `brik64 version --json` with https://brik64.tech/downloads/manifest.json. CLI v0.1.9 and earlier are deprecated. Ask before installing or upgrading the CLI and matching skills. Offer free Workspace signup or login for visual review. Ask separately before enabling MCP, sending cases, importing source, running repeated checks or writing files. A local review can proceed without an account.

This is the core skill for BRIK64. Discipline skills (`brik64-science`, `brik64-code`, `brik64-finance`, `brik64-engineering`) defer to this skill for CLI, documentation, PCD, monomer, composition, validation, logic-library, and MCP fundamentals.

Project-audit triggers: `Audit my project with brik64.tech` and `Audita mi proyecto con brik64.tech`. Also accept `Audit my code with brik64.tech` and `Audita mi código con brik64.tech`. Follow **Audit a project (validate-first)**. Do not start that request with `brik64 init`, `brik64 blueprint`, `brik64 audit`, or `brik64 check`.

## Operator approval and Workspace

Start with [the audit guide](https://brik64.tech/agents/audit.md) for “Audit my code with brik64.tech”. Check the installed version and ask before installing or upgrading the CLI and skills. Ask separately about a free [Workspace](https://workspace.brik64.tech/signup) or [sign-in](https://workspace.brik64.tech/login). The operator handles identity, passwords, OAuth and terms. Never request secrets in chat.

With approval, run `brik64 login` and let the operator confirm the device. Use `brik64 account status --json` to list projects privately. `brik64 logout` revokes the session. Login does not transfer files. Confirm the repository, revision and destination before import. Ask before enabling MCP or transmitting cases to hosted validation. If declined, keep work local and report which checks remain unverified.

Use `brik64 extract <root> --out <new-directory>` on a supported source profile. Inspect skipped files and compare the emitted decisions against independent expectations. For visual review use the authenticated Workspace project. Keep `eva-library.json`, the `.pcd` files, `logic.mmd` and `report.json` together. Match the source revision, case ID, expected value, PCD hash and library digest before comparing verdicts. A single circuit can have different expectations. Never merge its receipts by hash alone. WebMCP tools are optional and limited to the open project. CLI v0.2.0 produces no new PDFs.

## Scope and honesty rules

BRIK64 CLI command surface:

1. `brik64 check <file.pcd> [--json] [--map <dir>] [--no-map] [--quiet] [--endpoint <url>]`
2. `brik64 validate <case.pcd> --expect <int> [--json] [--endpoint <url>]` / `brik64 validate --suite <suite.json> --lang en [--out brik64-validation] [--root <dir>] [--json] [--force]`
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

Before `brik64 validate`, `brik64 check`, or `brik64 audit`, run `brik64 version --json`. Stop and report `version` and `engine.key_source` unless `version` is `0.2.0` or newer per the release manifest and `engine.key_source` is not `none`. Never invent or simulate a `PASS`. Only the hosted service produces verdicts. Always report the exact exit code and verdict.

A validation `PASS` covers only the audited cases of the translated circuit. It is not exhaustive correctness and it is not an external or regulatory endorsement. Use "validated". A `brik64 check` or `brik64 audit` `PASS` is never a validation `PASS`. Public checks report `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`

The public CLI does not offer hosted collaboration, paid entitlements, or hosted MCP. The check engine is hosted. Telemetry is off until explicitly enabled.

## 1. Audit a project (validate-first)

This is the only project audit. It checks extracted decisions against an approved rule and reports the Logic Blueprint the CLI writes. It does not edit the code it audits.

`brik64 blueprint` is local inventory only. `brik64 audit` and `brik64 check` are the legacy structural diagnostic (rules R1-R9). Neither replaces this report.

1. **Install with approval.** Node.js 24 or newer. Two links only. Linux and macOS: [https://dl.brik64.tech/install.sh](https://dl.brik64.tech/install.sh)

```bash
curl -fsSL https://dl.brik64.tech/install.sh | bash
```

Windows: [https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1](https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1)

```powershell
irm https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1 | iex
```

Do not link or run an install script from a tag snapshot of the source tree. There is no public npm package. The installer verifies SHA-256 against `SHA256SUMS.txt`. It does not verify the Sigstore signature. `cosign verify-blob` is an optional manual step.

2. **Version gate.** Run `brik64 version --json`. If an older CLI is installed, ask before using the official installer and run `brik64 update --check` to inspect release metadata, then check the version again. Continue only when `version` is `0.2.0` or newer per the release manifest and `engine.key_source` is not `none`. Otherwise stop and report those two fields. Do not invent a verdict. Official builds include a built-in key for hosted validation, with per-key daily and per-minute quotas. A personal key is `BRIK64_CHECK_KEY`, requested via contact@brik64.tech. Never print or publish a key.

3. **Read the code without modifying it.** Read the relevant source. Do not edit, stage, format, generate into, or execute it.

For technical Markdown, Mermaid and the local inventory bundle in v0.2.0, see the [Logic Blueprint quickstart](references/cli-and-mcp.md#blueprint-quickstart). Use `validate --suite` for hosted verdicts; running `blueprint` alone does not verify behavior.

**Required default: monomer-first analysis.** Before running the selected decisions, follow the [monomer-first audit contract](references/monomer-first-audit.md). Treat decomposition coverage separately from validation. Final conforming PCD contains only catalog monomers and approved composition. The the CLI integer syntax below is a compatibility-fixture syntax; accepting it does not make it canonical PCD.

4. **Pick the business decisions.** Choose the bounded decisions under audit (gates, limits, pricing, eligibility, retries, and other integer decisions). One decision, one suite, unless the user asked for several.

5. **Independent rule per decision.** For each decision, find an approved rule that was not derived from the code under audit: a spec, a policy, a ticket, or an owner statement. Record its id, exact text, and origin. No rule means no `expected`. The result is INCONCLUSIVE `expected_result_required`, never PASS. Never copy the code's current behavior into `expected`.

6. **Write the suite outside source folders.** Format `brik64.validation_suite`, version 1. Put the suite file outside the audited source folders (not in a directory listed under `sources`, and not inside `src/` or the equivalent). `--out` (default `brik64-validation`) must not contain audited sources. Fields, all of them:

   - `format`: `brik64.validation_suite`
   - `version`: `1`
   - `locale`: `en-US`. Blueprint artifacts are English regardless of the user’s chat language.
   - `project`: project name
   - `module`: module name
   - `sources`: array of `{ "path": "<relative path>" }` with optional `sha256`. If `sha256` is set and the file changed, the CLI stops and asks for a fresh extract. Do not edit the source to satisfy the hash.
   - `rule`: `{ "id", "text", "origin" }` from the independent rule
   - `outcomes`: map of outcome integer to label, for example `{ "1": "approve", "0": "review" }`
   - `actual.template`: closed integer PCD of the **current** logic, with `__INPUT__` placeholders (for example `__AMOUNT__`)
   - `actual.source_lines`: map of a decision expression to `file:line`
   - `proposal` (optional, only when a change is being proposed): `template` plus `changes` array of `{ "line", "change" }`
   - `cases`: array of `{ "id", "inputs", "expected" }`. `expected` is the rule's integer. Include the limit, the limit plus or minus 1, and values outside 0–255 (for example `257` and `-255`).
   - `findings`: array of `{ "id", "title", "line", "impact", "proposed_change" }`

   Rendered case grammar: lower-case `let`, `if`, `else`; upper-case `PC`, `OUTPUT`; every condition in parentheses; every `if` has an `else`; every path ends in `OUTPUT <int>`; comparisons `<=`, `>=`, `<`, `>`, `==`, `!=` on signed 64-bit integers; nesting allowed; at most 4 KiB per rendered case. Loops, calls, strings, floats, and I/O cannot be a closed integer PCD. When a decision has an approved rule but cannot be written that way, follow **Unsupported decisions** in step 9: keep the rule's expected integer and the literal construct.

7. **Run.** Use `--lang en` for the English Blueprint, even when replying to the user in another language.

```bash
brik64 validate --suite <suite.json> --lang en --json
```

Flags that exist on this command: `--out <dir>` (default `brik64-validation`; a non-empty directory needs `--force`), `--root <dir>`, `--json`, `--force`, and on the single-case form `--endpoint <url>`. For audit-grade source observations, use `--fidelity-evidence <file> --fidelity-sha256 <approved digest>` only if you have the independent evidence and digest. Without it, report the result as PCD-only validation. Do not invent flags. One case with no suite file:

```bash
brik64 validate <case.pcd> --expect <int> --json
```

Only the rendered case and its expected integer are sent. A decision that fits the grammar is a closed integer PCD. An unsupported decision is sent as the literal construct with the rule's expected integer (**Unsupported decisions** in step 9). `cases/*.pcd` in the output directory are the exact payloads. Source code is not uploaded and is not modified.

8. **Report from the generated files.** Read `BLUEPRINT.md` and `blueprint.json` (`blueprint.json` is the source of truth, schema `brik64.logic-blueprint` 2.2.0). Do not hand-write or edit the Markdown report. `logic-current.mmd` is the current logic: red marks reproduced failures, amber marks inconclusive decisions. When a proposal exists, `logic-proposed.mmd` carries that proposal. Mermaid belongs within its Blueprint logic section; if a required diagram is missing or not embedded, state the exporter limitation rather than backfilling it as native output. Green only for cases confirmed on the repeated case matrix. A proposed map is not an applied change. Applying it is a separate approved step; then re-extract and re-run the same suite. Also read `handoff.json` and `receipts.json` when the CLI wrote them. State that a PASS covers only the audited cases of the translated circuit. Do not claim exhaustive correctness. Say validated. Do not name the validator build or internal engine details. Do not publish keys.

9. **Keep outcomes separate.**

   - Proven violation: REJECT, with the counterexample (case id, inputs, expected versus observed).
   - No approved rule: INCONCLUSIVE `expected_result_required`, never PASS. Never copy the code's current behavior into `expected`.

   Unsupported decisions. When a decision has an approved rule but its logic cannot be written as a closed integer PCD (loops, floats, strings, calls, I/O), do not drop the expected value: write the case with the rule's expected integer and the literal construct, so the CLI returns INCONCLUSIVE `unsupported_pcd_scope` (a loop may return `invalid_pcd`). Report these under a separate heading 'Unsupported (not translated)', distinct from 'No approved rule' (INCONCLUSIVE `expected_result_required`) and from proven violations (REJECT). Never rewrite an unsupported decision into a simplified PCD and call it validated; if you translate it (for example floats to integer cents), label it 'Unverified translation' in the report.

10. **Service unavailable: stop, with no verdict.** Key errors, quota errors, and transport errors (exit `2` for usage/key/input, exit `5` for transport, or INCONCLUSIVE because the service is unavailable, including a quota failure after the CLI's bounded HTTP 429 retries) are not verdicts. Stop. Report the exact error. If the CLI produced no `BLUEPRINT.md` and `blueprint.json` pair, say that no BLUEPRINT pair was produced.

Verdicts when a blueprint pair exists: `PASS` exit `0` (observed equals expected), `REJECT` exit `1` (observed differs), `INCONCLUSIVE` exit `3`. Exit `4` is internal. INCONCLUSIVE is never reported as PASS.

## After an audit: correct and re-verify

If the user also authorizes a correction, follow the [Logic Blueprint correction cycle](references/blueprint-correction-cycle.md). Preserve the baseline, reproduce the failing case, patch only the approved scope, and verify a separately hashed Blueprint of the corrected revision. Audit-only requests stay read-only.

## 2. Install, key, and update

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

Use `brik64 version --json` to check the exact installed version and key source. `brik64 version --json` reports the installed version, `engine.kind` `"hosted"`, `origin`, `engine.key_configured`, and `engine.key_source` (`env` | `config` | `builtin` | `none`). When the built-in key is active, `engine.builtin_key` reports the built-in key id.

Official builds embed a built-in key for hosted validation (per-key daily and per-minute quotas). `validate`, `check`, and `audit` use it on `https://check.brik64.tech` when `engine.key_source` is not `none`. The built-in key is sent only to that origin and is never printed. `BRIK64_CHECK_KEY`, or `key_env` / `invite_key` in `.brik/check-client.json`, overrides it. Request a personal key at contact@brik64.tech or https://brik64.tech/contact?intent=access. A configured key is a Bearer token and is never printed.

```bash
export BRIK64_CHECK_KEY=<key>
```

Stop and report `version` and `engine.key_source` unless `version` is `0.2.0` or newer per the release manifest and `engine.key_source` is not `none`. If the built-in key is rejected, the CLI exits `2` with `CHK_KEY_INVALID`: "The built-in key was rejected. It may have been revoked." Run `brik64 update --check`, see https://brik64.tech/cli, or export `BRIK64_CHECK_KEY`. Requires Node.js 24 or newer. The installer verifies SHA-256 against `SHA256SUMS.txt` and does not verify the Sigstore signature.

Default origin is `https://check.brik64.tech`. Override with `--endpoint <url>` or `BRIK64_CHECK_ORIGIN`. An origin in `.brik/check-client.json` is used when those are unset. Loopback origins (`127.0.0.1`, `localhost`, `::1`) are for the local contract stub and may run without a key. This client does not evaluate rules and does not generate code.

`brik64 update` and `brik64 self-update` check for a newer CLI release; use the official installer to install it. Flags: `--check`, `--dry-run`, `--no-update-check`, `--json`. Disable with `--no-update-check`, `BRIK64_NO_UPDATE=1`, or `update_check: false` in `config.json`. Exit codes: `0` up to date / checked / dry-run ok, `1` integrity failure, `2` usage error, `3` network/auth error, `4` internal. Today `@brik64/cli` is installed from `install.sh` / `install.ps1`. There is no public npm package. Signed release binaries are available on [GitHub](https://github.com/brik64/brik64/releases/latest). Official builds include a built-in key, so `brik64 validate`, `brik64 check`, and `brik64 audit` can run on the default origin, with per-key daily and per-minute quotas.

Docs and source: [https://docs.brik64.tech](https://docs.brik64.tech) · [brik64/brik64](https://github.com/brik64/brik64#readme). Flag detail: [references/cli-and-mcp.md](references/cli-and-mcp.md).

## 3. Inventory and legacy diagnostic

Not a project audit. `Audita mi código con brik64.tech` and `Audit my code with brik64.tech` use **Audit a project (validate-first)**.

`brik64 blueprint` is local inventory only. `brik64 audit` and `brik64 check` are the legacy structural diagnostic (rules R1-R9). A PASS from either is never a validation PASS, and neither replaces the validate report.

1. `brik64 version --json`. Stop and report `version` and `engine.key_source` unless `version` is `0.2.0` or newer per the release manifest and `engine.key_source` is not `none`.
2. `brik64 init` once per repo. It does not call the network. It writes `.brik/config.json`, `.brik/pcd/README.md`, and `.brik/.gitignore`, and leaves an existing `.brik/check-client.json` in place. Default `--profile` is `startup`. Default `--structure` is `modular`. Replacing an existing `.brik/config.json` requires `--force` (otherwise exit `1`).
3. `brik64 blueprint . --mermaid --json`. Local inventory only: no network, no `BRIK64_CHECK_KEY`, no upload, no validation. Read `brik64-blueprint/operation-coverage.json` for decision candidates. `mode` is `pcd_ready` when at least one `.pcd` exists, otherwise `inspection_draft`.
4. For a legacy structural pass over closed circuits, author a `.pcd` in `.brik/pcd/` following [references/pcd-monomers-polymers.md](references/pcd-monomers-polymers.md), or import a catalog logic with `brik64 logic search` / `brik64 logic import --dest .brik/pcd`. End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted service returns REJECT `pcd_missing_output`. This file is not a validate suite.
5. `brik64 audit . --json` checks every `.pcd` on the hosted service (legacy diagnostic). Read `.brik/audit/audit-report.json` and `.brik/audit/BRIK64_AUDIT_REPORT.md`. Do not present that pair as a Logic Blueprint.
6. Report a table: file, verdict, exit code, `request_id`; plus mode (`checked` or `inspection_draft`). Label the table as a legacy structural diagnostic.

Source code is never uploaded. Only `.pcd` files are sent.

`brik64 audit` exit codes: `0` all PASS (or nothing to check), `1` any REJECT, `2` usage/missing or rejected key (`CHK_KEY_REQUIRED` / `CHK_KEY_INVALID`), `3` any INCONCLUSIVE, `5` transport. A missing key (`engine.key_source` is `none`) on a non-loopback origin exits `2` with `CHK_KEY_REQUIRED` ("BRIK64_CHECK_KEY is not set.") and does not walk the tree. HTTP 401 and 403 exit `2` with `CHK_KEY_INVALID`. Default policy exits `1` on REJECT and `3` on INCONCLUSIVE. `--fail-on reject` exits `0` when the only verdicts are INCONCLUSIVE. `--fail-on inconclusive` keeps exit `3` for those verdicts.

Never invent a `PASS`. A legacy PASS is not a validation PASS.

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

Legacy structural diagnostic for one `.pcd` (rules R1-R9). Not a project audit. A PASS here is never a validation PASS. Project audits use **Audit a project (validate-first)**.

```bash
brik64 check path/to/file.pcd --json
```

Flags: `--json`, `--map <dir>`, `--no-map`, `--quiet`, `--endpoint <url>`.

Exit codes: `0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport.

Always report the exact exit code and verdict. Never invent or simulate a `PASS`.

## 7. Write `.pcd`, select monomers, and reason about Polymers

- **PCD authoring:** Write `.pcd` files manually (`PC <name>`, explicit `fn ...`, fail-closed branches returning defined values, no hidden external state). End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted engine returns REJECT `pcd_missing_output`. For the legacy structural diagnostic, put them in `.brik/pcd/`. A project audit uses **Audit a project (validate-first)**, not this section. Only use commands listed by `brik64 help`. Use standard arithmetic operators (`+`, `-`, `*`) in checkable `.pcd` files. Verified closed circuits:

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

Run `brik64 mcp --help` and inspect tools before use. Local stdio tools include `run_logic`, `generate_code`, `run_byte_logic`, `search_logics`, `list_area`, `get_logic` and `import_logic`. An observation without an independent expectation is not a verdict. Byte observations are diagnostic only. Local generation requires a supported PCD, matching SHA-256, expected integer and target. Save returned files only with permission.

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
- `brik64-code` — data-structure logics. Repository audits use **Audit a project (validate-first)** above.
- `brik64-finance` — `29 PLANNED` finance slots, no `.pcd` yet.
- `brik64-engineering` — empty `engineering` node as of 2026-11-29.
