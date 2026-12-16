---
name: brik64-finance
version: 0.1.9
description: BRIK64 discipline skill for finance, accounting, foreign exchange, interest, taxation, and wallet-accounting workflows, documenting that brik64-logic main af2a36be has 29 PLANNED finance slots and 0 implemented .pcd files as of 2026-11-29. Use for finance domain inquiries with BRIK64 CLI v0.1.9.
---

# BRIK64 Finance Discipline Skill

For supported source profiles, use the `brik64` extraction workflow first. Preserve the EVA library and case receipts. The legacy syntax below is for compatibility fixtures only. A structural check cannot establish a case verdict.

Read and follow `brik64` for install, docs, PCD, monomers, composition, CLI validation, the logic library, and MCP.

To audit a repository, follow **Audit a project (validate-first)** in `brik64` (`brik64 validate --suite <suite.json> --lang <user language> --json`). Do not replace that report with `brik64 init`, `brik64 blueprint`, `brik64 audit`, or `brik64 check`. A check or audit PASS is never a validation PASS.

Use the [monomer-first audit contract](../brik64/references/monomer-first-audit.md) by default. Keep unmapped operations explicit and never equate a hosted validation PASS with a verified monomer mapping.

For authorized corrections after an audit, use the [shared Logic Blueprint correction cycle](../brik64/references/blueprint-correction-cycle.md). Keep the baseline report unchanged and link the re-verified revision by SHA-256.

## Finance catalog status (`brik64-logic` `main` `af2a36be`, 2026-11-29)

- **Domain counts (`finance`):** `0 VALIDATED`, `0 DRAFT`, `29 PLANNED`.
- **No `.pcd` files are implemented in `finance` today.** Every finance entry in the catalog is `PLANNED` and cannot be imported (`brik64 logic import` / `pull` refuses `PLANNED` entries with exit `1`).
- Examples of real `PLANNED` catalog IDs (catalog slots only — **not** importable as `.pcd` today):
  - `finance/accounting-and-ledgers/double-entry-and-valuation/journal_balance`
  - `finance/accounting-and-ledgers/double-entry-and-valuation/trial_balance`
  - `finance/foreign-exchange/rates-and-conversion/convert_cents_q`
  - `finance/interest-and-time-value/interest-and-amortization/simple_cents`
  - `finance/interest-and-time-value/interest-and-amortization/npv_cents`
  - `finance/taxation/sales-and-income-tax/vat_exclusive_cents`
  - `finance/wallet-accounting/balances-and-limits/balance_nonneg`
- Do **not** invent logic IDs, `.pcd` bodies, or import/check results for `PLANNED` entries.

## Discipline workflow

1. **Inspect the live pinned catalog** instead of assuming availability (always use `--source <dir>` or an explicit recorded `--ref <sha>`):

```bash
brik64 logic list finance --ref <recorded-ref>
brik64 logic search cents --area finance --ref <recorded-ref>
brik64 logic show finance/accounting-and-ledgers/double-entry-and-valuation/journal_balance --ref <recorded-ref> --json
```

2. **Report `PLANNED` status honestly:** If the requested finance logic is `PLANNED`, state clearly that it is a `PLANNED` catalog slot with no `.pcd` implementation on `brik64-logic` `main` (`af2a36be`, 2026-11-29) and stop before attempting `import`/`pull` as if it existed.

3. **If a local `.pcd` circuit is needed today:** Author it manually following `brik64`:
   - Use bounded integer/minor-unit (e.g., cents) representations with explicit range and fail-closed guards (zero, negative, or overflow bounds return an explicit reject value).
   - Use standard arithmetic operators (`+`, `-`, `*`) in checkable `.pcd` files. Monomer identifiers such as `MC_00.ADD8` are catalog names; the hosted engine does not execute direct monomer calls yet and returns REJECT `pcd_unsupported_construct`. Mark any other monomer identifier **DESCONOCIDO**. End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted engine returns REJECT `pcd_missing_output` (CLI v0.1.5).
   - Run `brik64 version --json`. Stop unless `version` is `0.1.9` or newer per the release manifest and `engine.key_source` is not `none`. Then run `brik64 check <file.pcd> --json` and report the exact exit code and verdict (`0` PASS, `1` REJECT, `2` usage/key/input, `3` INCONCLUSIVE, `4` internal, `5` transport). Never invent a `PASS`. To audit a repository, follow **Audit a project (validate-first)** in `brik64`.
   - Keep the claim boundary explicit: `Checked against rules R1-R9 (v0.1). This is not a proof of correctness.`
