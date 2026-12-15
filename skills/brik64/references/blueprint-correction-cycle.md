# Logic Blueprint: audit, correct, re-verify

Use the Logic Blueprint as a map for coding agents. Use the approved rule, the conforming PCD where available, and the test suite as the behavior contract. The Markdown and Mermaid views guide inspection; the generated JSON identifies the decisions, source mappings, cases, and verdicts. A Blueprint is evidence about a revision, not an instruction to rewrite it or a general-purpose code generator.

## 1. Audit the baseline without editing it

- Run the core skill's **Audit a project (validate-first)** workflow. Pin the source revision, the CLI version, the agreed rule and its origin, and the cases. If relevant files have uncommitted changes, record their exact digests rather than attributing the result to the commit alone.
- Save the CLI-generated `BLUEPRINT.md`, `blueprint.json`, and available receipts in a dedicated output directory. Calculate SHA-256 over the exact exported bytes. Record the Blueprint JSON digest and source revision before touching the code. Keep the original report unchanged.
- Distinguish **validated for the tested cases** (green), **reproduced violation** (red, with expected and observed behavior), and **unverified** (amber or neutral: unsupported mapping, inconclusive result, unavailable engine, or no independent rule). Never mark uncovered logic correct. A PCD-only result does not establish that the source code behaved the same way.

## 2. Propose the smallest correction

- Use the baseline Blueprint to locate the decision and the affected paths. State which decision can change, which behavior must remain invariant, and the specific cases that would distinguish the fix from the previous behavior.
- Do not edit for an audit-only request. Once the correction is in scope, record a regression that reproduces the violation before applying the patch. When authorized and applicable, verify that regression against both source revisions in a controlled environment. If source behavior cannot be independently checked, keep the claim at PCD-only.
- Keep the approved rule and expected outputs unchanged unless a requirement actually changed. When the rule changes, preserve the old rule and case set as historical evidence and record the newly approved rule and its origin. Do not edit expectations merely to turn a failure green.

## 3. Re-extract and re-verify the corrected revision

- Generate fresh source bindings and digests for the corrected code. Do not reuse stale source hashes or replace the baseline export. Re-run the regression, boundary cases, and the cases for behavior meant to stay unchanged. Preserve equivalent inputs, expected outcomes, and the verification profile when comparing revisions.
- Use only commands and flags supported by the installed version. Write the new CLI-generated Blueprint to a new directory and report its observed verdicts. If a capability is unavailable, state the gap rather than reconstructing native output or claiming an automatic check.
- Record the new commit or line-level change with SHA-256 of the exported Blueprint JSON, the preceding Blueprint JSON's SHA-256, the audited paths, the actual code author and verifying agent, the rule/case identifiers, the CLI version, and the outcomes. Add the LLM identifier and verification timestamp when known. Do not guess missing authors or model identifiers.
- If the installed CLI emits signatures, keep and verify the actual signature and trusted signer identity. A digest checks byte integrity; it does not identify a signer. A name in the report is not a digital signature. If the release has no native linkage or signature field, put the linkage in a separately labeled evidence index, never edit an exported Blueprint to simulate it.
- Close a finding only when its original counterexample no longer fails on the corrected revision and the intended invariants still pass. Distinguish CLI verification, independently observed source behavior, and unverified portions. Publish or merge only under the project's separate authorization.

### Example: an inclusive refund limit

An approved rule allows refunds of up to 120,000 cents. The baseline erroneously rejects the exact limit. Record the failing 120,000-cent case, apply the authorized minimal correction, and require 119,999 and 120,000 cents to pass while 120,001 cents is rejected. Preserve unrelated approval rules and their cases. Link the corrected Blueprint to the baseline by SHA-256; do not overwrite either report.
