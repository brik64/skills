# PCD Authoring, Monomers, and Polymer Composition Reference

Companion reference for `skills/brik64/SKILL.md` (public docs snapshot 2026-11-29).

## PCD authoring workflow and public syntax

PCD (**Program Circuit Description**) is a circuit blueprint for bounded logic, not a general-purpose script.

1. Restate the requirement in bounded behavioral form.
2. Declare explicit inputs and output values.
3. Specify fail-closed branches first (invalid, out-of-range, or zero/negative inputs block).
4. Write the `.pcd` file manually and review every branch. For the legacy structural diagnostic, save it under `.brik/pcd/` (`brik64 init` creates that directory). A project audit follows **Audit a project (validate-first)** in `SKILL.md`. Only use commands listed by `brik64 help`.
5. End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted engine returns REJECT `pcd_missing_output` (CLI v0.1.4). Use standard arithmetic operators (`+`, `-`, `*`) in checkable `.pcd` files.

Public tutorial example (`order_risk`):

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

Closed arithmetic example:

```pcd
PC add_gate {
    fn add_gate(a, b) {
        return a + b;
    }

    OUTPUT (add_gate(10, 20));
}
```

### PCD File Standard v1.0 envelope

For distributable or synchronized artifacts, the PCD File Standard v1.0 defines a JSON envelope (`schemaVersion: "brik64.pcd_file.v1"`) containing:

- `pcd_source`: exact `.pcd` source bytes.
- `canonical.semantic_pcd_sha256`: SHA-256 hash of exact `pcd_source` bytes.
- `metadata`: operational context only (must not contain secrets, tokens, raw private source snapshots, or absolute local paths).
- A legacy evidence-reference array key defined in the published schema (see `https://docs.brik64.tech/language/pcd-file-standard.md`); it holds evidence references only and is not a validation claim.

When editing an enveloped PCD: update `pcd_source`, recompute `canonical.semantic_pcd_sha256` from exact `pcd_source` bytes, keep `metadata` free of secrets/local paths, and record the command that produced the artifact.

### PCD review checklist

- Bounded requirement restated; inputs and outputs named.
- Fail-closed behavior explicit; every branch returns a value.
- End every circuit with a concrete `OUTPUT (...)` statement; without it the hosted engine returns REJECT `pcd_missing_output` (CLI v0.1.4).
- Monomer identifiers such as `MC_00.ADD8` are catalog names; the hosted engine does not execute direct monomer calls yet and returns REJECT `pcd_unsupported_construct`, so use standard arithmetic operators in checkable `.pcd` files.
- No hidden external state or source context required to review the circuit.

## Monomer selection (BRIK64 CLI v0.1.4 scope)

> Core-first. Extended only when necessary and explicitly justified.

- **Core monomers:** Default choice for ordinary bounded logic (arithmetic, bitwise, memory/stack-like state, control flow, I/O, strings, crypto-shaped helpers).
- **Extended monomers:** Only when behavior crosses into specialized or external domains (float math, network, graphics, audio, filesystem extensions, concurrency, foreign interop) and a core operation cannot express the requirement.

Document any extended monomer consideration:

```text
Extended monomer reason:
External boundary:
Evidence status:
```

### Public monomer families (product view)

| Family | Typical use |
|---|---|
| Arithmetic and numeric | Bounded numeric transforms with explicit overflow, underflow, or zero-divisor handling. |
| Bitwise and shifts | Masks, flags, toggles, and bit-position moves under an explicit contract. |
| Memory and stack-like state | Declared reads, writes, and ordered temporary state with explicit mutation scope. |
| Control flow | Branches, calls, returns, loops, and terminal states with named edges. |
| I/O and system | Declared channels, devices, or host boundaries with named failure behavior. |
| Strings and data shaping | Length, concat, split, and related transforms with explicit encoding assumptions. |
| Crypto-shaped helpers | Digest or integrity helpers only when the trust boundary is explicit. |
| Specialized / extended domains | Network, graphics, audio, filesystem extensions, concurrency, or interop needing an external contract. |

