---
name: brik64
description: General BRIK64 system skill covering BRIK64 CLI v0.1 installation and updates, safe consultation of docs.brik64.tech, .pcd authoring and review, monomer selection, conceptual Polymer/EVA composition, CLI validation (brik64 check and logic verify), the brik64/brik64-logic catalog, and the bundled read-only brik64 mcp server. Use for any BRIK64 CLI, PCD, logic library, or MCP task.
---

# BRIK64 General Skill (BRIK64 CLI v0.1)

This is the core BRIK64 skill. Discipline skills (`brik64-science`, `brik64-code`, `brik64-finance`, `brik64-engineering`) defer to this skill for all CLI, documentation, PCD, monomer, composition, validation, logic-library, and MCP fundamentals.

## Scope and honesty rules (snapshot 2026-11-29)

- **Real CLI v0.1 command surface only:**
  - `brik64 check`
  - `brik64 logic` (`list`, `show`, `search`, `import`, `pull`, `cache`, `verify`, `update`)
  - `brik64 mcp` (and binary `brik64-logic-mcp`)
  - `brik64 telemetry` (`status`, `off`, `on`, `explain`)
  - `brik64 update` / `brik64 self-update`
  - `brik64 version`
  - `brik64 help`
- **Do not invent** CLI commands, flags, MCP tools, monomer names, or logic IDs. If an item is not in `brik64 help`, `/cli-v01/*`, or the pinned `brik64-logic` catalog, write **DESCONOCIDO** or **PLANNED** and stop.
- **Fail-closed validation:** `brik64 check` has no default origin and does not evaluate rules itself. If `brik64`, an HTTP `check-service-v0.1` origin, or a configured local engine adapter (`--engine` / `BRIK64_ENGINE`) is missing, **stop and report**. Never invent or simulate a `PASS`.
- **Claim boundary:** Public CLI checks report `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.` Never overstate a `PASS` as a proof or compliance guarantee.
- **Not active in v0.1:** Hosted collaboration, cloud execution, paid entitlements, hosted MCP, and hosted telemetry ingestion are not active in v0.1.

## 1. Install, verify, and update (BRIK64 CLI v0.1)

