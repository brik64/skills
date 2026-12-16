---
name: brik64-science
version: 0.1.9
description: BRIK64 discipline skill for scientific and laboratory workflows and the open reproducible-research methodology (SHA-256 frozen inputs, pinned logic import/verify, hosted brik64 check, peer-review package layout, and the 4 DRAFT science/laboratory logics on brik64-logic main af2a36be). Use for scientific studies, laboratory calculations, or research packages with BRIK64 CLI v0.1.9.
---

# BRIK64 Science Discipline Skill

For supported source profiles, use the `brik64` extraction workflow first. Preserve the EVA library and case receipts. The legacy syntax below is for compatibility fixtures only. A structural check cannot establish a case verdict.

Read and follow `brik64` for install, docs, PCD, monomers, composition, CLI validation, the logic library, and MCP.

To audit a repository, follow **Audit a project (validate-first)** in `brik64` (`brik64 validate --suite <suite.json> --lang <user language> --json`). Do not replace that report with `brik64 init`, `brik64 blueprint`, `brik64 audit`, or `brik64 check`. A check or audit PASS is never a validation PASS. The hosted `brik64 check` later in this skill is a legacy structural diagnostic of a catalog `.pcd`, not that audit.

Use the [monomer-first audit contract](../brik64/references/monomer-first-audit.md) by default. Keep unmapped operations explicit and never equate a hosted validation PASS with a verified monomer mapping.

For authorized corrections after an audit, use the [shared Logic Blueprint correction cycle](../brik64/references/blueprint-correction-cycle.md). Keep the baseline report unchanged and link the re-verified revision by SHA-256.

## Science catalog status (`brik64-logic` `main` `af2a36be`, 2026-11-29)

- **Domain counts (`science`):** `4 DRAFT`, `0 VALIDATED`, `4 PLANNED`.
- **Implemented `DRAFT` logics (have `.pcd`):**
  - `science/laboratory/window_accept`
  - `science/laboratory/blank_subtract`
  - `science/laboratory/tare_net`
  - `science/laboratory/plate_rc_index`
- The remaining 4 entries in `science` are `PLANNED` (no `.pcd`; `brik64 logic import` / `pull` refuses them with exit `1`).
- Do **not** invent logic IDs. Inspect the live pinned catalog with `brik64 logic list science --ref <recorded-ref>` or `brik64 logic search <term> --area science --ref <recorded-ref>` (or `--source <dir>`).

## Reproducible-research methodology

This workflow aligns with [brik64/silent-errors-ai-science](https://github.com/brik64/silent-errors-ai-science#readme) and its open draft methodology PR [#6](https://github.com/brik64/silent-errors-ai-science/pull/6) (**draft PR, not merged** as of 2026-11-29).

### Peer-review package layout

```text
study-package/
├── data/      # Frozen inputs + SHA-256 manifest
├── logics/    # SHA-256 verified .pcd files + pinned ref/source record
├── logs/      # Machine-readable CLI outputs (version, import, verify, check)
└── reports/   # Methods, observed results, claim boundaries, and DESCONOCIDO items
```

### Step 1: Freeze inputs with SHA-256

Hash every input dataset or fixture before running any analysis and store the manifest under `data/`:

```bash
sha256sum data/* > data/SHA256SUMS.txt
```

Never modify frozen input files in place without regenerating the checksum manifest and recording the change in `reports/`.

### Step 2: Import and verify `.pcd` logics with an explicit pin

Always pin either `--source <dir>` (local checkout of `brik64-logic`) or an explicit recorded `--ref <sha>` (never rely on an unrecorded CLI default `--ref`):

```bash
mkdir -p logics logs

# Record CLI metadata (engine.kind, origin, engine.key_source)
brik64 version --json > logs/version.json

# Import a verified DRAFT .pcd logic into logics/
brik64 logic import science/laboratory/tare_net \
  --dest ./logics \
  --ref <recorded-ref> \
  --json > logs/import_tare_net.json

# Verify local .pcd SHA-256 against the pinned catalog
brik64 logic verify ./logics/tare_net.pcd \
  --id science/laboratory/tare_net \
  --ref <recorded-ref> \
  --json > logs/verify_tare_net.json
```

### Step 3: Run hosted `brik64 check`

Read `logs/version.json`. Stop unless `version` is `0.1.9` or newer per the release manifest and `engine.key_source` is not `none`. Do not invent a `PASS`.

Default origin is `https://check.brik64.tech`. Override with `--endpoint <url>` or `BRIK64_CHECK_ORIGIN`.

```bash
brik64 check ./logics/tare_net.pcd --json > logs/check_tare_net.json
```

Report the exact exit code and verdict (`0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport).

### Step 4: Write auditable reports

In `reports/`, separate:

- **Observed:** exact commands run, exit codes, SHA-256 digests, and captured JSON logs.
- **Assumptions / hypotheses:** clearly labeled as not yet measured.
- **DESCONOCIDO:** missing measurements, unrun checks, or undocumented behavior.

Never invent measurements, sample sizes, p-values, or validation passes. Keep the claim boundary explicit: `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`

## References

- Study repository: https://github.com/brik64/silent-errors-ai-science#readme
- Open draft methodology PR (not merged): https://github.com/brik64/silent-errors-ai-science/pull/6
- Logic library docs: https://docs.brik64.tech/cli-v01/logic-library.md
- Command reference: https://docs.brik64.tech/cli-v01/commands.md