### Monomer catalog names (BRIK64 CLI v0.1.4)

Monomer identifiers such as `MC_00.ADD8` are catalog names; the hosted engine does not execute direct monomer calls yet and returns REJECT `pcd_unsupported_construct`, so use standard arithmetic operators in checkable `.pcd` files.

**DESCONOCIDO:** The complete numbered catalog of 128 named monomers is **not** published on public BRIK64 documentation pages (verified 2026-11-29). Do not invent `MC_05` or other identifiers. Describe unlisted operations at the family level, mark the exact identifier **DESCONOCIDO**, and flag for review.

Selecting core or extended monomers is not proof that the resulting logic is correct.

Monomer reporting template:

```text
Requirement:
Operation family:
Why core or extended:
Inputs / outputs / blocked cases:
Evidence status:
```

## Polymer composition and EVA structure (conceptual in BRIK64 CLI v0.1.4)

```text
Monomer -> PCD Blueprint -> Polymer -> Application/System topology
```

| Layer | Role |
|---|---|
| Monomer | Atomic operation vocabulary. |
| PCD Blueprint | One bounded circuit description (`.pcd`). |
| EVA structure | How operations and branches compose: sequential, conditional, and parallel. |
| Polymer | A composed logic unit built from one or more PCD candidates and their dependencies. |
| Application/System topology | Larger graph of Polymers, artifacts, and integration boundaries. |

**BRIK64 CLI v0.1.4 boundary:** There is no polymerize command. `brik64 blueprint [path] [--out brik64-blueprint] [--mermaid] [--json]` writes a local inventory and does not upload source. A repository audit follows **Audit a project (validate-first)** in `SKILL.md`. `brik64 check` and `brik64 audit` are the legacy structural diagnostic of individual `.pcd` files. Only use commands listed by `brik64 help`.

### Failure propagation and review rules

- An invalid `.pcd` blocks Polymer refresh.
- A changed dependency marks the Polymer stale until refreshed and reviewed.
- A missing artifact or unrun check limits the evidence status of the whole composition.
- `Checked against rules R1-R9 (v0.1)` is not a proof of correctness; composed units inherit the evidence limits of their dependencies.

Review questions: (1) Which `.pcd` files feed the Polymer? (2) Which monomers and external boundaries appear across dependencies? (3) How do pieces compose under EVA (sequential, conditional, parallel)? (4) Which local verification and check outputs exist for each `.pcd` dependency?

### Public theory: Digital Circuitality

This public theory comes from **Digital Circuitality**, published on [Academia.edu](https://ub.academia.edu/CarlosPerez) and on Zenodo:

- [Digital Circuitality I: The Post-Debt Paradigm](https://doi.org/10.5281/zenodo.17448329)
- [Digital Circuitality II: A Thermodynamic Framework for Computational Systems](https://doi.org/10.5281/zenodo.17448474)
- [Digital Circuitality III: The Circuit of Coherence](https://doi.org/10.5281/zenodo.17448562)
- [Digital Circuitality IV: The EVA Algebra](https://doi.org/10.5281/zenodo.17448596)

## Public documentation links

- PCD tutorial: https://docs.brik64.tech/language/pcd-tutorial.md
- PCD syntax: https://docs.brik64.tech/language/pcd-syntax.md
- PCD file standard: https://docs.brik64.tech/language/pcd-file-standard.md
- Monomers overview: https://docs.brik64.tech/monomers.md
- Monomer catalog: https://docs.brik64.tech/monomers/catalog.md
- Core vs extended: https://docs.brik64.tech/monomers/core-vs-extended.md
- Polymers: https://docs.brik64.tech/polymers.md
- Polymer tutorial: https://docs.brik64.tech/polymers/tutorial.md
- Composition: https://docs.brik64.tech/composition.md
- EVA: https://docs.brik64.tech/eva.md
