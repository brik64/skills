---
name: brik64-engineering
version: 0.1.9
description: BRIK64 discipline skill for engineering workflows (civil-and-structural, control-systems, electrical, mechanical, robotics, thermal-and-hvac), documenting that the engineering domain on brik64-logic main af2a36be has 0 logics and 0 PLANNED slots as of 2026-11-29. Use for engineering domain inquiries with BRIK64 CLI v0.1.9.
---

# BRIK64 Engineering Discipline Skill

For supported source profiles, use the `brik64` extraction workflow first. Preserve the EVA library and case receipts. The legacy syntax below is for compatibility fixtures only. A structural check cannot establish a case verdict.

Read and follow `brik64` for install, docs, PCD, monomers, composition, CLI validation, the logic library, and MCP.

To audit a repository, follow **Audit a project (validate-first)** in `brik64` (`brik64 validate --suite <suite.json> --lang <user language> --json`). Do not replace that report with `brik64 init`, `brik64 blueprint`, `brik64 audit`, or `brik64 check`. A check or audit PASS is never a validation PASS.

Use the [monomer-first audit contract](../brik64/references/monomer-first-audit.md) by default. Keep unmapped operations explicit and never equate a hosted validation PASS with a verified monomer mapping.

For authorized corrections after an audit, use the [shared Logic Blueprint correction cycle](../brik64/references/blueprint-correction-cycle.md). Keep the baseline report unchanged and link the re-verified revision by SHA-256.

## Engineering catalog status (`brik64-logic` `main` `af2a36be`, 2026-11-29)

- **Domain counts (`engineering`):** `0 VALIDATED`, `0 DRAFT`, `0 PLANNED`, `0 total logics`.
- **DESCONOCIDO / empty catalog node:** As of 2026-11-29, no engineering logics are implemented and there are **no `PLANNED` logic slots** in the catalog.
- Taxonomy area folders exist under `engineering` (`civil-and-structural`, `control-systems`, `electrical`, `mechanical`, `robotics`, `thermal-and-hvac`), but the catalog reports `"No logics directly in this node yet."` and `catalog/domains/engineering.json` has `logics: []`.
- Do **not** invent engineering logic IDs or pretend catalog entries exist.

## Discipline workflow

1. **Check the `engineering` node on your pinned ref or local checkout** to verify whether new entries have landed since 2026-11-29:

```bash
brik64 logic list engineering --ref <recorded-ref>
# Or against a local checkout of brik64-logic:
brik64 logic list engineering --source ./brik64-logic
```

2. **Report empty status honestly:** If `brik64 logic list engineering` returns no logics, state explicitly that the `engineering` domain has **0 implemented and 0 `PLANNED` logics** on the inspected ref and stop before attempting `brik64 logic import` / `pull`.

3. **If authoring a local engineering `.pcd` circuit manually:** Follow `brik64`:
   - State physical units, bounds, and fail-closed safety limits explicitly in surrounding documentation and circuit branches.
   - Use BRIK64 CLI v0.1.5 PCD syntax: standard arithmetic operators (`+`, `-`, `*`) in checkable `.pcd` files. Monomer identifiers such as `MC_00.ADD8` are catalog names; the hosted engine does not execute direct monomer calls yet and returns REJECT `pcd_unsupported_construct`. Mark any other monomer identifier **DESCONOCIDO**. End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted engine returns REJECT `pcd_missing_output` (CLI v0.1.5).
   - Run `brik64 version --json`. Stop unless `version` is `0.1.9` or newer per the release manifest and `engine.key_source` is not `none`. Then run `brik64 check <file.pcd> --json` and report the exact exit code and verdict (`0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport). Never invent a `PASS`. To audit a repository, follow **Audit a project (validate-first)** in `brik64`.
   - Keep the claim boundary explicit: `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`