The BRIK64 CLI (v0.1.0, unpublished) is **not** published to npm or GitHub Releases, and there is **no** public `curl` installer. Public CLI documentation and showcase links live in [`brik64/brik64`](https://github.com/brik64/brik64) (requires **Node.js `>= 20`**) and [Installation](https://docs.brik64.tech/cli-v01/install).

Verify with:

```bash
brik64 version
brik64 version --json
brik64 help
```

With no check origin configured, `brik64 version --json` reports `engine.kind: "none"`, `mode: "stub"`, and `fingerprint: null`. Follow [Installation](https://docs.brik64.tech/cli-v01/install) and [Updates](https://docs.brik64.tech/cli-v01/updates) for current status. Inspect release-channel status without modifying files via `brik64 update --check` or `brik64 self-update --dry-run --json`.

See [references/cli-and-mcp.md](references/cli-and-mcp.md) for installer details, running without installing, and `BRIK64_NO_UPDATE=1`.

## 2. Consult documentation safely

- Main site: https://docs.brik64.tech
- Compact index: https://docs.brik64.tech/llms.txt
- Full markdown bundle: https://docs.brik64.tech/llms-full.txt
- CLI v0.1 reference: https://docs.brik64.tech/cli-v01/commands.md
- Current availability: https://docs.brik64.tech/current-availability.md

**Stale `llms.txt` warning (observed 2026-11-29):** `llms.txt` still lists legacy `/cli/` pages (`blueprint`, `init`, `pcd-generate`, `polymerize`, `compile-test`, `doctor`, etc.) that are **not** on the BRIK64 CLI v0.1. Always prefer `/cli-v01/*` and cross-check every command against `brik64 help` and `brik64 help <command>`. Never tell a user or agent to run a command that exists only in `llms.txt` and not in `brik64 help`.

## 3. Use the logic library (`brik64 logic`)

**Pinning warning (observed 2026-11-29):**
- CLI default `--ref` is `bc57c0e` (`bc57c0e9cf9749bf4d3f3bcc59dacd425748e485`).
- `brik64-logic` `main` is `af2a36be` (`af2a36be02bbc924b18b9ccdb0e4f1f2eaa02703`).
- **Do not assume they match.** Prefer `--source <dir>` (local checkout) or an explicit recorded `--ref <sha>` on every command.

Auth resolution for private `brik64/brik64-logic`: `GITHUB_TOKEN` -> `GH_TOKEN` -> `gh auth token`. Use `--offline` for cache-only mode or `--source <dir>` for a local checkout.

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

`import` / `pull` verifies SHA-256 against `catalog/index.json` and `logic.json`, and refuses `PLANNED` entries (no `.pcd`) or SHA-256 mismatches with exit `1`.

## 4. Validate with CLI (`brik64 check` & `brik64 logic verify`)

1. Record CLI and engine metadata first: `brik64 version --json`.
2. Import and verify `.pcd` integrity with `brik64 logic import` / `pull` and `brik64 logic verify`.
3. Run `brik64 check` **only** when an HTTP `check-service-v0.1` origin (`--endpoint <url>` / `BRIK64_CHECK_ORIGIN`) or a configured local engine adapter (`--engine <path>` / `BRIK64_ENGINE`) is available:

```bash
brik64 check ./logics/<file>.pcd --endpoint http://127.0.0.1:8787 --json
brik64 check ./logics/<file>.pcd --engine /path/to/engine-adapter --json
```

Exit codes: `0` = `PASS` / success; `1` = `REJECT` / `PLANNED` refusal / SHA-256 mismatch / overwrite blocked; `2` = usage or invalid input; `3` = `INCONCLUSIVE`, missing origin/engine, offline cache miss, auth or network error; `4` = internal error.

## 5. Write `.pcd`, select monomers, and reason about Polymers

- **PCD authoring:** Write `.pcd` files manually (`PC <name>`, explicit `fn ...`, fail-closed branches returning defined values, no hidden external state). `brik64 pcd generate` is **not** on the BRIK64 CLI v0.1.
- **Monomers (core-first):** Only five direct numeric monomer calls are documented in the public v0.1 parser profile:
  - `MC_00.ADD8`
  - `MC_01.SUB8`
  - `MC_02.MUL8`
  - `MC_03.DIV8`
  - `MC_04.MOD8`
  - **DESCONOCIDO:** The complete 128-name monomer catalog is not published on public docs (2026-11-29). Never invent `MC_05` or other identifiers; describe unlisted operations at the family level and mark the exact identifier **DESCONOCIDO**.
- **Polymer composition (conceptual in v0.1):** The BRIK64 CLI v0.1 has **no** `brik64 polymerize` command. Reason conceptually using `Monomer -> PCD Blueprint -> Polymer -> Application/System topology` and EVA structure (sequential, conditional, parallel), while inspecting, pulling, verifying, and checking individual `.pcd` files in practice.

This public theory comes from **Digital Circuitality**, published on [Academia.edu](https://ub.academia.edu/CarlosPerez) and on Zenodo:

- [Digital Circuitality I: The Post-Debt Paradigm](https://doi.org/10.5281/zenodo.17448329)
- [Digital Circuitality II: A Thermodynamic Framework for Computational Systems](https://doi.org/10.5281/zenodo.17448474)
- [Digital Circuitality III: The Circuit of Coherence](https://doi.org/10.5281/zenodo.17448562)
- [Digital Circuitality IV: The EVA Algebra](https://doi.org/10.5281/zenodo.17448596)

See [references/pcd-monomers-polymers.md](references/pcd-monomers-polymers.md) for syntax examples, PCD File Standard v1.0 envelope rules, the monomer family table, reporting templates, failure propagation rules, and the Digital Circuitality references.

## 6. Bundled read-only MCP server (`brik64 mcp`)

The BRIK64 CLI v0.1 bundles a strictly read-only stdio JSON-RPC 2.0 MCP server (`brik64 mcp` / `brik64-logic-mcp`) with **only four tools**:

| Tool | Purpose |
|---|---|
| `search_logics` | Search catalog entries by keyword, domain, area, or status. |
| `list_area` | Browse top-level domains or taxonomy subareas with status counts. |
| `get_logic` | Retrieve metadata, inputs, outputs, and validation record for a logic ID. |
| `import_logic` | Return SHA-256 verified `.pcd` content in the tool response (never writes to disk). |

The broader conceptual resource wish-list in `https://docs.brik64.tech/integrations/mcp.md` is **not** implemented in the BRIK64 CLI v0.1 (**DESCONOCIDO**). See [references/cli-and-mcp.md](references/cli-and-mcp.md) for flags and environment variables.

## 7. Discipline skills

For domain-specific catalog status and workflows, load the matching discipline skill alongside `brik64`:

- `brik64-science` — scientific workflows, reproducible-research methodology, and the 4 `DRAFT` laboratory logics.
- `brik64-code` — software/CS workflows and the 5 `VALIDATED` data-structure logics.
- `brik64-finance` — finance domain status (`29 PLANNED`, no `.pcd` implemented yet).
- `brik64-engineering` — engineering domain status (empty catalog node as of 2026-11-29).
