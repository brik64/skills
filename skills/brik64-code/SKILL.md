---
name: brik64-code
version: 0.1.9
description: BRIK64 discipline skill for software and computer-science workflows, covering the 5 VALIDATED computer-science data-structure logics on brik64-logic main af2a36be and PLANNED catalog boundaries. Use for code, algorithms, or data-structure logic tasks with BRIK64 CLI v0.1.9.
---

# BRIK64 Code Discipline Skill

For supported source profiles, use the `brik64` extraction workflow first. Preserve the EVA library and case receipts. The legacy syntax below is for compatibility fixtures only. A structural check cannot establish a case verdict.

Read and follow `brik64` for install, docs, PCD, monomers, composition, CLI validation, the logic library, and MCP.

To audit a repository, follow **Audit a project (validate-first)** in `brik64` (`brik64 validate --suite <suite.json> --lang <user language> --json`). `brik64 init` and `brik64 blueprint` are inventory. `brik64 audit` and `brik64 check` are legacy structural diagnostic only. A check or audit PASS is never a validation PASS. Never invent a `PASS`.

Use the [monomer-first audit contract](../brik64/references/monomer-first-audit.md) by default. Keep unmapped operations explicit and never equate a hosted validation PASS with a verified monomer mapping.

For authorized corrections after an audit, use the [shared Logic Blueprint correction cycle](../brik64/references/blueprint-correction-cycle.md). Keep the baseline report unchanged and link the re-verified revision by SHA-256.

## Computer-science catalog status (`brik64-logic` `main` `af2a36be`, 2026-11-29)

- **Domain counts (`computer-science`):** `5 VALIDATED`, `0 DRAFT`, `52 PLANNED`.
- **Implemented `VALIDATED` logics (have `.pcd`):**
  - `computer-science/data-structures/arrays/array_simple`
  - `computer-science/data-structures/arrays/loop_array`
  - `computer-science/data-structures/arrays/loop_array_debug`
  - `computer-science/data-structures/arrays/loop_array_last`
  - `computer-science/data-structures/tuples/tuple_ops`
- Other `computer-science` areas (such as algorithms, automata, and other subareas) exist in the catalog as taxonomy structure / `PLANNED` slots only — they have no `.pcd` files yet, and `brik64 logic import` / `pull` refuses `PLANNED` entries with exit `1`.
- Do **not** invent logic IDs not present in the pinned catalog. Always check the catalog first with `brik64 logic list` or `brik64 logic search`.

## Discipline workflow

1. **Inspect the `computer-science` domain** using an explicit recorded `--ref <sha>` or `--source <dir>`:

```bash
brik64 logic list computer-science --ref <recorded-ref>
brik64 logic search array --area computer-science --status VALIDATED --ref <recorded-ref>
brik64 logic show computer-science/data-structures/arrays/array_simple --ref <recorded-ref> --json
```

2. **Pull and verify an implemented `VALIDATED` `.pcd`:**

```bash
brik64 version --json
brik64 logic pull computer-science/data-structures/arrays/array_simple --dest ./logics --ref <recorded-ref> --json
brik64 logic verify ./logics/array_simple.pcd --id computer-science/data-structures/arrays/array_simple --ref <recorded-ref> --json
```

3. **Run hosted `brik64 check`:** Run `brik64 version --json`. Stop unless `version` is `0.1.9` or newer per the release manifest and `engine.key_source` is not `none`. Never invent a `PASS`.

```bash
brik64 check ./logics/array_simple.pcd --json
```

Report the exact exit code and verdict (`0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport).

4. **When a needed CS logic is `PLANNED` or absent:** State explicitly that the catalog slot is **PLANNED** (or **DESCONOCIDO** if absent). If authoring a custom local `.pcd` circuit, follow the BRIK64 CLI v0.1.5 public syntax in `brik64`: standard arithmetic operators (`+`, `-`, `*`), explicit bounds, and fail-closed branches. End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted engine returns REJECT `pcd_missing_output` (CLI v0.1.5). Monomer identifiers such as `MC_00.ADD8` are catalog names; the hosted engine does not execute direct monomer calls yet and returns REJECT `pcd_unsupported_construct`. Keep the claim boundary clear (`Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`).
