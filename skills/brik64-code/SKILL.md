---
name: brik64-code
description: BRIK64 discipline skill for software and computer-science workflows, covering the 5 VALIDATED computer-science data-structure logics on brik64-logic main af2a36be and PLANNED catalog boundaries. Use for code, algorithms, or data-structure logic tasks with BRIK64.
---

# BRIK64 Code Discipline Skill

Read and follow `brik64` for install, docs, PCD, monomers, composition, CLI validation, the logic library, and MCP.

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

3. **Run `brik64 check` only when an origin or configured local engine adapter is present:**

```bash
# HTTP check-service-v0.1 origin
brik64 check ./logics/array_simple.pcd --endpoint http://127.0.0.1:8787 --json

# Or configured local engine adapter
brik64 check ./logics/array_simple.pcd --engine /path/to/engine-adapter --json
```

If neither is configured, stop and report `check not run` — never invent a `PASS`.

4. **When a needed CS logic is `PLANNED` or absent:** State explicitly that the catalog slot is **PLANNED** (or **DESCONOCIDO** if absent). If authoring a custom local `.pcd` circuit, follow the v0.1 public syntax and five-monomer boundary in `brik64`, keep all bounds and fail-closed branches explicit, and keep the claim boundary clear (`Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`).
