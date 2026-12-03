---
name: brik64-engineering
description: BRIK64 discipline skill for engineering workflows (civil-and-structural, control-systems, electrical, mechanical, robotics, thermal-and-hvac), documenting that the engineering domain on brik64-logic main af2a36be has 0 logics and 0 PLANNED slots as of 2026-11-29. Use for engineering domain inquiries with BRIK64.
---

# BRIK64 Engineering Discipline Skill

Read and follow `brik64` for install, docs, PCD, monomers, composition, CLI validation, the logic library, and MCP.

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
   - Use only documented v0.1 PCD syntax and the five documented numeric monomer calls (`MC_00.ADD8` … `MC_04.MOD8`); mark any other monomer identifier **DESCONOCIDO**.
   - Run `brik64 check` only when an HTTP check origin (`--endpoint`) or a configured local engine adapter (`--engine`) is available; otherwise stop and report `check not run`.
   - Keep the claim boundary explicit: `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`
