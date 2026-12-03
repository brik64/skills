---
name: brik64-science
description: BRIK64 discipline skill for scientific and laboratory workflows and the open reproducible-research methodology (SHA-256 frozen inputs, pinned logic import/verify, optional configured check, peer-review package layout, and the 4 DRAFT science/laboratory logics on brik64-logic main af2a36be). Use for scientific studies, laboratory calculations, or auditable research packages with BRIK64.
---

# BRIK64 Science Discipline Skill

Read and follow `brik64` for install, docs, PCD, monomers, composition, CLI validation, the logic library, and MCP.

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

This workflow aligns with [brik64/silent-errors-ai-science](https://github.com/brik64/silent-errors-ai-science) and its open draft methodology PR [#6](https://github.com/brik64/silent-errors-ai-science/pull/6) (**draft PR, not merged** as of 2026-11-29).

### Peer-review package layout

```text
study-package/
├── data/      # Frozen inputs + SHA-256 manifest
├── logics/    # SHA-256 verified .pcd files + pinned ref/source record
├── logs/      # Machine-readable CLI outputs (version, import, verify, check or check-not-run)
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

# Record CLI and engine metadata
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

### Step 3: Run `brik64 check` only when configured

`brik64 check` has no default origin. Run it only when an HTTP `--endpoint <url>` or a configured local engine adapter (`--engine <path>`) is available:

```bash
# HTTP check-service-v0.1 origin
brik64 check ./logics/tare_net.pcd \
  --endpoint http://127.0.0.1:8787 \
  --json > logs/check_tare_net.json

# Configured local engine adapter
brik64 check ./logics/tare_net.pcd \
  --engine /path/to/engine-adapter \
  --json > logs/check_tare_net.json
```

If neither is configured, **do not invent a `PASS`**. Record an explicit not-run file:

```bash
printf 'check not run: no HTTP check origin or local engine adapter configured\n' > logs/check_tare_net.not-run.txt
```

### Step 4: Write auditable reports

In `reports/`, separate:

- **Observed:** exact commands run, exit codes, SHA-256 digests, and captured JSON logs.
- **Assumptions / hypotheses:** clearly labeled as not yet measured.
- **DESCONOCIDO:** missing measurements, unrun checks, or undocumented behavior.

Never invent measurements, sample sizes, p-values, or validation passes. Keep the claim boundary explicit: `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`

## References

- Study repository: https://github.com/brik64/silent-errors-ai-science
- Open draft methodology PR (not merged): https://github.com/brik64/silent-errors-ai-science/pull/6
- Logic library docs: https://docs.brik64.tech/cli-v01/logic-library.md
- Command reference: https://docs.brik64.tech/cli-v01/commands.md
