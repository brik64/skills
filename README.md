<p align="center">
  <img src="brand/github-readme-banner.png" alt="BRIK64">
</p>

# Skills for BRIK64

Agent skills for BRIK64 CLI v0.1.9: one general skill (`brik64`) plus four discipline skills (`brik64-code`, `brik64-engineering`, `brik64-finance`, `brik64-science`).

[![docs](https://img.shields.io/badge/docs-docs.brik64.tech-1D4ED8)](https://docs.brik64.tech)
[![license](https://img.shields.io/badge/license-Apache--2.0-1D4ED8)](LICENSE)

## About this project

`brik64/skills` provides five agent skills under `skills/` — one general skill (`brik64`) plus four discipline skills (`brik64-science`, `brik64-code`, `brik64-finance`, `brik64-engineering`) — aligned to the BRIK64 CLI command surface (`check`, `validate`, `init`, `audit`, `blueprint`, `logic`, `mcp`, `telemetry`, `update`, `version`, `help`), `brik64-logic` `main` (`af2a36be`, 2026-11-29), and public documentation at [https://docs.brik64.tech](https://docs.brik64.tech).

## Skill index

Default audit policy: [decompose logic into monomers first](skills/brik64/references/monomer-first-audit.md). Conforming PCD contains only catalog monomers and approved composition. A hosted compatibility-fixture PASS does not make the fixture a conforming PCD. Blueprint artifacts are English-only.

For authorized fixes, follow the [Logic Blueprint correction cycle](skills/brik64/references/blueprint-correction-cycle.md): audit the baseline, apply the smallest fix, then re-verify and link both revisions by hash.

| Skill | Purpose | Folder |
|---|---|---|
| `brik64` | General BRIK64 system skill. Project audit is validate-first (`brik64 validate`) for the phrases Audit my project with brik64.tech and Audita mi proyecto con brik64.tech (the earlier code-audit phrases still work). Also covers CLI install, hosted check, inventory (`init`, `blueprint`), legacy diagnostic (`audit`), `docs.brik64.tech`, `.pcd` authoring, monomers, Polymer/EVA, the logic library, and read-only `brik64 mcp`. | [skills/brik64/](skills/brik64/) |
| `brik64-science` | Science discipline skill deferring to `brik64`, absorbing the open reproducible-research methodology (`data/`, `logics/`, `logs/`, `reports/`, SHA-256 freeze) and covering the 4 `DRAFT` `science/laboratory` logics (`0 VALIDATED`, `4 PLANNED`). | [skills/brik64-science/](skills/brik64-science/) |
| `brik64-code` | Code / computer-science discipline skill deferring to `brik64`, covering the 5 `VALIDATED` `computer-science/data-structures` logics (`0 DRAFT`, `52 PLANNED`). | [skills/brik64-code/](skills/brik64-code/) |
| `brik64-finance` | Finance discipline skill deferring to `brik64`, documenting `finance` catalog status (`0 VALIDATED`, `0 DRAFT`, `29 PLANNED`, no `.pcd` implemented yet) and real `PLANNED` catalog slot IDs. | [skills/brik64-finance/](skills/brik64-finance/) |
| `brik64-engineering` | Engineering discipline skill deferring to `brik64`, documenting that the `engineering` catalog node has `0 VALIDATED`, `0 DRAFT`, `0 PLANNED` (`0` total logics) as of 2026-11-29. | [skills/brik64-engineering/](skills/brik64-engineering/) |

## Upcoming

The following skill group is planned only — no folder or `SKILL.md` file exists for it yet:

- **Platform skill / group** — hosted collaboration and other platform features beyond the hosted check engine (not a public CLI feature).

## Dependencies

- **BRIK64 CLI:** [https://github.com/brik64/brik64#readme](https://github.com/brik64/brik64#readme) · [https://docs.brik64.tech](https://docs.brik64.tech)
- **BRIK64 Logic Library:** [https://github.com/brik64/brik64-logic#readme](https://github.com/brik64/brik64-logic#readme)
- **BRIK64 Agent Skills (this repository):** [https://github.com/brik64/skills#readme](https://github.com/brik64/skills#readme)
- **Documentation:** [https://docs.brik64.tech](https://docs.brik64.tech)

Install (Linux/macOS): `curl -fsSL https://dl.brik64.tech/install.sh | bash` ([https://dl.brik64.tech/install.sh](https://dl.brik64.tech/install.sh)). Windows: `irm https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1 | iex` ([https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1](https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1)). Requires Node.js 24 or newer. The installer verifies SHA-256 against `SHA256SUMS.txt` and does not verify the Sigstore signature. There is no public npm package. Official builds include a built-in pilot key for the invite-only hosted pilot (per-key daily and per-minute quotas). `BRIK64_CHECK_KEY` overrides it. Personal key: contact@brik64.tech. Continue only when `brik64 version --json` shows version `0.1.5` or newer and `engine.key_source` is not `none`.

For the five skills above, the current CLI command surface is `check`, `validate`, `init`, `audit`, `blueprint`, `logic`, `mcp`, `telemetry`, `update`, `version`, and `help`. `validate` is the project-audit command. `blueprint` is local inventory. `audit` and `check` are the legacy structural diagnostic.

## Repo layout

```text
README.md
.gitignore
LICENSE
brand/
  github-readme-banner.png
skills/
  brik64/
    SKILL.md
    references/
      cli-and-mcp.md
      pcd-monomers-polymers.md
  brik64-science/
    SKILL.md
  brik64-code/
    SKILL.md
  brik64-finance/
    SKILL.md
  brik64-engineering/
    SKILL.md
```

## Changelog

0.1.9: Workspace device login, extraction comparison and PDF retirement. See the [audit guide](https://brik64.tech/agents/audit.md).

0.1.6: Technical Blueprint quickstart, canonical Windows installer, and a traceable validate, fix, and re-verify cycle.

0.1.5 — signed release, validate-first project trigger, and optional source fidelity evidence. "Audita mi código con brik64.tech" runs `brik64 validate --suite` and reports the generated Logic Blueprint. `init` and `blueprint` stay inventory; `audit` and `check` stay the legacy structural diagnostic.

0.1.3 — Built-in key: check and audit work without setup; BRIK64_CHECK_KEY overrides it.

0.1.2 — Add `brik64 init`, `brik64 audit`, `brik64 blueprint`. Hosted engine by default with `BRIK64_CHECK_KEY`. Removed local engine.

## Status

Current release: **BRIK64 CLI v0.1.9**. The skills retain a **v0.1.5 or newer** compatibility floor for supported audit commands. Use JSON, Markdown and Mermaid for current Blueprints. PDF generation ended with v0.1.8.

See the [Logic Blueprint quickstart](skills/brik64/references/cli-and-mcp.md#blueprint-quickstart). The inventory command does not produce hosted verdicts. For those, use validate-first with prepared cases and independent expectations.

Secrets, tokens, and customer data stay out of git. `.gitignore` ignores `.env*` files.

## License

Apache License 2.0. See [LICENSE](LICENSE).

Copyright 2026 BRIK64 LLC (Delaware).
