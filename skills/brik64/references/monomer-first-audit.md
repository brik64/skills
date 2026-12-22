# Monomer-first logic audits

A **conforming PCD expresses logic entirely as catalog monomers and their approved composition**. Typed inputs, outputs, constants, and edges describe the circuit interface and connectivity; they must not implement an unexpanded operation. A type such as `i64` may describe a domain, but `I64_MUL` or source-language arithmetic is not a canonical monomer and cannot remain as a logic node in final PCD.

Monomer decomposition is required by default, not an optional formatting step. If any behavior has no verified lowering, report **NON-CONFORMING / INCOMPLETE** and keep the construct out of the conforming PCD representation. Do not fill the gap with a native opcode. This does not claim that the CLI automatically lowers arbitrary PCD.

1. Break each named PCD into typed operations and decisions. For each, record its PCD location, input and output domains, signedness and width, overflow and failure behavior, and control-flow position.
2. Resolve a catalog monomer or an ordered composition from the pinned catalog. For every candidate, record its monomer IDs, types, catalog revision, and evidence that it preserves the source operation and its edge cases. Verify equivalence with a suitable proof or explicit engine lowering evidence before calling it mapped. Finite tests are useful evidence for their covered cases, not a proof over all inputs.
3. Classify each operation as **VERIFIED MAPPING**, **DECLARED ONLY**, or **UNMAPPED**. An explicit monomer call is not proof of engine binding. Native checked `i64` operations must not be relabeled as byte-width monomers such as `ADD8` or `MUL8`. Do not invent a mapping, synthesize false runtime evidence, or remove unsupported logic to obtain a complete count.
4. Keep monomer mapping, numerical validation, and source fidelity separate. The legacy hosted check can validate a bounded, integer compatibility fixture and an independent expected value; its public receipt does not attest monomer lowering. Keep that fixture unchanged when reproducing a historical test. Call it a compatibility fixture, not a conforming monomer PCD. A PASS for a fixture cannot make it standards-compliant.
5. The expected Logic Blueprint is English-only, with Mermaid diagrams embedded in their logic sections and exported separately alongside JSON, plus named PCDs and an operation-level mapping/evidence breakdown. Preserve authentic CLI files unchanged. If the installed CLI lacks any required output, say so plainly and mark that deliverable incomplete. Never write a manual replacement and represent it as CLI output. Report validated paths as green, exact mismatches as red, and inconclusive paths as amber without inferring root cause.


## Release acceptance

- Inspect the final circuit against the pinned catalog. Reject any unexpanded native/source operation or unknown ID as non-conforming.
- Bind every source operation to its monomer/subcircuit and to evidence for the stated domain. Test signed minimum and maximum, overflow, and divide-by-zero where applicable. Keep validation and equivalence distinct.
- Require the Logic Blueprint to distinguish conforming circuits from compatibility fixtures. Never turn incomplete lowering into a coverage percentage unless the denominator and evidence are explicit.
- Expressing all in-scope logic through the catalog is the architectural objective. The exact classes of expressible behavior and any universality theorem require a stated computational model and proof; do not claim them from compilation or examples alone.
